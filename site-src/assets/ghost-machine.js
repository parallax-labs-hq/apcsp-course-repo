// Ghost in the machine, in three stages: (1) the screen glitches (RGB split, row jitter, flicker),
// (2) scan lines draw in over the whole screen, (3) a shape (an abstract machine face by default)
// pushes up through the lines like a face under stretched plastic, screams, then snaps flat and
// the lines fade back to rest. The lines never leave their rows; only their lift draws the face.
// Reusable across Parallax course sites: copy this file unchanged, then call it from theme.js:
//
//   PxGhostMachine({
//     host: document.querySelector(".console"),  // element that becomes the screen (canvas covers it)
//     rect: function (w, h, host) { return { x: 0, y: 0, w: w, h: h }; }, // screen area inside host (px)
//     layer: "over",                             // "over" (on top of host content) or "under" (behind it)
//     mode: "lines",                             // "lines" (scan lines) or "dots" (point grid)
//     shape: "face",                             // "face", "none" (lines + glitch only) or function (u, v, m) -> depth 0..0.7
//     maps: null,                                // or depth images [calm, scream] (white near, black far); they replace shape
//     sequence: null,                            // or a depth film strip { src, frames, from, use, zero, throat, build } (build = seconds the scream takes, default 2.5; tween: true blends between frames instead of stepping) (plays frames from .. from+use-1 and back) (zero = the gray that means flat; darker dives in, x throat): frames stacked vertically; plays 0 -> use-1 (scream) and back to 0 (calm)
//     grid: 0,                                   // px between vertical lines for a mesh look (0 = horizontal only)
//     depth: 0.32,                               // how far a depth map lifts the lines (sequence/maps)
//     onEnd: null,                               // called when a show finishes
//     every: null,                               // seconds between shows for trigger "loop" (default 14, or 22 with a sequence)
//     size: 0.42,                                // shape half-height as a share of the screen height
//     eyes: [],                                  // optional glowing points on the shape, e.g. [[-0.29, -0.13], [0.29, -0.13]]
//     colors: ["#22d3ee", "#6366f1", "#e0fbff"], // line color left, right, eye glow
//     lines: 4.5,                                // px between scan lines (smaller = denser)
//     intensity: 1,                              // 0.4 subtle .. 1.5 strong
//     trigger: "loop",                           // "loop" (every 14 s) | "hover" | "view" (once, scrolled in) | "manual" (call show())
//     scream: true,                              // built-in face: after rising it screams, then snaps flat
//     hoverTarget: null,                         // element for "hover" (default host)
//     rest: 0.07                                 // faint scan lines always on the screen at the same spacing (0 = none)
//   });
//
// While it runs, host gets the CSS variable --ghost (0..1), so a page can dim the screen's own
// content: .console .panel-body { opacity: calc(1 - var(--ghost, 0) * 0.85); }
// During the glitch, host has data-ghost="glitch" (this file injects the jitter/RGB-split CSS).
// Returns { show(), hide(), destroy() }. Does nothing under prefers-reduced-motion.
(function () {
  function hex(c) { var m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [34, 211, 238]; }
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  function faceDepth(u, v, m) {                       // m = 0 calm .. 1 screaming (jaw drops, mouth tears open)
    m = m || 0;
    if (v > 0.1) v = 0.1 + (v - 0.1) / (1 + 0.38 * m);    // the jaw stretches down
    var uu = v > 0 ? u / (1 - 0.32 * v) : u;
    var r2 = (uu / (0.74 - 0.05 * m)) * (uu / (0.74 - 0.05 * m)) + v * v;
    if (r2 >= 1) return 0;
    var z = Math.sqrt(1 - r2) * 0.5;
    z += (0.08 + 0.04 * m) * Math.exp(-Math.pow((v + 0.3 + 0.05 * m) / 0.08, 2)) * (Math.abs(u) < 0.55 ? 1 : 0); // brow (raised in a scream)
    z += 0.24 * Math.max(0, 1 - Math.abs(u) / 0.12) * (v > -0.2 && v < 0.28 ? (v + 0.2) / 0.48 : 0);   // nose
    [-0.29, 0.29].forEach(function (ex) { var d = Math.pow((u - ex) / (0.17 + 0.03 * m), 2) + Math.pow((v + 0.13) / (0.08 + 0.04 * m), 2); if (d < 1) z -= (0.1 + 0.12 * m) * (1 - d); }); // eye sockets
    [-0.36, 0.36].forEach(function (ex) { var d = Math.pow((u - ex) / 0.14, 2) + Math.pow((v - 0.3) / 0.16, 2); if (d < 1) z -= 0.06 * m * (1 - d); }); // cheeks hollow
    var md = Math.pow(u / (0.17 + 0.04 * m), 2) + Math.pow((v - 0.5) / (0.035 + 0.2 * m), 2);
    if (md < 1) z -= (0.05 + 0.4 * m) * Math.sqrt(1 - md);                                          // mouth: a slit, then a deep open oval
    z += 0.04 * (1 - m) * Math.exp(-Math.pow((v - 0.42) / 0.05, 2)) * (Math.abs(u) < 0.2 ? 1 : 0);      // upper lip
    z += 0.05 * (1 - m) * Math.exp(-Math.pow((v - 0.6) / 0.06, 2)) * (Math.abs(u) < 0.17 ? 1 : 0);      // lower lip
    z += 0.04 * Math.exp(-Math.pow((v - 0.85) / 0.08, 2)) * (Math.abs(u) < 0.25 ? 1 : 0);             // chin
    return Math.max(0, z * (1 - Math.pow(r2, 6)));
  }
  function blur(a, cols, rows, rad) {                 // separable box blur, run twice ~ gaussian (running sums: cost does not grow with rad)
    if (rad < 1) return a;
    var out = a.slice(), tmp = new Float32Array(a.length), pass, r, i, s, n, lo, hi;
    for (pass = 0; pass < 2; pass++) {
      for (r = 0; r < rows; r++) {
        var o = r * cols; s = 0; n = 0;
        for (i = 0; i <= Math.min(rad, cols - 1); i++) { s += out[o + i]; n++; }
        for (i = 0; i < cols; i++) {
          tmp[o + i] = s / n;
          hi = i + rad + 1; lo = i - rad;
          if (hi < cols) { s += out[o + hi]; n++; }
          if (lo >= 0) { s -= out[o + lo]; n--; }
        }
      }
      for (i = 0; i < cols; i++) {
        s = 0; n = 0;
        for (r = 0; r <= Math.min(rad, rows - 1); r++) { s += tmp[r * cols + i]; n++; }
        for (r = 0; r < rows; r++) {
          out[r * cols + i] = s / n;
          hi = r + rad + 1; lo = r - rad;
          if (hi < rows) { s += tmp[hi * cols + i]; n++; }
          if (lo >= 0) { s -= tmp[lo * cols + i]; n--; }
        }
      }
    }
    return out;
  }
  var GLITCH_CSS = '[data-ghost="glitch"] > :not(.px-ghost-machine) { animation: pxg-jit 0.16s steps(1) infinite; }' +
    '@keyframes pxg-jit { 0% { transform: translate(3px, 0); text-shadow: -2px 0 rgba(255,40,120,.75), 2px 0 rgba(0,220,255,.75); clip-path: inset(0 0 55% 0); opacity: .9; }' +
    ' 25% { transform: translate(-4px, 1px); text-shadow: 2px 0 rgba(255,40,120,.75), -2px 0 rgba(0,220,255,.75); clip-path: inset(30% 0 10% 0); opacity: .6; }' +
    ' 50% { transform: translate(1px, -1px); text-shadow: -3px 0 rgba(255,40,120,.6), 3px 0 rgba(0,220,255,.6); clip-path: none; opacity: 1; }' +
    ' 75% { transform: translate(-2px, 0); text-shadow: 1px 0 rgba(255,40,120,.75), -1px 0 rgba(0,220,255,.75); clip-path: inset(60% 0 0 0); opacity: .3; } }';
  var NOOP = { show: function () {}, hide: function () {}, destroy: function () {} };

  window.PxGhostMachine = function (o) {
    o = o || {};
    var host = o.host;
    if (!host || !window.HTMLCanvasElement || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return NOOP;
    var mode = o.mode === "dots" ? "dots" : "lines";
    var ZERO = (o.sequence && o.sequence.zero) || 0, THROAT = (o.sequence && o.sequence.throat) || 1.5;   // strip encoding: ZERO = flat, darker = into the screen
    var MAPZ = o.depth || 0.32, shakeCols = 0, GRID = o.grid || 0;   // grid: px between vertical lines (0 = horizontal lines only)
    var maps = o.maps || null, mapData = [], seq = o.sequence || null, seqCache = [], seqK = -1, seqTZ = null, seqTS = null;               // depth maps: [calm, scream] image URLs, white = near, black = far
    var shape = typeof o.shape === "function" ? o.shape : o.shape === "none" ? function () { return 0; } : faceDepth;
    function mapDepth(k) {                                  // sample a loaded depth map, fitted to the shape box
      var d = mapData[k] || mapData[0];
      return function (u, v) {
        var x = Math.round((u / (2 * d.ar) + 0.5) * (d.w - 1)), y = Math.round((v / 2 + 0.5) * (d.h - 1));
        if (x < 0 || y < 0 || x >= d.w || y >= d.h) return 0;
        return d.px[y * d.w + x] * MAPZ;
      };
    }
    var eyes = o.eyes || [];
    var col = (o.colors || ["#22d3ee", "#6366f1", "#e0fbff"]).map(hex);
    var scream = o.shape !== "none" && o.scream !== false && typeof o.shape !== "function", K = o.intensity == null ? 1 : o.intensity, GAP = o.lines || 4.5, SIZE = o.size || 0.42;
    var trigger = o.trigger || "loop", REST = o.rest == null ? 0.07 : o.rest;
    var rectFn = o.rect || function (w, h) { return { x: 0, y: 0, w: w, h: h }; };

    if (!document.getElementById("px-ghost-css")) { var st = document.createElement("style"); st.id = "px-ghost-css"; st.textContent = GLITCH_CSS; document.head.appendChild(st); }
    var c = document.createElement("canvas");
    c.className = "px-ghost-machine"; c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen;z-index:" + (o.layer === "under" ? -1 : 5);
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    host.appendChild(c);
    var g = c.getContext("2d"), W, H, R, S, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var COLS, ROWS, Z, SH, Z0, Z1, SH0, SH1, lastM = -1, vis = true, alive = true;
    var tl = -1, jit = [], SB = (seq && seq.build) || 2.5, SD = SB - 2.5, TL_END = seq ? 10.7 + SD : 6.8, LOOP = o.every || (seq ? 20 : 14), loopT = LOOP - 3;   // tl < 0 = idle; first show 3 s after load

    function build() {
      W = host.clientWidth; H = host.clientHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = rectFn(W, H, host); S = R.h * SIZE;
      ROWS = Math.max(20, Math.round(R.h / GAP)); COLS = Math.max(40, Math.round(R.w / 4));
      if (maps) scream = mapData.length > 1;
      if (seq) { scream = false; seqCache = []; seqK = -1; }
      Z0 = field(0); Z1 = scream ? field(1) : Z0;
      SH0 = shade(Z0); SH1 = scream ? shade(Z1) : SH0;
      Z = new Float32Array(ROWS * COLS); SH = new Float32Array(ROWS * COLS); Z.set(Z0); SH.set(SH0);
    }
    function field(m, k) {
      var face = new Float32Array(ROWS * COLS), r, i, out = new Float32Array(ROWS * COLS);
      for (r = 0; r < ROWS; r++) for (i = 0; i < COLS; i++) {
        var px = R.x + (R.w * i) / (COLS - 1), py = R.y + (R.h * r) / (ROWS - 1);
        face[r * COLS + i] = (mapData.length ? mapDepth(k != null ? k : m > 0.5 ? 1 : 0) : shape)((px - (R.x + R.w / 2)) / S, (py - (R.y + R.h / 2)) / S, m);
      }
      // the sheet: soft over the features, stretched in a wide tent around them, pinned at the screen edge
      var soft = blur(face, COLS, ROWS, Math.max(1, Math.round(COLS * 0.006)));
      var tent = blur(face, COLS, ROWS, Math.round(COLS * 0.09));
      for (r = 0; r < ROWS; r++) for (i = 0; i < COLS; i++) {
        var ex = Math.min(i, COLS - 1 - i) / (COLS * 0.12), ey = Math.min(r, ROWS - 1 - r) / (ROWS * 0.12);
        var pin = ease(Math.min(1, ex)) * ease(Math.min(1, ey));
        var sv = soft[r * COLS + i]; out[r * COLS + i] = (sv < 0 ? sv : Math.max(sv, tent[r * COLS + i] * 1.25)) * pin;   // negative = dives into the screen
      }
      return out;
    }
    function shade(Zf) {                                       // light from the upper left
      var out = new Float32Array(ROWS * COLS), r, i;
      for (r = 0; r < ROWS; r++) for (i = 0; i < COLS; i++) {
        var dzu = (Zf[r * COLS + Math.min(COLS - 1, i + 1)] - Zf[r * COLS + Math.max(0, i - 1)]) * COLS / (R.w / S) / 2;
        var dzv = (Zf[Math.min(ROWS - 1, r + 1) * COLS + i] - Zf[Math.max(0, r - 1) * COLS + i]) * ROWS / (R.h / S) / 2;
        out[r * COLS + i] = Math.max(0, Math.min(1, 0.45 - dzu * 0.9 - dzv * 1.1));
      }
      return out;
    }
    build(); window.addEventListener("resize", build);
    if (seq) {                                              // a depth-map film strip: frames stacked top to bottom, played during the scream
      shape = function () { return 0; }; build();
      var sim = new Image();
      sim.onload = function () {
        var n = seq.frames, fw = 192, fh = Math.round(fw * (sim.height / n) / sim.width), cv = document.createElement("canvas"); cv.width = fw; cv.height = fh * n;
        var sx = cv.getContext("2d"); sx.drawImage(sim, 0, 0, fw, fh * n);
        var raw = sx.getImageData(0, 0, fw, fh * n).data;
        for (var k = 0; k < n; k++) { var px = new Float32Array(fw * fh); for (var q = 0; q < fw * fh; q++) { var v0 = raw[(k * fw * fh + q) * 4] / 255; px[q] = ZERO ? (v0 >= ZERO ? (v0 - ZERO) / (1 - ZERO) : (v0 - ZERO) / ZERO * THROAT) : Math.max(0, v0 - 0.02); } mapData[k] = { w: fw, h: fh, ar: fw / fh, px: px }; }
        build();
      };
      sim.src = seq.src;
    }
    function seqField(k) {
      if (!seqCache[k]) { var zf = field(0, k); seqCache[k] = { Z: zf, SH: shade(zf) }; }
      return seqCache[k];
    }
    if (maps) {                                             // load the maps, then rebuild with them (no face until they arrive)
      shape = function () { return 0; }; scream = false; build();
      var left = maps.length;
      maps.forEach(function (url, k) {
        var im = new Image();
        im.onload = function () {
          var w = 256, h = Math.round(256 * im.height / im.width), cv = document.createElement("canvas"); cv.width = w; cv.height = h;
          var cx2 = cv.getContext("2d"); cx2.drawImage(im, 0, 0, w, h);
          var raw = cx2.getImageData(0, 0, w, h).data, px = new Float32Array(w * h), lo = 1;
          for (var q = 0; q < w * h; q++) { px[q] = (raw[q * 4] * 0.3 + raw[q * 4 + 1] * 0.59 + raw[q * 4 + 2] * 0.11) / 255; if (px[q] < lo) lo = px[q]; }
          for (q = 0; q < w * h; q++) px[q] = Math.max(0, (px[q] - lo - 0.04) / (1 - lo));   // black background = flat
          mapData[k] = { w: w, h: h, ar: w / h, px: px };
          if (--left === 0) build();
        };
        im.src = url;
      });
    }
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis && trigger === "view" && tl < 0 && !played) { played = true; tl = 0; } }, { threshold: 0.35 }) : null;
    var played = false;
    if (io) io.observe(host); else if (trigger === "view") tl = 0;
    var ht = o.hoverTarget || host;
    if (trigger === "hover") ht.addEventListener("mouseenter", function () { if (tl < 0) tl = 0; });

    var last = performance.now();
    function frame(now) {
      if (!alive) return;
      requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!vis || document.hidden) return;
      if (trigger === "loop") { loopT += dt; if (loopT > LOOP) { loopT = 0; if (tl < 0) tl = 0; } }   // a show every LOOP s
      if (tl >= 0) { tl += dt; if (tl > TL_END) { tl = -1; if (o.onEnd) setTimeout(o.onEnd, 0); } }
      var T = tl < 0 ? -1 : tl, gl = T > 0 && T < 0.4 ? Math.sin(Math.PI * T / 0.4) : 0, LP, E, M = 0;
      if (seq) {
        // glitch burst 0-0.4 s | lines brighten 0.3-1.8 | calm face rises 1.8-4.3 | scream builds 4.3-6.8
        // | no hold: quickly back to calm 6.8-7.6 | held to 8.1 | sinks flat 8.1-9.3 | lines fade 9.3-10.7
        LP = T < 0 ? 0 : T < 9.3 + SD ? ease((T - 0.3) / 1.5) : 1 - ease((T - 9.3 - SD) / 1.4);
        E = T < 0 ? 0 : T < 8.1 + SD ? ease((T - 1.8) / 2.5) : 1 - ease((T - 8.1 - SD) / 1.2);
        if (mapData.length) {
          var use = seq.use || mapData.length, ph = T < 4.3 ? 0 : T < 4.3 + SB ? (T - 4.3) / SB : T < 7.6 + SD ? 1 - (T - 6.8 - SD) / 0.8 : 0;
          var fk = (seq.from || 0) + ease(ph) * (use - 1), kk = Math.round(fk);
          if (seq.tween) {                                   // tween: blend the two nearest frames instead of snapping (smoother, same strip)
            var k0 = Math.floor(fk), k1 = Math.min(k0 + 1, (seq.from || 0) + use - 1), tw = Math.round((fk - k0) * 16) / 16, tkey = k0 + tw;
            if (tw === 0 || k1 === k0) { if (tkey !== seqK) { seqK = tkey; var s0 = seqField(k0); Z = s0.Z; SH = s0.SH; } }
            else if (tkey !== seqK) {
              seqK = tkey; var fa = seqField(k0), fb = seqField(k1), nz = fa.Z.length;
              if (!seqTZ || seqTZ.length !== nz) { seqTZ = new Float32Array(nz); seqTS = new Float32Array(nz); }
              for (var ti = 0; ti < nz; ti++) { seqTZ[ti] = fa.Z[ti] + (fb.Z[ti] - fa.Z[ti]) * tw; seqTS[ti] = fa.SH[ti] + (fb.SH[ti] - fa.SH[ti]) * tw; }
              Z = seqTZ; SH = seqTS;
            }
          } else if (kk !== seqK) { seqK = kk; var sf = seqField(kk); Z = sf.Z; SH = sf.SH; }
          if (T < 0) for (var pre = seq.from || 0; pre < (seq.from || 0) + use; pre++) if (!seqCache[pre]) { seqField(pre); break; }   // warm the cache while idle
        }
      } else {
        // glitch burst 0-0.4 s | lines brighten 0.3-1.6 | face rises 1.6-3.8 | scream 3.8-4.3, held with a shudder to 5.2
        // | snaps flat 5.2-5.45 | lines fade back to rest 5.45-6.8
        LP = T < 0 ? 0 : T < 5.45 ? ease((T - 0.3) / 1.3) : 1 - ease((T - 5.45) / 1.35);
        E = T < 0 ? 0 : T < 5.2 ? ease((T - 1.6) / 2.2) : 1 - Math.min(1, (T - 5.2) / 0.25);
        M = scream && T >= 3.8 ? ease((T - 3.8) / 0.5) : 0;
        if (M > 0 && T < 5.2) E *= 1 + Math.sin(T * 90) * 0.035 * M;   // shudder
        if (M !== lastM) { var qm = Math.round(M * 20) / 20; if (qm !== lastM) { lastM = qm; for (var zi = 0; zi < Z.length; zi++) { Z[zi] = Z0[zi] + (Z1[zi] - Z0[zi]) * qm; SH[zi] = SH0[zi] + (SH1[zi] - SH0[zi]) * qm; } } }
      }
      var fade = LP;
      if (gl > 0.15) host.setAttribute("data-ghost", "glitch"); else host.removeAttribute("data-ghost");
      host.style.setProperty("--ghost", Math.min(1, LP * 0.7 + E * 0.3).toFixed(3));
      g.clearRect(0, 0, W, H);
      if (gl > 0.02) {                                         // stage 1: glitch bars and noise over the screen
        for (var gi = 0; gi < 10 * gl; gi++) {
          var by = R.y + Math.random() * R.h, bh = 1 + Math.random() * 10, bx = R.x + Math.random() * R.w * 0.6;
          g.fillStyle = "rgba(" + col[Math.random() < 0.5 ? 0 : 1].join(",") + "," + (0.25 * gl + Math.random() * 0.3 * gl).toFixed(3) + ")";
          g.fillRect(bx, by, R.w * (0.1 + Math.random() * 0.5), bh);
        }
        if (Math.random() < 0.35 * gl) { g.fillStyle = "rgba(255,255,255," + (0.06 * gl).toFixed(3) + ")"; g.fillRect(R.x, R.y, R.w, R.h); }
      }
      var frontR = LP * ROWS * 1.08;
      if (REST > 0) {                                          // resting scan lines: always there, the effect grows out of them
        var rg = g.createLinearGradient(R.x, 0, R.x + R.w, 0);
        rg.addColorStop(0, "rgb(" + col[0].join(",") + ")"); rg.addColorStop(1, "rgb(" + col[1].join(",") + ")");
        g.strokeStyle = rg; g.lineWidth = 1;
        for (var rr0 = 0; rr0 < ROWS; rr0++) {
          var ra = REST * (1 - Math.max(0, Math.min(1, (frontR - rr0) / 3))); if (ra <= 0.002) continue;
          var ry = Math.round(R.y + (R.h * rr0) / (ROWS - 1)) + 0.5;
          g.globalAlpha = ra; g.beginPath(); g.moveTo(R.x, ry); g.lineTo(R.x + R.w, ry); g.stroke();
        }
        if (GRID) for (var vx = R.x + GRID / 2; vx < R.x + R.w; vx += GRID) {
          var va = REST * (1 - LP); if (va <= 0.002) break;
          g.globalAlpha = va; g.beginPath(); g.moveTo(Math.round(vx) + 0.5, R.y); g.lineTo(Math.round(vx) + 0.5, R.y + R.h); g.stroke();
        }
        g.globalAlpha = 1;
      }
      if (fade < 0.01) return;
      var glitch = gl, cx = R.x + R.w / 2, cy0 = R.y + R.h / 2;
      // the screen never moves: every line keeps its row and x, only lifts by the shape's depth
      function proj(px, py, z) { return [px, py - z * S * 0.9 * E * K]; }
      g.save(); g.beginPath(); g.rect(R.x, R.y, R.w, R.h); g.clip();
      var r, i, base = 0.22 * K, front = LP * ROWS * 1.08;
      var STEP = Math.max(3, Math.round(COLS / 80));   // color stops every few points (fewer on big screens; gradients are the slow part)
      for (r = 0; r < ROWS; r++) {
        var py = R.y + (R.h * r) / (ROWS - 1);
        var rowA = Math.max(0, Math.min(1, (front - r) / 3)); if (rowA <= 0) continue;   // stage 2: lines sweep in from the top
        var lead = front - r < 3 && LP < 1 ? 1 : 0;
        if (Math.random() < 0.05 * glitch) jit[r] = (Math.random() - 0.5) * 26;
        var dj = (jit[r] || 0) * glitch; if (jit[r]) jit[r] *= 0.86;
        if (mode === "lines") {
          var P0 = null, P1 = null, stops = [];
          g.beginPath();
          for (i = 0; i < COLS; i++) {
            var si = Math.max(0, Math.min(COLS - 1, i - shakeCols)), z = Z[r * COLS + si], P = proj(R.x + (R.w * i) / (COLS - 1) + dj, py, z);
            if (i === 0) { g.moveTo(P[0], P[1]); P0 = P; } else g.lineTo(P[0], P[1]);
            if (i % STEP === 0 || i === COLS - 1) stops.push([P[0], i / (COLS - 1), z, SH[r * COLS + si]]);
            P1 = P;
          }
          var grad = g.createLinearGradient(P0[0], 0, P1[0], 0), span = P1[0] - P0[0] || 1, lastT = 0;
          stops.forEach(function (s) {
            var t = Math.max(lastT, Math.min(1, (s[0] - P0[0]) / span)); lastT = t;
            var m = [0, 1, 2].map(function (j) { return Math.round(col[0][j] + (col[1][j] - col[0][j]) * s[1]); });
            var a = rowA * (lead ? 0.7 : base + E * K * (s[2] > 0.01 ? (0.12 + s[3] * 0.75) * Math.min(1, s[2] * 6) : 0));
            grad.addColorStop(t, "rgba(" + m.join(",") + "," + Math.min(1, a).toFixed(3) + ")");
          });
          g.strokeStyle = grad; g.lineWidth = 1; g.stroke();
        } else {
          for (i = 0; i < COLS; i += 2) {
            var zd = Z[r * COLS + i], Q = proj(R.x + (R.w * i) / (COLS - 1) + dj, py, zd), t2 = i / (COLS - 1);
            var md = [0, 1, 2].map(function (j) { return Math.round(col[0][j] + (col[1][j] - col[0][j]) * t2); });
            var ad = rowA * (base + E * K * (zd > 0.01 ? 0.12 + SH[r * COLS + i] * 0.75 : 0)), rad = 1 + zd * E * 2;
            g.fillStyle = "rgba(" + md.join(",") + "," + Math.min(1, ad).toFixed(3) + ")"; g.fillRect(Q[0] - rad / 2, Q[1] - rad / 2, rad, rad);
          }
        }
      }
      if (GRID && mode === "lines") {                          // vertical lines: same lift, so the face reads as a mesh
        for (var vx2 = R.x + GRID / 2; vx2 < R.x + R.w; vx2 += GRID) {
          var ci = Math.max(0, Math.min(COLS - 1, Math.round(((vx2 - R.x) / R.w) * (COLS - 1)))), cs = Math.max(0, Math.min(COLS - 1, ci - shakeCols));
          var tcol = ci / (COLS - 1), mcol = [0, 1, 2].map(function (j) { return Math.round(col[0][j] + (col[1][j] - col[0][j]) * tcol); }).join(",");
          var vg = g.createLinearGradient(0, R.y, 0, R.y + R.h), Q0 = null;
          g.beginPath();
          for (var vr = 0; vr < ROWS; vr++) {
            var vpy = R.y + (R.h * vr) / (ROWS - 1), vz = Z[vr * COLS + cs], Q2 = proj(vx2, vpy, vz);
            if (vr === 0) g.moveTo(Q2[0], Q2[1]); else g.lineTo(Q2[0], Q2[1]);
            if (vr % STEP === 0 || vr === ROWS - 1) {
              var va2 = fade * (base * 0.8 + E * K * (vz > 0.01 ? (0.1 + SH[vr * COLS + cs] * 0.6) * Math.min(1, vz * 6) : 0));
              vg.addColorStop(vr / (ROWS - 1), "rgba(" + mcol + "," + Math.min(1, va2).toFixed(3) + ")");
            }
          }
          g.strokeStyle = vg; g.lineWidth = 1; g.stroke();
        }
      }
      if (E > 0.4) eyes.forEach(function (ep) {
        var px = cx + ep[0] * S, py = cy0 + ep[1] * S;
        var ii = Math.round(((px - R.x) / R.w) * (COLS - 1)), rr = Math.round(((py - R.y) / R.h) * (ROWS - 1));
        var q = proj(px, py, Z[Math.max(0, Math.min(ROWS - 1, rr)) * COLS + Math.max(0, Math.min(COLS - 1, ii))]), al = fade * (E - 0.4) / 0.6;
        g.shadowColor = "rgb(" + col[2].join(",") + ")"; g.shadowBlur = 16; g.fillStyle = "rgba(" + col[2].join(",") + "," + (al * 0.95).toFixed(3) + ")";
        g.beginPath(); g.ellipse(q[0], q[1], S * 0.07, S * 0.018, 0, 0, 6.283); g.fill(); g.shadowBlur = 0;
      });
      g.restore();
    }
    requestAnimationFrame(frame);
    return {
      show: function () { if (tl < 0) tl = 0; }, hide: function () { var cut = seq ? 8.1 + SD : 5.2; if (tl >= 0 && tl < cut) tl = cut; },
      destroy: function () { alive = false; window.removeEventListener("resize", build); if (io) io.disconnect(); host.style.removeProperty("--ghost"); c.remove(); }
    };
  };
})();
