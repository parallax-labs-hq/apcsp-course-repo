// AP CSP theme: ghost-in-the-machine hero, project progress rings and CSP-bot (a rule-based helper).
// Only this course loads this file. Everything here is extra: the site works without it.
(function () {
  var body = document.body;
  var here = body.dataset.page || location.pathname;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var pages = null;
  function load() { return pages ? Promise.resolve(pages) : fetch("/assets/search.json").then(function (r) { return r.json(); }).then(function (d) { pages = d; return d; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var hero = document.querySelector(".hero");

  // ---------- Ghost in the machine: the course monitor's scan lines stretch like plastic as a face pushes through (ghost-machine.js, reusable) ----------
  var monitor = hero && hero.querySelector(".console");
  var matrixLab = /[?&]matrixlab/.test(location.search);   // ?matrixlab = parallax's review page for the matrix blend (whole UI to 3D cyan 0s and 1s, then back); not live yet
  if (matrixLab) {
    var mbScript = document.createElement("script"); mbScript.src = "/assets/matrix-blend.js";
    mbScript.onload = function () { var ml = document.createElement("script"); ml.src = "/assets/matrix-lab.js"; document.head.appendChild(ml); };
    document.head.appendChild(mbScript);
  }
  if (hero && !reduce && !matrixLab) {                       // matrix blend LIVE (parallax 2026-12-18, version #1 rain): 5 s after load, then every 45 s while the tab is in view; click the Course monitor to play it now
    var mbLive = document.createElement("script"); mbLive.src = "/assets/matrix-blend.js";
    mbLive.onload = function () {
      var mbx = window.PxMatrixBlend({ order: "rain", cell: 10, depth: 3 }), busy = false;
      function go() { if (busy || document.hidden) return; busy = true; mbx.play(); setTimeout(function () { busy = false; }, 6000); }
      setTimeout(go, 5000); setInterval(go, 45000);
      if (monitor) { monitor.style.cursor = "pointer"; monitor.addEventListener("click", go); }
    };
    document.head.appendChild(mbLive);
  }
  if (monitor && !reduce && !matrixLab) {
    var gmScript = document.createElement("script");
    gmScript.src = "/assets/ghost-machine.js";
    var lab = /[?&]ghostlab/.test(location.search);   // ?ghostlab = parallax's review page: 16 numbered ghost versions, one after another
    if (lab) gmScript.addEventListener("load", function () { var ls = document.createElement("script"); ls.src = "/assets/ghost-lab.js"; document.head.appendChild(ls); });
    else gmScript.onload = function () {
      window.PxGhostMachine({
        host: monitor,
        layer: "over",
        rect: function (w, h, el) { var bar = el.querySelector(".panel-bar"), top = bar ? bar.offsetHeight : 0; return { x: 0, y: top, w: w, h: h - top }; },
        mode: /ghost=dots/.test(location.search) ? "dots" : "lines",
        shape: "none",   // parallax 2026-12-18: ghost face dropped, scan lines + glitch only (face work kept: ?ghostlab, ghost-scream-blend.webp)
        colors: ["#00d4f0", "#5b4cff", "#e0fbff"],
        size: 0.44,
        lines: 4,
        grid: /lines=h/.test(location.search) ? 0 : 9,   // mesh (vertical + horizontal); ?lines=h previews horizontal only
        intensity: 1,
        trigger: "loop"
      });
    };
    document.head.appendChild(gmScript);
  }

  // ---------- Project progress: mark projects done, see a ring per unit ----------
  var done = (store.get("csp-done") || "").split(",").filter(Boolean);
  function isProject(url) { var m = /^\/unit-(\d+)\/([^/]+)\/$/.exec(url); return m && m[2] !== "handouts" ? m[1] : null; }
  if (isProject(here)) {
    var head = document.querySelector(".page-head");
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "csp-done-btn";
    var paint = function () { var on = done.indexOf(here) >= 0; btn.setAttribute("aria-pressed", on ? "true" : "false"); btn.innerHTML = '<span class="box" aria-hidden="true"></span>' + (on ? "Our team finished this project" : "Mark this project done"); };
    paint();
    btn.addEventListener("click", function () {
      var i = done.indexOf(here);
      if (i >= 0) done.splice(i, 1); else done.push(here);
      store.set("csp-done", done.join(",")); paint();
    });
    if (head) head.parentNode.insertBefore(btn, head.nextSibling);
  }
  var unitCards = document.querySelectorAll(".unit[data-unit]");
  if (unitCards.length) load().then(function (p) {
    var total = {}, mine = {};
    p.forEach(function (x) { var u = isProject(x.url); if (u) { total[u] = (total[u] || 0) + 1; if (done.indexOf(x.url) >= 0) mine[u] = (mine[u] || 0) + 1; } });
    unitCards.forEach(function (card) {
      var u = card.dataset.unit, t = total[u] || 0, d = mine[u] || 0;
      if (!t) return;
      var C = 2 * Math.PI * 22, ring = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      ring.setAttribute("class", "csp-ring"); ring.setAttribute("viewBox", "0 0 52 52");
      ring.setAttribute("role", "img"); ring.setAttribute("aria-label", d + " of " + t + " projects done");
      ring.innerHTML = '<circle cx="26" cy="26" r="22"/><circle cx="26" cy="26" r="22" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/><text x="26" y="26">' + d + "/" + t + "</text>";
      card.appendChild(ring);
      requestAnimationFrame(function () { setTimeout(function () { ring.querySelectorAll("circle")[1].setAttribute("stroke-dashoffset", C * (1 - d / t)); }, 80); });
    });
  });

  // ---------- CSP-bot: a rule-based helper (no AI: it matches keywords to answers) ----------
  var FACE = '<svg class="csp-bot-face" viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="9" width="22" height="17" rx="6" fill="#061018" stroke="#22d3ee" stroke-width="2"/><circle cx="12" cy="17" r="2.4" fill="#22d3ee"/><circle cx="20" cy="17" r="2.4" fill="#22d3ee"/><path d="M12 22h8" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/><path d="M16 9V5" stroke="#22d3ee" stroke-width="2"/><circle cx="16" cy="4" r="2" fill="#3b82f6"/></svg>';
  var fab = document.createElement("button");
  fab.type = "button"; fab.className = "csp-bot-fab"; fab.setAttribute("aria-expanded", "false");
  fab.innerHTML = FACE + "<span>Ask CSP-bot</span>";
  var panel = document.createElement("section");
  panel.className = "csp-bot"; panel.hidden = true; panel.setAttribute("aria-label", "CSP-bot");
  panel.innerHTML = "<header>" + FACE + "<div><b>CSP-bot</b><small>Rule-based helper · not AI</small></div><button type=\"button\" aria-label=\"Close\">✕</button></header>" +
    '<div class="log" role="log" aria-live="polite"></div><div class="chips"></div>' +
    '<form><label class="sr-only" for="csp-q">Ask CSP-bot</label><input id="csp-q" autocomplete="off" placeholder="Ask about units, projects, the exam…"><button type="submit">Send</button></form>';
  body.appendChild(panel); body.appendChild(fab);
  var log = panel.querySelector(".log"), chips = panel.querySelector(".chips"), input = panel.querySelector("input");

  function add(html, who) { var d = document.createElement("div"); d.className = "msg " + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function reply(html) {
    var t = add('<span class="typing" aria-label="CSP-bot is typing"><span></span><span></span><span></span></span>', "bot");
    setTimeout(function () { t.innerHTML = html; log.scrollTop = log.scrollHeight; }, reduce ? 0 : 450 + Math.min(900, html.length * 4));
  }
  function setChips(list) { chips.innerHTML = list.map(function (q) { return '<button type="button">' + esc(q) + "</button>"; }).join(""); }
  function link(u, t) { return '<a href="' + u + '">' + esc(t) + "</a>"; }

  // Each rule: words to look for, and how to answer. First match wins.
  var RULES = [
    { k: ["hello", "hi", "hey", "yo"], a: function () { return "Hi! I'm CSP-bot. Ask me where things are: units, projects, handouts, the Create task or the exam."; } },
    { k: ["are you ai", "you ai", "chatgpt", "how do you work", "how you work", "are you real", "who made", "what are you"], a: function () { return "I'm not AI. I'm a small rule-based program: I look for keywords in your question and pick a matching answer from a list. Under the hood it's if/else selection and a list, the same tools you use in " + link("/unit-2/", "Unit 2: Programs That Decide") + ". Want to see my rules? They are in this site's code, in a list called RULES."; } },
    { k: ["create task", "create performance", "performance task", "ppr", "written response"], a: function () { return "The Create performance task is your own program plus written responses. Start with the " + link("/projects/create-task/", "Create task guide") + ", then the " + link("/projects/create-task/checklist/", "checklist") + " and " + link("/projects/create-task/ppr-guide/", "PPR guide") + "."; } },
    { k: ["exam", "test", "may", "score"], a: function () { return "Exam dates, format and College Board links are on the " + link("/ap-exam/", "AP Exam page") + ". The College Board's own page always wins if dates differ."; } },
    { k: ["ai rule", "use ai", "allowed", "cheat", "ai log", "ai-use"], a: function () { return "Read the " + link("/start/", "AI ground rules") + " first. Log every bit of AI help in the " + link("/handouts/ai-use-log/", "AI-use log") + ", and only use AI tools your district gives you."; } },
    { k: ["python", "install", "editor", "tool", "software"], a: function () { return "Python and its docs are on the " + link("/tools/", "Tools page") + ". Only install software on devices your teacher approves."; } },
    { k: ["handout", "print", "worksheet", "log"], a: function () { return "All handouts are on the " + link("/handouts/", "Handouts page") + ". Print them or fill them in on your device."; } },
    { k: ["calendar", "when", "schedule", "month", "now", "this week", "what unit"], a: function () { return "The " + link("/calendar/", "course calendar") + " shows what we work on each month, and the course monitor on the " + link("/", "home page") + " shows which unit is running now."; } },
    { k: ["progress", "done", "finished", "ring"], a: function () { return "Open any project and press <b>Mark this project done</b>. The rings on the unit cards count your team's finished projects. They are saved in this browser only."; } },
    { k: ["start", "first day", "new", "begin"], a: function () { return "New here? Begin with " + link("/start/", "Start here") + ", then " + link("/unit-1/", "Unit 1: Build It Together") + "."; } },
    { k: ["joke", "funny"], a: function () { var j = ["Why do programmers mix up Halloween and Christmas? Because Oct 31 = Dec 25.", "There are 10 kinds of people: those who understand binary and those who don't.", "I'd tell you a UDP joke, but you might not get it."]; return j[(Math.random() * j.length) | 0]; } },
    { k: ["thank", "thanks", "cool", "nice"], a: function () { return "Anytime. Go build something great."; } },
  ];
  function answer(q) {
    var s = " " + q.toLowerCase().replace(/[^a-z0-9 -]/g, " ") + " ";
    var m = /unit\s*(\d)/.exec(s);
    if (m) return load().then(function (p) {
      var u = "/unit-" + m[1] + "/", hit = p.filter(function (x) { return x.url === u; })[0];
      if (!hit) return "There's no Unit " + m[1] + ". The course has 7 units.";
      var proj = p.filter(function (x) { return isProject(x.url) === m[1]; });
      return link(u, "Unit " + m[1] + ": " + hit.title) + (proj.length ? ". Projects: " + proj.map(function (x) { return link(x.url, x.title); }).join(", ") + "." : ".");
    });
    for (var i = 0; i < RULES.length; i++) if (RULES[i].k.some(function (k) { return s.indexOf(" " + k + (k.length <= 3 ? " " : "")) >= 0; })) return Promise.resolve(RULES[i].a());
    // No rule matched: fall back to a keyword search of the site.
    return load().then(function (p) {
      var w = s.trim().split(/\s+/).filter(function (x) { return x.length > 2; });
      var hits = p.map(function (x) { var t = (x.title + " " + x.text).toLowerCase(), n = 0; w.forEach(function (k) { if (t.indexOf(k) >= 0) n++; }); return { x: x, n: n }; })
        .filter(function (h) { return h.n; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
      return hits.length ? "I don't have a rule for that, so I searched the site. Try: " + hits.map(function (h) { return link(h.x.url, h.x.title); }).join(", ") + "." : "I don't know that one. I only follow my rules. Try asking about a unit, a project, the Create task or the exam.";
    });
  }
  function ask(q) {
    if (!q) return;
    add(esc(q), "me");
    answer(q).then(reply);
  }
  function openBot() {
    panel.hidden = false; fab.setAttribute("aria-expanded", "true");
    if (!log.childNodes.length) {
      reply("Hi! I'm <b>CSP-bot</b>, a rule-based helper. I'm not AI: I match keywords to answers I was given. Ask me where to find things.");
      setChips(["What's the Create task?", "Unit 3 projects", "When is the exam?", "Are you AI?", "Tell me a joke"]);
    }
    input.focus();
  }
  fab.addEventListener("click", function () { if (panel.hidden) openBot(); else { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); } });
  panel.querySelector("header button").addEventListener("click", function () { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); fab.focus(); });
  chips.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) ask(b.textContent); });
  panel.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); var q = input.value.trim(); input.value = ""; ask(q); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); } });
})();
