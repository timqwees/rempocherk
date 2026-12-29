import * as THREE from "three";

const H = 2.9;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Engineering stage: underfloor heating loop, cable chases, sockets and pipes.
export function buildServices(b, M) {
  const path = new THREE.CurvePath();
  const points = [];
  for (let j = 0; j <= 10; j++) {
    const z = -2.1 + j * 0.42;
    const [a, c] = j % 2 ? [2.5, -2.5] : [-2.5, 2.5];
    points.push(V(a, 0.05, z), V(c, 0.05, z));
  }
  for (let i = 1; i < points.length; i++) path.add(new THREE.LineCurve3(points[i - 1], points[i]));
  const heating = b.add(new THREE.TubeGeometry(path, 600, 0.018, 6), M.heating, 0, 0, 0);
  heating.userData.mode = "sweep";
  heating.userData.sweepFrom = -2.5;

  [-1.8, -0.4, 1.2, 2].forEach((z) => {
    b.box(0.025, H - 0.45, 0.025, -3.025, 0.3 + (H - 0.45) / 2, z, M.cable);
    b.box(0.03, 0.09, 0.09, -3.02, 0.3, z, M.junction);
  });
  b.box(0.025, 0.025, 4.6, -3.025, H - 0.15, 0, M.cable);

  [-2.3, -1.2].forEach((x) => {
    b.box(0.025, H - 0.45, 0.025, x, 0.3 + (H - 0.45) / 2, -2.525, M.cable);
    b.box(0.09, 0.09, 0.03, x, 0.3, -2.52, M.junction);
  });
  b.box(2.4, 0.025, 0.025, -1.7, H - 0.15, -2.525, M.cable);

  [-2.4, -2.3].forEach((z) => {
    b.cyl(0.028, 0.028, 2.4, -1.7, 0.08, z, M.pipe).rotation.z = Math.PI / 2;
  });
}

// Site props that leave before the furniture arrives.
export function buildTools(b, M) {
  const ladder = b.piece(0.9, 0.5, 0.6);
  [-0.25, 0.25].forEach((x) => {
    b.box(0.05, 1.9, 0.05, x, 0.93, 0.18, M.plywood, ladder).rotation.x = -0.2;
    b.box(0.05, 1.9, 0.05, x, 0.93, -0.18, M.plywood, ladder).rotation.x = 0.2;
  });
  for (let i = 0; i < 5; i++) {
    const y = 0.3 + i * 0.36;
    b.box(0.5, 0.03, 0.06, 0, y, 0.18 - (y - 0.93) * 0.2, M.plywood, ladder);
  }
  b.box(0.56, 0.05, 0.14, 0, 1.86, 0, M.plywood, ladder);

  b.cyl(0.16, 0.13, 0.3, -0.6, 0.18, 1.4, M.bucket);
  b.cyl(0.14, 0.12, 0.26, -0.25, 0.16, 1.7, M.bucket);
  b.box(0.9, 0.08, 0.6, 1.8, 0.07, 1.6, M.plywood);
  b.box(0.8, 0.12, 0.5, 1.8, 0.17, 1.6, M.stone);
  b.box(0.8, 0.12, 0.5, 1.82, 0.29, 1.58, M.stone);
  b.cyl(0.006, 0.006, 0.9, 0, 2.45, 0.3, M.black);
  b.ball(0.06, 0, 1.98, 0.3, M.bucket);
}