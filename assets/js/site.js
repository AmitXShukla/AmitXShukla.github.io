(function () {
  var root = document.documentElement;

  // ---- theme toggle (remembers choice; falls back to system) ----
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var saved = store("theme");
  if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store("theme", next);
    });
  });

  // ---- mobile menu ----
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ---- print / save as PDF ----
  document.querySelectorAll("[data-print]").forEach(function (b) {
    b.addEventListener("click", function () { window.print(); });
  });

  // ---- copy email ----
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy");
      var done = function () { var o = b.textContent; b.textContent = "Copied"; setTimeout(function () { b.textContent = o; }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  });

  // ---- year ----
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // ---- scroll reveal ----
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add("in"); }); }

  // ---- hero terminal: "hello" generated in the seven languages ----
  var term = document.getElementById("term");
  if (!term) return;
  var langs = [
    ["sanskrit", "नमस्ते"], ["urdu", "السلام علیکم"], ["tamil", "வணக்கம்"], ["telugu", "నమస్కారం"],
    ["kannada", "ನಮಸ್ಕಾರ"], ["japanese", "こんにちは"], ["korean", "안녕하세요"]
  ];
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var i = 0;
  function line(html) { var d = document.createElement("div"); d.innerHTML = html; term.appendChild(d); return d; }
  function run() {
    term.innerHTML = "";
    line('<span class="cm"># char-level transformers, trained from scratch</span>');
    line('<span class="p">&gt;&gt;&gt;</span> <span class="k">from</span> llm <span class="k">import</span> load');
    var l = langs[i % langs.length]; i++;
    line('<span class="p">&gt;&gt;&gt;</span> m = load(<span class="s">"' + l[0] + '"</span>)');
    line('<span class="p">&gt;&gt;&gt;</span> m.generate(<span class="s">"hello"</span>)');
    var out = line('<span class="out"></span><span class="caret"></span>');
    var target = out.querySelector(".out");
    var chars = Array.from(l[1]);
    if (reduce) { target.textContent = l[1]; return; }
    var k = 0;
    var t = setInterval(function () {
      target.textContent += chars[k++];
      if (k >= chars.length) { clearInterval(t); setTimeout(run, 2200); }
    }, 140);
  }
  run();
})();
