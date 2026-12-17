// AP CSP theme: ghost-autocomplete hero, project progress rings and CSP-bot (a rule-based helper).
// Only this course loads this file. Everything here is extra: the site works without it.
(function () {
  var body = document.body;
  var here = body.dataset.page || location.pathname;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var pages = null;
  function load() { return pages ? Promise.resolve(pages) : fetch("/assets/search.json").then(function (r) { return r.json(); }).then(function (d) { pages = d; return d; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------- Ghost autocomplete over the hero: Python types itself, an AI-style helper suggests ----------
  // Each line: [typed, ghost suggestion, "a" accept (Tab) | "r" reject (Esc, then retype), replacement]
  var SNIPPETS = [
    [["def average(scores):"], ["    total = ", "0", "a"], ["    for s in ", "scores:", "a"], ["        ", "total += s", "a"], ["    return total / ", "100", "r", "len(scores)"]],
    [["greetings = [\"hi\", \"hello\", \"hey\"]"], ["def is_greeting(word):"], ["    if word.lower() in ", "greetings:", "a"], ["        return ", "True", "a"], ["    return ", "None", "r", "False"]],
    [["import random"], ["sixes = 0"], ["for i in range(", "100):", "a"], ["    if random.randint(1, 6) == ", "1:", "r", "6:"], ["        sixes += ", "1", "a"], ["print(", "sixes / 100)", "a"]],
    [["def next_word(word, pairs):"], ["    best = ", "None", "a"], ["    for pair in pairs:"], ["        if pair[0] == ", "pair[1]:", "r", "word:"], ["            best = ", "pair[1]", "a"], ["    return best"]]
  ];
  var hero = document.querySelector(".hero");
  if (hero && !reduce) {
    var box = document.createElement("div");
    box.className = "csp-ghost"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = '<pre class="csp-ghost-code"></pre><span class="csp-ghost-key"></span>';
    var shade = hero.querySelector(".hero-shade");
    hero.insertBefore(box, shade ? shade.nextSibling : hero.firstChild);
    var pre = box.firstChild, key = box.lastChild;
    var KW = /\b(def|return|for|in|if|import|True|False|None|print|range|len)\b/g;
    function hl(t) { return esc(t).replace(/(&quot;[^&]*&quot;)/g, '<i class="s">$1</i>').replace(KW, '<b>$1</b>').replace(/\b(\d+)\b/g, '<i class="n">$1</i>'); }
    var done2 = [], cur = "", ghost = "", gstate = "", sn = 0;
    function paint() {
      pre.innerHTML = done2.map(hl).join("\n") + (done2.length ? "\n" : "") + hl(cur) + '<span class="caret"></span>' + (ghost ? '<span class="ghost ' + gstate + '">' + esc(ghost) + "</span>" : "");
    }
    function flash(label, cls) { key.textContent = label; key.className = "csp-ghost-key on " + cls; setTimeout(function () { key.className = "csp-ghost-key"; }, 700); }
    var visible = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(hero);
    function wait(ms) { return new Promise(function (r) { (function tick() { if (!visible || document.hidden) return setTimeout(tick, 400); setTimeout(r, ms); })(); }); }
    function type(text) {
      var i = 0;
      return new Promise(function (r) { (function step() { if (i >= text.length) return r(); cur += text[i++]; paint(); wait(45 + Math.random() * 70).then(step); })(); });
    }
    function line(L) {
      return type(L[0]).then(function () {
        if (!L[1]) return;
        return wait(350).then(function () { ghost = L[1]; gstate = ""; paint(); return wait(1100); }).then(function () {
          if (L[2] === "a") { flash("Tab \u21E5 accept", "ok"); gstate = "take"; paint(); return wait(250).then(function () { cur += ghost; ghost = ""; paint(); }); }
          flash("Esc \u2715 reject", "no"); gstate = "drop"; paint();
          return wait(450).then(function () { ghost = ""; paint(); return wait(300); }).then(function () { return type(L[3]); });
        });
      }).then(function () { return wait(250); }).then(function () { done2.push(cur); cur = ""; paint(); });
    }
    function run() {
      var S = SNIPPETS[sn % SNIPPETS.length]; sn++;
      done2 = []; cur = ""; ghost = ""; box.classList.remove("out"); paint();
      return S.reduce(function (p, L) { return p.then(function () { return line(L); }); }, wait(600))
        .then(function () { return wait(3200); }).then(function () { box.classList.add("out"); return wait(900); }).then(run);
    }
    run();
  }

  // ---------- Ghost in the machine: scan lines warp into an abstract machine face (ghost-machine.js, reusable) ----------
  if (hero && !reduce) {
    var gmScript = document.createElement("script");
    gmScript.src = "/assets/ghost-machine.js";
    gmScript.onload = function () {
      window.PxGhostMachine({
        host: hero,
        before: hero.querySelector(".hero-grid"),
        mode: /ghost=dots/.test(location.search) ? "dots" : "lines",
        colors: ["#22d3ee", "#6366f1", "#e0fbff"],
        intensity: 1,
        trigger: "loop",
        place: function (w, h, el) {
          var hb = el.getBoundingClientRect(), mon = el.querySelector(".console"), t = el.querySelector(".hero-title-art img");
          if (w > 1100 && mon && t) { var mb = mon.getBoundingClientRect(), tb = t.getBoundingClientRect(); return { x: (tb.right + mb.left) / 2 - hb.left, y: mb.top + mb.height * 0.42 - hb.top, s: Math.min(mb.height * 0.42, 210) }; }
          return { x: w * 0.72, y: h * 0.32, s: Math.min(h * 0.24, 150) };
        }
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
