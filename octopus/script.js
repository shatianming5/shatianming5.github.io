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

// The octopus on the first screen: the logo, redrawn with characters. The letters
// spell the three operations, and the logo moves over them like a window.
(() => {
  const canvas = document.querySelector("#octo-canvas");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;

  const LETTERS = "FORKREWINDREAD";
  const EDGE = ["=", "+", "*"];
  const RIPPLES = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 0.618) % 1,
    y: (i * 0.377 + 0.08) % 1,
    run: 3 + (i % 4),
    speed: 0.004 + (i % 5) * 0.0015,
  }));

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const style = getComputedStyle(canvas);
  const logo = new Image();
  let pixels; // the logo's RGBA bytes, read once it has loaded
  let width, height, cellW, cellH, cols, rows, filled;
  let visible = true;
  let last = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cellW = width < 680 ? 5.4 : 6.2;
    cellH = cellW * 1.7;
    cols = Math.ceil(width / cellW);
    rows = Math.ceil(height / cellH);
    filled = new Uint8Array(cols * rows);
    ctx.font = `600 ${Math.round(cellW * 1.55)}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";
    draw(performance.now());
  }

  // Paint one character per cell from the logo pixels under that cell.
  function paintLogo(t) {
    const lw = logo.naturalWidth;
    const lh = logo.naturalHeight;
    // The logo's height on screen. The bar under the canvas covers its bottom edge, so the logo stops above it.
    const size = Math.min(height * 0.85, width * 0.92);
    const scale = size / lh;
    const turn = (t * Math.PI) / 3; // one cycle every six seconds
    const left = (width - lw * scale) / 2;
    const top = height * 0.86 - size + Math.sin(turn) * size * 0.008;
    const swing = still.matches ? 0 : size;
    const ink = style.getPropertyValue("--octo");

    for (let r = 0; r < rows; r++) {
      const v = ((r + 0.5) * cellH - top) / size; // 0 at the logo's top, 1 at its bottom
      if (v < -0.1 || v > 1.1) continue;
      for (let c = 0; c < cols; c++) {
        const u = ((c + 0.5) * cellW - left) / (lw * scale); // 0 at its left, 1 at its right
        if (u < -0.1 || u > 1.1) continue;
        // A cell reads the logo a little off to the side, and further off the further it is
        // from the face. So the arms sway and the face stays put.
        const reach = Math.max(0, Math.hypot(u - 0.49, v - 0.36) - 0.3) * swing;
        const dx = Math.sin(turn + u * 7 + v * 5) * reach * 0.11;
        const dy = Math.cos(turn + u * 7 + v * 5) * reach * 0.05;
        const x0 = Math.floor((c * cellW - left - dx) / scale);
        const x1 = Math.ceil(((c + 1) * cellW - left - dx) / scale);
        const y0 = Math.floor((r * cellH - top - dy) / scale);
        const y1 = Math.ceil(((r + 1) * cellH - top - dy) / scale);
        if (x1 <= 0 || x0 >= lw || y1 <= 0 || y0 >= lh) continue;
        let covered = 0;
        let dark = 0;
        let white = 0;
        let red = 0;
        let green = 0;
        let blue = 0;
        for (let y = Math.max(0, y0); y < Math.min(lh, y1); y++) {
          for (let x = Math.max(0, x0); x < Math.min(lw, x1); x++) {
            const p = (y * lw + x) * 4;
            if (pixels[p + 3] < 128) continue;
            covered++;
            const light = pixels[p] * 0.299 + pixels[p + 1] * 0.587 + pixels[p + 2] * 0.114;
            if (light < 80) dark++;
            else if (light > 235) white++;
            else {
              red += pixels[p];
              green += pixels[p + 1];
              blue += pixels[p + 2];
            }
          }
        }
        const cover = covered / ((x1 - x0) * (y1 - y0));
        if (cover < 0.12) continue;
        filled[r * cols + c] = 1;
        const tinted = covered - dark - white;
        const outline = dark >= covered * 0.4;
        if (!outline && white >= tinted) continue; // the whites of the eyes and the shine on the glasses stay blank

        const pick = Math.imul(c + 1, 73856093) ^ Math.imul(r + 1, 19349663);
        let glyph = ".";
        // Solid black (the glasses) is a block of #. Everything else filled is a letter.
        if (cover > 0.8) glyph = dark > covered * 0.75 ? "#" : LETTERS[(pick >>> 16) % LETTERS.length];
        else if (cover > 0.55) glyph = EDGE[(pick >>> 8) % 3];
        else if (cover > 0.3) glyph = ":";
        // The logo's colours, a little deeper so thin letters hold up on the page.
        ctx.fillStyle = outline
          ? ink
          : `rgb(${Math.round((red / tinted) * 0.9)} ${Math.round((green / tinted) * 0.9)} ${Math.round((blue / tinted) * 0.9)})`;
        ctx.fillText(glyph, c * cellW, r * cellH);
      }
    }
  }

  function draw(now) {
    const t = still.matches ? 0 : now / 1000;
    ctx.clearRect(0, 0, width, height);
    filled.fill(0);
    if (pixels) paintLogo(t);

    ctx.fillStyle = style.getPropertyValue("--octo-ripple");
    for (const ripple of RIPPLES) {
      const row = Math.floor(ripple.y * rows);
      const start = Math.floor(((ripple.x + t * ripple.speed) % 1) * cols);
      for (let k = 0; k < ripple.run; k++) {
        const col = (start + k * 3) % cols;
        if (!filled[row * cols + col]) ctx.fillText("-", col * cellW, row * cellH);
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

  logo.addEventListener("load", () => {
    const probe = document.createElement("canvas");
    probe.width = logo.naturalWidth;
    probe.height = logo.naturalHeight;
    const probeCtx = probe.getContext("2d");
    probeCtx.drawImage(logo, 0, 0);
    pixels = probeCtx.getImageData(0, 0, probe.width, probe.height).data;
    draw(performance.now());
  });
  logo.src = canvas.dataset.logo;

  resize(); // the grid must exist before the first frame
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(canvas);
  document.fonts?.ready.then(resize);
  requestAnimationFrame(tick);
})();
