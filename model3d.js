// Schematic 3D model of the Ad Halom gateway roundabout (illustrative, not a design)
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function init(ELEMENTS) {
  const host = document.getElementById('three');
  const W = () => host.clientWidth, Hh = () => host.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W(), Hh());
  renderer.shadowMap.enabled = true;
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xeef1f2, 120, 260);
  const cam = new THREE.PerspectiveCamera(40, W() / Hh(), 0.5, 600);
  cam.position.set(-48, 26, 52);
  const ctl = new OrbitControls(cam, renderer.domElement);
  ctl.target.set(0, 4, 0); ctl.enableDamping = true; ctl.maxPolarAngle = Math.PI * 0.48;
  ctl.minDistance = 18; ctl.maxDistance = 160; ctl.autoRotate = true; ctl.autoRotateSpeed = 0.6;
  renderer.domElement.addEventListener('pointerdown', () => (ctl.autoRotate = false));

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcbb89a, 0.9));
  const sun = new THREE.DirectionalLight(0xfff2dd, 1.6);
  sun.position.set(-40, 60, 30); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50 });
  scene.add(sun);

  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
  const R = 18; // ~1 dunam island
  const groups = {};
  ELEMENTS.forEach(e => { groups[e.k] = new THREE.Group(); scene.add(groups[e.k]); });
  const base = new THREE.Group(); scene.add(base);

  // ground + road ring
  const ground = new THREE.Mesh(new THREE.CircleGeometry(200, 64), mat(0xd9d4c8));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; base.add(ground);
  const road = new THREE.Mesh(new THREE.RingGeometry(R + 1, R + 12, 96), mat(0x4a4a4a, { roughness: 1 }));
  road.rotation.x = -Math.PI / 2; road.position.y = 0.02; road.receiveShadow = true; base.add(road);
  // approach roads
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach(a => {
    const r = new THREE.Mesh(new THREE.PlaneGeometry(10, 120), mat(0x4a4a4a, { roughness: 1 }));
    r.rotation.x = -Math.PI / 2; r.rotation.z = a; r.position.set(Math.sin(a) * 88, 0.015, Math.cos(a) * 88); base.add(r);
  });
  const curb = new THREE.Mesh(new THREE.CylinderGeometry(R + 1, R + 1, 0.5, 96), mat(0xe9e3d6));
  curb.position.y = 0.25; curb.receiveShadow = true; base.add(curb);

  // DUNE: sculpted low waves (terraced)
  const duneMat = mat(0xcfb489);
  for (let i = 0; i < 5; i++) {
    const g = new THREE.CylinderGeometry(R - 2 - i * 2.6, R - 1 - i * 2.6, 0.55, 80, 1, false, Math.PI * 0.05, Math.PI * 1.05);
    const m = new THREE.Mesh(g, duneMat); m.position.y = 0.5 + i * 0.55; m.castShadow = m.receiveShadow = true;
    groups.dune.add(m);
  }
  // wave mounds
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(5 - i, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), duneMat);
    s.scale.set(1.6, 0.55, 0.9); s.position.set(-6 + i * 3.5, 0.5, -6 + i * 2); s.rotation.y = 0.6; s.castShadow = true;
    groups.dune.add(s);
  }

  // SEA: reflecting pool (half of island)
  const pool = new THREE.Mesh(new THREE.CylinderGeometry(R - 3, R - 3, 0.3, 80, 1, false, Math.PI * 1.15, Math.PI * 0.75),
    mat(0x3a6e8c, { roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.88 }));
  pool.position.y = 0.6; groups.sea.add(pool);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R - 3, 0.25, 8, 80, Math.PI * 0.75), mat(0xe9e3d6));
  rim.rotation.x = -Math.PI / 2; rim.rotation.z = Math.PI * 1.15 - Math.PI / 2; rim.position.y = 0.75; groups.sea.add(rim);

  // NAHAL: flowing stream crossing the island
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-R + 2, 0.75, 6), new THREE.Vector3(-8, 0.75, 2), new THREE.Vector3(-2, 0.75, 5),
    new THREE.Vector3(4, 0.75, 1), new THREE.Vector3(10, 0.75, -3), new THREE.Vector3(R - 3, 0.75, -6)]);
  const stream = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.9, 8, false), mat(0x5d9bb5, { roughness: 0.1, metalness: 0.2 }));
  stream.scale.y = 0.25; stream.position.y = 0.6; groups.nahal.add(stream);
  // planting along stream
  const green = mat(0x7f9a45);
  for (let i = 0; i < 40; i++) {
    const p = curve.getPoint(i / 40);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.6 + Math.random() * 0.6, 8, 6), green);
    b.position.set(p.x + (Math.random() - 0.5) * 5, 0.9, p.z + (Math.random() > 0.5 ? 2 : -2));
    b.castShadow = true; groups.nahal.add(b);
  }
  // palms
  const trunk = mat(0x8b7355), frond = mat(0x5f7d34);
  [[-14, 8], [-10, 12], [12, 10], [14, -9], [-15, -6], [6, 14]].forEach(([x, z]) => {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 9, 8), trunk); t.position.set(x, 4.5, z); t.castShadow = true;
    groups.nahal.add(t);
    for (let k = 0; k < 7; k++) {
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.5, 4.5, 4), frond);
      f.position.set(x, 9, z); f.rotation.z = 1.9; f.rotation.y = (k / 7) * Math.PI * 2; f.castShadow = true;
      const piv = new THREE.Group(); piv.position.set(x, 9, z); f.position.set(0, 0, 0);
      f.geometry.translate(0, 2.2, 0); f.rotation.set(0, 0, 1.6); piv.rotation.y = (k / 7) * Math.PI * 2; piv.add(f);
      groups.nahal.add(piv);
    }
  });

  // SHEFECH: corten towers + bridge arc
  const corten = mat(0x9c4f2a, { roughness: 0.7, metalness: 0.35 });
  const towers = [[2, 13, 1.6], [4.2, 17, 1.4], [6.2, 11, 1.8], [3.4, 8, 1.3], [5.6, 20, 1.2], [7.8, 14, 1.4]];
  towers.forEach(([x, h, w], i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.5 + (i % 2) * 0.6), corten);
    m.position.set(x, h / 2 + 0.6, -3 + (i % 3) * 1.1); m.rotation.y = 0.25 * (i % 2 ? 1 : -1); m.castShadow = true;
    groups.shefech.add(m);
  });
  const arc = new THREE.Mesh(new THREE.TorusGeometry(8, 0.35, 10, 60, Math.PI), corten);
  arc.scale.y = 0.35; arc.position.set(-3, 0.6, 3); arc.rotation.y = 0.5; arc.castShadow = true; groups.shefech.add(arc);

  // name stone "עד הלום" plate
  const plate = new THREE.Mesh(new THREE.BoxGeometry(12, 1.2, 0.6), mat(0xe9e3d6));
  plate.position.set(0, 0.9, R - 0.5); groups.dune.add(plate);
  const cnv = document.createElement('canvas'); cnv.width = 512; cnv.height = 64;
  const cx = cnv.getContext('2d'); cx.fillStyle = '#e9e3d6'; cx.fillRect(0, 0, 512, 64);
  cx.fillStyle = '#5a4a3a'; cx.font = 'bold 40px Heebo, sans-serif'; cx.textAlign = 'center'; cx.direction = 'rtl'; cx.fillText('עד הלום · אשדוד', 256, 46);
  const txt = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 1.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cnv) }));
  txt.position.set(0, 0.9, R - 0.19); groups.dune.add(txt);

  // flags
  [[-3, 15], [0, 15.5]].forEach(([x, z]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 12, 6), mat(0xdddddd, { metalness: 0.6 }));
    p.position.set(x, 6, z); base.add(p);
  });

  // UI toggles
  const ui = document.getElementById('threeUi');
  ELEMENTS.forEach(e => {
    const b = document.createElement('button');
    b.innerHTML = `<i style="--c:${e.c}"></i>${e.n} · ${e.e.split(' · ')[0]}`;
    b.onclick = () => { groups[e.k].visible = !groups[e.k].visible; b.classList.toggle('off', !groups[e.k].visible); };
    ui.appendChild(b);
  });
  const rot = document.createElement('button'); rot.textContent = 'סיבוב אוטומטי';
  rot.onclick = () => (ctl.autoRotate = !ctl.autoRotate); ui.appendChild(rot);
  const eye = document.createElement('button'); eye.textContent = 'מבט נהג מכביש 4';
  eye.onclick = () => { ctl.autoRotate = false; cam.position.set(0, 1.6, 70); ctl.target.set(0, 6, 0); };
  ui.appendChild(eye);

  addEventListener('resize', () => { cam.aspect = W() / Hh(); cam.updateProjectionMatrix(); renderer.setSize(W(), Hh()); });
  (function loop() { requestAnimationFrame(loop); ctl.update(); renderer.render(scene, cam); })();
}
