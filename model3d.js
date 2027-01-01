// מודל תלת־ממד סכמטי של שער עד הלום: שתי רחבות עגולות בפינת שדרות מנחם בגין ומשה סנה.
// הקרקע היא תצלום אוויר שממורכז על נקודת הדקירה (site-location). להמחשה, לא תכנון.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const U = 0.1125;            // מטר לכל מ"מ בדגם ההדפסה: המרחק בין מרכזי הרחבות יוצא כ-12.6 מ', כמו בתצלום האוויר
const AXIS = 10 * Math.PI / 180; // הציר בין שתי הרחבות נוטה מעט צפונה בקצה המזרחי (הערכה מהתצלום)
const Z = 19, TILES = 5;

export function init(ELEMENTS, ll, adj, onAdj) {
  const host = document.getElementById('three');
  const W = () => host.clientWidth, Hh = () => host.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W(), Hh());
  renderer.shadowMap.enabled = true;
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(40, W() / Hh(), 0.3, 900);
  cam.position.set(16, 15, 34);
  const ctl = new OrbitControls(cam, renderer.domElement);
  ctl.target.set(0, 2.5, 0); ctl.enableDamping = true; ctl.maxPolarAngle = Math.PI * 0.49;
  ctl.minDistance = 8; ctl.maxDistance = 240; ctl.autoRotate = true; ctl.autoRotateSpeed = 0.5;
  renderer.domElement.addEventListener('pointerdown', () => (ctl.autoRotate = false));

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcbb89a, 1.0));
  const sun = new THREE.DirectionalLight(0xfff2dd, 1.7);
  sun.position.set(-30, 45, 28); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 });
  scene.add(sun);

  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });

  // ---------- קרקע: תצלום אוויר סביב נקודת הדקירה ----------
  const cnv = document.createElement('canvas'); cnv.width = cnv.height = TILES * 256;
  const g2 = cnv.getContext('2d'); g2.fillStyle = '#d9d4c8'; g2.fillRect(0, 0, cnv.width, cnv.height);
  const tex = new THREE.CanvasTexture(cnv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: tex, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  let loadId = 0;
  function setSite(p) {
    if (!p) return;
    const id = ++loadId, n = 2 ** Z, lat = p[0] * Math.PI / 180;
    const xt = (p[1] + 180) / 360 * n, yt = (1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2 * n;
    const tx = Math.floor(xt), ty = Math.floor(yt), h = (TILES - 1) / 2;
    const T = 40075016.686 * Math.cos(lat) / n, S = TILES * T, half = cnv.width / 2;
    const px = (xt - (tx - h)) * 256, py = (yt - (ty - h)) * 256;
    ground.scale.set(S, S, 1);
    ground.position.set((half - px) / 256 * T, 0, (half - py) / 256 * T);
    for (let i = 0; i < TILES; i++) for (let j = 0; j < TILES; j++) {
      const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => { if (id !== loadId) return; g2.drawImage(im, i * 256, j * 256); tex.needsUpdate = true; };
      im.src = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${Z}/${ty - h + j}/${tx - h + i}`;
    }
  }
  setSite(ll);

  // ---------- השער: אותה קומפוזיציה כמו דגם ההדפסה, במטרים ----------
  const gate = new THREE.Group(); scene.add(gate);
  // התאמה ידנית: סיבוב וגודל נשמרים יחד עם הדקירה, כדי שהמודל יישב על שתי הרחבות שבתצלום
  const A = { rot: 0, scale: 100, ...(adj || {}) };
  const applyAdj = () => { gate.rotation.y = AXIS + A.rot * Math.PI / 180; gate.scale.setScalar(A.scale / 100); };
  applyAdj();
  const groups = {};
  ELEMENTS.forEach(e => { groups[e.k] = new THREE.Group(); gate.add(groups[e.k]); });
  const base = new THREE.Group(); gate.add(base);
  const X = x => (x - 6) * U, Y = z => z * U, Zs = y => -y * U;   // מ"מ של הדגם -> מטרים בסצנה
  const put = (m, x, y, z, grp) => { m.position.set(X(x), Y(z), Zs(y)); m.castShadow = m.receiveShadow = true; grp.add(m); return m; };
  const disc = (r, h, c) => { const g = new THREE.CylinderGeometry(r * U, r * U, h * U, 72); g.translate(0, h * U / 2, 0); return new THREE.Mesh(g, c); };

  // קו המתאר: שני עיגולים מאוחדים, דיונה במערב ועיר במזרח
  const eight = (ra, rb, neck, Cls) => {
    const ax = X(-50), bx = X(62); ra *= U; rb *= U; neck *= U;
    const f = Math.asin(neck / ra), s = Math.asin(neck / rb), pts = [], N = 64;
    for (let i = 0; i <= N; i++) { const t = f + (2 * Math.PI - 2 * f) * i / N; pts.push(new THREE.Vector2(ax + ra * Math.cos(t), ra * Math.sin(t))); }
    for (let i = 0; i <= N; i++) { const t = Math.PI + s + (2 * Math.PI - 2 * s) * i / N; pts.push(new THREE.Vector2(bx + rb * Math.cos(t), rb * Math.sin(t))); }
    return new Cls(pts);
  };
  const slab = (shape, h, c) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: h * U, bevelEnabled: false, curveSegments: 48 }), c); m.rotation.x = -Math.PI / 2; m.castShadow = m.receiveShadow = true; return m; };
  const kurkar = mat(0xdcc9a2), waterM = mat(0x3f86a3, { roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.9 });
  const wall = eight(66, 50, 17, THREE.Shape); wall.holes.push(eight(63, 47, 14, THREE.Path));
  base.add(slab(wall, 8, kurkar));
  groups.sea.add(slab(eight(63, 47, 14, THREE.Shape), 6, waterM));

  // דיונה: חמש טרסות ישיבה, גב רך ורמפה שיורדת אל הגשר
  const cs = [0, 1, 2, 3, 4].map(i => [-50 + 1.5 * i, 2.5 * i]), rs = [46, 38, 30.5, 23.5, 17];
  cs.forEach((c, i) => put(disc(rs[i], 6 + 3 * (i + 1), kurkar), c[0], c[1], 0, groups.dune));
  const rows = [[0, 23.6, 26, 6, 0], [9, 23.3, 26, 6, 1.5], [17, 22, 24, 6, 2.5], [24, 19, 20, 5.5, 2.5], [31, 15.9, 16, 5, 1.5], [37, 13.1, 12, 4, 0.5], [41, 11.2, 8, 3, 0]];
  const ball = new THREE.SphereGeometry(0.5, 24, 16);
  for (let k = 0; k < rows.length - 1; k++) for (let t = 0; t < 1; t += 0.25) {
    const [s, top, w, th, off] = rows[k].map((v, q) => v + (rows[k + 1][q] - v) * t);
    const m = new THREE.Mesh(ball, kurkar); m.scale.set(w * U, th * U, w * U);
    put(m, -44 + 0.857 * s + 0.514 * off, 10 - 0.514 * s + 0.857 * off, top - th / 2, groups.dune);
  }
  // ערוגות נטיעה על הטרסות (נחל: המסדרון הירוק)
  const green = mat(0x7f9a45);
  for (let i = 0; i < 4; i++) [[138 + 6 * i, 190 + 4 * i], [205 - 6 * i, 265 - 4 * i]].forEach(([a0, a1]) => {
    const t = new THREE.Mesh(new THREE.TorusGeometry((rs[i] - 2.3) * U, 1.2 * U, 6, 24, (a1 - a0) * Math.PI / 180), green);
    t.rotation.set(-Math.PI / 2, 0, a0 * Math.PI / 180); put(t, cs[i][0], cs[i][1], 6 + 3 * (i + 1), groups.nahal);
  });
  // האגן העליון: המים גולשים ממנו אל המאגר
  put(disc(38, 8, mat(0x6fb3c9, { roughness: 0.1, metalness: 0.3 })), 62, 0, 0, groups.nahal);

  // במת העיר ומגדלי הקורטן, עם חלונות מוארים
  put(disc(30, 13, kurkar), 62, 0, 0, groups.shefech);
  const towers = [[-2, 7, -1, 5, 87, 82], [-7.5, -1, 2, 8, 67, 63], [-12, -4, -4, 3, 52, 47], [-5, 3, -7, 2, 38, 36], [-17, -11, -1, 4, 29, 26], [6, 11.5, 1, 7, 50, 54], [8, 15, -5, 2, 33, 36]];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  towers.forEach(([x0, x1, y0, y1, hL, hR], i) => {
    const w = (x1 - x0) * 1.2, d = (y1 - y0) * 1.2, h = Math.max(hL, hR);
    const c = document.createElement('canvas'); c.width = 64; c.height = 512; const q = c.getContext('2d');
    q.fillStyle = '#9c4a1f'; q.fillRect(0, 0, 64, 512);
    const e = document.createElement('canvas'); e.width = 64; e.height = 512; const qe = e.getContext('2d');
    qe.fillStyle = '#000'; qe.fillRect(0, 0, 64, 512);
    if (i !== 3) { const cols = w > 9.5 ? 3 : 2; for (let r = 0; r < Math.floor(h / 3.4) - 2; r++) for (let k = 0; k < cols; k++) if (rnd() < 0.62) {
      const wx = (k + 0.5) / cols * 64 - 6, wy = 512 - (r + 1.5) * 3.4 / h * 512;
      q.fillStyle = '#ffd98a'; q.fillRect(wx, wy, 12, 9); qe.fillStyle = '#ffcf70'; qe.fillRect(wx, wy, 12, 9); } }
    const tm = new THREE.CanvasTexture(c); tm.colorSpace = THREE.SRGBColorSpace;
    const g = new THREE.BoxGeometry(w * U, h * U, d * U); g.translate(0, h * U / 2, 0);
    const p = g.attributes.position;
    for (let v = 0; v < p.count; v++) if (p.getY(v) > 0.01) p.setY(v, (p.getX(v) < 0 ? hL : hR) * U);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tm, emissiveMap: new THREE.CanvasTexture(e), emissive: 0xffffff, emissiveIntensity: 1.2, roughness: 0.7, metalness: 0.3 }));
    put(m, 64 + (x0 + x1) / 2 * 1.2, 3 + (y0 + y1) / 2 * 1.2, 12, groups.shefech);
  });
  // הגשר: קשת קורטן אחת מעל המים, מהדיונה אל העיר
  const arch = new THREE.Shape(); arch.moveTo(X(-9.6), Y(9)); arch.quadraticCurveTo(X(14), Y(29), X(38), Y(13));
  arch.lineTo(X(34), Y(13)); arch.quadraticCurveTo(X(14), Y(25.4), X(-5.6), Y(9));
  const br = new THREE.Mesh(new THREE.ExtrudeGeometry(arch, { depth: 7 * U, bevelEnabled: false, curveSegments: 32 }), mat(0x9c4a1f, { roughness: 0.7, metalness: 0.35 }));
  br.position.z = Zs(3) - 3.5 * U; br.castShadow = true; groups.shefech.add(br);
  // תרני דגל
  [[54, 21], [62, 23], [70, 21]].forEach(([x, y]) => { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 9, 6), mat(0xdddddd, { metalness: 0.6 })); put(pole, x, y, 13 + 4.5 / U, base); });

  // ---------- כפתורים ----------
  const ui = document.getElementById('threeUi');
  ELEMENTS.forEach(e => {
    const b = document.createElement('button');
    b.innerHTML = `<i style="--c:${e.c}"></i>${e.n} · ${e.e.split(' · ')[0]}`;
    b.onclick = () => { groups[e.k].visible = !groups[e.k].visible; b.classList.toggle('off', !groups[e.k].visible); };
    ui.appendChild(b);
  });
  const view = (label, pos, tgt) => { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { ctl.autoRotate = false; cam.position.set(...pos); ctl.target.set(...tgt); }; ui.appendChild(b); };
  const rot = document.createElement('button'); rot.textContent = 'סיבוב אוטומטי';
  rot.onclick = () => (ctl.autoRotate = !ctl.autoRotate); ui.appendChild(rot);
  view('מבט נהג מהצומת', [20, 1.6, 26], [0, 3, 0]);
  view('מבט על: הפינה בצומת', [0, 85, 1], [0, 0, 0]);

  const slider = (label, key, min, max, unit) => {
    const w = document.createElement('label'); w.className = 'three-adj';
    const t = document.createElement('span'), r = document.createElement('input');
    r.type = 'range'; r.min = min; r.max = max; r.value = A[key];
    const show = () => (t.textContent = `${label}: ${A[key]}${unit}`); show();
    r.oninput = () => { ctl.autoRotate = false; A[key] = +r.value; show(); applyAdj(); };
    r.onchange = () => onAdj && onAdj({ rot: A.rot, scale: A.scale });
    w.append(t, r); ui.appendChild(w);
  };
  slider('סיבוב הציר', 'rot', -180, 180, '°');
  slider('גודל', 'scale', 50, 200, '%');

  addEventListener('resize', () => { cam.aspect = W() / Hh(); cam.updateProjectionMatrix(); renderer.setSize(W(), Hh()); });
  (function loop() { requestAnimationFrame(loop); ctl.update(); renderer.render(scene, cam); })();
  return { setSite };
}
