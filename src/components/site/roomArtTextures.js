// Painted once at load: the city view behind the window and the abstract canvas.

// Moscow at golden hour: warm sky, layered skyline, a high-rise spire, lit windows.
export function drawSkyline(ctx, s) {
  const sky = ctx.createLinearGradient(0, 0, 0, s);
  sky.addColorStop(0, "#c9b8b0");
  sky.addColorStop(0.45, "#efc9a4");
  sky.addColorStop(0.75, "#f4d6b4");
  sky.addColorStop(1, "#d9b796");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, s, s);

  // low sun glow
  const sun = ctx.createRadialGradient(s * 0.7, s * 0.62, 0, s * 0.7, s * 0.62, s * 0.35);
  sun.addColorStop(0, "rgba(255,236,200,0.9)");
  sun.addColorStop(1, "rgba(255,236,200,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, s, s);

  const layer = (base, color, minH, maxH, lit) => {
    let x = 0;
    while (x < s) {
      const w = 18 + Math.random() * 46;
      const h = minH + Math.random() * (maxH - minH);
      ctx.fillStyle = color;
      ctx.fillRect(x, base - h, w, h + s);
      if (lit) {
        for (let wy = base - h + 6; wy < s; wy += 7) {
          for (let wx = x + 4; wx < x + w - 4; wx += 6) {
            if (Math.random() < 0.18) {
              ctx.fillStyle = `rgba(255,${200 + Math.random() * 40},140,${0.5 + Math.random() * 0.4})`;
              ctx.fillRect(wx, wy, 2.5, 3);
            }
          }
        }
      }
      x += w + Math.random() * 6;
    }
  };

  layer(s * 0.78, "rgba(160,130,120,0.55)", s * 0.05, s * 0.16, false);

  // Stalinist high-rise with a spire
  const cx = s * 0.32;
  ctx.fillStyle = "rgba(120,96,88,0.8)";
  ctx.fillRect(cx - 40, s * 0.52, 80, s);
  ctx.fillRect(cx - 26, s * 0.42, 52, s);
  ctx.fillRect(cx - 14, s * 0.34, 28, s);
  ctx.beginPath();
  ctx.moveTo(cx - 6, s * 0.34);
  ctx.lineTo(cx, s * 0.2);
  ctx.lineTo(cx + 6, s * 0.34);
  ctx.fill();

  layer(s * 0.84, "#6e5a52", s * 0.04, s * 0.14, true);
  layer(s * 0.93, "#4a3c36", s * 0.03, s * 0.1, true);
}

// Abstract canvas in the studio palette.
export function drawArt(ctx, s) {
  ctx.fillStyle = "#efe6d8";
  ctx.fillRect(0, 0, s, s);
  ctx.fillStyle = "#b66d50";
  ctx.beginPath();
  ctx.arc(s * 0.42, s * 0.42, s * 0.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ddc2af";
  ctx.beginPath();
  ctx.arc(s * 0.62, s * 0.9, s * 0.38, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2f231e";
  ctx.lineWidth = s * 0.012;
  ctx.beginPath();
  ctx.moveTo(s * 0.12, s * 0.7);
  ctx.bezierCurveTo(s * 0.35, s * 0.55, s * 0.6, s * 0.78, s * 0.88, s * 0.3);
  ctx.stroke();
  // brush texture
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? "255,255,255" : "60,40,30"},0.05)`;
    ctx.fillRect(Math.random() * s, Math.random() * s, 6, 1);
  }
}