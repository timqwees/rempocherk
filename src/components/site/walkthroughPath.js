import * as THREE from "three";
import { END } from "./roomTimeline";

// Scroll share in which the renovation completes; the rest is the final walk-in.
const BUILD_SHARE = 0.88;

const v = (x, y, z) => new THREE.Vector3(x, y, z);

// Camera flies from an aerial cutaway view down to eye level inside the living room.
const POSITIONS = new THREE.CatmullRomCurve3([
  v(9.4, 7.2, 10.6),
  v(8.2, 5.2, 8.6),
  v(6.4, 3.4, 6.6),
  v(4.4, 2.2, 4.4),
  v(2.3, 1.55, 2.5),
]);
const TARGETS = new THREE.CatmullRomCurve3([
  v(-0.2, 1.1, 0),
  v(-0.4, 1.1, -0.2),
  v(-0.8, 1.1, -0.5),
  v(-1.3, 1.0, -0.9),
  v(-1.9, 1.0, -1.5),
]);

const ease = (t) => t * t * (3 - 2 * t);

export function renovationAt(p) {
  return Math.min(1, p / BUILD_SHARE) * END;
}

export function scrollAtStageEnd(stageEnd) {
  return (stageEnd / END) * BUILD_SHARE;
}

export function cameraAt(p, out) {
  const t = ease(p);
  POSITIONS.getPoint(t, out.position);
  TARGETS.getPoint(t, out.target);
  out.fov = 32 + 16 * t;
  return out;
}