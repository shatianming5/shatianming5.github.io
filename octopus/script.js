const copyButton = document.querySelector("#copy-citation");
const citation = document.querySelector("#bibtex");
const copyStatus = document.querySelector("#copy-status");

copyButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent.trim());
    copyStatus.textContent = "Copied";
    setTimeout(() => {
      if (copyStatus.textContent === "Copied") {
        copyStatus.textContent = "";
      }
    }, 2400);
  } catch (error) {
    copyStatus.textContent = "Copy unavailable";
    console.error("Could not copy the citation.", error);
  }
});

// The octopus on the first screen, drawn with characters. The letters spell the
// three operations, and the shape moves over them like a window.
(() => {
  const canvas = document.querySelector("#octo-canvas");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;

  const LETTERS = "FORKREWINDREAD";
  const EDGE = ["=", "+", "*"];
  // One side's four arms; the other side mirrors them. Angles in degrees, 0 = outward,
  // 90 = down. The bend lands near the tip, so each arm hangs and then curls.
  const ARMS = [
    { ox: 0.84, oy: 0.5, heading: 8, bend: -170, length: 330, sway: 16 },
    { ox: 0.6, oy: 0.78, heading: 40, bend: -150, length: 340, sway: 18 },
    { ox: 0.36, oy: 0.92, heading: 64, bend: -125, length: 310, sway: 16 },
    { ox: 0.13, oy: 0.98, heading: 84, bend: -95, length: 260, sway: 14 },
  ];
  const RIPPLES = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 0.618) % 1,
    y: (i * 0.377 + 0.08) % 1,
    run: 3 + (i % 4),
    speed: 0.004 + (i % 5) * 0.0015,
  }));

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const style = getComputedStyle(canvas);
  let width, height, cellW, cellH, cols, rows, field, glass, unit;
  let visible = true;
  let last = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    unit = Math.min(1.1, Math.max(0.5, width / 1440));
    cellW = width < 680 ? 5.4 : 7.8;
    cellH = cellW * 1.7;
    cols = Math.ceil(width / cellW);
    rows = Math.ceil(height / cellH);
    field = new Float32Array(cols * rows);
    glass = new Uint8Array(cols * rows);
    ctx.font = `600 ${Math.round(cellW * 1.55)}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";
    draw(performance.now());
  }

  // Raise the field inside an ellipse: 1 in the middle, 0 at the rim.
  function stamp(x, y, rx, ry, mark) {
    const c0 = Math.max(0, Math.floor((x - rx) / cellW));
    const c1 = Math.min(cols - 1, Math.ceil((x + rx) / cellW));
    const r0 = Math.max(0, Math.floor((y - ry) / cellH));
    const r1 = Math.min(rows - 1, Math.ceil((y + ry) / cellH));
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const dx = ((c + 0.5) * cellW - x) / rx;
        const dy = ((r + 0.5) * cellH - y) / ry;
        const value = Math.min(1, (1 - Math.hypot(dx, dy)) * 2.4);
        const i = r * cols + c;
        if (mark) {
          if (value > 0) glass[i] = 1;
        } else if (value > field[i]) {
          field[i] = value;
        }
      }
    }
  }

  function draw(now) {
    const t = still.matches ? 0 : now / 1000;
    field.fill(0);
    glass.fill(0);

    const rx = 98 * unit;
    const ry = 110 * unit;
    const cx = width / 2;
    const cy = height * 0.3 + Math.sin(t * 0.6) * 4 * unit;

    stamp(cx, cy, rx, ry);
    for (const side of [-1, 1]) {
      stamp(cx + side * rx * 0.4, cy + ry * 0.12, rx * 0.2, ry * 0.24, true);
      ARMS.forEach((arm, n) => {
        let x = cx + side * rx * arm.ox;
        let y = cy + ry * arm.oy;
        const length = arm.length * unit;
        const phase = n * 1.7 + (side > 0 ? 0 : 0.9);
        for (let s = 0; s < length; s += 4) {
          const u = s / length;
          const degrees =
            arm.heading +
            arm.bend * u ** 2.4 +
            arm.sway * u * Math.sin(u * 5 - t * 0.7 + phase);
          const angle = (degrees * Math.PI) / 180;
          x += side * Math.cos(angle) * 4;
          y += Math.sin(angle) * 4;
          const radius = (25 * (1 - u) ** 0.7 + 6) * unit;
          stamp(x, y, radius, radius);
        }
      });
    }

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = style.getPropertyValue("--octo-ripple");
    for (const ripple of RIPPLES) {
      const row = Math.floor(ripple.y * rows);
      const start = Math.floor(((ripple.x + t * ripple.speed) % 1) * cols);
      for (let k = 0; k < ripple.run; k++) {
        const col = (start + k * 3) % cols;
        if (field[row * cols + col] === 0) ctx.fillText("-", col * cellW, row * cellH);
      }
    }
    ctx.fillStyle = style.getPropertyValue("--octo");
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const value = field[i];
        if (value < 0.12 || glass[i]) continue;
        const pick = Math.imul(c + 1, 73856093) ^ Math.imul(r + 1, 19349663);
        const n = (pick >>> 8) % 97;
        let glyph = ".";
        // Letters use other bits of the hash than n, or F and I would never be picked.
        if (value > 0.62) glyph = n % 9 === 0 ? "#" : n % 7 === 0 ? "*" : LETTERS[(pick >>> 16) % LETTERS.length];
        else if (value > 0.4) glyph = EDGE[n % 3];
        else if (value > 0.24) glyph = ":";
        ctx.fillText(glyph, c * cellW, r * cellH);
      }
    }
  }

  function tick(now) {
    if (visible && !document.hidden && !still.matches && now - last > 66) {
      last = now;
      draw(now);
    }
    requestAnimationFrame(tick);
  }

  resize(); // the grid must exist before the first frame
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(canvas);
  document.fonts?.ready.then(resize);
  requestAnimationFrame(tick);
})();
