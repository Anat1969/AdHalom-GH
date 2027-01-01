// מודל תלת־ממד סכמטי של שער עד הלום: שתי רחבות עגולות בפינת שדרות מנחם בגין ומשה סנה.
// הקרקע היא תצלום אוויר שממורכז על נקודת הדקירה (site-location). להמחשה, לא תכנון.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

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

  // ---------- השער: פיסול נופי אורגני, במטרים. דגם ההדפסה: 1:100 בגודל 100% ----------
  // הרעיון, בשלושה כללים: מודול אחד (45 ס"מ: מדרגת ישיבה, מפלס ההליכה, בסיס החומה), מפלס אחד לכל ההליכה
  // (שביל, גשר ובמת העיר), וגיאומטריה נקייה: שני מעגלים, כמו שתי הרחבות העגולות שבאתר, וקו אחד שנפרש מהם.
  // האופקי הופך בהדרגה לאנכי: חמישה מבנים נמוכים מדורגים, ואחריהם שלושה מגדלים.
  const gate = new THREE.Group(); scene.add(gate);
  const ref = new THREE.Group(); scene.add(ref);
  const A = { rot: 0, scale: 100, ...(adj || {}) };
  let dimBox = null;
  const applyAdj = () => {
    gate.rotation.y = ref.rotation.y = AXIS + A.rot * Math.PI / 180; gate.scale.setScalar(A.scale / 100);
    const k = A.scale / 100, m = v => (v * k).toFixed(1);
    if (dimBox) dimBox.innerHTML = `<b>מידות בגודל הזה</b><br>אורך האגן: ${m(26.2)} מ'<br>רוחב האגן: ${m(14.2)} מ'<br>פסגת הדיונה: ${m(3.6)} מ'<br>המודול: ${(0.45 * k).toFixed(2)} מ'<br>מפלס ההליכה: ${(0.45 * k).toFixed(2)} מ'<br>חומת האגן: ${(0.45 * k).toFixed(2)} עד ${(1.35 * k).toFixed(2)} מ'<br>המגדל הגבוה: ${m(11.3)} מ'<br>שביל העץ: ${m(PATH_LEN)} מ'<br>שיפוע השביל: עד ${(PATH_SLOPE * 100).toFixed(1)}%<br>דגם ההדפסה: 1:${Math.round(100 / k)}`;
  };
  const groups = {};
  ELEMENTS.forEach(e => { groups[e.k] = new THREE.Group(); gate.add(groups[e.k]); });
  const V2 = (x, z) => new THREE.Vector2(x, z), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const kurkar = mat(0xdcc9a2), kurkar2 = mat(0xcdb888), corten = mat(0x9c4a1f, { roughness: 0.75, metalness: 0.3 });
  const wood = mat(0x9a6f45, { roughness: 0.9 }), iron = mat(0x24262a, { roughness: 0.5, metalness: 0.7 });
  const waterM = mat(0x3f86a3, { roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.92 });
  const streamM = mat(0x6fb3c9, { roughness: 0.1, metalness: 0.3 });
  // משטח אופקי מקו מתאר במישור הקרקע
  const slab = (pts, y0, h, m, hole) => {
    const sh = new THREE.Shape(pts.map(p => V2(p.x, -p.y)));
    if (hole) sh.holes.push(new THREE.Path(hole.map(p => V2(p.x, -p.y))));
    const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }), m);
    o.rotation.x = -Math.PI / 2; o.position.y = y0; o.castShadow = o.receiveShadow = true; return o;
  };
  const closed = (pts, n) => new THREE.CatmullRomCurve3(pts.map(p => V3(p[0], 0, p[1])), true, 'catmullrom', 0.5).getPoints(n).slice(0, n).map(p => V2(p.x, p.z));
  const inset = (pts, d) => { let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p.x * q.y - q.x * p.y; }); const sg = ar > 0 ? 1 : -1;
    return pts.map((p, i) => { const a = pts[(i - 1 + pts.length) % pts.length], b = pts[(i + 1) % pts.length], tx = b.x - a.x, ty = b.y - a.y, l = Math.hypot(tx, ty); return V2(p.x - sg * ty / l * d, p.y + sg * tx / l * d); }); };
  // רצועה עבה לאורך עקומה: שביל, גשר, נחל
  const ribbon = (P, wf, th, m) => {
    const pos = [], idx = [], n = P.length;
    for (let i = 0; i < n; i++) { const a = P[Math.max(i - 1, 0)], b = P[Math.min(i + 1, n - 1)], tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l, nz = tx / l, w = wf(i / (n - 1)) / 2, p = P[i];
      const T = typeof th === 'function' ? th(i) : th;
      pos.push(p.x + nx * w, p.y, p.z + nz * w, p.x - nx * w, p.y, p.z - nz * w, p.x + nx * w, p.y - T, p.z + nz * w, p.x - nx * w, p.y - T, p.z - nz * w);
      if (i) { const o = (i - 1) * 4, q = i * 4; idx.push(o, q, o + 1, o + 1, q, q + 1, o + 2, o + 3, q + 2, o + 3, q + 3, q + 2, o, o + 2, q, o + 2, q + 2, q, o + 1, q + 1, o + 3, o + 3, q + 1, q + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const o = new THREE.Mesh(g, m); m.side = THREE.DoubleSide; o.castShadow = o.receiveShadow = true; return o;
  };

  // 1. ים: אגן מים חופשי, בלי ציר סימטריה
  const basin = closed([[-12.28, 4.05], [-13.59, 1.78], [-14.05, -0.8], [-13.59, -3.38], [-12.28, -5.65], [-10.28, -7.34], [-7.81, -8.24], [-5.19, -8.24], [-2.72, -7.34], [1.0, -6.9], [5, -6.3], [10.5, -6.2], [13.6, -2.2], [13, 3], [9, 5.6], [4, 4.4], [0, 5.8], [-6, 6.6], [-10.6, 5.7]], 180);
  const basinIn = inset(basin, 0.4);
  groups.sea.add(slab(basinIn, 0, 0.3, waterM));

  // 2. דיונה: ארבעה מעגלים אקסצנטריים. מדרגות ישיבה של 45 ס"מ: מול הצומת והמים רוחבן 1.5 מ', כדי שאפשר לעבור
  // מאחורי היושבים, ובגב הן מתכנסות ל-0.9 מ', בדיוק שלושה שלחים של מדרגת הליכה
  const L = 4, R0 = 5.8, MOD = 0.45, c0 = V2(-6.5, -0.8), UA = Math.PI / 3, ux = Math.cos(UA), uz = Math.sin(UA), top = V2(c0.x - ux * 0.9, c0.y - uz * 0.9);
  const rad = t => R0;
  const lev = i => ({ c: V2(c0.x - ux * 0.3 * i, c0.y - uz * 0.3 * i), s: (R0 - 1.2 * i) / R0, y: MOD * (i + 1), tw: 0 });
  for (let i = 0; i < L; i++) { const v = lev(i), pts = [];
    for (let k = 0; k < 96; k++) { const t = k / 96 * Math.PI * 2, r = rad(t + v.tw) * v.s; pts.push(V2(v.c.x + r * Math.cos(t), v.c.y + r * Math.sin(t))); }
    groups.dune.add(slab(pts, 0, v.y, i % 2 ? kurkar2 : kurkar)); }
  // כיפת הפסגה: חצי כדור מעל המדרגה העליונה. אליה לא עולים
  const crestH = (x, z) => { const q = 1 - ((x - top.x) ** 2 + (z - top.y) ** 2) / 1.75 ** 2; return q > 0 ? 1.8 + 1.8 * Math.sqrt(q) : 0; };
  const heightAt = (x, z) => { let h = 0; for (let i = 0; i < L; i++) { const v = lev(i), dx = x - v.c.x, dz = z - v.c.y; if (Math.hypot(dx, dz) < rad(Math.atan2(dz, dx) + v.tw) * v.s) h = v.y; } return Math.max(h, crestH(x, z)); };
  const crest = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), kurkar); crest.scale.set(1.75, 1.8, 1.75); crest.position.set(top.x, 1.8, top.y); crest.castShadow = true; groups.dune.add(crest);

  // 3. העיר: במה עגולה אחת, במפלס ההליכה
  const D2 = []; for (let k = 0; k < 72; k++) D2.push(V2(7.9 + 3.6 * Math.cos(k / 72 * Math.PI * 2), 0.2 + 3.6 * Math.sin(k / 72 * Math.PI * 2)));
  groups.dune.add(slab(D2, 0, MOD, kurkar));
  const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a.y > z) !== (b.y > z) && x < (b.x - a.x) * (z - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };

  // 4. שפך: צינורות קורטן מרובעים וחלולים עם חלונות, כמו גורדי השחקים של העיר.
  // שלושה מגדלים על במת העיר, ומאחוריהם, במים, חמישה מבנים נמוכים מדורגים. כולם על גריד אחד, וראשם חתוך באלכסון אחד
  const holes = (h, w, y1, y2) => { const c = document.createElement('canvas'); c.width = 64; c.height = 512; const q = c.getContext('2d'), e = document.createElement('canvas'); e.width = 64; e.height = 512; const qe = e.getContext('2d');
    q.fillStyle = '#9c4a1f'; q.fillRect(0, 0, 64, 512); qe.fillStyle = '#000'; qe.fillRect(0, 0, 64, 512);
    // חלונות בפיזור חופשי ולא מלא, מגובה 2.2 מ' ומעלה: מתחתם אין במה לטפס
    for (let y = y1; y < y2; y += 0.55) for (let cx = 0; cx < 2; cx++) if (rnd() < 0.55) { const X0 = 14 + cx * 26, hh = 0.3 / h * 512, Y0 = 512 - y / h * 512 - hh; q.fillStyle = '#ffdc94'; q.fillRect(X0, Y0, 10, hh); qe.fillStyle = '#ffcf70'; qe.fillRect(X0, Y0, 10, hh); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: t, emissiveMap: new THREE.CanvasTexture(e), emissive: 0xffffff, emissiveIntensity: 1.3, roughness: 0.75, metalness: 0.3 }); };
  // כל מבנה: מרכז x ו-z, צלע וגובה. שלושת הראשונים הם המגדלים
  const TW = [[6.6, 1.35, 1.0, 11.3], [8.3, 2.05, 1.0, 8.6], [9.9, 1.55, 1.0, 6.2], [10.75, -4.0, 1.3, 4.2], [9.2, -4.95, 1.3, 3.3], [7.4, -5.05, 1.3, 2.5], [5.6, -4.85, 1.3, 1.7], [3.8, -4.95, 1.3, 0.9]];
  const concrete = mat(0xb9b2a4, { roughness: 0.95 });
  TW.forEach(([x, z, a, h]) => {
    const H = MOD + h, drop = Math.min(0.8 * a, 0.5 * h), g = new THREE.BoxGeometry(a, H, a); g.translate(0, H / 2, 0);
    const ps = g.attributes.position; for (let v = 0; v < ps.count; v++) if (ps.getY(v) > 0.01 && ps.getX(v) > 0) ps.setY(v, H - drop);
    g.computeVertexNormals();
    const wall = h >= 2.5 ? holes(H, a, MOD + 2.2, H - drop - 0.5) : corten.clone(); wall.side = THREE.DoubleSide;
    // צינור פתוח מלמעלה: בלי פאה עליונה
    const f = new THREE.Mesh(g, [wall, wall, undefined, wall, wall, wall]); f.position.set(x, 0, z); f.castShadow = true; groups.shefech.add(f);
    // קורטן לא עומד במים: המבנים שבאגן על בסיסי בטון מעל פני המים
    if (!inPoly(D2, x, z)) { const b = new THREE.Mesh(new THREE.BoxGeometry(a + 0.2, MOD, a + 0.2), concrete); b.position.set(x, MOD / 2, z); groups.shefech.add(b); } });

  // 5. סירקולציה: טיילת נגישה אחת ברוחב 2 מ'. ספירלה שנפתחת מהמדרכה, עולה בשיפוע של עד 5% אל מפלס ההליכה (45 ס"מ),
  // ומשם מישורית: חובקת את הדיונה כקשת, חוצה את המים בגשר, עוברת בבמת העיר ויורדת אל המדרכה רק אחרי החומה.
  // כל ההליכה נמוכה מחצי מטר מעל סביבתה, ולכן בלי מעקות
  const PC = [[-12.78, 7.24], [-13.36, 4.56], [-13.53, 2.33], [-13.49, 0.43], [-13.27, -1.39], [-12.66, -3.67], [-11.31, -5.61], [-9.37, -6.96], [-7.09, -7.57], [-4.74, -7.37], [-2.6, -6.37], [-1.14, -4.99], [-0.11, -3.65], [2.2, -2.6], [4.6, -1.2], [7.6, -0.6], [11.0, -1.1], [13.5, 0.1], [15.0, 2.6], [15.1, 5.6], [14.2, 8.4], [12.6, 10.8]];
  const plan = new THREE.CatmullRomCurve3(PC.map(p => V3(p[0], 0, p[1]))).getPoints(260), S = [0];
  for (let i = 1; i < plan.length; i++) S.push(S[i - 1] + plan[i].distanceTo(plan[i - 1]));
  const inD2 = plan.map(p => inPoly(D2, p.x, p.z)), iIn = inD2.indexOf(true), iOut = inD2.lastIndexOf(true), GR = 0.046, HD = 0.46, YG = 0.02, iX = plan.findIndex((p, i) => i >= iOut && !inPoly(basin, p.x, p.z)) + 3;
  const yr = plan.map((p, i) => i <= iX ? Math.min(HD, YG + GR * S[i]) : Math.max(YG, HD - GR * (S[i] - S[iX])));
  const path = plan.map((p, i) => { let s = 0, c = 0; for (let j = Math.max(0, i - 4); j <= Math.min(plan.length - 1, i + 4); j++) { s += yr[j]; c++; } return V3(p.x, s / c, p.z); });
  const PATH_LEN = S[S.length - 1]; let PATH_SLOPE = 0; path.forEach((p, i) => i && (PATH_SLOPE = Math.max(PATH_SLOPE, Math.abs(p.y - path[i - 1].y) / (S[i] - S[i - 1]))));
  const rdist = p => Math.hypot(p.x - c0.x, p.z - c0.y) - rad(Math.atan2(p.z - c0.y, p.x - c0.x));
  let iB = 0; for (let i = 0; i < iIn; i++) if (rdist(path[i]) <= 1.3) iB = i;
  groups.shefech.add(ribbon(path, () => 2, 0.14, wood));
  // סוללות עפר בדיפון כורכר מתחת לשביל, במקום גשר יקר. גשר יש רק מעל המים
  [[0, iB], [iOut, path.length - 1]].forEach(([a, b]) => { const seg = path.slice(a, b + 1).map(p => V3(p.x, p.y - 0.14, p.z)); groups.dune.add(ribbon(seg, () => 2, i => seg[i].y, kurkar2)); });
  { const p = path[(iB + iIn) >> 1]; [0.6, -0.6].forEach(o => { const po = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, p.y, 8), iron); po.position.set(p.x, p.y / 2, p.z + o); groups.shefech.add(po); }); }

  // 5ב. מדרגות הליכה: בגב הדיונה מדרגות הישיבה מתכנסות לגרם ישר אחד, רום 15 ושלח 30, ברוחב 1.5 מ',
  // מהשביל עד המדרגה העליונה. מהגרם כל מדרגת ישיבה נפרשת הצידה ומתרחבת
  const blockAt = (d0, d1, half, yTop) => { const o = new THREE.Mesh(new THREE.BoxGeometry(d1 - d0, yTop, half * 2), kurkar2), d = (d0 + d1) / 2; o.position.set(c0.x - ux * d, yTop / 2, c0.y - uz * d); o.rotation.y = -Math.atan2(-uz, -ux); o.castShadow = o.receiveShadow = true; groups.dune.add(o); };
  for (let i = 1; i < L; i++) { const d = R0 - 0.9 * i, yl = lev(i - 1).y; blockAt(d - 0.25, d + 0.3, 0.75, yl + 0.3); blockAt(d - 0.25, d + 0.6, 0.75, yl + 0.15); }

  // 5ג. חומת האגן: קו אחד בגובה משתנה. 45 ס"מ ברוב ההיקף, מתרוממת בהדרגה עד 1.35 מ' מול הצומת, ושם מוטבע שם העיר
  const rimC = inset(basin, 0.2), NB = basin.length, cs = [0];
  for (let k = 1; k <= NB; k++) cs.push(cs[k - 1] + basin[k % NB].distanceTo(basin[k - 1]));
  const PER = cs[NB], dS = (k, k0) => { const d = Math.abs(cs[k] - cs[k0]); return Math.min(d, PER - d); };
  let kS = 0; basin.forEach((p, k) => { if (Math.hypot(p.x - 6.4, p.y - 5.1) < Math.hypot(basin[kS].x - 6.4, basin[kS].y - 5.1)) kS = k; });
  const rimH = k => { const d = dS(k, kS); let h = MOD + (d < 13 ? 2 * MOD * (0.5 + 0.5 * Math.cos(Math.PI * d / 13)) : 0), dm = 1e9, yp = 0;
    // החומה והשביל הם קו אחד: כשהם נפגשים, החומה יורדת ברכות אל מפלס השביל ונבלעת בו
    path.forEach(p => { const q = Math.hypot(p.x - rimC[k].x, p.z - rimC[k].y); if (q < dm) { dm = q; yp = Math.max(0.05, p.y - 0.02); } });
    if (yp < h) { const t = Math.max(0, Math.min(1, (dm - 1.3) / 2.5)); h = yp + (h - yp) * t * t * (3 - 2 * t); } return h; };
  const rimP = []; for (let k = 0; k <= NB; k++) { const q = rimC[k % NB]; rimP.push(V3(q.x, rimH(k % NB), q.y)); }
  groups.dune.add(ribbon(rimP, () => 0.4, i => rimP[i].y, kurkar));
  { // שם העיר מוטבע בחומה עצמה, בצד שפונה אל הצומת
    const out = inset(basin, -0.02), ks = []; for (let k = 0; k < NB; k++) if (dS(k, kS) <= 3.2) ks.push(k);
    const k0 = ks[0], k1 = ks[ks.length - 1], Ls = cs[k1] - cs[k0], flip = out[k0].x > out[k1].x, pos = [], uv = [], idx = [];
    ks.forEach((k, i) => { const u = (cs[k] - cs[k0]) / Ls; pos.push(out[k].x, 0.42, out[k].y, out[k].x, 1.1, out[k].y); uv.push(flip ? 1 - u : u, 0, flip ? 1 - u : u, 1); if (i) { const o = (i - 1) * 2; idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const nc = document.createElement('canvas'); nc.width = 1024; nc.height = 108; const nx = nc.getContext('2d');
    nx.textBaseline = 'middle'; nx.textAlign = 'center'; nx.direction = 'rtl'; nx.font = 'bold 88px Heebo, Arial, sans-serif'; try { nx.letterSpacing = '26px'; } catch (e) {}
    nx.fillStyle = '#f6ecd2'; nx.fillText('אשדוד', 515, 60); nx.fillStyle = '#6f5f43'; nx.fillText('אשדוד', 512, 57);
    const nt = new THREE.CanvasTexture(nc); nt.colorSpace = THREE.SRGBColorSpace;
    groups.dune.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: nt, transparent: true, side: THREE.DoubleSide }))); }

  // 6. נחל: מעיין ליד הפסגה, ערוץ מתפתל שיורד במדרגות ומתרחב לשפך כשהוא פוגש את האגן
  const st = new THREE.CatmullRomCurve3([[-6.0, 0.07], [-5.79, 1.33], [-4.31, 2.09], [-4.3, 3.71], [-3.5, 4.4], [-3.11, 4.87]].map(p => V3(p[0], 0, p[1]))).getPoints(140);
  st.forEach(p => (p.y = Math.max(heightAt(p.x, p.z), 0.3) + 0.04));
  groups.nahal.add(ribbon(st, t => 0.45 + 1.5 * t * t, 0.1, streamM));
  // צמחייה: עשבי דיונה לאורך הנחל ועל המדרגות, ודקלים בקבוצה אחת ולא בשורה
  const gA = mat(0x7f9a45), gB = mat(0xb9a668), tuft = new THREE.SphereGeometry(0.3, 7, 5);
  const grass = (x, z, k = 1) => { const o = new THREE.Mesh(tuft, rnd() < 0.55 ? gA : gB); { const q = k * (0.6 + rnd() * 0.6); o.scale.set(q, q * 0.75, q); } o.position.set(x, Math.max(heightAt(x, z), 0) + 0.1, z); o.castShadow = true; groups.nahal.add(o); };
  // צמחייה מעטה: עשבי דיונה לאורך הנחל בלבד, ושלושה דקלים בקבוצה אחת
  st.forEach((p, i) => { if (i % 12 === 6) { grass(p.x + 0.6 + rnd() * 0.5, p.z - 0.5 - rnd() * 0.4); grass(p.x - 0.7 - rnd() * 0.5, p.z + 0.5 + rnd() * 0.5); } });
  const palm = (x, z, h) => { const y0 = heightAt(x, z), tr = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, h, 8), mat(0x8b7355)); tr.position.set(x, y0 + h / 2, z); tr.rotation.z = (rnd() - 0.5) * 0.12; tr.castShadow = true; groups.nahal.add(tr);
    for (let k = 0; k < 9; k++) { const g = new THREE.ConeGeometry(0.3, 2.8, 4); g.translate(0, 1.4, 0); const f = new THREE.Mesh(g, mat(0x5f7d34)); f.position.set(x, y0 + h, z); f.rotation.set(0, k / 9 * Math.PI * 2, 0); f.rotateZ(1.0 + rnd() * 0.4); f.castShadow = true; groups.nahal.add(f); } };
  palm(-16.4, 2.4, 8.5); palm(-17.3, 0.7, 7); palm(-16, -0.8, 9.5);

  applyAdj();

  // ---------- אמות מידה: אדם 1.7 מ', רכב, דקל ועמוד תאורה. לא חלק מהתכנון, ולא משתנות עם מחוון הגודל ----------
  const ink = mat(0x1d1d1d), white = mat(0xf4f4f4);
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
  // אדם עומד על הגשר
  { const p = path[(iB + iIn) >> 1], g0 = new THREE.Group(); g0.position.set(p.x, p.y, p.z); ref.add(g0); [[0.13, 0.11, 0.85, 0.425], [0.2, 0.15, 0.6, 1.15]].forEach(([a1, b1, h1, y1]) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(a1, b1, h1, 10), ink); o.position.y = y1; g0.add(o); }); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), ink); hd.position.y = 1.575; g0.add(hd); }
  // אדם יושב על שפת המדרגה השלישית, ורגליו על השנייה. מאחוריו נשאר מעבר
  { const v = lev(2), th = UA - 0.5, r = rad(th + v.tw) * v.s, g0 = new THREE.Group(); g0.position.set(v.c.x + r * Math.cos(th), v.y, v.c.y + r * Math.sin(th)); g0.rotation.y = -th; ref.add(g0);
    const bit = (geo, x, y) => { const o = new THREE.Mesh(geo, ink); o.position.set(x, y, 0); o.castShadow = true; g0.add(o); };
    bit(new THREE.CylinderGeometry(0.2, 0.17, 0.55, 10), -0.2, 0.33); bit(new THREE.SphereGeometry(0.125, 12, 10), -0.2, 0.76); bit(new THREE.BoxGeometry(0.5, 0.14, 0.34), 0.03, 0.07); bit(new THREE.BoxGeometry(0.13, 0.45, 0.32), 0.22, -0.225); }
  label("אדם 1.70 מ'", 0.9, 2.5, 10.3);
  // רכב פרטי 4.4 מ'
  part(new THREE.BoxGeometry(4.4, 0.75, 1.8), white, -7, 0.6, 14.5);
  part(new THREE.BoxGeometry(2.3, 0.6, 1.6), mat(0x2b2f33), -7.2, 1.25, 14.5);
  [-1.4, 1.4].forEach(dx => [-0.9, 0.9].forEach(dz => { const w = part(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 14), ink, -7 + dx, 0.32, 14.5 + dz); w.rotation.x = Math.PI / 2; }));
  label("רכב 4.4 מ'", -7, 2.4, 14.5);
  // עמוד תאורה 8 מ'
  part(new THREE.CylinderGeometry(0.07, 0.1, 8, 8), mat(0x8a8f94, { metalness: 0.6 }), 15.5, 4, 9);
  part(new THREE.BoxGeometry(1.4, 0.08, 0.14), mat(0x8a8f94, { metalness: 0.6 }), 14.9, 8, 9);
  label("עמוד תאורה 8 מ'", 15.5, 8.8, 9);
  // סרגל 10 מ' על הקרקע, משבצת לכל מטר
  for (let i = 0; i < 10; i++) part(new THREE.BoxGeometry(1, 0.06, 0.35), i % 2 ? white : ink, 3.5 + i, 0.04, 12.5);
  label("סרגל 10 מ'", 8, 1.1, 12.5);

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
  (function loop() { requestAnimationFrame(loop); ctl.update(); renderer.render(scene, cam); })();
  const setAdj = a => { if (!a) return; Object.assign(A, a); sync.forEach(f => f()); applyAdj(); };
  return { setSite, setAdj };
}
