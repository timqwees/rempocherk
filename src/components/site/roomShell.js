import * as THREE from "three";

const H = 2.9;
const T = 0.15;
const zb = -2.5 - T / 2;

// Bare concrete box: slab, screed and raw walls behind the future finishes.
export function buildRough(b, M) {
  b.box(6.4, 0.3, 5.4, 0, -0.15, 0, M.slab);
  b.box(6, 0.03, 5, 0, 0.015, 0, M.screed);
  b.box(2.6, H, T, -1.7, H / 2, zb - 0.04, M.concrete);
  b.box(3.4, 0.32, T, 1.3, H - 0.16, zb - 0.04, M.concrete);
  b.box(T, H, 5.15, -3 - T / 2 - 0.04, H / 2, -0.04, M.concrete);
}

// Herringbone floor, marble feature wall, panoramic window, fluted walnut wall.
export function buildFinish(b, M) {
  const floor = b.box(6, 0.04, 5, 0, 0.02, 0, M.floor);
  floor.userData.mode = "sweep";
  floor.userData.sweepFrom = -3;

  b.box(2.6, H, T, -1.7, H / 2, zb, M.marble);

  b.box(3.4, H, 0.02, 1.3, H / 2, zb, M.glass);
  [-0.4, 0.73, 1.87, 3].forEach((x) => b.box(0.05, H, 0.1, x, H / 2, zb, M.black));
  b.box(3.4, 0.06, 0.12, 1.3, 0.07, zb, M.black);
  b.box(3.4, 0.06, 0.12, 1.3, H - 0.03, zb, M.black);
  b.box(0.55, H - 0.1, 0.04, 2.68, H / 2, -2.36, M.sheer);
  b.box(0.3, H - 0.1, 0.04, -0.2, H / 2, -2.36, M.sheer);

  b.box(T, H, 5.15, -3 - T / 2, H / 2, -0.04, M.plaster);
  const slat = new THREE.CylinderGeometry(0.035, 0.035, H - 0.12, 16);
  for (let z = -2.4; z <= 2.42; z += 0.085) b.add(slat, M.walnut, -2.965, H / 2, z);

  b.box(0.03, 0.03, 5, -2.9, H - 0.04, 0, M.glow);
  b.box(2.6, 0.03, 0.03, -1.7, H - 0.04, -2.45, M.glow);
}