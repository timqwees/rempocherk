import * as THREE from "three";
import {
  canvasTexture,
  drawBoucle,
  drawConcrete,
  drawHerringbone,
  drawMarble,
  drawPlaster,
  drawRug,
  drawTravertine,
  drawWalnut,
} from "./roomTextures";

// A texture used both as colour and as relief (bump).
const textured = (map, bumpScale, options) => ({ map, bumpMap: map, bumpScale, ...options });

export function createMaterials() {
  const std = (options) =>
    new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...options });

  return {
    floor: new THREE.MeshPhysicalMaterial(
      textured(canvasTexture(1024, drawHerringbone, [5, 4.2]), 0.6, {
        roughness: 0.45,
        clearcoat: 0.35,
        clearcoatRoughness: 0.25,
      }),
    ),
    marble: new THREE.MeshPhysicalMaterial({
      map: canvasTexture(1024, drawMarble),
      roughness: 0.18,
      clearcoat: 0.8,
      clearcoatRoughness: 0.08,
    }),
    plaster: std(textured(canvasTexture(512, drawPlaster, [3, 3]), 0.5, { roughness: 0.92 })),
    walnut: std(textured(canvasTexture(512, drawWalnut), 0.4, { roughness: 0.48 })),
    slab: std({ color: 0x2b231e, roughness: 1 }),
    boucle: std(textured(canvasTexture(256, drawBoucle, [4, 4]), 2, { roughness: 1 })),
    velvet: new THREE.MeshPhysicalMaterial({
      color: 0xa65a3c,
      roughness: 0.7,
      sheen: 1,
      sheenColor: new THREE.Color(0xe8a080),
      sheenRoughness: 0.4,
    }),
    brass: std({ color: 0xc9a46a, metalness: 1, roughness: 0.28 }),
    black: std({ color: 0x1e1a17, metalness: 0.6, roughness: 0.4 }),
    glass: std({ color: 0xdfe9ec, roughness: 0.05, transparent: true, opacity: 0.18 }),
    mirror: std({ color: 0xdedede, metalness: 1, roughness: 0.04 }),
    rug: std(textured(canvasTexture(256, drawRug, [6, 6]), 1.5, { roughness: 1 })),
    sheer: std({ color: 0xf4eee6, transparent: true, opacity: 0.75, side: THREE.DoubleSide }),
    ceramic: std({ color: 0x3a3029, roughness: 0.3 }),
    stone: std(textured(canvasTexture(512, drawTravertine), 0.8, { roughness: 0.7 })),
    leaf: std({ color: 0x6f7a55, roughness: 0.9, flatShading: true }),
    glow: std({ color: 0xfff1dc, emissive: 0xffd6a0, emissiveIntensity: 1.3 }),
    concrete: std(textured(canvasTexture(512, drawConcrete, [3, 2]), 1.5, { roughness: 0.95 })),
    screed: std({ map: canvasTexture(256, drawConcrete, [5, 4]), color: 0xcfc8bf, roughness: 1 }),
    heating: std({ color: 0xc2412d, roughness: 0.5 }),
    cable: std({ color: 0xe06a2c, roughness: 0.6 }),
    junction: std({ color: 0x5e5b57, roughness: 0.6 }),
    pipe: std({ color: 0xd8dde0, roughness: 0.35 }),
    plywood: std({ color: 0xc9a878, roughness: 0.85 }),
    bucket: std({ color: 0xf2f0ea, roughness: 0.5 }),
  };
}