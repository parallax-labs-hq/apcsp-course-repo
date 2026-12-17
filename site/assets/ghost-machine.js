// Ghost in the machine: screen scan lines (or a dot grid) warp toward the viewer and assemble
// into a shape (an abstract machine face by default), then flatten back into the screen.
// Reusable across Parallax course sites: copy this file unchanged, then call it from theme.js:
//
//   PxGhostMachine({
//     host: document.querySelector(".hero"),   // element to draw in (canvas fills it, sits behind content)
//     mode: "lines",                           // "lines" (warped scan lines) or "dots" (point grid)
//     shape: "face",                           // "face" (built-in) or function (u, v) -> depth 0..0.7, u,v in -1..1
//     eyes: [[-0.29, -0.13], [0.29, -0.13]],   // glowing points on the shape ([] for none)
//     colors: ["#22d3ee", "#6366f1", "#e0fbff"], // left line color, right line color, eye glow
//     intensity: 1,                            // 0.3 subtle .. 1.5 strong (depth + brightness)
//     trigger: "loop",                         // "loop" | "hover" (while pointer is over hoverTarget) | "view" (once, when scrolled in) | "manual"
//     hoverTarget: null,                       // element for trigger "hover" (defaults to host)
//     place: function (w, h, host) { return { x: w / 2, y: h / 2, s: h * 0.3 }; }, // center + half-height in px
//     follow: true,                            // shape turns a little toward the pointer
//     before: null                             // child of host to insert the canvas before (default: first child)
//   });
//
// Returns { show(), hide(), destroy() }. Does nothing (returns no-ops) under prefers-reduced-motion.
(function () {
  function hex(c) { var m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [34, 211, 238]; }
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  function faceDepth(u, v) {
    var uu = v > 0 ? u / (1 - 0.32 * v) : u;
    var r2 = (uu / 0.74) * (uu / 0.74) + v * v;
    if (r2 >= 1) return 0;
    var z = Math.sqrt(1 - r2) * 0.5;
    z += 0.07 * Math.exp(-Math.pow((v + 0.3) / 0.08, 2)) * (Math.abs(u) < 0.55 ? 1 : 0);                 // brow
    z += 0.22 * Math.max(0, 1 - Math.abs(u) / 0.11) * (v > -0.2 && v < 0.28 ? (v + 0.2) / 0.48 : 0);   // nose
    [-0.29, 0.29].forEach(function (ex) { var d = Math.pow((u - ex) / 0.17, 2) + Math.pow((v + 0.13) / 0.08, 2); if (d < 1) z -= 0.09 * (1 - d); }); // eye sockets
    z -= 0.04 * Math.exp(-Math.pow((v - 0.5) / 0.04, 2)) * (Math.abs(u) < 0.2 ? 1 : 0);                // mouth
    z += 0.035 * Math.exp(-Math.pow((v - 0.6) / 0.06, 2)) * (Math.abs(u) < 0.17 ? 1 : 0);              // lower lip
    return Math.max(0, z * (1 - Math.pow(r2, 6)));
  }
  var NOOP = { show: function () {}, hide: function () {}, destroy: function () {} };

  window.PxGhostMachine = function (o) {
    o = o || {};
    var host = o.host;
    if (!host || !window.HTMLCanvasElement || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return NOOP;
    var mode = o.mode === "dots" ? "dots" : "lines";
    var depth = typeof o.shape === "function" ? o.shape : faceDepth;
    var eyes = o.eyes || (typeof o.shape === "function" ? [] : [[-0.29, -0.13], [0.29, -0.13]]);
    var col = (o.colors || ["#22d3ee", "#6366f1", "#e0fbff"]).map(hex);
    var K = o.intensity == null ? 1 : o.intensity;
    var trigger = o.trigger || "loop";
    var place = o.place || function (w, h) { return { x: w / 2, y: h / 2, s: Math.min(h * 0.3, 210) }; };
    var follow = o.follow !== false;

    var c = document.createElement("canvas");
    c.className = "px-ghost-machine"; c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;mix-blend-mode:screen";
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    host.insertBefore(c, o.before && o.before.parentNode === host ? o.before : host.firstChild);
    var g = c.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), P = { x: 0, y: 0, s: 150 };
    var mouse = { x: 0, y: 0 }, yaw = 0, pitch = 0, vis = true, alive = true;
    var fade = 0, e = 0, goal = 0, loopT = 0, jit = [];

    function size() { W = host.clientWidth; H = host.clientHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); P = place(W, H, host); }
    size(); window.addEventListener("resize", size);
    function onMove(ev) { var b = host.getBoundingClientRect(); mouse.x = (ev.clientX - b.left - P.x) / W; mouse.y = (ev.clientY - b.top - P.y) / H; }
    host.addEventListener("mousemove", onMove);
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis && trigger === "view") goal = 1; }, { threshold: 0.35 }) : null;
    if (io) io.observe(host); else if (trigger === "view") goal = 1;
    var ht = o.hoverTarget || host;
    if (trigger === "hover") { ht.addEventListener("mouseenter", function () { goal = 1; }); ht.addEventListener("mouseleave", function () { goal = 0; }); ht.addEventListener("focusin", function () { goal = 1; }); ht.addEventListener("focusout", function () { goal = 0; }); }

    var last = performance.now();
    function frame(now) {
      if (!alive) return;
      requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!vis || document.hidden) return;
      if (trigger === "loop") { loopT = (loopT + dt) % 17; goal = loopT > 1.5 && loopT < 10.5 ? 1 : 0; }
      // fade leads on the way in, e (assembly) leads on the way out
      var on = goal > 0 || e > 0.02;
      fade += ((on ? 1 : 0) - fade) * Math.min(1, dt * (on ? 1.6 : 1.2));
      e += (goal - e) * Math.min(1, dt * (goal ? 0.9 : 0.8));
      if (trigger === "loop" && loopT > 13) fade *= 0.95;
      var E = ease(e);
      if (follow) { yaw += ((mouse.x * 1.4 + Math.sin(now / 2600) * 0.12) - yaw) * 0.04; pitch += ((mouse.y * 0.8 + Math.sin(now / 3700) * 0.05) - pitch) * 0.04; }
      g.clearRect(0, 0, W, H);
      if (fade < 0.01) return;
      var glitch = 1 - E, S = P.s, F = 900, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      function proj(u, v, z) {
        var zz = z * S * 1.7 * E * K, x = u * S, y = v * S - zz * 0.35;   // lift by depth so relief reads head-on
        var x2 = x * cy + zz * sy, z2 = -x * sy + zz * cy, y2 = y * cp - z2 * sp, z3 = y * sp + z2 * cp, k = F / (F - z3);
        return [P.x + x2 * k, P.y + y2 * k, k];
      }
      var ROWS = mode === "dots" ? 44 : 36, COLS = mode === "dots" ? 40 : 96, U = mode === "dots" ? 0.95 : 1.5, r, i;
      function rgba(u, a) { var t = (u + U) / (2 * U), m = [0, 1, 2].map(function (j) { return Math.round(col[0][j] + (col[1][j] - col[0][j]) * t); }); return "rgba(" + m.join(",") + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")"; }
      for (r = 0; r < ROWS; r++) {
        var v = -1.15 + (2.3 * r) / (ROWS - 1);
        if (Math.random() < 0.06 * glitch) jit[r] = (Math.random() - 0.5) * 0.45;
        var dj = (jit[r] || 0) * glitch; if (jit[r]) jit[r] *= 0.88;
        var pts = [];
        for (i = 0; i <= COLS; i++) { var u = -U + (2 * U * i) / COLS, z = depth(u, v); pts.push([u, z, proj(u + dj, v, z)]); }
        if (mode === "lines") {
          var base = fade * 0.2 * K, grad = g.createLinearGradient(P.x - U * S, 0, P.x + U * S, 0);
          grad.addColorStop(0, rgba(-U, 0)); grad.addColorStop(0.25, rgba(-U / 2, base)); grad.addColorStop(0.75, rgba(U / 2, base)); grad.addColorStop(1, rgba(U, 0));
          g.beginPath(); pts.forEach(function (p, j) { j ? g.lineTo(p[2][0], p[2][1]) : g.moveTo(p[2][0], p[2][1]); });
          g.strokeStyle = grad; g.lineWidth = 1; g.stroke();
          for (i = 1; i < pts.length; i++) {                                       // brighter where the shape rises
            var zz2 = Math.max(pts[i][1], pts[i - 1][1]); if (zz2 < 0.01) continue;
            g.beginPath(); g.moveTo(pts[i - 1][2][0], pts[i - 1][2][1]); g.lineTo(pts[i][2][0], pts[i][2][1]);
            g.strokeStyle = rgba(pts[i][0], fade * E * K * (0.15 + zz2 * 1.4)); g.lineWidth = 1 + zz2 * 1.2; g.stroke();
          }
        } else {
          pts.forEach(function (p) {
            if (Math.abs(p[0]) > 0.92) return;
            var a = fade * (0.12 + 1.5 * p[1] * E) * K, rad = (0.9 + 1.6 * p[1] * E) * p[2][2];
            g.fillStyle = rgba(p[0], a); g.fillRect(p[2][0] - rad / 2, p[2][1] - rad / 2, rad, rad);
          });
        }
      }
      if (E > 0.35) eyes.forEach(function (ep) {
        var q = proj(ep[0], ep[1], depth(ep[0], ep[1])), al = fade * (E - 0.35) / 0.65;
        g.shadowColor = "rgb(" + col[2].join(",") + ")"; g.shadowBlur = 14; g.fillStyle = "rgba(" + col[2].join(",") + "," + (al * 0.95).toFixed(3) + ")";
        g.beginPath(); g.ellipse(q[0], q[1], S * 0.06 * q[2], S * 0.016 * q[2], 0, 0, 6.283); g.fill(); g.shadowBlur = 0;
      });
    }
    requestAnimationFrame(frame);
    return {
      show: function () { goal = 1; }, hide: function () { goal = 0; },
      destroy: function () { alive = false; window.removeEventListener("resize", size); host.removeEventListener("mousemove", onMove); if (io) io.disconnect(); c.remove(); }
    };
  };
})();
