// Studio: renders the stills on the main page from the same airframe as main.js.
// Lines up to the launch rail are copied from main.js; keep them in step if the airframe changes.
// Usage: tools/studio.html?shot=front  (see SHOTS below), then screenshot the page.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* =========================================================
   Scene setup
   ========================================================= */
const canvas = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.6, 9);
camera.lookAt(0, 0, 0);

scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x0b1730, 0.6));
const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(4, 6, 5);
scene.add(key);
const rim = new THREE.PointLight(0xf0a33a, 18, 20);
rim.position.set(-4, 1, -3);
scene.add(rim);

/* =========================================================
   Procedural AL-7 airframe (1 unit = 1 m, nose along +X)
   3.4 m long with the propeller, 3.2 m span.
   ========================================================= */
const mat = {
  body: new THREE.MeshPhysicalMaterial({ color: 0xc8cfd8, metalness: 0.55, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
  wing: new THREE.MeshPhysicalMaterial({ color: 0xd9dee5, metalness: 0.3, roughness: 0.45, clearcoat: 0.3 }),
  nose: new THREE.MeshPhysicalMaterial({ color: 0xe89a2c, metalness: 0.2, roughness: 0.25, clearcoat: 1 }),
  fin: new THREE.MeshPhysicalMaterial({ color: 0x46526a, metalness: 0.4, roughness: 0.5 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x1a2232, metalness: 0.7, roughness: 0.4 }),
};

const droneRoot = new THREE.Group();   // animated by scroll
const drone = new THREE.Group();       // the aircraft itself
droneRoot.add(drone);
scene.add(droneRoot);

// Fuselage: lathe profile along Y, rotated so +Y becomes +X
function lathe(points, material, segments = 64) {
  const geo = new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
  const m = new THREE.Mesh(geo, material);
  m.rotation.z = -Math.PI / 2;
  return m;
}
const fuselage = lathe([[0.0, -1.62], [0.11, -1.6], [0.16, -1.45], [0.18, -1.2], [0.18, 0.95], [0.178, 1.0]], mat.body);
const nose = lathe([[0.178, 1.0], [0.175, 1.15], [0.16, 1.35], [0.12, 1.52], [0.06, 1.62], [0.0, 1.66]], mat.nose);
drone.add(fuselage, nose);

// Panel seams on the fuselage (like the segmented CAD body)
[-0.9, -0.3, 0.3, 0.95].forEach((x) => {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.181, 0.004, 6, 64), mat.dark);
  ring.rotation.y = Math.PI / 2;
  ring.position.x = x;
  drone.add(ring);
});
// Dorsal spine
const spine = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.05, 0.08), mat.body);
spine.position.set(-0.35, 0.18, 0);
drone.add(spine);

// Delta wing halves (separate so they can explode apart)
function wingHalf(side) {
  const s = new THREE.Shape();
  s.moveTo(0.35, 0);
  s.lineTo(-1.2, 1.58);
  s.lineTo(-1.44, 1.58);
  s.lineTo(-1.5, 0);
  s.lineTo(0.35, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 });
  geo.rotateX(Math.PI / 2);            // shape Y -> -Z
  const m = new THREE.Mesh(geo, mat.wing);
  m.scale.z = side;                     // mirror for the other side
  m.position.y = -0.04;
  return m;
}
const wingL = wingHalf(-1);
const wingR = wingHalf(1);
drone.add(wingL, wingR);

// Tip fins
function tipFin(side) {
  const s = new THREE.Shape();
  s.moveTo(0, -0.14);
  s.lineTo(0.22, -0.14);
  s.lineTo(0.02, 0.3);
  s.lineTo(-0.16, 0.3);
  s.lineTo(0, -0.14);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false });
  const m = new THREE.Mesh(geo, mat.fin);
  m.position.set(-1.44, -0.04, side * 1.58 - 0.01);
  return m;
}
const finL = tipFin(-1);
const finR = tipFin(1);
drone.add(finL, finR);

// Rear engine + pusher propeller
const engine = new THREE.Group();
const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.22, 24), mat.dark);
housing.rotation.z = Math.PI / 2;
housing.position.x = -1.7;
const hub = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.1, 16), mat.nose);
hub.rotation.z = Math.PI / 2;
hub.position.x = -1.86;
const prop = new THREE.Group();
prop.position.x = -1.83;
for (let i = 0; i < 2; i++) {
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.72, 0.06), mat.dark);
  blade.rotation.x = i * Math.PI;
  blade.position.y = 0;
  prop.add(blade);
}
// motion blur disc for the spinning prop
const disc = new THREE.Mesh(
  new THREE.CircleGeometry(0.37, 48),
  new THREE.MeshBasicMaterial({ color: 0x8fa9c7, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false })
);
disc.rotation.y = Math.PI / 2;
prop.add(disc);
engine.add(housing, hub, prop);
drone.add(engine);

// Wireframe "blueprint" overlay used in the manufacturing chapter
const wireMat = new THREE.LineBasicMaterial({ color: 0x8fb4ff, transparent: true, opacity: 0 });
const wire = new THREE.Group();
drone.traverse((o) => {
  if (o.isMesh && o.geometry && o !== disc) {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 25), wireMat);
    e.position.copy(o.position); e.rotation.copy(o.rotation); e.scale.copy(o.scale);
    o.parent === drone ? wire.add(e) : null;
  }
});
drone.add(wire);
const solidMats = [mat.body, mat.wing, mat.nose, mat.fin, mat.dark];
solidMats.forEach((m) => { m.transparent = true; });

// Towed launch rail (10 m in the story; shown compressed)
const rail = new THREE.Group();
const railMat = new THREE.MeshStandardMaterial({ color: 0x2b3446, metalness: 0.6, roughness: 0.5, transparent: true, opacity: 0 });
const railBeam = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.08, 0.32), railMat);
railBeam.position.set(-1.2, -0.3, 0);
rail.add(railBeam);
[-0.12, 0.12].forEach((z) => {
  const track = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.04, 0.03), railMat);
  track.position.set(-1.2, -0.24, z);
  rail.add(track);
});
// trailer legs and wheels
// rail is pitched nose-up by the keyframe, so front legs are longer
const legs = [[-3.4, 0.25], [-1.2, 0.68], [0.9, 1.1]];
legs.forEach(([x, h]) => {
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.06), railMat);
  leg.position.set(x, -0.3 - h / 2, 0);
  rail.add(leg);
});
[-0.32, 0.32].forEach((z) => {
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 24), railMat);
  wheel.rotation.x = Math.PI / 2;
  wheel.position.set(-3.4, -0.55, z);
  rail.add(wheel);
});
const railMats = [railMat];
droneRoot.add(rail);

/* =========================================================
   Studio shots
   ========================================================= */
// rot is the droneRoot euler; ex explode, wi blueprint, ra launch rail
const SHOTS = {
  front:    { pos: [0.2, -0.1, 0], rot: [0.32, -0.75, 0.1], s: 1.25, cam: [0, 0.5, 7.5] },
  engine:   { pos: [-2.0, -0.1, 0], rot: [0.25, 2.75, 0.05], s: 2.0, cam: [0, 0.5, 7.5] },
  exploded: { pos: [0, 0.1, 0], rot: [1.0, 0.3, 0.0], s: 1.15, ex: 1, cam: [0, 0.5, 8] },
  solid:    { pos: [0, 0, 0], rot: [0.35, 2.35, 0.1], s: 1.25, cam: [0, 0.5, 7.5] },
  wire:     { pos: [0, 0, 0], rot: [0.35, 2.35, 0.1], s: 1.25, wi: 1, cam: [0, 0.5, 7.5] },
  rear:     { pos: [0, 0.1, 0], rot: [0.25, -2.45, 0.05], s: 1.2, cam: [0, 0.5, 7.5] },
  plan:     { pos: [0, 0, 0], rot: [1.5, 0, 0], s: 1.1, cam: [0, 0.5, 8] },
  rail:     { pos: [1.0, 0.3, 0], rot: [0.12, -0.5, 0.2], s: 0.85, ra: 1, cam: [0, 0.5, 7.5] },
  railSide: { pos: [1.3, 0.4, 0], rot: [0.05, 0.0, 0.2], s: 1.05, ra: 1, cam: [0, 0.4, 7.5] },
  railWire: { pos: [1.0, 0.3, 0], rot: [0.35, 0.6, 0.2], s: 0.85, ra: 1, wi: 1, cam: [0, 0.5, 7.5] },
};
const shot = SHOTS[new URLSearchParams(location.search).get('shot')] || SHOTS.front;
const W = window.innerWidth, H = window.innerHeight;
renderer.setSize(W, H);
camera.aspect = W / H;
camera.updateProjectionMatrix();
camera.position.set(...shot.cam);
camera.lookAt(0, 0, 0);

droneRoot.position.set(...shot.pos);
droneRoot.rotation.set(...shot.rot);
droneRoot.scale.setScalar(shot.s);
const ex = shot.ex || 0, wi = shot.wi || 0, ra = shot.ra || 0;
nose.position.x = ex * 0.55;
wingL.position.z = -ex * 0.45; wingL.position.y = -0.04 - ex * 0.25;
wingR.position.z = ex * 0.45;  wingR.position.y = -0.04 - ex * 0.25;
finL.position.z = -1.59 - ex * 0.75; finR.position.z = 1.57 + ex * 0.75;
engine.position.x = -ex * 0.5;
spine.position.y = 0.18 + ex * 0.25;
wire.visible = wi > 0;
wireMat.opacity = wi * 0.9;
solidMats.forEach((m) => { m.opacity = 1 - wi * 0.85; });
disc.material.opacity = 0.08 * (1 - wi);
railMat.opacity = ra;
rail.visible = ra > 0;
if (!wi) { railMat.color.set(0x6a7a96); railMat.metalness = 0.4; }
if (wi) { railMat.wireframe = true; railMat.color.set(0x8fb4ff); railMat.opacity = ra * 0.7; }
prop.rotation.x = 0.6;

renderer.render(scene, camera);
document.body.dataset.done = '1';
