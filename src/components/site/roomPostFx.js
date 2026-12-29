import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

// Photographic finish: soft contact shadows in corners (GTAO) and a gentle glow
// around lamps (bloom). Tone mapping happens in the OutputPass.
// On phones (ao: false) the heavy ambient-occlusion pass is skipped.
export function createPostFx(renderer, scene, camera, { ao: withAo = true, pixelRatio = 1 } = {}) {
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(pixelRatio);
  composer.addPass(new RenderPass(scene, camera));

  let ao = null;
  if (withAo) {
    ao = new GTAOPass(scene, camera, 1, 1);
    ao.blendIntensity = 1;
    ao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.4, thickness: 1, scale: 1.2, samples: 12 });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
    composer.addPass(ao);
  }

  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.22, 0.4, 1.25);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  return {
    render: () => composer.render(),
    setSize: (w, h) => composer.setSize(w, h),
    dispose: () => {
      ao?.dispose();
      bloom.dispose();
      composer.dispose();
    },
  };
}