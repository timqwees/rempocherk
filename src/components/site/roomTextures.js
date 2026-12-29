import * as THREE from "three";

// All textures are painted once on a canvas at load, so they cost nothing per frame.
export function canvasTexture(size, draw, repeat = [1, 1]) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  draw(canvas.getContext("2d"), size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(...repeat);
  texture.anisotropy = 8;
  return texture;
}

const rand = (a, b) => a + Math.random() * (b - a);

// Wavy grain lines along the long side of a rectangle.
function woodGrain(ctx, x, y, w, h, lines, dark) {
  const along = w >= h;
  const len = along ? w : h;
  const across = along ? h : w;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  for (let i = 0; i < lines; i++) {
    const off = rand(0, across);
    const amp = rand(0.3, across * 0.08);
    const freq = rand(0.01, 0.04);
    ctx.strokeStyle = `rgba(${dark},${rand(0.05, 0.2)})`;
    ctx.lineWidth = rand(0.4, 1.4);
    ctx.beginPath();
    for (let t = 0; t <= len; t += 4) {
      const o = off + Math.sin(t * freq + i) * amp;
      const px = along ? x + t : x + o;
      const py = along ? y + o : y + t;
      t === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  // occasional knot
  if (Math.random() < 0.15) {
    ctx.fillStyle = `rgba(${dark},0.25)`;
    ctx.beginPath();
    ctx.ellipse(x + rand(0, w), y + rand(0, h), rand(2, 4), rand(1, 2), along ? 0 : Math.PI / 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawHerringbone(ctx, s) {
  const w = s / 8;
  const l = s / 2;
  const tones = ["#b98d64", "#ad8058", "#c39a70", "#a57750", "#b48760", "#c8a27a", "#b08460"];
  ctx.fillStyle = "#4a3324";
  ctx.fillRect(0, 0, s, s);
  const plank = (x, y, pw, ph) => {
    ctx.fillStyle = tones[Math.floor(Math.random() * tones.length)];
    ctx.fillRect(x + 1.5, y + 1.5, pw - 3, ph - 3);
    woodGrain(ctx, x + 1.5, y + 1.5, pw - 3, ph - 3, 14, "70,44,26");
    // soft lacquer sheen
    const g = ctx.createLinearGradient(x, y, x + pw, y + ph);
    g.addColorStop(0, "rgba(255,240,220,0.08)");
    g.addColorStop(1, "rgba(60,30,10,0.08)");
    ctx.fillStyle = g;
    ctx.fillRect(x + 1.5, y + 1.5, pw - 3, ph - 3);
  };
  for (let k = -4; k <= 4; k++) {
    for (let i = -12; i <= 12; i++) {
      const x = k * l + i * w;
      const y = -k * l + i * w;
      plank(x, y, l, w);
      plank(x, y + w, w, l);
    }
  }
}

export function drawWalnut(ctx, s) {
  ctx.fillStyle = "#5a3c28";
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(${i % 2 ? "40,24,14" : "120,84,56"},0.12)`;
    ctx.fillRect(rand(0, s), 0, rand(10, 40), s);
  }
  woodGrain(ctx, 0, 0, s * 0.999, s, 70, "28,16,8");
}

export function drawMarble(ctx, s) {
  ctx.fillStyle = "#efe8df";
  ctx.fillRect(0, 0, s, s);
  // cloudy base
  ctx.filter = "blur(24px)";
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? "220,210,198" : "250,247,242"},0.5)`;
    ctx.beginPath();
    ctx.arc(rand(0, s), rand(0, s), rand(40, 140), 0, Math.PI * 2);
    ctx.fill();
  }
  // veins: soft halo + sharp core
  const vein = (blur, alpha, width, gold) => {
    ctx.filter = `blur(${blur}px)`;
    ctx.strokeStyle = gold ? `rgba(176,140,90,${alpha})` : `rgba(105,94,84,${alpha})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    let x = rand(0, s);
    let y = 0;
    ctx.moveTo(x, y);
    while (y < s) {
      x += rand(-30, 30);
      y += rand(10, 40);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  };
  for (let i = 0; i < 14; i++) {
    const gold = i % 5 === 0;
    vein(4, 0.12, rand(4, 10), gold);
    vein(0.6, rand(0.2, 0.45), rand(0.5, 1.8), gold);
  }
  ctx.filter = "none";
}

export function drawConcrete(ctx, s) {
  ctx.fillStyle = "#a39b92";
  ctx.fillRect(0, 0, s, s);
  ctx.filter = "blur(18px)";
  for (let i = 0; i < 30; i++) {
    const v = Math.floor(rand(130, 180));
    ctx.fillStyle = `rgba(${v},${v - 5},${v - 10},0.35)`;
    ctx.beginPath();
    ctx.arc(rand(0, s), rand(0, s), rand(20, 70), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.filter = "none";
  for (let i = 0; i < 9000; i++) {
    const v = Math.floor(rand(110, 190));
    ctx.fillStyle = `rgba(${v},${v - 4},${v - 8},${rand(0.1, 0.35)})`;
    ctx.fillRect(rand(0, s), rand(0, s), rand(1, 2.5), rand(1, 2.5));
  }
  // air pockets and formwork tie holes
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = "rgba(70,64,58,0.5)";
    ctx.beginPath();
    ctx.arc(rand(0, s), rand(0, s), rand(0.6, 1.8), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(60,54,50,0.6)";
  [0.25, 0.75].forEach((x) =>
    [0.25, 0.75].forEach((y) => {
      ctx.beginPath();
      ctx.arc(x * s, y * s, s * 0.012, 0, Math.PI * 2);
      ctx.fill();
    }),
  );
}

// Hand-troweled lime plaster: soft mottled colour, doubles as a bump map.
export function drawPlaster(ctx, s) {
  ctx.fillStyle = "#e9e0d3";
  ctx.fillRect(0, 0, s, s);
  ctx.filter = "blur(4px)";
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = Math.random() < 0.5 ? "rgba(214,202,186,0.35)" : "rgba(246,240,232,0.45)";
    ctx.beginPath();
    ctx.ellipse(rand(0, s), rand(0, s), rand(6, 22), rand(2, 8), rand(0, Math.PI), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.filter = "none";
}

// Bouclé: dense tiny loops.
export function drawBoucle(ctx, s) {
  ctx.fillStyle = "#e6ddcd";
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 2600; i++) {
    const light = Math.random() < 0.6;
    ctx.strokeStyle = light ? "rgba(250,246,238,0.8)" : "rgba(190,178,160,0.55)";
    ctx.lineWidth = rand(0.8, 1.6);
    ctx.beginPath();
    ctx.arc(rand(0, s), rand(0, s), rand(1.2, 3), 0, Math.PI * 2);
    ctx.stroke();
  }
}

// Hand-woven wool rug: fine basket weave.
export function drawRug(ctx, s) {
  ctx.fillStyle = "#d6c6b0";
  ctx.fillRect(0, 0, s, s);
  const step = s / 32;
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      ctx.fillStyle = (x + y) % 2 ? "rgba(255,250,240,0.18)" : "rgba(120,100,80,0.14)";
      ctx.fillRect(x * step, y * step, step, step);
    }
  }
  for (let i = 0; i < 1500; i++) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? "255,250,240" : "110,90,70"},0.12)`;
    ctx.fillRect(rand(0, s), rand(0, s), rand(1, 3), 1);
  }
}

// Travertine: horizontal bands with small pits.
export function drawTravertine(ctx, s) {
  ctx.fillStyle = "#cdbca2";
  ctx.fillRect(0, 0, s, s);
  ctx.filter = "blur(2px)";
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? "232,220,200" : "176,158,130"},0.35)`;
    ctx.fillRect(0, rand(0, s), s, rand(1, 8));
  }
  ctx.filter = "none";
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = "rgba(120,100,75,0.45)";
    ctx.beginPath();
    ctx.ellipse(rand(0, s), rand(0, s), rand(1, 4), rand(0.5, 1.2), 0, 0, Math.PI * 2);
    ctx.fill();
  }
}