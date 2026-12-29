import { progressAt } from "./roomTimeline";

const ease = (t) => 1 - Math.pow(1 - t, 3);
const clamp = (v) => Math.min(1, Math.max(0, v));

// Remembers each child's resting transform and a staggered start delay.
export function prepare(group, mode, spread = 0.6) {
  const items = group.children;
  items.forEach((item, i) => {
    item.userData.base = item.position.clone();
    item.userData.baseScale = item.scale.clone();
    item.userData.delay = items.length > 1 ? (i / (items.length - 1)) * spread : 0;
    item.userData.mode ??= mode;
  });
  group.userData.spread = items.length > 1 ? spread : 0;
}

export function applyProgress(group, p) {
  group.visible = p > 0;
  if (!group.visible) return;
  const spread = group.userData.spread;
  group.children.forEach((item) => {
    const { base, baseScale, delay, mode, sweepFrom = 0 } = item.userData;
    const t = ease(clamp((p - delay) / (1 - spread)));
    item.visible = t > 0.001;
    if (mode === "rise") {
      item.scale.y = baseScale.y * Math.max(t, 0.001);
      item.position.y = base.y * t;
    } else if (mode === "sweep") {
      item.scale.x = baseScale.x * Math.max(t, 0.001);
      item.position.x = base.x + sweepFrom * (1 - t);
    } else {
      item.position.y = base.y + (1 - t) * 2.4;
    }
  });
}

export function applyScene({ groups, materials }, e) {
  const p = progressAt(e);
  applyProgress(groups.services, p.finish < 0.35 ? p.mep : 0);
  applyProgress(groups.tools, p.tools);
  applyProgress(groups.finish, p.finish);
  applyProgress(groups.furniture, p.furniture);
  materials.glow.emissiveIntensity = 1.3 * p.light;
  groups.lights.children.forEach((light) => {
    light.intensity = light.userData.base * p.light;
  });
}