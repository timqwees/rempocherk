import * as THREE from "three";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function addSofa(b, M) {
  const s = b.piece(-2, 0.3, Math.PI / 2);
  b.rbox(2.6, 0.06, 0.9, 0.02, 0, 0.05, 0, M.black, s);
  b.rbox(2.8, 0.34, 1.05, 0.1, 0, 0.24, 0, M.boucle, s);
  b.rbox(1.36, 0.18, 0.85, 0.08, -0.69, 0.48, 0.08, M.boucle, s);
  b.rbox(1.36, 0.18, 0.85, 0.08, 0.69, 0.48, 0.08, M.boucle, s);
  b.rbox(2.8, 0.5, 0.28, 0.12, 0, 0.62, -0.39, M.boucle, s);
  b.rbox(0.5, 0.42, 0.14, 0.07, -0.8, 0.74, -0.18, M.velvet, s);
  b.rbox(0.46, 0.38, 0.14, 0.07, -0.3, 0.72, -0.2, M.stone, s);
  b.cyl(0.11, 0.11, 0.6, 0.9, 0.68, -0.1, M.velvet, s).rotation.z = Math.PI / 2;
}

function addChair(b, M, x, z, rotation) {
  const c = b.piece(x, z, rotation);
  b.rbox(0.9, 0.34, 0.85, 0.12, 0, 0.32, 0, M.velvet, c);
  b.rbox(0.9, 0.55, 0.2, 0.1, 0, 0.68, -0.33, M.velvet, c);
  [[-0.36, -0.32], [0.36, -0.32], [-0.36, 0.32], [0.36, 0.32]].forEach(([lx, lz]) =>
    b.cyl(0.022, 0.016, 0.16, lx, 0.08, lz, M.brass, c),
  );
}

function addTables(b, M) {
  b.cyl(0.6, 0.6, 0.05, 0, 0.4, 0.3, M.marble);
  b.cyl(0.05, 0.05, 0.36, 0, 0.2, 0.3, M.brass);
  b.cyl(0.3, 0.3, 0.03, 0, 0.04, 0.3, M.brass);
  b.cyl(0.36, 0.36, 0.04, 0.6, 0.3, 0.9, M.marble);
  b.cyl(0.04, 0.04, 0.26, 0.6, 0.15, 0.9, M.brass);
  b.rbox(0.34, 0.04, 0.26, 0.01, -0.2, 0.445, 0.15, M.walnut);
  b.rbox(0.3, 0.04, 0.22, 0.01, -0.2, 0.485, 0.15, M.stone);
  b.cyl(0.06, 0.09, 0.26, 0.22, 0.555, 0.35, M.ceramic);
  b.add(new THREE.SphereGeometry(0.12, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.brass, 0, 0.545, 0.6);
  b.cyl(0.25, 0.25, 0.03, -2.1, 0.55, 1.95, M.marble);
  b.cyl(0.03, 0.03, 0.52, -2.1, 0.27, 1.95, M.brass);
}

function addDecor(b, M) {
  b.rbox(2, 0.32, 0.42, 0.03, -1.7, 0.62, -2.27, M.walnut);
  b.box(1.9, 0.01, 0.02, -1.7, 0.455, -2.12, M.glow);
  b.cyl(0.07, 0.11, 0.42, -2.3, 0.99, -2.27, M.ceramic);
  b.ball(0.13, -2.02, 0.91, -2.27, M.stone);
  b.add(new THREE.TorusGeometry(0.12, 0.015, 12, 48), M.brass, -1.2, 0.92, -2.27);
  b.cyl(0.45, 0.45, 0.02, -1.7, 1.75, -2.48, M.mirror).rotation.x = Math.PI / 2;
  b.add(new THREE.TorusGeometry(0.46, 0.022, 12, 64), M.brass, -1.7, 1.75, -2.47);

  b.cyl(1.6, 1.6, 0.02, 0, 0.05, 0.3, M.rug).scale.set(1.15, 1, 0.85);

  b.cyl(0.3, 0.24, 0.55, 2.4, 0.3, -1.85, M.stone);
  b.cyl(0.03, 0.05, 1, 2.4, 1, -1.85, M.walnut);
  [[0, 1.6, 0, 0.36], [-0.2, 1.85, 0.12, 0.26], [0.18, 1.95, -0.1, 0.24]].forEach(([dx, y, dz, r]) =>
    b.add(new THREE.IcosahedronGeometry(r, 1), M.leaf, 2.4 + dx, y, -1.85 + dz),
  );
}

function addLighting(b, M, lightRoot) {
  b.cyl(0.2, 0.2, 0.05, -2.25, 0.04, -1.6, M.marble);
  const arc = new THREE.QuadraticBezierCurve3(V(-2.25, 0.05, -1.6), V(-1.6, 3.2, -1), V(-0.5, 1.9, -0.25));
  b.add(new THREE.TubeGeometry(arc, 64, 0.018, 8), M.brass, 0, 0, 0);
  b.ball(0.2, -0.5, 1.72, -0.25, M.glow);

  b.add(new THREE.TorusGeometry(0.6, 0.02, 12, 64), M.brass, 0, 2.35, 0.3).rotation.x = Math.PI / 2;
  b.cyl(0.008, 0.008, 0.5, 0, 2.62, 0.3, M.black);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    b.ball(0.08, Math.cos(a) * 0.6, 2.27, 0.3 + Math.sin(a) * 0.6, M.glow);
  }

  [[-0.5, 1.65, -0.25, 1.4], [0, 2.15, 0.3, 1.8], [-1.7, 0.5, -2.05, 0.8]].forEach(([x, y, z, i]) => {
    const light = new THREE.PointLight(0xffc890, i, 5, 1.6);
    light.position.set(x, y, z);
    light.userData.base = i;
    lightRoot.add(light);
  });
}

export function buildFurniture(b, M, lightRoot) {
  addSofa(b, M);
  addChair(b, M, 1.55, -0.35, -Math.PI / 2 + 0.4);
  addChair(b, M, 1.55, 1.15, -Math.PI / 2 - 0.4);
  addTables(b, M);
  addDecor(b, M);
  addLighting(b, M, lightRoot);
}