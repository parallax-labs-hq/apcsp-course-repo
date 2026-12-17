// Ghost in the machine: a screen's scan lines stretch like a sheet of plastic as a shape
// (an abstract machine face by default) pushes up from underneath, then sinks back flat.
// Reusable across Parallax course sites: copy this file unchanged, then call it from theme.js:
//
//   PxGhostMachine({
//     host: document.querySelector(".console"),  // element that becomes the screen (canvas covers it)
//     rect: function (w, h, host) { return { x: 0, y: 0, w: w, h: h }; }, // screen area inside host (px)
//     layer: "over",                             // "over" (on top of host content) or "under" (behind it)
//     mode: "lines",                             // "lines" (scan lines) or "dots" (point grid)
//     shape: "face",                             // "face" or function (u, v) -> depth 0..0.7 (u, v in -1..1 around the center)
//     size: 0.42,                                // shape half-height as a share of the screen height
//     eyes: [[-0.29, -0.13], [0.29, -0.13]],     // glowing points on the shape ([] for none)
//     colors: ["#22d3ee", "#6366f1", "#e0fbff"], // line color left, right, eye glow
//     lines: 4.5,                                // px between scan lines (smaller = denser)
//     intensity: 1,                              // 0.4 subtle .. 1.5 strong
//     trigger: "loop",                           // "loop" | "hover" | "view" (once, scrolled in) | "manual"
//     hoverTarget: null,                         // element for "hover" (default host)
//     follow: true                               // the shape turns a little toward the pointer
//   });
//
// While the shape is up, host gets the CSS variable --ghost (0..1), so a page can dim the
// screen's own content: .console .panel-body { opacity: calc(1 - var(--ghost, 0) * 0.85); }
// Returns { show(), hide(), destroy() }. Does nothing under prefers-reduced-motion.
(function () {
  function hex(c) { var m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [34, 211, 238]; }
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  function faceDepth(u, v) {
    var uu = v > 0 ? u / (1 - 0.32 * v) : u;
    var r2 = (uu / 0.74) * (uu / 0.74) + v * v;
    if (r2 >= 1) return 0;
    var z = Math.sqrt(1 - r2) * 0.5;
    z += 0.08 * Math.exp(-Math.pow((v + 0.3) / 0.08, 2)) * (Math.abs(u) < 0.55 ? 1 : 0);                 // brow
    z += 0.24 * Math.max(0, 1 - Math.abs(u) / 0.12) * (v > -0.2 && v < 0.28 ? (v + 0.2) / 0.48 : 0);   // nose
    [-0.29, 0.29].forEach(function (ex) { var d = Math.pow((u - ex) / 0.17, 2) + Math.pow((v + 0.13) / 0.08, 2); if (d < 1) z -= 0.1 * (1 - d); }); // eye sockets
    z += 0.04 * Math.exp(-Math.pow((v - 0.42) / 0.05, 2)) * (Math.abs(u) < 0.2 ? 1 : 0);              // upper lip
    z -= 0.05 * Math.exp(-Math.pow((v - 0.5) / 0.035, 2)) * (Math.abs(u) < 0.2 ? 1 : 0);              // mouth
    z += 0.05 * Math.exp(-Math.pow((v - 0.6) / 0.06, 2)) * (Math.abs(u) < 0.17 ? 1 : 0);              // lower lip
    z += 0.04 * Math.exp(-Math.pow((v - 0.85) / 0.08, 2)) * (Math.abs(u) < 0.25 ? 1 : 0);             // chin
    return Math.max(0, z * (1 - Math.pow(r2, 6)));
  }
  function blur(a, cols, rows, rad) {                 // separable box blur, run twice ~ gaussian
    if (rad < 1) return a;
    var out = a.slice(), tmp = new Float32Array(a.length), pass, r, i, s, n, k;
    for (pass = 0; pass < 2; pass++) {
      for (r = 0; r < rows; r++) for (i = 0; i < cols; i++) { s = 0; n = 0; for (k = -rad; k <= rad; k++) { var j = i + k; if (j >= 0 && j < cols) { s += out[r * cols + j]; n++; } } tmp[r * cols + i] = s / n; }
      for (i = 0; i < cols; i++) for (r = 0; r < rows; r++) { s = 0; n = 0; for (k = -rad; k <= rad; k++) { var q = r + k; if (q >= 0 && q < rows) { s += tmp[q * cols + i]; n++; } } out[r * cols + i] = s / n; }
    }
    return out;
  }
  var NOOP = { show: function () {}, hide: function () {}, destroy: function () {} };

  window.PxGhostMachine = function (o) {
    o = o || {};
    var host = o.host;
    if (!host || !window.HTMLCanvasElement || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return NOOP;
    var mode = o.mode === "dots" ? "dots" : "lines";
    var shape = typeof o.shape === "function" ? o.shape : faceDepth;
    var eyes = o.eyes || (typeof o.shape === "function" ? [] : [[-0.29, -0.13], [0.29, -0.13]]);
    var col = (o.colors || ["#22d3ee", "#6366f1", "#e0fbff"]).map(hex);
    var K = o.intensity == null ? 1 : o.intensity, GAP = o.lines || 4.5, SIZE = o.size || 0.42;
    var trigger = o.trigger || "loop", follow = o.follow !== false;
    var rectFn = o.rect || function (w, h) { return { x: 0, y: 0, w: w, h: h }; };

    var c = document.createElement("canvas");
    c.className = "px-ghost-machine"; c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen;z-index:" + (o.layer === "under" ? -1 : 5);
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    host.appendChild(c);
    var g = c.getContext("2d"), W, H, R, S, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var COLS, ROWS, Z, SH, mouse = { x: 0, y: 0 }, yaw = 0, pitch = 0, vis = true, alive = true;
    var fade = 0, e = 0, goal = 0, loopT = 0, jit = [];

    function build() {
      W = host.clientWidth; H = host.clientHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = rectFn(W, H, host); S = R.h * SIZE;
      ROWS = Math.max(20, Math.round(R.h / GAP)); COLS = Math.max(40, Math.round(R.w / 4));
      var face = new Float32Array(ROWS * COLS), r, i;
      for (r = 0; r < ROWS; r++) for (i = 0; i < COLS; i++) {
        var px = R.x + (R.w * i) / (COLS - 1), py = R.y + (R.h * r) / (ROWS - 1);
        face[r * COLS + i] = shape((px - (R.x + R.w / 2)) / S, (py - (R.y + R.h / 2)) / S);
      }
      // the sheet: soft over the features, stretched in a wide tent around them, pinned at the screen edge
      var soft = blur(face, COLS, ROWS, Math.max(1, Math.round(COLS * 0.006)));
      var tent = blur(face, COLS, ROWS, Math.round(COLS * 0.09));
      Z = new Float32Array(ROWS * COLS); SH = new Float32Array(ROWS * COLS);
      for (r = 0; r < ROWS; r++) for (i = 0; i < COLS; i++) {
        var ex = Math.min(i, COLS - 1 - i) / (COLS * 0.12), ey = Math.min(r, ROWS - 1 - r) / (ROWS * 0.12);
        var pin = ease(Math.min(1, ex)) * ease(Math.min(1, ey));
        Z[r * COLS + i] = Math.max(soft[r * COLS + i], tent[r * COLS + i] * 1.25) * pin;
      }
      for (r = 0; r < ROWS; r++) for (i = 0; i < COLS; i++) {   // light from the upper left
        var dzu = (Z[r * COLS + Math.min(COLS - 1, i + 1)] - Z[r * COLS + Math.max(0, i - 1)]) * COLS / (R.w / S) / 2;
        var dzv = (Z[Math.min(ROWS - 1, r + 1) * COLS + i] - Z[Math.max(0, r - 1) * COLS + i]) * ROWS / (R.h / S) / 2;
        SH[r * COLS + i] = Math.max(0, Math.min(1, 0.45 - dzu * 0.9 - dzv * 1.1));
      }
    }
    build(); window.addEventListener("resize", build);
    function onMove(ev) { var b = host.getBoundingClientRect(); mouse.x = (ev.clientX - b.left) / W - 0.5; mouse.y = (ev.clientY - b.top) / H - 0.5; }
    window.addEventListener("mousemove", onMove);
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis && trigger === "view") goal = 1; }, { threshold: 0.35 }) : null;
    if (io) io.observe(host); else if (trigger === "view") goal = 1;
    var ht = o.hoverTarget || host;
    if (trigger === "hover") { ht.addEventListener("mouseenter", function () { goal = 1; }); ht.addEventListener("mouseleave", function () { goal = 0; }); }

    var last = performance.now();
    function frame(now) {
      if (!alive) return;
      requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!vis || document.hidden) return;
      if (trigger === "loop") { loopT = (loopT + dt) % 18; goal = loopT > 1.5 && loopT < 11 ? 1 : 0; }
      var on = goal > 0 || e > 0.02;
      fade += ((on ? 1 : 0) - fade) * Math.min(1, dt * (on ? 1.8 : 1.4));
      e += (goal - e) * Math.min(1, dt * (goal ? 0.85 : 0.75));
      var E = ease(e);
      host.style.setProperty("--ghost", Math.min(1, fade * 0.4 + E * 0.6).toFixed(3));
      if (follow) { yaw += ((mouse.x * 0.5 + Math.sin(now / 2600) * 0.06) - yaw) * 0.04; pitch += ((mouse.y * 0.3 + Math.sin(now / 3700) * 0.03) - pitch) * 0.04; }
      g.clearRect(0, 0, W, H);
      if (fade < 0.01) return;
      var glitch = 1 - E, cx = R.x + R.w / 2, cy0 = R.y + R.h / 2, F = 1100, cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      function proj(px, py, z) {
        var zz = z * S * 1.5 * E * K, x = px - cx, y = py - cy0 - zz * 0.45;   // lift by depth so the relief reads head-on
        var x2 = x * cyw + zz * syw, z2 = -x * syw + zz * cyw, y2 = y * cp - z2 * sp, z3 = y * sp + z2 * cp, k = F / (F - z3);
        return [cx + x2 * k, cy0 + y2 * k];
      }
      g.save(); g.beginPath(); g.rect(R.x - 40, R.y - 60, R.w + 80, R.h + 120); g.clip();
      var r, i, base = 0.16 * K;
      for (r = 0; r < ROWS; r++) {
        var py = R.y + (R.h * r) / (ROWS - 1);
        if (Math.random() < 0.05 * glitch) jit[r] = (Math.random() - 0.5) * 26;
        var dj = (jit[r] || 0) * glitch; if (jit[r]) jit[r] *= 0.86;
        if (mode === "lines") {
          var P0 = null, P1 = null, stops = [];
          g.beginPath();
          for (i = 0; i < COLS; i++) {
            var z = Z[r * COLS + i], P = proj(R.x + (R.w * i) / (COLS - 1) + dj, py, z);
            if (i === 0) { g.moveTo(P[0], P[1]); P0 = P; } else g.lineTo(P[0], P[1]);
            if (i % 3 === 0 || i === COLS - 1) stops.push([P[0], i / (COLS - 1), z, SH[r * COLS + i]]);
            P1 = P;
          }
          var grad = g.createLinearGradient(P0[0], 0, P1[0], 0), span = P1[0] - P0[0] || 1, lastT = 0;
          stops.forEach(function (s) {
            var t = Math.max(lastT, Math.min(1, (s[0] - P0[0]) / span)); lastT = t;
            var m = [0, 1, 2].map(function (j) { return Math.round(col[0][j] + (col[1][j] - col[0][j]) * s[1]); });
            var a = fade * (base + E * K * (s[2] * 0.9 + s[2] > 0.01 ? (0.12 + s[3] * 0.75) * Math.min(1, s[2] * 6) : 0));
            grad.addColorStop(t, "rgba(" + m.join(",") + "," + Math.min(1, a).toFixed(3) + ")");
          });
          g.strokeStyle = grad; g.lineWidth = 1; g.stroke();
        } else {
          for (i = 0; i < COLS; i += 2) {
            var zd = Z[r * COLS + i], Q = proj(R.x + (R.w * i) / (COLS - 1) + dj, py, zd), t2 = i / (COLS - 1);
            var md = [0, 1, 2].map(function (j) { return Math.round(col[0][j] + (col[1][j] - col[0][j]) * t2); });
            var ad = fade * (base + E * K * (zd > 0.01 ? 0.12 + SH[r * COLS + i] * 0.75 : 0)), rad = 1 + zd * E * 2;
            g.fillStyle = "rgba(" + md.join(",") + "," + Math.min(1, ad).toFixed(3) + ")"; g.fillRect(Q[0] - rad / 2, Q[1] - rad / 2, rad, rad);
          }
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
      show: function () { goal = 1; }, hide: function () { goal = 0; },
      destroy: function () { alive = false; window.removeEventListener("resize", build); window.removeEventListener("mousemove", onMove); if (io) io.disconnect(); host.style.removeProperty("--ghost"); c.remove(); }
    };
  };
})();
