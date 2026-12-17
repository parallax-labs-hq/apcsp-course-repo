// Coding animation: short Python snippets type themselves while a dim AI-style suggestion runs
// ahead of the caret; suggestions are accepted (Tab flash) or rejected (Esc, struck out, retyped).
// Reusable across Parallax course sites: copy this file unchanged, then call it from theme.js:
//
//   PxCodingAnimation({
//     host: document.querySelector(".some-panel"), // element to type into (positioned for you)
//     style: "top:0.8rem;left:1.5rem;width:50%",    // where the code sits inside host
//     snippets: null,                               // optional; see DEFAULT below for the format
//     colors: ["34,211,238", "129,140,248", "56,189,248"] // keywords, strings, numbers (r,g,b)
//   });
//
// Each snippet line: [typed, suggestion, "a" accept | "r" reject, replacement].
// Does nothing under prefers-reduced-motion. Returns { destroy() }.
// Not on any page yet (taken off the AP CSP hero 2026-12-17); kept for a future spot.
(function () {
  var DEFAULT = [
    [["def average(scores):"], ["    total = ", "0", "a"], ["    for s in ", "scores:", "a"], ["        ", "total += s", "a"], ["    return total / ", "100", "r", "len(scores)"]],
    [["greetings = [\"hi\", \"hello\", \"hey\"]"], ["def is_greeting(word):"], ["    if word.lower() in ", "greetings:", "a"], ["        return ", "True", "a"], ["    return ", "None", "r", "False"]],
    [["import random"], ["sixes = 0"], ["for i in range(", "100):", "a"], ["    if random.randint(1, 6) == ", "1:", "r", "6:"], ["        sixes += ", "1", "a"], ["print(", "sixes / 100)", "a"]],
    [["def next_word(word, pairs):"], ["    best = ", "None", "a"], ["    for pair in pairs:"], ["        if pair[0] == ", "pair[1]:", "r", "word:"], ["            best = ", "pair[1]", "a"], ["    return best"]]
  ];
  var CSS = ".px-code { position: absolute; z-index: -1; height: 7rem; display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; pointer-events: none; transition: opacity 0.8s; -webkit-mask-image: linear-gradient(to bottom, transparent, #000 40%); mask-image: linear-gradient(to bottom, transparent, #000 40%); }\n.px-code.out { opacity: 0; }\n.px-code-code { margin: 0; padding: 0; background: none; border: 0; font: 500 0.85rem/1.6 var(--font-mono); color: rgba(207, 250, 254, 0.62); white-space: pre; overflow: hidden; text-shadow: 0 0 10px rgba(0, 0, 0, 0.9), 0 0 2px rgba(0, 0, 0, 0.9); }\n.px-code-code b { font-weight: 600; color: rgba(var(--pxc-a), 0.85); }\n.px-code-code .s { font-style: normal; color: rgba(var(--pxc-b), 0.85); }\n.px-code-code .n { font-style: normal; color: rgba(var(--pxc-c), 0.85); }\n.px-code-code .ghost { color: rgba(148, 163, 184, 0.45); font-style: italic; transition: color 0.25s, opacity 0.4s; }\n.px-code-code .ghost.take { color: rgba(103, 232, 249, 0.95); text-shadow: 0 0 10px rgba(var(--pxc-a), 0.8); }\n.px-code-code .ghost.drop { color: rgba(244, 114, 182, 0.55); text-decoration: line-through; opacity: 0.4; }\n.px-code-code .caret { display: inline-block; width: 0.55em; height: 1.1em; margin-bottom: -0.2em; background: rgba(var(--pxc-a), 0.75); animation: px-code-blink 1s steps(1) infinite; }\n.px-code-key { position: absolute; right: 0; bottom: 0.2rem; font: 600 0.7rem var(--font-mono); letter-spacing: 0.06em; padding: 0.15rem 0.5rem; border-radius: 4px; border: 1px solid transparent; opacity: 0; transition: opacity 0.2s; }\n.px-code-key.on { opacity: 1; }\n.px-code-key.ok { color: #cffafe; border-color: rgba(var(--pxc-a), 0.7); background: rgba(var(--pxc-a), 0.15); box-shadow: 0 0 14px rgba(var(--pxc-a), 0.45); }\n.px-code-key.no { color: #c7d2fe; border-color: rgba(99, 102, 241, 0.7); background: rgba(99, 102, 241, 0.15); }\n@keyframes px-code-blink { 50% { opacity: 0; } }";
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  window.PxCodingAnimation = function (o) {
    o = o || {};
    var host = o.host;
    if (!host || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return { destroy: function () {} };
    if (!document.getElementById("px-code-css")) { var st = document.createElement("style"); st.id = "px-code-css"; st.textContent = CSS; document.head.appendChild(st); }
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    var SN = o.snippets || DEFAULT, col = o.colors || ["34,211,238", "129,140,248", "56,189,248"];
    var box = document.createElement("div");
    box.className = "px-code"; box.setAttribute("aria-hidden", "true");
    box.style.cssText = (o.style || "top:0.8rem;left:1.5rem;width:50%") + ";--pxc-a:" + col[0] + ";--pxc-b:" + col[1] + ";--pxc-c:" + col[2];
    box.innerHTML = '<pre class="px-code-code"></pre><span class="px-code-key"></span>';
    host.appendChild(box);
    var pre = box.firstChild, key = box.lastChild, alive = true, visible = true;
    var KW = /\b(def|return|for|in|if|import|True|False|None|print|range|len)\b/g;
    function hl(t) { return esc(t).replace(/(&quot;[^&]*&quot;)/g, '<i class="s">$1</i>').replace(KW, "<b>$1</b>").replace(/\b(\d+)\b/g, '<i class="n">$1</i>'); }
    var done = [], cur = "", ghost = "", gstate = "", sn = 0;
    function paint() { pre.innerHTML = done.map(hl).join("\n") + (done.length ? "\n" : "") + hl(cur) + '<span class="caret"></span>' + (ghost ? '<span class="ghost ' + gstate + '">' + esc(ghost) + "</span>" : ""); }
    function flash(label, cls) { key.textContent = label; key.className = "px-code-key on " + cls; setTimeout(function () { key.className = "px-code-key"; }, 700); }
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }) : null;
    if (io) io.observe(host);
    function wait(ms) { return new Promise(function (r) { (function tick() { if (!alive) return; if (!visible || document.hidden) return setTimeout(tick, 400); setTimeout(r, ms); })(); }); }
    function type(text) { var i = 0; return new Promise(function (r) { (function step() { if (i >= text.length) return r(); cur += text[i++]; paint(); wait(45 + Math.random() * 70).then(step); })(); }); }
    function line(L) {
      return type(L[0]).then(function () {
        if (!L[1]) return;
        return wait(350).then(function () { ghost = L[1]; gstate = ""; paint(); return wait(1100); }).then(function () {
          if (L[2] === "a") { flash("Tab \u21E5 accept", "ok"); gstate = "take"; paint(); return wait(250).then(function () { cur += ghost; ghost = ""; paint(); }); }
          flash("Esc \u2715 reject", "no"); gstate = "drop"; paint();
          return wait(450).then(function () { ghost = ""; paint(); return wait(300); }).then(function () { return type(L[3]); });
        });
      }).then(function () { return wait(250); }).then(function () { done.push(cur); cur = ""; paint(); });
    }
    function run() {
      var S = SN[sn % SN.length]; sn++;
      done = []; cur = ""; ghost = ""; box.classList.remove("out"); paint();
      return S.reduce(function (p, L) { return p.then(function () { return line(L); }); }, wait(600))
        .then(function () { return wait(3200); }).then(function () { box.classList.add("out"); return wait(900); }).then(run);
    }
    run();
    return { destroy: function () { alive = false; if (io) io.disconnect(); box.remove(); } };
  };
})();
