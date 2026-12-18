// Matrix lab: parallax's review page for the matrix blend (open any page with ?matrixlab, or ?matrixlab=3 to start at #3).
// Plays numbered versions one after another with a big label, so parallax can say "use #N". Not live until one is picked.
(function () {
  var VERSIONS = [
    { n: 1, desc: "Rain: digits fall down the page, each column its own speed", o: { order: "rain", cell: 10, depth: 3 } },
    { n: 2, desc: "Ripple out from the Course monitor", o: { order: "ripple", cell: 10, depth: 3, fromMonitor: true } },
    { n: 3, desc: "Scatter: random cells flip at once", o: { order: "scatter", cell: 10, depth: 3 } },
    { n: 4, desc: "Rain with bigger digits and deeper 3D", o: { order: "rain", cell: 14, depth: 5 } }
  ];
  var css = document.createElement("style");
  css.textContent = ".mb-bar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:18px;padding:12px 22px;border-radius:14px;background:rgba(8,10,24,.92);border:1px solid rgba(0,212,240,.5);box-shadow:0 10px 40px rgba(0,0,0,.6);color:#e0fbff}" +
    ".mb-num{font:800 56px/1 Sora,system-ui,sans-serif;background:linear-gradient(90deg,#00d4f0,#1aa8ff 50%,#5b4cff);-webkit-background-clip:text;background-clip:text;color:transparent;min-width:2.4ch;text-align:center}" +
    ".mb-desc{max-width:36ch;font-size:15px;line-height:1.35}.mb-desc small{display:block;opacity:.65;margin-top:4px;font-size:12px}" +
    ".mb-bar button{white-space:nowrap;font:600 15px system-ui,sans-serif;color:#e0fbff;background:rgba(0,212,240,.12);border:1px solid rgba(0,212,240,.45);border-radius:9px;padding:9px 14px;cursor:pointer}.mb-bar button:hover{background:rgba(0,212,240,.25)}";
  document.head.appendChild(css);
  var bar = document.createElement("div"); bar.className = "mb-bar";
  bar.innerHTML = '<button data-a="prev">&#9664; Prev</button><div class="mb-num"></div><div class="mb-desc"></div><button data-a="replay">Replay</button><button data-a="auto"></button><button data-a="next">Next &#9654;</button>';
  document.body.appendChild(bar);
  var m = /[?&]matrixlab=(\d+)/.exec(location.search), i = m ? Math.max(0, Math.min(VERSIONS.length - 1, +m[1] - 1)) : 0;
  var auto = true, mb = null, timer = 0, token = 0, monitor = document.querySelector(".hero .console");
  function label() { bar.querySelector('[data-a="auto"]').textContent = auto ? "Pause auto" : "Auto play"; }
  function play(n) {
    i = (n + VERSIONS.length) % VERSIONS.length; var v = VERSIONS[i], my = ++token;
    clearTimeout(timer); if (mb) mb.destroy();
    bar.querySelector(".mb-num").textContent = "#" + v.n;
    bar.querySelector(".mb-desc").innerHTML = v.desc + "<small>" + v.o.cell + " px digits &middot; 3D " + v.o.depth + " px &middot; " + (i + 1) + " of " + VERSIONS.length + " &middot; scroll anywhere and press Replay</small>";
    history.replaceState(null, "", location.pathname + "?matrixlab=" + v.n);
    var opt = Object.assign({}, v.o, { origin: v.o.fromMonitor ? monitor : null, onEnd: function () { if (my === token && auto) timer = setTimeout(function () { play(i + 1); }, 2000); } });
    mb = window.PxMatrixBlend(opt);
    timer = setTimeout(function () { if (my === token) mb.play(); }, 900);
  }
  bar.addEventListener("click", function (e) {
    var a = e.target.getAttribute && e.target.getAttribute("data-a"); if (!a) return;
    if (a === "prev") play(i - 1); else if (a === "next") play(i + 1); else if (a === "replay") play(i);
    else if (a === "auto") { auto = !auto; label(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") play(i + 1); else if (e.key === "ArrowLeft") play(i - 1); else if (e.key === " ") { e.preventDefault(); play(i); } });
  label(); play(i);
})();
