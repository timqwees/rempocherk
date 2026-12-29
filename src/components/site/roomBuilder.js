import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Small helpers to place meshes; glowing and transparent parts cast no shadow.
export function createBuilder(root) {
  const add = (geometry, material, x, y, z, parent = root) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = !material.transparent && material.emissive?.getHex() !== 0xffd6a0;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  return {
    add,
    box: (w, h, d, x, y, z, m, p) => add(new THREE.BoxGeometry(w, h, d), m, x, y, z, p),
    rbox: (w, h, d, r, x, y, z, m, p) =>
      add(new RoundedBoxGeometry(w, h, d, 4, r), m, x, y, z, p),
    cyl: (rt, rb, h, x, y, z, m, p) =>
      add(new THREE.CylinderGeometry(rt, rb, h, 48), m, x, y, z, p),
    ball: (r, x, y, z, m, p) => add(new THREE.SphereGeometry(r, 32, 24), m, x, y, z, p),
    piece: (x, z, rotation) => {
      const group = new THREE.Group();
      group.position.set(x, 0, z);
      group.rotation.y = rotation;
      root.add(group);
      return group;
    },
  };
}