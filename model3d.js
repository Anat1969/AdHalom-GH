// מודל תלת־ממד סכמטי של שער עד הלום: שתי רחבות עגולות בפינת שדרות מנחם בגין ומשה סנה.
// הקרקע היא תצלום אוויר שממורכז על נקודת הדקירה (site-location). להמחשה, לא תכנון.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const AXIS = 10 * Math.PI / 180; // הציר בין שתי הרחבות נוטה מעט צפונה בקצה המזרחי (הערכה מהתצלום)
const Z = 19, TILES = 5;

export function init(ELEMENTS, ll, adj, onAdj, design, onDesign) {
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

  // ---------- השער: פיסול נופי, במטרים. דגם ההדפסה: 1:100 בגודל 100% ----------
  // הרעיון, בשלושה כללים: מודול אחד (45 ס"מ: מדרגת ישיבה, מפלס ההליכה, בסיס החומה), מפלס אחד לכל ההליכה
  // (שביל, גשר ובמת העיר), וגיאומטריה נקייה: שני מעגלים, כמו שתי הרחבות העגולות שבאתר, וקו אחד שנפרש מהם.
  // כל הצורה נבנית מהאובייקט D, וכל ערך בו ניתן לעריכה על המודל עצמו (מצב עריכה) ונשמר בשורה site-design.
  const gate = new THREE.Group(); scene.add(gate);
  const ref = new THREE.Group(); scene.add(ref);
  const refDyn = new THREE.Group(); ref.add(refDyn);
  const hg = new THREE.Group(); gate.add(hg);
  const A = { rot: 0, scale: 100, ...(adj || {}) };
  let dimBox = null, M = {};
  const applyAdj = () => {
    gate.rotation.y = ref.rotation.y = AXIS + A.rot * Math.PI / 180; gate.scale.setScalar(A.scale / 100);
    const k = A.scale / 100, m = v => (v * k).toFixed(1), c = v => (v * k).toFixed(2);
    if (dimBox && M.len) dimBox.innerHTML = `<b>מידות בגודל הזה</b><br>אורך האגן: ${m(M.bl)} מ'<br>רוחב האגן: ${m(M.bw)} מ'<br>פסגת הדיונה: ${m(3.6)} מ'<br>מפלס ההליכה: ${c(0.45)} מ'<br>חומת האגן: ${c(M.w0)} עד ${c(M.w1)} מ'<br>המגדל הגבוה: ${m(M.tall)} מ'<br>השביל: ${m(M.len)} מ'<br>מתוכו גשר: ${m(M.bridge)} מ'<br>שיפוע השביל: עד ${(M.slope * 100).toFixed(1)}%<br>מעקה: ${c(1.05)} מ'<br>דגם ההדפסה: 1:${Math.round(100 / k)}`;
  };
  const groups = {};
  ELEMENTS.forEach(e => { groups[e.k] = new THREE.Group(); gate.add(groups[e.k]); });
  const V2 = (x, z) => new THREE.Vector2(x, z), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const kurkar = mat(0xdcc9a2), kurkar2 = mat(0xcdb888), corten = mat(0x9c4a1f, { roughness: 0.75, metalness: 0.3 });
  const wood = mat(0x9a6f45, { roughness: 0.9 }), iron = mat(0x24262a, { roughness: 0.5, metalness: 0.7 });
  const waterM = mat(0x3f86a3, { roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.92 });
  const streamM = mat(0x6fb3c9, { roughness: 0.1, metalness: 0.3 }), concrete = mat(0xb9b2a4, { roughness: 0.95 });
  const ink = mat(0x1d1d1d), white = mat(0xf4f4f4), trunkM = mat(0x8b7355), leafM = mat(0x5f7d34);
  // משטח אופקי מקו מתאר במישור הקרקע
  const slab = (pts, y0, h, m, hole) => {
    const sh = new THREE.Shape(pts.map(p => V2(p.x, -p.y)));
    if (hole) sh.holes.push(new THREE.Path(hole.map(p => V2(p.x, -p.y))));
    const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }), m);
    o.rotation.x = -Math.PI / 2; o.position.y = y0; o.castShadow = o.receiveShadow = true; return o;
  };
  const closed = (pts, n) => new THREE.CatmullRomCurve3(pts.map(p => V3(p[0], 0, p[1])), true, 'catmullrom', 0.5).getPoints(n).slice(0, n).map(p => V2(p.x, p.z));
  const inset = (pts, d) => { let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p.x * q.y - q.x * p.y; }); const sg = ar > 0 ? 1 : -1;
    return pts.map((p, i) => { const a = pts[(i - 1 + pts.length) % pts.length], b = pts[(i + 1) % pts.length], tx = b.x - a.x, ty = b.y - a.y, l = Math.hypot(tx, ty) || 1; return V2(p.x - sg * ty / l * d, p.y + sg * tx / l * d); }); };
  // רצועה עבה לאורך עקומה: שביל, גשר, חומה, נחל
  const ribbon = (P, wf, th, m) => {
    const pos = [], idx = [], n = P.length;
    for (let i = 0; i < n; i++) { const a = P[Math.max(i - 1, 0)], b = P[Math.min(i + 1, n - 1)], tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l, nz = tx / l, w = wf(i / (n - 1)) / 2, p = P[i];
      const T = typeof th === 'function' ? th(i) : th;
      pos.push(p.x + nx * w, p.y, p.z + nz * w, p.x - nx * w, p.y, p.z - nz * w, p.x + nx * w, p.y - T, p.z + nz * w, p.x - nx * w, p.y - T, p.z - nz * w);
      if (i) { const o = (i - 1) * 4, q = i * 4; idx.push(o, q, o + 1, o + 1, q, q + 1, o + 2, o + 3, q + 2, o + 3, q + 3, q + 2, o, o + 2, q, o + 2, q + 2, q, o + 1, q + 1, o + 3, o + 3, q + 1, q + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const o = new THREE.Mesh(g, m); m.side = THREE.DoubleSide; o.castShadow = o.receiveShadow = true; return o;
  };
  const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a.y > z) !== (b.y > z) && x < (b.x - a.x) * (z - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };
  const tuft = new THREE.SphereGeometry(0.3, 7, 5), gA = mat(0x7f9a45), gB = mat(0xb9a668); tuft.userData.keep = 1;
  const clear = g => { g.traverse(o => { if (o.geometry && !o.geometry.userData.keep) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { if (m && m.userData.own) { m.map && m.map.dispose(); m.emissiveMap && m.emissiveMap.dispose(); m.dispose(); } }); }); g.clear(); };

  // ---------- התכנון כנתונים. ברירת המחדל היא התכנון של 01.01.2027 ----------
  const MOD = 0.45, L = 4, UA = Math.PI / 3, ux = Math.cos(UA), uz = Math.sin(UA), NW = 24, GR = 0.046, YG = 0.02, RAIL = 1.05;
  const DEF = () => ({
    dune: { x: -6.5, z: -0.8, r: 5.8 }, deck: { x: 7.9, z: 0.2, r: 3.6 }, sign: [6.4, 5.1], wall: null,
    basin: [[-12.28, 4.05], [-13.59, 1.78], [-14.05, -0.8], [-13.59, -3.38], [-12.28, -5.65], [-10.28, -7.34], [-7.81, -8.24], [-5.19, -8.24], [-2.72, -7.34], [1.0, -6.9], [5, -6.3], [10.5, -6.2], [13.6, -2.2], [13, 3], [9, 5.6], [4, 4.4], [0, 5.8], [-6, 6.6], [-10.6, 5.7]],
    // כל מבנה: מרכז x ו-z, צלע וגובה. שלושת הראשונים הם המגדלים
    TW: [[6.6, 1.35, 1.0, 11.3], [8.3, 2.05, 1.0, 8.6], [9.9, 1.55, 1.0, 6.2], [10.75, -4.0, 1.3, 4.2], [9.2, -4.95, 1.3, 3.3], [7.4, -5.05, 1.3, 2.5], [5.6, -4.85, 1.3, 1.7], [3.8, -4.95, 1.3, 0.9]],
    // ציר השביל. שתי הנקודות הראשונות ושלוש האחרונות ממשיכות אותו אל שני הרחובות (כיוון משוער, לכיוון בעריכה)
    PC: [[-10.6, 15.5], [-11.9, 11.2], [-12.78, 7.24], [-13.36, 4.56], [-13.53, 2.33], [-13.49, 0.43], [-13.27, -1.39], [-12.66, -3.67], [-11.31, -5.61], [-9.37, -6.96], [-7.09, -7.57], [-4.74, -7.37], [-2.6, -6.37], [-1.14, -4.99], [-0.11, -3.65], [2.2, -2.6], [4.6, -1.2], [7.6, -0.6], [11.0, -1.1], [13.5, 0.1], [16.2, 1.6], [19.4, 2.3], [23.5, 2.2]]
  });
  const cp = o => JSON.parse(JSON.stringify(o));
  let D = Object.assign(DEF(), cp(design || {}));
  let B = {};                                   // מה שהבנייה האחרונה חישבה, לשימוש הידיות

  function build() {
    seed = 11; Object.values(groups).forEach(clear); clear(refDyn);
    // 1. ים: אגן מים חופשי
    const basin = closed(D.basin, 180), basinIn = inset(basin, 0.4), NB = basin.length;
    groups.sea.add(slab(basinIn, 0, 0.3, waterM));

    // 2. דיונה: ארבעה מעגלים אקסצנטריים. מדרגות ישיבה של 45 ס"מ: מול הצומת והמים רוחבן 1.5 מ',
    // ובגב הן מתכנסות ל-0.9 מ', בדיוק שלושה שלחים של מדרגת הליכה
    const R0 = D.dune.r, c0 = V2(D.dune.x, D.dune.z), top = V2(c0.x - ux * 0.9, c0.y - uz * 0.9);
    const lev = i => ({ c: V2(c0.x - ux * 0.3 * i, c0.y - uz * 0.3 * i), r: R0 - 1.2 * i, y: MOD * (i + 1) });
    const circle = (c, r, n) => { const a = []; for (let k = 0; k < n; k++) a.push(V2(c.x + r * Math.cos(k / n * Math.PI * 2), c.y + r * Math.sin(k / n * Math.PI * 2))); return a; };
    for (let i = 0; i < L; i++) { const v = lev(i); groups.dune.add(slab(circle(v.c, v.r, 96), 0, v.y, i % 2 ? kurkar2 : kurkar)); }
    // כיפת הפסגה: חצי כדור מעל המדרגה העליונה. אליה לא עולים
    const crestH = (x, z) => { const q = 1 - ((x - top.x) ** 2 + (z - top.y) ** 2) / 1.75 ** 2; return q > 0 ? 1.8 + 1.8 * Math.sqrt(q) : 0; };
    const heightAt = (x, z) => { let h = 0; for (let i = 0; i < L; i++) { const v = lev(i); if (Math.hypot(x - v.c.x, z - v.c.y) < v.r) h = v.y; } return Math.max(h, crestH(x, z)); };
    const crest = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), kurkar); crest.scale.set(1.75, 1.8, 1.75); crest.position.set(top.x, 1.8, top.y); crest.castShadow = true; groups.dune.add(crest);

    // 3. העיר: במה עגולה אחת, במפלס ההליכה
    const dk = V2(D.deck.x, D.deck.z), inDeck = (x, z, e = 0) => Math.hypot(x - dk.x, z - dk.y) < D.deck.r + e;
    groups.dune.add(slab(circle(dk, D.deck.r, 72), 0, MOD, kurkar));

    // 4. שפך: צינורות קורטן מרובעים וחלולים עם חלונות, כמו גורדי השחקים של העיר. ראשם חתוך באלכסון אחד
    const holes = (h, y1, y2) => { const c = document.createElement('canvas'); c.width = 64; c.height = 512; const q = c.getContext('2d'), e = document.createElement('canvas'); e.width = 64; e.height = 512; const qe = e.getContext('2d');
      q.fillStyle = '#9c4a1f'; q.fillRect(0, 0, 64, 512); qe.fillStyle = '#000'; qe.fillRect(0, 0, 64, 512);
      // חלונות בפיזור חופשי ולא מלא, מגובה 2.2 מ' ומעלה: מתחתם אין במה לטפס
      for (let y = y1; y < y2; y += 0.55) for (let cx = 0; cx < 2; cx++) if (rnd() < 0.55) { const X0 = 14 + cx * 26, hh = 0.3 / h * 512, Y0 = 512 - y / h * 512 - hh; q.fillStyle = '#ffdc94'; q.fillRect(X0, Y0, 10, hh); qe.fillStyle = '#ffcf70'; qe.fillRect(X0, Y0, 10, hh); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: new THREE.CanvasTexture(e), emissive: 0xffffff, emissiveIntensity: 1.3, roughness: 0.75, metalness: 0.3 }); m.userData.own = 1; return m; };
    D.TW.forEach(([x, z, a, h]) => {
      const H = MOD + h, drop = Math.min(0.8 * a, 0.5 * h), g = new THREE.BoxGeometry(a, H, a); g.translate(0, H / 2, 0);
      const ps = g.attributes.position; for (let v = 0; v < ps.count; v++) if (ps.getY(v) > 0.01 && ps.getX(v) > 0) ps.setY(v, H - drop);
      g.computeVertexNormals();
      const wall = h >= 2.5 ? holes(H, MOD + 2.2, H - drop - 0.5) : corten; wall.side = THREE.DoubleSide;
      const f = new THREE.Mesh(g, [wall, wall, undefined, wall, wall, wall]); f.position.set(x, 0, z); f.castShadow = true; groups.shefech.add(f);
      // קורטן לא עומד במים: המבנים שבאגן על בסיסי בטון מעל פני המים
      if (!inDeck(x, z)) { const b = new THREE.Mesh(new THREE.BoxGeometry(a + 0.2, MOD, a + 0.2), concrete); b.position.set(x, MOD / 2, z); groups.shefech.add(b); } });

    // 5. סירקולציה: טיילת נגישה אחת ברוחב 2 מ'. מגיעה מרחוב אחד, עולה בשיפוע של עד 5% אל מפלס ההליכה,
    // חובקת את הדיונה, חוצה את המים בגשר, עוברת בבמת העיר, ויורדת אל הרחוב השני.
    const plan = new THREE.CatmullRomCurve3(D.PC.map(p => V3(p[0], 0, p[1]))).getPoints(Math.max(120, D.PC.length * 13)), NP = plan.length, S = [0];
    for (let i = 1; i < NP; i++) S.push(S[i - 1] + plan[i].distanceTo(plan[i - 1]));
    const dB = p => { let d = 1e9; for (let k = 0; k < NB; k += 2) d = Math.min(d, Math.hypot(p.x - basin[k].x, p.z - basin[k].y)); return d; };
    const near = plan.map(p => inPoly(basin, p.x, p.z) || dB(p) < 1.6), iA = near.indexOf(true), iZ = near.lastIndexOf(true);
    // השביל במפלס ההליכה בכל מקום שבו הוא נוגע בפיסול. מחוצה לו הוא יורד אל המדרכה בשיפוע קבוע
    const yr = plan.map((p, i) => iA < 0 ? YG : i < iA ? Math.max(YG, MOD - GR * (S[iA] - S[i])) : i > iZ ? Math.max(YG, MOD - GR * (S[i] - S[iZ])) : MOD);
    const path = plan.map((p, i) => { let s = 0, c = 0; for (let j = Math.max(0, i - 4); j <= Math.min(NP - 1, i + 4); j++) { s += yr[j]; c++; } return V3(p.x, s / c + 0.01, p.z); });
    let slope = 0; path.forEach((p, i) => i && (slope = Math.max(slope, Math.abs(p.y - path[i - 1].y) / (S[i] - S[i - 1]))));
    const nrm = i => { const a = path[Math.max(i - 1, 0)], b = path[Math.min(i + 1, NP - 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1; return [-(b.z - a.z) / l, (b.x - a.x) / l]; };
    const off = (i, d, dy = 0) => { const n = nrm(i); return V3(path[i].x + n[0] * d, path[i].y + dy, path[i].z + n[1] * d); };
    const rdist = p => Math.hypot(p.x - c0.x, p.z - c0.y) - R0;
    // גשר: כל קטע של השביל שמתחתיו מים. סוללה: כל השאר
    const wet = path.map(p => inPoly(basinIn, p.x, p.z) && rdist(p) > 1.25 && !inDeck(p.x, p.z, -0.2));
    const runs = f => { const r = []; let a = -1; for (let i = 0; i <= NP; i++) { const v = i < NP && f(i); if (v && a < 0) a = i; if (!v && a >= 0) { if (i - a > 1) r.push([a, i - 1]); a = -1; } } return r; };
    groups.shefech.add(ribbon(path, () => 2, 0.14, wood));
    runs(i => !wet[i] && !inDeck(path[i].x, path[i].z, -0.3)).forEach(([a, b]) => { a = Math.max(0, a - 1); b = Math.min(NP - 1, b + 1); const seg = path.slice(a, b + 1).map(p => V3(p.x, p.y - 0.14, p.z)); groups.dune.add(ribbon(seg, () => 2, i => seg[i].y, kurkar2)); });
    let bridgeLen = 0; const bridges = runs(i => wet[i]);
    bridges.forEach(([a, b]) => { bridgeLen += S[b] - S[a];
      // שתי קורות פלדה לאורך הגשר, ומתחתן עמודי בטון במים, כל 2.5 מ' בערך. כך הגשר נקרא כגשר, ולא כשביל שצף
      [-0.93, 0.93].forEach(d => { const g = []; for (let i = a; i <= b; i++) g.push(off(i, d, 0.02)); groups.shefech.add(ribbon(g, () => 0.14, 0.42, corten)); });
      const n = Math.max(1, Math.round((S[b] - S[a]) / 2.5)); for (let j = 0; j < n; j++) { const s = S[a] + (S[b] - S[a]) * (j + 0.5) / n, i = S.findIndex(v => v >= s), q = nrm(i), h = path[i].y - 0.4;
        const pr = new THREE.Mesh(new THREE.BoxGeometry(1.7, h, 0.3), concrete); pr.position.set(path[i].x, h / 2, path[i].z); pr.rotation.y = -Math.atan2(q[1], q[0]); pr.castShadow = true; groups.shefech.add(pr); } });
    // מעקות ברזל בגובה 1.05 מ': בכל צד שבו יש מים או הפרש גובה. מול מדרגות הישיבה ובבמת העיר השביל פתוח
    const surf = (x, z) => Math.max(heightAt(x, z), inDeck(x, z) ? MOD : 0);
    [-1, 1].forEach(sd => { const need = i => { const q = off(i, sd * 1.2); if (inDeck(q.x, q.z, 0.1)) return false; const s = surf(q.x, q.z); return s < 0.1 && (inPoly(basinIn, q.x, q.z) || path[i].y > 0.22); };
      runs(need).forEach(([a, b]) => { if (S[b] - S[a] < 1) return; const e = []; for (let i = a; i <= b; i++) e.push(off(i, sd * 0.93));
        [RAIL, 0.55].forEach(h => groups.shefech.add(ribbon(e.map(p => V3(p.x, p.y + h, p.z)), () => 0.05, 0.05, iron)));
        const n = Math.max(1, Math.round((S[b] - S[a]) / 1.5)); for (let j = 0; j <= n; j++) { const s = S[a] + (S[b] - S[a]) * j / n, i = Math.min(b, S.findIndex(v => v >= s)), p = e[i - a];
          const po = new THREE.Mesh(new THREE.BoxGeometry(0.05, RAIL, 0.05), iron); po.position.set(p.x, p.y + RAIL / 2, p.z); groups.shefech.add(po); } }); });

    // 5ב. מדרגות הליכה: בגב הדיונה מדרגות הישיבה מתכנסות לגרם ישר אחד, רום 15 ושלח 30, ברוחב 1.5 מ'
    const blockAt = (d0, d1, half, yTop) => { const o = new THREE.Mesh(new THREE.BoxGeometry(d1 - d0, yTop, half * 2), kurkar2), d = (d0 + d1) / 2; o.position.set(c0.x - ux * d, yTop / 2, c0.y - uz * d); o.rotation.y = -Math.atan2(-uz, -ux); o.castShadow = o.receiveShadow = true; groups.dune.add(o); };
    for (let i = 1; i < L; i++) { const d = R0 - 0.9 * i, yl = lev(i - 1).y; blockAt(d - 0.25, d + 0.3, 0.75, yl + 0.3); blockAt(d - 0.25, d + 0.6, 0.75, yl + 0.15); }

    // 5ג. חומת האגן: קו אחד. הגובה שלה יורד ברצף אחד, מהשיא מול הצומת (שם מוטבע שם העיר) ועד גובה ישיבה.
    // הגובה נקבע ב-24 נקודות לאורך ההיקף, וביניהן מעבר חלק. כל נקודה ניתנת לגרירה במצב עריכה
    const rimC = inset(basin, 0.2), cs = [0];
    for (let k = 1; k <= NB; k++) cs.push(cs[k - 1] + basin[k % NB].distanceTo(basin[k - 1]));
    const PER = cs[NB], dS = (k, k0) => { const d = Math.abs(cs[k] - cs[k0]); return Math.min(d, PER - d); };
    let kS = 0; basin.forEach((p, k) => { if (Math.hypot(p.x - D.sign[0], p.y - D.sign[1]) < Math.hypot(basin[kS].x - D.sign[0], basin[kS].y - D.sign[1])) kS = k; });
    if (!D.wall) { D.wf = cs[kS] / PER; D.wall = []; for (let j = 0; j < NW; j++) { const d = Math.min(j, NW - j) * PER / NW; D.wall.push(+(MOD + (d < 10 ? 2 * MOD * (0.5 + 0.5 * Math.cos(Math.PI * d / 10)) : 0)).toFixed(2)); } }
    const wallAt = f => { const u = (((f - D.wf) % 1) + 1) % 1 * NW, j = Math.floor(u) % NW, t = u - Math.floor(u), s = 0.5 - 0.5 * Math.cos(Math.PI * t); return D.wall[j] * (1 - s) + D.wall[(j + 1) % NW] * s; };
    let w0 = 9, w1 = 0;
    const rimH = k => { let h = wallAt(cs[k] / PER), dm = 1e9, yp = 0; w0 = Math.min(w0, h); w1 = Math.max(w1, h);
      // במקום שבו השביל חוצה את החומה או רוכב עליה, החומה יורדת ברכות אל מתחת לשביל
      for (let i = 0; i < NP; i += 2) { const p = path[i], q = Math.hypot(p.x - rimC[k].x, p.z - rimC[k].y); if (q < dm) { dm = q; yp = Math.max(0.05, p.y - 0.03); } }
      if (yp < h) { const t = Math.max(0, Math.min(1, (dm - 1.3) / 3)); h = yp + (h - yp) * t * t * (3 - 2 * t); } return h; };
    const rimP = []; for (let k = 0; k <= NB; k++) { const q = rimC[k % NB]; rimP.push(V3(q.x, rimH(k % NB), q.y)); }
    groups.dune.add(ribbon(rimP, () => 0.4, i => rimP[i].y, kurkar));
    { // שם העיר מוטבע בחומה, בצד שפונה אל הצומת. לידו, בקטן, ארבעת הדימויים
      const out = inset(basin, -0.02), ks = []; for (let d = -11; d <= 11; d++) ks.push(((kS + d) % NB + NB) % NB);
      const arc = ks.map((k, i) => i ? 0 : 0); for (let i = 1; i < ks.length; i++) arc[i] = arc[i - 1] + out[ks[i]].distanceTo(out[ks[i - 1]]);
      const Ls = arc[arc.length - 1], a0 = out[ks[0]], a1 = out[ks[ks.length - 1]];
      // כיוון הקריאה: מבחוץ, מימין לשמאל
      const mid = out[kS], cx = basin.reduce((s, p) => s + p.x, 0) / NB, cz = basin.reduce((s, p) => s + p.y, 0) / NB;
      const flip = ((a1.x - a0.x) * (mid.y - cz) - (a1.y - a0.y) * (mid.x - cx)) < 0, pos = [], uv = [], idx = [];
      ks.forEach((k, i) => { const u = arc[i] / Ls, hk = Math.min(1.0, Math.max(0.45, rimP[k].y - 0.12)); pos.push(out[k].x, hk - 0.5, out[k].y, out[k].x, hk, out[k].y); uv.push(flip ? 1 - u : u, 0, flip ? 1 - u : u, 1); if (i) { const o = (i - 1) * 2; idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      const nc = document.createElement('canvas'); nc.width = 2048; nc.height = Math.round(2048 * 0.5 / Ls); const nx = nc.getContext('2d'), H = nc.height, my = H * 0.54;
      nx.textBaseline = 'middle'; nx.textAlign = 'center'; nx.direction = 'rtl';
      const emb = (t, x, font, sp) => { nx.font = font; try { nx.letterSpacing = sp; } catch (e) {} nx.fillStyle = '#f6ecd2'; nx.fillText(t, x + 2, my + 2); nx.fillStyle = '#6f5f43'; nx.fillText(t, x, my); };
      emb('אשדוד', 2048 * 0.66, `bold ${Math.round(H * 0.8)}px Heebo, Arial, sans-serif`, '24px');
      emb('ים  ·  דיונה  ·  נחל  ·  שפך', 2048 * 0.27, `${Math.round(H * 0.42)}px Heebo, Arial, sans-serif`, '6px');
      const nt = new THREE.CanvasTexture(nc); nt.colorSpace = THREE.SRGBColorSpace; nt.anisotropy = 8;
      const sm = new THREE.MeshBasicMaterial({ map: nt, transparent: true, side: THREE.DoubleSide }); sm.userData.own = 1; groups.dune.add(new THREE.Mesh(g, sm)); }

    // 6. נחל: מעיין ליד הפסגה, ערוץ בקו S אחד שיורד במדרגות ומתרחב כשהוא פוגש את האגן
    const kq = R0 / 5.8, st = new THREE.CatmullRomCurve3([[0.5, 0.87], [0.71, 2.13], [2.19, 2.89], [2.2, 4.51], [3.0, 5.2], [3.39, 5.67]].map(p => V3(c0.x + p[0] * kq, 0, c0.y + p[1] * kq))).getPoints(140);
    st.forEach(p => (p.y = Math.max(heightAt(p.x, p.z), 0.3) + 0.04));
    groups.nahal.add(ribbon(st, t => 0.45 + 1.5 * t * t, 0.1, streamM));
    const grass = (x, z) => { const o = new THREE.Mesh(tuft, rnd() < 0.55 ? gA : gB), q = 0.6 + rnd() * 0.6; o.scale.set(q, q * 0.75, q); o.position.set(x, Math.max(heightAt(x, z), 0) + 0.1, z); o.castShadow = true; groups.nahal.add(o); };
    st.forEach((p, i) => { if (i % 12 === 6) { grass(p.x + 0.6 + rnd() * 0.5, p.z - 0.5 - rnd() * 0.4); grass(p.x - 0.7 - rnd() * 0.5, p.z + 0.5 + rnd() * 0.5); } });
    const palm = (x, z, h) => { const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, h, 8), trunkM); tr.position.set(x, h / 2, z); tr.rotation.z = (rnd() - 0.5) * 0.12; tr.castShadow = true; groups.nahal.add(tr);
      for (let k = 0; k < 9; k++) { const g = new THREE.ConeGeometry(0.3, 2.8, 4); g.translate(0, 1.4, 0); const f = new THREE.Mesh(g, leafM); f.position.set(x, h, z); f.rotation.set(0, k / 9 * Math.PI * 2, 0); f.rotateZ(1.0 + rnd() * 0.4); f.castShadow = true; groups.nahal.add(f); } };
    palm(-16.4, 2.4, 8.5); palm(-17.3, 0.7, 7); palm(-16, -0.8, 9.5);

    // אמות מידה שתלויות בצורה: אדם על הגשר ואדם יושב
    const man = (x, y, z) => { [[0.13, 0.11, 0.85, 0.425], [0.2, 0.15, 0.6, 1.15]].forEach(([a1, b1, h1, y1]) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(a1, b1, h1, 10), ink); o.position.set(x, y + y1, z); o.castShadow = true; refDyn.add(o); }); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), ink); hd.position.set(x, y + 1.575, z); refDyn.add(hd); };
    if (bridges.length) { const bb = bridges.reduce((a, b) => S[b[1]] - S[b[0]] > S[a[1]] - S[a[0]] ? b : a), p = path[(bb[0] + bb[1]) >> 1]; man(p.x, p.y, p.z); }
    { const v = lev(2), th = UA - 0.5, g0 = new THREE.Group(); g0.position.set(v.c.x + v.r * Math.cos(th), v.y, v.c.y + v.r * Math.sin(th)); g0.rotation.y = -th; refDyn.add(g0);
      const bit = (geo, x, y) => { const o = new THREE.Mesh(geo, ink); o.position.set(x, y, 0); o.castShadow = true; g0.add(o); };
      bit(new THREE.CylinderGeometry(0.2, 0.17, 0.55, 10), -0.2, 0.33); bit(new THREE.SphereGeometry(0.125, 12, 10), -0.2, 0.76); bit(new THREE.BoxGeometry(0.5, 0.14, 0.34), 0.03, 0.07); bit(new THREE.BoxGeometry(0.13, 0.45, 0.32), 0.22, -0.225); }

    const xs = basin.map(p => p.x), zs = basin.map(p => p.y);
    M = { bl: Math.max(...xs) - Math.min(...xs), bw: Math.max(...zs) - Math.min(...zs), w0, w1, tall: Math.max(...D.TW.map(t => t[3])), len: S[NP - 1], bridge: bridgeLen, slope };
    B = { rimC, cs, PER, NB, kS, path, S, top };
    applyAdj(); handles();
  }

  // ---------- עריכה על המודל: ידיות גרירה, שדות מספריים לדיוק, ביטול, ושמירה בענן ----------
  const E = { on: false, tool: 'path', sel: null, drag: null, undo: [] };
  const TOOLS = [['path', 'שביל'], ['wall', 'חומה'], ['tw', 'מגדלים'], ['form', 'אגן ובמות']];
  const hGeo = new THREE.SphereGeometry(0.32, 14, 10); hGeo.userData.keep = 1;
  const hMat = c => new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true, opacity: 0.95 });
  const HM = { path: hMat(0xf2b600), wall: hMat(0xd4372c), tw: hMat(0x1d1d1d), form: hMat(0x1f6fb2), sel: hMat(0xffffff) };
  const lineM = new THREE.LineBasicMaterial({ color: 0xf2b600, depthTest: false });
  // כל ידית: מזהה, מיקום, כיוון גרירה (h במישור, v בגובה), שם, שדות מספריים, ופעולת עדכון
  function handleList() {
    const H = [], r2 = v => Math.round(v * 100) / 100, cl = (v, a, b) => Math.min(b, Math.max(a, v));
    if (E.tool === 'path') D.PC.forEach((p, i) => H.push({ id: 'p' + i, pos: [p[0], 1.0, p[1]], mode: 'h', name: i === 0 ? 'תחילת השביל: לכוון אל הרחוב' : i === D.PC.length - 1 ? 'סוף השביל: לכוון אל הרחוב' : `נקודת שביל ${i + 1}`,
      f: [['x', p[0]], ['z', p[1]]], set: q => { p[0] = r2(q.x); p[1] = r2(q.z); }, i }));
    if (E.tool === 'wall' && B.rimC) D.wall.forEach((h, j) => { const f = ((D.wf + j / NW) % 1) * B.PER; let k = 0; while (k < B.NB - 1 && B.cs[k + 1] < f) k++; const c = B.rimC[k];
      H.push({ id: 'w' + j, pos: [c.x, h, c.y], mode: 'v', name: j === 0 ? 'גובה החומה בשיא, מול הצומת' : `גובה החומה, נקודה ${j + 1}`, f: [['גובה', h]], set: q => { D.wall[j] = r2(cl(q.y, 0.15, 3)); } }); });
    if (E.tool === 'tw') D.TW.forEach((t, k) => {
      H.push({ id: 't' + k, pos: [t[0], MOD + t[3], t[1]], mode: 'v', name: `מבנה ${k + 1}: גובה`, f: [['גובה', t[3]], ['צלע', t[2]], ['x', t[0]], ['z', t[1]]], set: q => { if (q.y != null) t[3] = r2(cl(q.y - MOD, 0.45, 25)); if (q.a != null) t[2] = r2(cl(q.a, 0.5, 4)); if (q.x != null && q.z != null && q.y == null) { t[0] = r2(q.x); t[1] = r2(q.z); } }, k });
      H.push({ id: 'b' + k, pos: [t[0], 0.9, t[1]], mode: 'h', name: `מבנה ${k + 1}: מיקום`, f: [['x', t[0]], ['z', t[1]], ['צלע', t[2]], ['גובה', t[3]]], set: q => { if (q.x != null) t[0] = r2(q.x); if (q.z != null) t[1] = r2(q.z); if (q.a != null) t[2] = r2(cl(q.a, 0.5, 4)); if (q.hh != null) t[3] = r2(cl(q.hh, 0.45, 25)); }, k }); });
    if (E.tool === 'form') {
      const du = D.dune, de = D.deck;
      H.push({ id: 'dc', pos: [du.x, 4.2, du.z], mode: 'h', name: 'הדיונה: מיקום', f: [['x', du.x], ['z', du.z], ['רדיוס', du.r]], set: q => { if (q.x != null) du.x = r2(q.x); if (q.z != null) du.z = r2(q.z); if (q.r != null) du.r = r2(cl(q.r, 4.6, 9)); } });
      H.push({ id: 'dr', pos: [du.x + du.r, 0.7, du.z], mode: 'h', name: 'הדיונה: רדיוס', f: [['רדיוס', du.r]], set: q => { du.r = r2(cl(q.r != null ? q.r : Math.hypot(q.x - du.x, q.z - du.z), 4.6, 9)); } });
      H.push({ id: 'kc', pos: [de.x, 1.0, de.z], mode: 'h', name: 'במת העיר: מיקום', f: [['x', de.x], ['z', de.z], ['רדיוס', de.r]], set: q => { if (q.x != null) de.x = r2(q.x); if (q.z != null) de.z = r2(q.z); if (q.r != null) de.r = r2(cl(q.r, 1.5, 8)); } });
      H.push({ id: 'kr', pos: [de.x + de.r, 0.7, de.z], mode: 'h', name: 'במת העיר: רדיוס', f: [['רדיוס', de.r]], set: q => { de.r = r2(cl(q.r != null ? q.r : Math.hypot(q.x - de.x, q.z - de.z), 1.5, 8)); } });
      H.push({ id: 'sg', pos: [D.sign[0], 1.9, D.sign[1]], mode: 'h', name: 'מיקום שם העיר על החומה', f: [['x', D.sign[0]], ['z', D.sign[1]]], set: q => { if (q.x != null) D.sign[0] = r2(q.x); if (q.z != null) D.sign[1] = r2(q.z); } });
      D.basin.forEach((p, i) => H.push({ id: 'a' + i, pos: [p[0], 0.5, p[1]], mode: 'h', name: `קו האגן, נקודה ${i + 1}`, f: [['x', p[0]], ['z', p[1]]], set: q => { if (q.x != null) p[0] = r2(q.x); if (q.z != null) p[1] = r2(q.z); } }));
    }
    return H;
  }
  let HL = [];
  function handles() {
    clear(hg); HL = E.on ? handleList() : [];
    HL.forEach(h => { const o = new THREE.Mesh(hGeo, h.id === E.sel ? HM.sel : HM[E.tool]); o.position.set(...h.pos); o.renderOrder = 20; o.userData.h = h; if (h.id === E.sel) o.scale.setScalar(1.35); hg.add(o); });
    if (E.on && E.tool === 'path') { const g = new THREE.BufferGeometry().setFromPoints(B.path.map(p => V3(p.x, p.y + 0.5, p.z))); const l = new THREE.Line(g, lineM); l.renderOrder = 19; hg.add(l); }
    panel();
  }
  const ep = document.createElement('div'); ep.className = 'three-edit'; host.appendChild(ep);
  let saveT = 0; const commit = () => { clearTimeout(saveT); saveT = setTimeout(() => onDesign && onDesign(cp(D)), 500); };
  const snap = () => { E.undo.push(JSON.stringify(D)); if (E.undo.length > 60) E.undo.shift(); };
  function panel() {
    ep.style.display = E.on ? 'block' : 'none'; if (dimBox) dimBox.style.display = E.on ? 'none' : 'block'; if (!E.on || E.drag) { if (E.drag) fields(); return; }
    const h = HL.find(x => x.id === E.sel);
    ep.innerHTML = `<b>עריכה על המודל</b><div class="te-tools">${TOOLS.map(t => `<button data-t="${t[0]}" class="${t[0] === E.tool ? 'on' : ''}">${t[1]}</button>`).join('')}</div>`
      + (h ? `<div class="te-name">${h.name}</div><div class="te-f">${h.f.map((f, i) => `<label>${f[0]}<input type="number" step="0.05" data-i="${i}" value="${f[1]}"> מ'</label>`).join('')}</div>` : `<div class="te-name te-hint">גוררים ידית על המודל, או לוחצים עליה ומקלידים מידה מדויקת.</div>`)
      + `<div class="te-act">${E.tool === 'path' && h ? '<button data-a="add">הוספת נקודה</button><button data-a="del">מחיקת נקודה</button>' : ''}${E.tool === 'tw' ? '<button data-a="addT">הוספת מבנה</button>' + (h ? '<button data-a="delT">מחיקת מבנה</button>' : '') : ''}<button data-a="undo"${E.undo.length ? '' : ' disabled'}>ביטול</button><button data-a="reset">חזרה לתכנון המקורי</button></div><div class="te-note">כל שינוי נשמר בענן. המידות הן הערכה עד אישור יועץ.</div>`;
    ep.querySelectorAll('[data-t]').forEach(b => (b.onclick = () => { E.tool = b.dataset.t; E.sel = null; handles(); }));
    ep.querySelectorAll('input').forEach(inp => (inp.onchange = () => { const hh = HL.find(x => x.id === E.sel); if (!hh || isNaN(+inp.value)) return; snap(); const n = hh.f[+inp.dataset.i][0], v = +inp.value;
      hh.set(n === 'x' ? { x: v, z: hh.f.find(f => f[0] === 'z')[1] } : n === 'z' ? { x: hh.f.find(f => f[0] === 'x')[1], z: v } : n === 'רדיוס' ? { r: v } : n === 'צלע' ? { a: v } : hh.mode === 'v' ? { y: hh.id[0] === 't' ? v + MOD : v } : { hh: v }); build(); commit(); }));
    ep.querySelectorAll('[data-a]').forEach(b => (b.onclick = () => { const a = b.dataset.a;
      if (a === 'undo') { const s = E.undo.pop(); if (s) D = JSON.parse(s); }
      else if (a === 'reset') { if (!confirm('לחזור לתכנון המקורי? השינויים שלך יימחקו.')) return; snap(); D = DEF(); E.sel = null; }
      else { snap();
        if (a === 'add') { const i = h.i, j = Math.min(i + 1, D.PC.length - 1), p = D.PC[i], q = D.PC[j]; i === j ? D.PC.push([p[0] + 2, p[1]]) : D.PC.splice(j, 0, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]); E.sel = 'p' + (i === j ? i + 1 : j); }
        if (a === 'del' && D.PC.length > 4) { D.PC.splice(h.i, 1); E.sel = null; }
        if (a === 'addT') { D.TW.push([D.deck.x, D.deck.z - D.deck.r - 1.5, 1.3, 2]); E.sel = 'b' + (D.TW.length - 1); }
        if (a === 'delT' && D.TW.length > 1) { D.TW.splice(h.k, 1); E.sel = null; } }
      build(); commit(); }));
  }
  const fields = () => { const h = HL.find(x => x.id === E.sel); if (h) ep.querySelectorAll('input').forEach(inp => { const f = h.f[+inp.dataset.i]; if (f) inp.value = f[1]; }); };
  // גרירה: קרן מהעכבר אל מישור אופקי (הזזה) או אל מישור אנכי שפונה למצלמה (גובה), במערכת הצירים של הפיסול
  const ray = new THREE.Raycaster(), mp = new THREE.Vector2(), pl = new THREE.Plane(), hit = new THREE.Vector3();
  const aim = e => { const r = renderer.domElement.getBoundingClientRect(); mp.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mp, cam); };
  let raf = 0;
  renderer.domElement.addEventListener('pointerdown', e => { if (!E.on) return; aim(e); const x = ray.intersectObjects(hg.children.filter(o => o.userData.h))[0]; if (!x) return;
    const h = x.object.userData.h, w = x.object.getWorldPosition(new THREE.Vector3()); ctl.enabled = false; snap(); E.sel = h.id; handles(); E.drag = { id: h.id, mode: h.mode, w };
    if (h.mode === 'h') pl.set(V3(0, 1, 0), -w.y); else { const n = cam.getWorldDirection(new THREE.Vector3()); n.y = 0; n.normalize(); pl.setFromNormalAndCoplanarPoint(n, w); }
    renderer.domElement.setPointerCapture(e.pointerId); }, true);
  renderer.domElement.addEventListener('pointermove', e => { if (!E.drag) { if (E.on) { aim(e); renderer.domElement.style.cursor = ray.intersectObjects(hg.children.filter(o => o.userData.h))[0] ? 'grab' : ''; } return; }
    aim(e); if (!ray.ray.intersectPlane(pl, hit)) return; const q = gate.worldToLocal(hit.clone()), h = HL.find(x => x.id === E.drag.id); if (!h) return;
    h.set(E.drag.mode === 'h' ? { x: q.x, z: q.z } : { y: q.y }); if (!raf) raf = requestAnimationFrame(() => { raf = 0; build(); }); });
  const drop = () => { if (!E.drag) return; E.drag = null; ctl.enabled = true; build(); commit(); };
  renderer.domElement.addEventListener('pointerup', drop); renderer.domElement.addEventListener('pointercancel', drop);
  build();

  // ---------- אמות מידה: אדם 1.7 מ', רכב ועמוד תאורה. לא חלק מהתכנון, ולא משתנות עם מחוון הגודל ----------
  const label = (text, x, y, z) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96; const q = c.getContext('2d');
    q.font = 'bold 44px Heebo, Arial, sans-serif'; const w = q.measureText(text).width + 36;
    q.fillStyle = 'rgba(255,255,255,.92)'; q.fillRect(256 - w / 2, 14, w, 68);
    q.fillStyle = '#1d1d1d'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.direction = 'rtl'; q.fillText(text, 256, 50);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false })); sp.scale.set(4.2, 0.79, 1); sp.position.set(x, y, z); sp.renderOrder = 9; ref.add(sp);
  };
  const part = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; ref.add(o); return o; };
  const person = (x, z) => {            // גובה כולל 1.70 מ'
    part(new THREE.CylinderGeometry(0.13, 0.11, 0.85, 10), ink, x, 0.425, z);
    part(new THREE.CylinderGeometry(0.2, 0.15, 0.6, 10), ink, x, 1.15, z);
    part(new THREE.SphereGeometry(0.125, 12, 10), ink, x, 1.575, z);
  };
  person(0.5, 10.2); person(1.3, 10.5);
  label("אדם 1.70 מ'", 0.9, 2.5, 10.3);
  // רכב פרטי 4.4 מ'
  part(new THREE.BoxGeometry(4.4, 0.75, 1.8), white, -4, 0.6, 14.5);
  part(new THREE.BoxGeometry(2.3, 0.6, 1.6), mat(0x2b2f33), -4.2, 1.25, 14.5);
  [-1.4, 1.4].forEach(dx => [-0.9, 0.9].forEach(dz => { const w = part(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 14), ink, -4 + dx, 0.32, 14.5 + dz); w.rotation.x = Math.PI / 2; }));
  label("רכב 4.4 מ'", -4, 2.4, 14.5);
  // עמוד תאורה 8 מ'
  part(new THREE.CylinderGeometry(0.07, 0.1, 8, 8), mat(0x8a8f94, { metalness: 0.6 }), 15.5, 4, 9);
  part(new THREE.BoxGeometry(1.4, 0.08, 0.14), mat(0x8a8f94, { metalness: 0.6 }), 14.9, 8, 9);
  label("עמוד תאורה 8 מ'", 15.5, 8.8, 9);
  // סרגל קנה מידה בצד הפיסול: 10 מ' על הקרקע ו-5 מ' לגובה, משבצת לכל מטר
  for (let i = 0; i < 10; i++) part(new THREE.BoxGeometry(0.35, 0.06, 1), i % 2 ? white : ink, -20, 0.04, -4.5 + i);
  for (let i = 0; i < 5; i++) part(new THREE.BoxGeometry(0.22, 1, 0.22), i % 2 ? white : ink, -20, 0.5 + i, -5.2);
  label("סרגל 10 מ'", -20, 1.1, 1); label("5 מ' לגובה", -20, 5.7, -5.2);

  // ---------- כפתורים ----------
  const ui = document.getElementById('threeUi');
  ELEMENTS.forEach(e => {
    const b = document.createElement('button');
    b.innerHTML = `<i style="--c:${e.c}"></i>${e.n} · ${e.e.split(' · ')[0]}`;
    b.onclick = () => { groups[e.k].visible = !groups[e.k].visible; b.classList.toggle('off', !groups[e.k].visible); };
    ui.appendChild(b);
  });
  const view = (label, pos, tgt) => { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { ctl.autoRotate = false; cam.position.set(...pos); ctl.target.set(...tgt); }; ui.appendChild(b); };
  const rb = document.createElement('button'); rb.innerHTML = `<i style="--c:#1d1d1d"></i>קנה מידה · אדם 1.70 מ'`;
  rb.onclick = () => { ref.visible = !ref.visible; rb.classList.toggle('off', !ref.visible); }; ui.appendChild(rb);
  const eb = document.createElement('button'); eb.innerHTML = '<b>עריכה על המודל</b>';
  eb.onclick = () => { E.on = !E.on; E.sel = null; ctl.autoRotate = false; eb.classList.toggle('on', E.on); handles(); }; ui.appendChild(eb);
  // ---------- הורדה לסקצ'אפ: המודל כפי שהוא עכשיו, במטרים, בלי אמות המידה ובלי ידיות העריכה ----------
  // כל אלמנט וכל חומר הם גוף נפרד עם צבע. חלונות המגדלים ושם העיר הם ציור על החומר, ולכן אינם בקובץ
  const NAMES = { sea: 'Water', nahal: 'Stream_Plants', shefech: 'Towers_Path', dune: 'Dune_Wall' };
  function solids() {
    const out = new Map(), k = A.scale / 100, v = new THREE.Vector3(), inv = new THREE.Matrix4();
    gate.updateMatrixWorld(true); inv.copy(gate.matrixWorld).invert();
    Object.entries(groups).forEach(([key, grp]) => grp.traverse(o => { if (!o.isMesh) return;
      const g = o.geometry, P = g.attributes.position, I = g.index, n = I ? I.count : P.count, m4 = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
      const parts = Array.isArray(o.material) ? g.groups : [{ start: 0, count: n, materialIndex: 0 }];
      parts.forEach(pt => { const m = Array.isArray(o.material) ? o.material[pt.materialIndex] : o.material; if (!m || m.isMeshBasicMaterial) return;
        const col = (m.map ? '9c4a1f' : m.color.getHexString()), id = (NAMES[key] || key) + '_' + col;
        if (!out.has(id)) out.set(id, { id, col, tri: [] }); const T = out.get(id).tri;
        for (let i = pt.start; i < Math.min(n, pt.start + pt.count); i++) { v.fromBufferAttribute(P, I ? I.getX(i) : i).applyMatrix4(m4); T.push(v.x * k, v.y * k, v.z * k); } }); }));
    return [...out.values()];
  }
  const dl = (data, name, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const toDAE = () => { const S = solids(), f = x => +x.toFixed(4), rgb = c => [0, 2, 4].map(i => (parseInt(c.substr(i, 2), 16) / 255).toFixed(3)).join(' ');
    return `<?xml version="1.0" encoding="utf-8"?>\n<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1">\n<asset><contributor><authoring_tool>AdHalom</authoring_tool></contributor><created>${new Date().toISOString()}</created><modified>${new Date().toISOString()}</modified><unit name="meter" meter="1"/><up_axis>Y_UP</up_axis></asset>\n`
      + `<library_effects>${S.map(s => `<effect id="fx_${s.id}"><profile_COMMON><technique sid="c"><lambert><diffuse><color>${rgb(s.col)} 1</color></diffuse></lambert></technique></profile_COMMON></effect>`).join('')}</library_effects>\n`
      + `<library_materials>${S.map(s => `<material id="m_${s.id}" name="${s.id}"><instance_effect url="#fx_${s.id}"/></material>`).join('')}</library_materials>\n`
      + `<library_geometries>${S.map(s => { const n = s.tri.length / 3; return `<geometry id="g_${s.id}" name="${s.id}"><mesh><source id="p_${s.id}"><float_array id="a_${s.id}" count="${n * 3}">${s.tri.map(f).join(' ')}</float_array><technique_common><accessor source="#a_${s.id}" count="${n}" stride="3"><param name="X" type="float"/><param name="Y" type="float"/><param name="Z" type="float"/></accessor></technique_common></source><vertices id="v_${s.id}"><input semantic="POSITION" source="#p_${s.id}"/></vertices><triangles material="mat" count="${n / 3}"><input semantic="VERTEX" source="#v_${s.id}" offset="0"/><p>${Array.from({ length: n }, (_, i) => i).join(' ')}</p></triangles></mesh></geometry>`; }).join('\n')}</library_geometries>\n`
      + `<library_visual_scenes><visual_scene id="scene" name="AdHalom">${S.map(s => `<node id="n_${s.id}" name="${s.id}"><instance_geometry url="#g_${s.id}"><bind_material><technique_common><instance_material symbol="mat" target="#m_${s.id}"/></technique_common></bind_material></instance_geometry></node>`).join('')}</visual_scene></library_visual_scenes>\n<scene><instance_visual_scene url="#scene"/></scene>\n</COLLADA>\n`; };
  // STL בינארי, במטרים, כשציר Z כלפי מעלה כמו בסקצ'אפ
  const toSTL = () => { const T = [].concat(...solids().map(s => s.tri)), n = T.length / 9, buf = new ArrayBuffer(84 + n * 50), d = new DataView(buf); d.setUint32(80, n, true);
    for (let t = 0, o = 84; t < n; t++, o += 50) { const q = []; for (let j = 0; j < 3; j++) q.push([T[t * 9 + j * 3], -T[t * 9 + j * 3 + 2], T[t * 9 + j * 3 + 1]]);
      const u = q[1].map((c, i) => c - q[0][i]), w = q[2].map((c, i) => c - q[0][i]), nn = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...nn) || 1;
      nn.forEach((c, i) => d.setFloat32(o + i * 4, c / l, true)); q.forEach((p, j) => p.forEach((c, i) => d.setFloat32(o + 12 + j * 12 + i * 4, c, true))); }
    return buf; };
  const exp = { toDAE, toSTL };
  const d1 = document.createElement('button'); d1.innerHTML = "<b>הורדה לסקצ'אפ</b> · DAE"; d1.title = "סקצ'אפ במחשב: File, Import, ובוחרים COLLADA (dae)";
  d1.onclick = () => dl(toDAE(), 'AdHalom-model.dae', 'model/vnd.collada+xml'); ui.appendChild(d1);
  const d2 = document.createElement('button'); d2.textContent = 'הורדה · STL'; d2.title = "לסקצ'אפ בדפדפן ולהדפסה. ביבוא בוחרים יחידות: מטרים";
  d2.onclick = () => dl(toSTL(), 'AdHalom-model.stl', 'model/stl'); ui.appendChild(d2);
  const rot = document.createElement('button'); rot.textContent = 'סיבוב אוטומטי';
  rot.onclick = () => (ctl.autoRotate = !ctl.autoRotate); ui.appendChild(rot);
  view('מבט נהג מהצומת', [20, 1.6, 26], [0, 3, 0]);
  view('גובה עיני אדם, ליד השער', [4, 1.6, 24], [1, 3.2, 0]);
  view('מבט על: הפינה בצומת', [0, 85, 1], [0, 0, 0]);

  const sync = [];
  const slider = (label, key, min, max, unit) => {
    const w = document.createElement('label'); w.className = 'three-adj';
    const t = document.createElement('span'), r = document.createElement('input');
    r.type = 'range'; r.min = min; r.max = max; r.value = A[key];
    const show = () => (t.textContent = `${label}: ${A[key]}${unit}`); show();
    sync.push(() => { r.value = A[key]; show(); });
    r.oninput = () => { ctl.autoRotate = false; A[key] = +r.value; show(); applyAdj(); };
    r.onchange = () => onAdj && onAdj({ rot: A.rot, scale: A.scale });
    w.append(t, r); ui.appendChild(w);
  };
  slider('סיבוב הציר', 'rot', -180, 180, '°');
  slider('גודל', 'scale', 50, 200, '%');
  dimBox = document.createElement('div'); dimBox.className = 'three-dim'; host.appendChild(dimBox); applyAdj();

  addEventListener('resize', () => { cam.aspect = W() / Hh(); cam.updateProjectionMatrix(); renderer.setSize(W(), Hh()); });
  const hw = new THREE.Vector3();
  (function loop() { requestAnimationFrame(loop); ctl.update();
    // הידיות נשארות בגודל קריא בכל מרחק צפייה
    if (E.on) hg.children.forEach(o => { if (o.userData.h) o.scale.setScalar(Math.min(3.2, Math.max(0.7, cam.position.distanceTo(o.getWorldPosition(hw)) / 42)) * (o.userData.h.id === E.sel ? 1.35 : 1) / gate.scale.x); }); renderer.render(scene, cam); })();
  const setAdj = a => { if (!a) return; Object.assign(A, a); sync.forEach(f => f()); applyAdj(); };
  // מיקום הידיות על המסך, לבדיקות אוטומטיות
  const handlePx = () => hg.children.filter(o => o.userData.h).map(o => { const v = o.getWorldPosition(new THREE.Vector3()).project(cam), r = renderer.domElement.getBoundingClientRect(); return [o.userData.h.id, r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; });
  return { setSite, setAdj, handlePx, exp };
}
