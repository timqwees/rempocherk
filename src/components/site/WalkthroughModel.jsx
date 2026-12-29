import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildRoom } from "./roomScene";
import { applyScene } from "./roomAnimation";
import { cameraAt, renovationAt } from "./walkthroughPath";
import { createPostFx } from "./roomPostFx";
import { detectQuality } from "./roomQuality";

function addLights(scene, shadowSize) {
  scene.add(new THREE.HemisphereLight(0xf6e9d8, 0x2a211c, 0.4));

  const key = new THREE.DirectionalLight(0xfff1e0, 1.6);
  key.position.set(6, 9, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(key.shadow.camera, { near: 1, far: 30, left: -7, right: 7, top: 7, bottom: -7 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  const sun = new THREE.DirectionalLight(0xffe2bf, 1.2);
  sun.position.set(1, 4, -8);
  sun.castShadow = true;
  scene.add(sun);
}

// progress: a framer-motion MotionValue (0..1) of the section's scroll.
export default function WalkthroughModel({ progress }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const quality = detectQuality();
    let renderer;
    try {
      // Post-processing renders off-screen, so built-in antialias would only waste GPU.
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x2f231e);
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    renderer.setPixelRatio(quality.pixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;
    renderer.domElement.className = "block h-full w-full opacity-0 transition-opacity duration-700";
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    scene.environmentIntensity = 0.7;

    const model = buildRoom();
    scene.add(model.room);
    addLights(scene, quality.shadowSize);
    const postFx = createPostFx(renderer, scene, camera, quality);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const view = { position: new THREE.Vector3(), target: new THREE.Vector3(), fov: 32 };
    const pointer = { x: 0, y: 0 };
    const sway = { x: 0, y: 0 };
    let current = progress.get();
    // Render only when the view actually changes: idle frames cost nothing.
    let dirty = true;

    const handlePointer = (event) => {
      pointer.x = event.clientX / window.innerWidth - 0.5;
      pointer.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", handlePointer);

    const resize = () => {
      camera.aspect = (mount.clientWidth || 1) / (mount.clientHeight || 1);
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth || 1, mount.clientHeight || 1, false);
      postFx.setSize(mount.clientWidth || 1, mount.clientHeight || 1);
      dirty = true;
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    // The frame loop runs only while the model is on screen and the tab is open.
    let frame = 0;
    let onScreen = false;
    const clock = new THREE.Clock();
    const sync = () => {
      const run = onScreen && !document.hidden;
      if (run && !frame) {
        clock.getDelta();
        dirty = true;
        frame = requestAnimationFrame(render);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    visibility.observe(mount);
    document.addEventListener("visibilitychange", sync);

    const render = () => {
      frame = requestAnimationFrame(render);
      step();
    };

    const step = () => {
      const dt = Math.min(clock.getDelta(), 0.05);

      const target = progress.get();
      const moving =
        Math.abs(target - current) > 0.0002 ||
        (!reduceMotion && (Math.abs(pointer.x - sway.x) > 0.001 || Math.abs(pointer.y - sway.y) > 0.001));
      if (!moving && !dirty) return;
      dirty = false;

      current = reduceMotion ? target : current + (target - current) * Math.min(1, dt * 5);
      applyScene(model, renovationAt(current));

      cameraAt(current, view);
      if (!reduceMotion) {
        sway.x += (pointer.x - sway.x) * 0.05;
        sway.y += (pointer.y - sway.y) * 0.05;
      }
      camera.position.copy(view.position);
      camera.position.x += sway.x * 0.5;
      camera.position.y -= sway.y * 0.3;
      if (camera.fov !== view.fov) {
        camera.fov = view.fov;
        camera.updateProjectionMatrix();
      }
      camera.lookAt(view.target);
      postFx.render();
    };
    // Compile all shaders up front and draw the first frame right away,
    // so the model is already there (with a soft fade) when the visitor arrives.
    let disposed = false;
    resize();
    renderer.compileAsync(scene, camera).then(() => {
      if (disposed) return;
      dirty = true;
      step();
      renderer.domElement.classList.replace("opacity-0", "opacity-100");
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", handlePointer);
      scene.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose();
          object.material.map?.dispose();
          object.material.dispose();
        }
      });
      postFx.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
}