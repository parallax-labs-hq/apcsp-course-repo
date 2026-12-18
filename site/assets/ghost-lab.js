// Ghost lab: parallax's review page for the ghost-in-the-machine scream (open the home page with ?ghostlab, or ?ghostlab=7 to start at #7).
// Plays numbered versions one after another on the Course monitor with a big label, so parallax can say "use #N".
// Temporary: remove this file (and the ?ghostlab hook in theme.js) once a version is picked.
(function () {
  var VERSIONS = [{"n":1,"src":"/assets/art/ghost-lab-01.webp","frames":10,"desc":"Clip 1, straight, mesh","grid":9,"depth":0.23,"throat":1.8},
    {"n":2,"src":"/assets/art/ghost-lab-02.webp","frames":14,"desc":"Clip 1 plus its late wide scream, lines only","grid":0,"depth":0.23,"throat":1.8},
    {"n":3,"src":"/assets/art/ghost-lab-03.webp","frames":14,"desc":"Original calm, clip 1 scream, original peak, deep throat","grid":9,"depth":0.25,"throat":2.4},
    {"n":4,"src":"/assets/art/ghost-lab-04.webp","frames":10,"desc":"Clip 1, heavy slime, slower","grid":9,"depth":0.25,"throat":2.0,"build":3.5},
    {"n":5,"src":"/assets/art/ghost-lab-05.webp","frames":16,"desc":"Clip 2, straight, mesh","grid":9,"depth":0.23,"throat":1.8},
    {"n":6,"src":"/assets/art/ghost-lab-06.webp","frames":14,"desc":"Clip 2 build into clip 3 peak","grid":9,"depth":0.24,"throat":2.0},
    {"n":7,"src":"/assets/art/ghost-lab-07.webp","frames":22,"desc":"Clip 2 long, heavy slime, slower, lines only","grid":0,"depth":0.25,"throat":2.0,"build":3.5},
    {"n":8,"src":"/assets/art/ghost-lab-08.webp","frames":16,"desc":"Original start into clip 2, narrow mouth","grid":9,"depth":0.23,"throat":2.0},
    {"n":9,"src":"/assets/art/ghost-lab-09.webp","frames":28,"desc":"Clip 3, straight, mesh","grid":9,"depth":0.23,"throat":1.8,"build":3.0},
    {"n":10,"src":"/assets/art/ghost-lab-10.webp","frames":17,"desc":"Clip 3, fast jump to peak, deepest throat","grid":9,"depth":0.23,"throat":2.6},
    {"n":11,"src":"/assets/art/ghost-lab-11.webp","frames":28,"desc":"Clip 3, heavy slime, more depth, slower","grid":9,"depth":0.28,"throat":2.0,"build":3.5},
    {"n":12,"src":"/assets/art/ghost-lab-12.webp","frames":17,"desc":"Clip 1 start into clip 3 peak, lines only","grid":0,"depth":0.24,"throat":2.0},
    {"n":13,"src":"/assets/art/ghost-lab-13.webp","frames":10,"desc":"Clip 4, straight, mesh","grid":9,"depth":0.23,"throat":1.8},
    {"n":14,"src":"/assets/art/ghost-lab-14.webp","frames":11,"desc":"Clip 4 plus its late wide scream","grid":9,"depth":0.24,"throat":2.2},
    {"n":15,"src":"/assets/art/ghost-lab-15.webp","frames":15,"desc":"Clip 4 into original peak, heavy slime","grid":9,"depth":0.25,"throat":2.0},
    {"n":16,"src":"/assets/art/ghost-lab-16.webp","frames":24,"desc":"Mix of all: clip 4 calm, clip 3 build, clip 2 peak, slower","grid":9,"depth":0.25,"throat":2.2,"build":3.5},
    {"n":17,"src":"/assets/art/ghost-lab-17.webp","frames":28,"desc":"Blend of 5, 9, 11, 13: clips 2-4 averaged, 28 frames","grid":9,"depth":0.25,"throat":1.9,"build":3.0},
    {"n":18,"src":"/assets/art/ghost-lab-18.webp","frames":72,"desc":"Same blend, 72 frames (every video frame)","grid":9,"depth":0.25,"throat":1.9,"build":3.0},
    {"n":19,"src":"/assets/art/ghost-lab-17.webp","frames":28,"desc":"Blend, 28 frames + tween (in-betweens drawn live)","grid":9,"depth":0.25,"throat":1.9,"build":3.0,"tween":true},
    {"n":20,"src":"/assets/art/ghost-lab-18.webp","frames":72,"desc":"Blend, 72 frames + tween (smoothest)","grid":9,"depth":0.25,"throat":1.9,"build":3.0,"tween":true},
    {"n":21,"src":"/assets/art/ghost-lab-17.webp","frames":28,"desc":"#19 across the whole screen, page dims behind it","grid":9,"depth":0.25,"throat":1.9,"build":3.0,"tween":true,"full":0.8},
    {"n":22,"src":"/assets/art/ghost-lab-17.webp","frames":28,"desc":"#19 across the whole screen, page stays lit","grid":9,"depth":0.25,"throat":1.9,"build":3.0,"tween":true,"full":0.25}];
  var monitor = document.querySelector(".hero .console"); if (!monitor || !window.PxGhostMachine) return;
  var css = document.createElement("style");
  css.textContent = ".gl-bar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:18px;padding:12px 22px;border-radius:14px;background:rgba(8,10,24,.92);border:1px solid rgba(0,212,240,.5);box-shadow:0 10px 40px rgba(0,0,0,.6);font-family:inherit;color:#e0fbff}" +
    ".gl-num{font:800 56px/1 Sora,system-ui,sans-serif;background:linear-gradient(90deg,#00d4f0,#1aa8ff 50%,#5b4cff);-webkit-background-clip:text;background-clip:text;color:transparent;min-width:2.4ch;text-align:center}" +
    ".gl-desc{max-width:34ch;font-size:15px;line-height:1.35}.gl-desc small{display:block;opacity:.65;margin-top:4px;font-size:12px}" +
    ".gl-bar button{white-space:nowrap;font:600 15px system-ui,sans-serif;color:#e0fbff;background:rgba(0,212,240,.12);border:1px solid rgba(0,212,240,.45);border-radius:9px;padding:9px 14px;cursor:pointer}.gl-bar button:hover{background:rgba(0,212,240,.25)}" +
    ".gl-tag{position:absolute;right:10px;bottom:8px;z-index:5;font:800 34px/1 Sora,system-ui,sans-serif;color:#e0fbff;text-shadow:0 0 12px #00d4f0;pointer-events:none}";
  document.head.appendChild(css);
  var bar = document.createElement("div"); bar.className = "gl-bar";
  bar.innerHTML = '<button data-a="prev">&#9664; Prev</button><div class="gl-num"></div><div class="gl-desc"></div><button data-a="replay">Replay</button><button data-a="auto"></button><button data-a="next">Next &#9654;</button>';
  document.body.appendChild(bar);
  if (getComputedStyle(monitor).position === "static") monitor.style.position = "relative";
  var tag = document.createElement("div"); tag.className = "gl-tag"; monitor.appendChild(tag);
  var m = /[?&]ghostlab=(\d+)/.exec(location.search), i = m ? Math.max(0, Math.min(VERSIONS.length - 1, +m[1] - 1)) : 0;
  var auto = true, gm = null, timer = 0, token = 0, full = null;
  function label() { bar.querySelector('[data-a="auto"]').textContent = auto ? "Pause auto" : "Auto play"; }
  function play(n) {
    i = (n + VERSIONS.length) % VERSIONS.length; var v = VERSIONS[i], my = ++token;
    clearTimeout(timer); if (gm) gm.destroy();
    bar.querySelector(".gl-num").textContent = "#" + v.n; tag.textContent = "#" + v.n;
    bar.querySelector(".gl-desc").innerHTML = v.desc + "<small>" + (v.full ? "full screen &middot; " : "") + (v.grid ? "mesh" : "lines only") + " &middot; depth " + v.depth + " &middot; throat " + v.throat + (v.build ? " &middot; scream " + v.build + " s" : "") + " &middot; " + v.frames + " frames" + (v.tween ? " + tween" : "") + " &middot; " + (i + 1) + " of " + VERSIONS.length + "</small>";
    history.replaceState(null, "", "?ghostlab=" + v.n);
    if (full) { full.remove(); full = null; }
    var host = monitor;
    if (v.full) {   // whole-screen test: a fixed layer over the page; the page dims behind it by v.full while the ghost shows
      full = document.createElement("div");
      full.style.cssText = "position:fixed;inset:0;z-index:9000;pointer-events:none;background:rgba(4,6,18,calc(var(--ghost,0)*" + v.full + "))";
      document.body.appendChild(full); host = full;
    }
    var img = new Image(); img.onload = function () {
      if (my !== token) return;
      gm = window.PxGhostMachine({
        host: host, layer: "over",
        rect: v.full ? function (w, h) { return { x: 0, y: 0, w: w, h: h }; } : function (w, h, el) { var b = el.querySelector(".panel-bar"), top = b ? b.offsetHeight : 0; return { x: 0, y: top, w: w, h: h - top }; },
        mode: "lines",
        sequence: { src: v.src, frames: v.frames, from: 0, use: v.frames, zero: 0.25, throat: v.throat, build: v.build || 2.5, tween: !!v.tween },
        depth: v.depth, colors: ["#00d4f0", "#5b4cff", "#e0fbff"], size: v.full ? 0.38 : 0.44, lines: v.full ? 7 : 4, grid: v.full ? 14 : v.grid, intensity: 1,
        trigger: "manual",
        onEnd: function () { if (my === token && auto) timer = setTimeout(function () { play(i + 1); }, 1500); }
      });
      timer = setTimeout(function () { if (my === token) gm.show(); }, 500);
    };
    img.src = v.src;
  }
  bar.addEventListener("click", function (e) {
    var a = e.target.getAttribute && e.target.getAttribute("data-a"); if (!a) return;
    if (a === "prev") play(i - 1); else if (a === "next") play(i + 1); else if (a === "replay") play(i);
    else if (a === "auto") { auto = !auto; label(); if (auto && gm) play(i + 1); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") play(i + 1); else if (e.key === "ArrowLeft") play(i - 1); else if (e.key === " ") { e.preventDefault(); play(i); } });
  label(); monitor.scrollIntoView({ block: "center" }); play(i);
})();
