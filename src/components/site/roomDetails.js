import * as THREE from "three";
import { canvasTexture } from "./roomTextures";
import { drawArt, drawSkyline } from "./roomArtTextures";

const mat = (options) => new THREE.MeshStandardMaterial({ roughness: 0.85, ...options });

// City view seen through the panoramic window (unlit, always visible).
export function addCityView(room) {
  const view = new THREE.Mesh(
    new THREE.PlaneGeometry(5.75, 3.1),
    new THREE.MeshBasicMaterial({ map: canvasTexture(1024, drawSkyline) }),
  );
  view.position.set(-0.125, 1.25, -2.98);
  room.add(view);
}

// Small lived-in touches that make the room unique.
export function addDetails(b, M) {
  // Linen throw draped over the sofa arm
  const sofa = b.piece(-2, 0.3, Math.PI / 2);
  const linen = mat({ color: 0xc9b49a, roughness: 1 });
  b.rbox(0.55, 0.03, 0.95, 0.015, 1.05, 0.585, 0.05, linen, sofa);
  b.rbox(0.55, 0.3, 0.03, 0.015, 1.05, 0.44, 0.52, linen, sofa);

  // Stack of books on the console
  [[0xb66d50, 0.805, 0.05], [0xe9e0d3, 0.855, -0.08], [0x2f231e, 0.9, 0.12]].forEach(([color, y, r]) =>
    (b.box(0.3, 0.045, 0.22, -1.5, y, -2.27, mat({ color, roughness: 0.7 })).rotation.y = r),
  );

  // Dried branches in the tall ceramic vase
  const branch = mat({ color: 0x9c7b58 });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const tip = new THREE.Vector3(-2.3 + Math.cos(a) * 0.28, 1.75 + Math.random() * 0.3, -2.27 + Math.sin(a) * 0.12);
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-2.3, 1.15, -2.27),
      new THREE.Vector3(-2.3 + Math.cos(a) * 0.05, 1.5, -2.27),
      tip,
    );
    b.add(new THREE.TubeGeometry(curve, 20, 0.006, 5), branch, 0, 0, 0);
    b.ball(0.025, tip.x, tip.y, tip.z, branch);
  }

  // Abstract canvas leaning on the console against the marble wall
  const art = b.box(0.44, 0.58, 0.02, -0.92, 1.08, -2.4, mat({ map: canvasTexture(512, drawArt), roughness: 0.9 }));
  art.rotation.x = -0.08;
  b.box(0.48, 0.62, 0.02, -0.92, 1.08, -2.42, M.walnut).rotation.x = -0.08;
}