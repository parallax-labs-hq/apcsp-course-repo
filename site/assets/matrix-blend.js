// Matrix blend: a quick glitch, then the whole page turns into raised cyan 0s and 1s (panels become
// slabs, text becomes ridges of digits, pictures become digit relief), holds a moment, then turns back.
// Draws on one fixed canvas over the page from a snapshot of what is on screen; the page itself never changes.
//
//   var mb = PxMatrixBlend({
//     order: "rain",          // "rain" (top down, each column its own speed) | "ripple" (out from origin) | "scatter" (random cells)
//     origin: element,        // where a ripple starts (default: screen center)
//     cell: 10,               // px per digit row (digit columns are 0.7 of that)
//     depth: 3,               // px a fully raised digit lifts (the 3D)
//     hold: 1.6,              // seconds fully converted
//     colors: ["#00d4f0", "#5b4cff", "#e0fbff"],   // digit cyan, shadow tint, highlight
//     onEnd: null
//   });
//   mb.play();
// Does nothing under prefers-reduced-motion.
(function () {
  function hex(c) { var m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [0, 212, 240]; }
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  var SLABS = ".top, .panel, .card, .btn, button, .chip-project, .console, .job, .stat, input, .divider, .packet, .side-head, footer";
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CANVAS: 1, SVG: 1 };

  window.PxMatrixBlend = function (o) {
    o = o || {};
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return { play: function () { if (o.onEnd) o.onEnd(); }, destroy: function () {} };
    var CH = o.cell || 10, CW = Math.max(5, Math.round(CH * 0.7)), DEPTH = o.depth == null ? 3 : o.depth, HOLD = o.hold == null ? 1.6 : o.hold;
    var ORDER = o.order || "rain", col = (o.colors || ["#00d4f0", "#5b4cff", "#e0fbff"]).map(hex);
    var T_GL = 0.35, T_IN = 1.3, T_OUT = 1.2, HEAD = 0.14;
    var cv = document.createElement("canvas"); cv.className = "px-matrix-blend"; cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:8000;display:none";
    document.body.appendChild(cv);
    var g = cv.getContext("2d"), W, H, COLS, ROWS, dpr, atlas, LV = 10, running = false, raf = 0, t0 = 0;
    var hgt, bri, used, dl, dig, imgCache = {};

    function makeAtlas() {                                       // "0" and "1" in LV brightness levels: row 0 face, row 1 shadow, row 2 head (white)
      atlas = document.createElement("canvas"); atlas.width = CW * dpr * 2 * LV; atlas.height = CH * dpr * 3;
      var a = atlas.getContext("2d"); a.scale(dpr, dpr); a.textAlign = "center"; a.textBaseline = "middle";
      a.font = "700 " + Math.round(CH * 0.95) + "px ui-monospace, 'JetBrains Mono', Menlo, Consolas, monospace";
      for (var lv = 0; lv < LV; lv++) for (var d = 0; d < 2; d++) {
        var x = (lv * 2 + d) * CW + CW / 2, k = (lv + 1) / LV;
        var face = col[0].map(function (c, j) { return Math.min(255, Math.round(c * (0.45 + 0.55 * k) + col[2][j] * 0.55 * k * k * k)); });
        if (lv >= LV - 3) { a.shadowColor = "rgba(" + col[0].join(",") + ",0.9)"; a.shadowBlur = 3 + (lv - LV + 3) * 2; }   // top levels glow
        a.fillStyle = "rgba(" + face.join(",") + "," + (0.35 + 0.65 * k).toFixed(3) + ")"; a.fillText(String(d), x, CH / 2); a.shadowBlur = 0;
        a.fillStyle = "rgba(" + col[1].map(function (c) { return Math.round(c * 0.45); }).join(",") + "," + (0.35 + 0.5 * k).toFixed(3) + ")"; a.fillText(String(d), x, CH * 1.5);
        a.fillStyle = "rgba(" + col[2].join(",") + ",1)"; a.shadowColor = "rgb(" + col[0].join(",") + ")"; a.shadowBlur = 6; a.fillText(String(d), x, CH * 2.5); a.shadowBlur = 0;
      }
    }
    function visible(r) { return r.width > 2 && r.height > 2 && r.bottom > 0 && r.right > 0 && r.top < H && r.left < W; }
    function layer() { var c = document.createElement("canvas"); c.width = COLS; c.height = ROWS; var x = c.getContext("2d"); x.scale(1 / CW, 1 / CH); return x; }
    function snapshot() {                                        // what is on screen now, as per-cell height and brightness
      W = innerWidth; H = innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      COLS = Math.ceil(W / CW); ROWS = Math.ceil(H / CH); makeAtlas();
      var S = layer(), E = layer(), T = layer(), I = layer(), B = layer();
      S.fillStyle = "rgba(255,255,255,0.4)"; E.strokeStyle = "#fff"; E.lineWidth = CW * 1.1;
      document.querySelectorAll(o.slabs || SLABS).forEach(function (el) {
        if (cv.contains(el) || el.closest(".mb-bar")) return;
        var r = el.getBoundingClientRect(); if (!visible(r)) return;
        var rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
        [S, E].forEach(function (L) { L.beginPath(); if (L.roundRect) L.roundRect(r.left, r.top, r.width, r.height, Math.min(rad, r.height / 2)); else L.rect(r.left, r.top, r.width, r.height); });
        S.fill(); E.stroke();                                  // fill = the slab, stroke = its bright rim
      });
      var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        for (var p = n.parentElement; p; p = p.parentElement) { if (SKIP[p.tagName.toUpperCase()] || p.classList.contains("mb-bar") || p.classList.contains("sr-only")) return NodeFilter.FILTER_REJECT; if (p === document.body) break; }
        return NodeFilter.FILTER_ACCEPT; } });
      var rng = document.createRange(), n;
      T.fillStyle = "#fff";
      while ((n = tw.nextNode())) {
        var cs = getComputedStyle(n.parentElement); if (cs.visibility === "hidden" || +cs.opacity === 0) continue;
        rng.selectNodeContents(n); var rects = rng.getClientRects(), fs = parseFloat(cs.fontSize) || 16;
        if (rects.length === 1 && fs >= 26 && visible(rects[0])) {            // big type keeps its letter shapes
          T.font = cs.fontWeight + " " + fs + "px " + cs.fontFamily; T.textBaseline = "middle";
          T.fillText(n.nodeValue.trim(), rects[0].left, rects[0].top + rects[0].height / 2);
        } else for (var k = 0; k < rects.length; k++) {                        // body text: a ridge per line of words
          var q = rects[k]; if (!visible(q)) continue;
          var hh = Math.max(CH * 0.8, fs * 0.62); T.fillRect(q.left, q.top + (q.height - hh) / 2, q.width, hh);
        }
      }
      var pics = [];
      document.querySelectorAll("img, [class*='art'], .hero").forEach(function (el) {
        if (cv.contains(el)) return; var r = el.getBoundingClientRect(); if (!visible(r)) return;
        var src = el.tagName === "IMG" ? el.currentSrc || el.src : (/url\(["']?([^"')]+)/.exec(getComputedStyle(el).backgroundImage) || [])[1];
        if (src) pics.push([src, r, r.width * r.height > W * H * 0.3 && el.tagName !== "IMG"]);   // big CSS backdrops are a faint texture, not a feature
      });
      return Promise.all(pics.map(function (p) {
        return new Promise(function (res) {
          var im = imgCache[p[0]]; if (im && im.complete) return res([im, p[1], p[2]]);
          im = new Image(); im.onload = function () { imgCache[p[0]] = im; res([im, p[1], p[2]]); }; im.onerror = function () { res(null); }; im.src = p[0];
        });
      })).then(function (list) {
        list.forEach(function (it) {                              // cover-fit like the page does
          if (!it) return; var im = it[0], r = it[1], L = it[2] ? B : I, s = Math.max(r.width / im.width, r.height / im.height), w = im.width * s, h = im.height * s;
          L.save(); L.beginPath(); L.rect(r.left, r.top, r.width, r.height); L.clip(); L.drawImage(im, r.left + (r.width - w) / 2, r.top + (r.height - h) / 2, w, h); L.restore();
        });
        var sd = S.getImageData(0, 0, COLS, ROWS).data, ed = E.getImageData(0, 0, COLS, ROWS).data, bd = B.getImageData(0, 0, COLS, ROWS).data, td = T.getImageData(0, 0, COLS, ROWS).data, id = I.getImageData(0, 0, COLS, ROWS).data, N = COLS * ROWS, i;
        hgt = new Float32Array(N); bri = new Float32Array(N); used = new Uint8Array(N); dl = new Float32Array(N); dig = new Uint8Array(N);
        for (i = 0; i < N; i++) {
          var s = sd[i * 4 + 3] / 255, t = td[i * 4 + 3] / 255, a = id[i * 4 + 3] / 255, l = a ? (id[i * 4] * 0.3 + id[i * 4 + 1] * 0.55 + id[i * 4 + 2] * 0.15) / 255 : 0;
          var e = ed[i * 4 + 3] / 255, ba = bd[i * 4 + 3] / 255, bl = ba ? (bd[i * 4] * 0.3 + bd[i * 4 + 1] * 0.55 + bd[i * 4 + 2] * 0.15) / 255 : 0;
          hgt[i] = Math.min(1, s * 0.45 + e * 0.25 + t * 0.9 + a * (0.15 + l * 0.65) + ba * bl * 0.15);
          bri[i] = Math.min(1, 0.04 + s * 0.16 + e * 0.7 + t * 1.0 + a * (0.3 + l * 0.8) + ba * bl * 0.3);
          used[i] = (s > 0.08 || e > 0.2 || t > 0.15 || (a > 0.3 && l > 0.06)) ? 1 : (ba * bl > 0.12 && Math.random() < 0.55) || Math.random() < 0.06 ? 2 : 0;   // 2 = faint background digit
          dig[i] = Math.random() < 0.5 ? 1 : 0;
        }
        var lit = new Float32Array(N);                             // light from the upper left: raised edges facing it glow, the far edges fall into shadow
        for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
          i = y * COLS + x; var up = y ? hgt[i - COLS] : 0, lf = x ? hgt[i - 1] : 0, dn = y < ROWS - 1 ? hgt[i + COLS] : 0, rt = x < COLS - 1 ? hgt[i + 1] : 0;
          lit[i] = Math.max(0, Math.min(1, bri[i] + (hgt[i] - up) * 0.55 + (hgt[i] - lf) * 0.35 - (hgt[i] - dn) * 0.25 - (hgt[i] - rt) * 0.15));
        }
        bri = lit;
        var oc = [W / 2, H / 2];
        if (ORDER === "ripple" && o.origin) { var orr = o.origin.getBoundingClientRect(); oc = [orr.left + orr.width / 2, orr.top + orr.height / 2]; }
        var maxD = Math.max(Math.hypot(oc[0], oc[1]), Math.hypot(W - oc[0], oc[1]), Math.hypot(oc[0], H - oc[1]), Math.hypot(W - oc[0], H - oc[1]));
        var colOff = []; for (var cx = 0; cx < COLS; cx++) colOff[cx] = Math.random();
        for (y = 0; y < ROWS; y++) for (x = 0; x < COLS; x++) {
          i = y * COLS + x;
          dl[i] = ORDER === "scatter" ? Math.random() : ORDER === "ripple" ? Math.min(1, Math.hypot(x * CW - oc[0], y * CH - oc[1]) / maxD * 0.88 + Math.random() * 0.12)
            : Math.min(1, (y / ROWS) * 0.72 + colOff[x] * 0.28);
        }
      });
    }
    function frame(now) {
      if (!running) return;
      var T = (now - t0) / 1000, END = T_GL + T_IN + HEAD + HOLD + T_OUT + 0.1;
      g.clearRect(0, 0, W, H);
      if (T < T_GL) {                                              // quick glitch: bars and a flash
        var gl = Math.sin(Math.PI * T / T_GL);
        for (var b = 0; b < 12 * gl; b++) {
          g.fillStyle = "rgba(" + col[Math.random() < 0.5 ? 0 : 1].join(",") + "," + (0.2 + Math.random() * 0.35 * gl).toFixed(3) + ")";
          g.fillRect(Math.random() * W * 0.6, Math.random() * H, W * (0.1 + Math.random() * 0.5), 1 + Math.random() * 12);
        }
      }
      var tIn = T - T_GL, tOut = T - (T_GL + T_IN + HEAD + HOLD), N = COLS * ROWS, cw = CW * dpr, ch = CH * dpr;
      for (var y = 0; y < ROWS; y++) {
        var run = -1;
        for (var x = 0; x <= COLS; x++) {                          // dark backing, merged into runs per row (hides the page cell by cell)
          var i = y * COLS + x, on = x < COLS && tIn >= dl[i] * T_IN && !(tOut >= dl[i] * T_OUT);
          if (on && run < 0) run = x;
          if (!on && run >= 0) { g.fillStyle = "rgba(2,6,16,0.96)"; g.fillRect(run * CW, y * CH, (x - run) * CW, CH); run = -1; }
        }
      }
      for (var k = 0; k < N; k++) {
        if (!used[k]) continue;
        var a = tIn - dl[k] * T_IN; if (a < 0) continue;
        if (tOut >= dl[k] * T_OUT) continue;
        var x2 = (k % COLS) * CW, y2 = ((k / COLS) | 0) * CH;
        if (Math.random() < 0.025) dig[k] ^= 1;                   // flicker
        var d = dig[k], lv = used[k] === 2 ? Math.min(2, Math.round(bri[k] * 6)) : Math.min(LV - 1, Math.round(bri[k] * (LV - 1)));
        var leave = tOut > 0 ? (tOut - dl[k] * T_OUT) : -1;
        if (a < HEAD || (leave > -HEAD && leave < 0)) { g.drawImage(atlas, (lv * 2 + d) * cw, ch * 2, cw, ch, x2, y2, CW, CH); continue; }   // white head as the rain passes
        var lift = used[k] === 2 ? 0 : hgt[k] * DEPTH * ease(Math.min(1, (a - HEAD) / 0.35));
        if (lift > 0.4) g.drawImage(atlas, (lv * 2 + d) * cw, ch, cw, ch, x2 + lift * 0.6, y2 + lift * 0.9, CW, CH);                       // extrusion shadow
        g.drawImage(atlas, (lv * 2 + d) * cw, 0, cw, ch, x2 - lift * 0.5, y2 - lift * 0.8, CW, CH);                                       // raised face
      }
      if (T > END) { stop(); if (o.onEnd) o.onEnd(); return; }
      raf = requestAnimationFrame(frame);
    }
    function stop() { running = false; cancelAnimationFrame(raf); g.clearRect(0, 0, W || 0, H || 0); cv.style.display = "none"; }
    return {
      play: function () {
        stop(); running = true;
        snapshot().then(function () { if (!running) return; cv.style.display = "block"; t0 = performance.now(); raf = requestAnimationFrame(frame); });
      },
      stop: stop,
      destroy: function () { stop(); cv.remove(); }
    };
  };
})();
