// Picks render quality from the visitor's device so weak phones and laptops stay smooth.
export function detectQuality() {
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const small = window.innerWidth < 768;
  const low = small || cores <= 4 || memory <= 4;
  return {
    pixelRatio: Math.min(window.devicePixelRatio || 1, low ? 1 : 1.5),
    shadowSize: low ? 1024 : 2048,
    ao: !low,
  };
}