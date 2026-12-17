// AP CSP theme: neural-network hero, project progress rings and CSP-bot (a rule-based helper).
// Only this course loads this file. Everything here is extra: the site works without it.
(function () {
  var body = document.body;
  var here = body.dataset.page || location.pathname;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var pages = null;
  function load() { return pages ? Promise.resolve(pages) : fetch("/assets/search.json").then(function (r) { return r.json(); }).then(function (d) { pages = d; return d; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------- Neural network over the hero: signals flow layer to layer ----------
  var hero = document.querySelector(".hero");
  if (hero && !reduce && window.HTMLCanvasElement) {
    var c = document.createElement("canvas");
    c.className = "csp-net"; c.setAttribute("aria-hidden", "true");
    var shade = hero.querySelector(".hero-shade");
    hero.insertBefore(c, shade ? shade.nextSibling : hero.firstChild);
    var ctx = c.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), layers = [], signals = [], mouse = { x: -999, y: -999 };
    var SHAPE = [4, 6, 6, 4, 2];
    function size() {
      W = hero.clientWidth; H = hero.clientHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Wide screens: the network fills the gap between the copy and the course monitor.
      // Narrow screens (stacked hero): it spreads across the right half.
      var wide = W > 1100, x0 = wide ? W * 0.465 : W * 0.5, x1 = wide ? W * 0.575 : W * 0.96;
      layers = SHAPE.map(function (n, li) {
        var x = x0 + ((x1 - x0) * li) / (SHAPE.length - 1);
        var out = [];
        for (var i = 0; i < n; i++) out.push({ x: x, y: H * 0.16 + ((H * 0.56) * (i + 0.5)) / n, glow: 0 });
        return out;
      });
    }
    size(); window.addEventListener("resize", size);
    hero.addEventListener("mousemove", function (e) { var b = hero.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
    var visible = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(hero);
    function fire(li, node) {
      node.glow = 1;
      if (li >= layers.length - 1) return;
      layers[li + 1].forEach(function (to) { if (Math.random() < 0.45) signals.push({ li: li, a: node, b: to, t: 0, s: 0.012 + Math.random() * 0.01 }); });
    }
    function frame() {
      requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      if (Math.random() < 0.035) fire(0, layers[0][(Math.random() * layers[0].length) | 0]);
      var li, i, j;
      for (li = 0; li < layers.length - 1; li++) for (i = 0; i < layers[li].length; i++) for (j = 0; j < layers[li + 1].length; j++) {
        var a = layers[li][i], b = layers[li + 1][j];
        ctx.strokeStyle = "rgba(34,211,238," + (0.06 + 0.25 * Math.max(a.glow, b.glow) * 0.5) + ")";
        ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      for (i = signals.length - 1; i >= 0; i--) {
        var s = signals[i]; s.t += s.s;
        if (s.t >= 1) { signals.splice(i, 1); if (s.b.glow < 0.4) fire(s.li + 1, s.b); continue; }
        ctx.fillStyle = "rgba(224,251,255,0.95)"; ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(s.a.x + (s.b.x - s.a.x) * s.t, s.a.y + (s.b.y - s.a.y) * s.t, 1.8, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
      }
      layers.forEach(function (L, li2) {
        L.forEach(function (n) {
          if (Math.hypot(n.x - mouse.x, n.y - mouse.y) < 26 && n.glow < 0.3) fire(li2, n);
          n.glow *= 0.96;
          ctx.fillStyle = "rgba(6,16,24,0.9)"; ctx.strokeStyle = "rgba(34,211,238," + (0.35 + 0.65 * n.glow) + ")"; ctx.lineWidth = 1.5;
          ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 14 * n.glow;
          ctx.beginPath(); ctx.arc(n.x, n.y, 5 + 2 * n.glow, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
        });
      });
    }
    frame();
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

// ---------- TEMPORARY gradient trials (parallax 2026-12-17): saturation pass ----------
// Line 1 = what the site uses now; line 2 = the saturated version. Remove once one is picked.
(function () {
  var top = document.querySelector(".top");
  if (!top) return;
  var TRIALS = [
    ["now", "#22d3ee", "#38bdf8 50%", "#6366f1"],
    ["saturated", "#00d4f0", "#1aa8ff 50%", "#5b4cff"]
  ];
  var pct = function (s, i, n) { return /%/.test(s) ? s : s + " (" + (i === 0 ? 0 : i === n - 1 ? 100 : 50) + "%)"; };
  var box = document.createElement("div");
  box.style.cssText = "padding:2rem 1.5rem;display:grid;gap:2rem;background:#08080f;border-bottom:1px solid var(--line)";
  box.innerHTML = TRIALS.map(function (t, i) {
    var s = t.slice(1);
    var g = "linear-gradient(90deg, " + s.join(", ") + ")";
    var label = s.map(function (x, j) { return pct(x, j, s.length).replace(/ (\d+%)$/, " ($1)").replace(/\(\((\d+%)\)\)/, "($1)"); }).join(" &rarr; ");
    return '<div style="display:grid;grid-template-columns:11rem 1fr 26rem;align-items:center;gap:1rem;font:600 0.78rem var(--font-mono);color:#c9c9d6"><span>' + (i + 1) + " (" + t[0] + ')</span><span style="height:3px;border-radius:2px;background:' + g + '"></span><span style="opacity:.7;font-weight:400">' + label + "</span></div>";
  }).join("");
  top.parentNode.insertBefore(box, top.nextSibling);
})();
