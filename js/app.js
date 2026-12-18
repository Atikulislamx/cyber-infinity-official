/* Cyber Infinity — app logic. Services live in js/services-data.js */
(function () {
  "use strict";
  var lang = localStorage.getItem("ci-lang") || "en";
  var filter = "all";
  var grid = document.getElementById("servicesGrid");

  function waLink(text) {
    return "https://wa.me/" + SITE_CONFIG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* ---------- Services (data-driven) ---------- */
  function renderServices() {
    if (!grid) return;
    grid.innerHTML = "";
    SERVICES.filter(function (s) { return filter === "all" || s.category === filter; })
      .forEach(function (s, i) {
        var card = document.createElement("article");
        card.className = "service-card reveal";
        card.style.transitionDelay = (i % 3) * 80 + "ms";
        var msg = lang === "bn"
          ? "আসসালামু আলাইকুম, আমি “" + s.title.bn + "” সার্ভিস সম্পর্কে জানতে চাই।"
          : "Hello, I want to know about your “" + s.title.en + "” service.";
        card.innerHTML =
          '<div class="service-icon">' + s.icon + "</div>" +
          "<h3>" + s.title[lang] + "</h3><p>" + s.desc[lang] + "</p>" +
          '<a class="service-link" target="_blank" rel="noopener" href="' + waLink(msg) + '">' +
          (lang === "bn" ? "WhatsApp-এ জিজ্ঞেস করুন →" : "Ask on WhatsApp →") + "</a>";
        grid.appendChild(card);
      });
    observeReveals();
  }

  /* ---------- Language toggle ---------- */
  function applyLang() {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      el.textContent = el.dataset[lang];
    });
    document.getElementById("langToggle").textContent = lang === "bn" ? "EN" : "বাংলা";
    document.body.classList.toggle("bn", lang === "bn");
    renderServices();
  }
  document.getElementById("langToggle").addEventListener("click", function () {
    lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem("ci-lang", lang);
    document.body.classList.add("lang-fade");
    setTimeout(function () {
      applyLang();
      document.body.classList.remove("lang-fade");
    }, 160);
  });

  /* ---------- Filters ---------- */
  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      filter = btn.dataset.filter;
      renderServices();
    });
  });

  /* ---------- Links from config ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = waLink(); });
  document.querySelectorAll("[data-mail]").forEach(function (a) { a.href = "mailto:" + SITE_CONFIG.email; });
  document.querySelectorAll("[data-link]").forEach(function (a) { a.href = SITE_CONFIG[a.dataset.link]; });

  /* ---------- Problem form → WhatsApp ---------- */
  var pf=document.getElementById("problemForm"); if(pf) pf.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var phone = document.getElementById("fPhone").value.trim();
    var url = document.getElementById("fUrl").value.trim();
    var problem = document.getElementById("fProblem").value.trim();
    var text = "আসসালামু আলাইকুম, আমি Cyber Infinity-র সাহায্য চাই।\n" +
      "নাম: " + name + "\nWhatsApp: " + phone +
      (url ? "\nPage/Profile URL: " + url : "") +
      "\nসমস্যা: " + problem;
    window.open(waLink(text), "_blank", "noopener");
  });

  /* ---------- Mobile menu ---------- */
  var nav = document.getElementById("nav");
  document.getElementById("menuBtn").addEventListener("click", function () { nav.classList.toggle("open"); });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); });
  });

  /* ---------- Sticky header state + back to top ---------- */
  var header = document.querySelector(".header");
  var topBtn = document.createElement("button");
  topBtn.className = "to-top";
  topBtn.textContent = "↑";
  topBtn.setAttribute("aria-label", "Back to top");
  document.body.appendChild(topBtn);
  topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 24);
    topBtn.classList.toggle("show", window.scrollY > 600);
  }, { passive: true });

  /* ---------- Scroll reveal ---------- */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 }) : null;
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.in)").forEach(function (el) {
      if (io) io.observe(el); else el.classList.add("in");
    });
  }
  document.querySelectorAll(".section h2,.section-sub,.card,.step,.faq details,.founder-grid,.form,.trust-grid>div")
    .forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
    });

  /* ---------- Animated counters (honest values from data attributes) ---------- */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && io) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var target = parseInt(en.target.dataset.count, 10), start = null;
        function tick(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1200, 1);
          en.target.textContent = Math.round(target * p) + (en.target.dataset.suffix || "");
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---------- Hero particles (lightweight canvas) ---------- */
  var canvas = document.getElementById("heroCanvas");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d"), pts = [], W, H;
    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize(); window.addEventListener("resize", resize);
    for (var i = 0; i < 55; i++) pts.push({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - .5) * .0006, vy: (Math.random() - .5) * .0006,
      r: Math.random() * 1.8 + .6
    });
    (function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,150,60,.55)";
        ctx.fill();
      });
      requestAnimationFrame(draw);
    })();
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  applyLang();
  observeReveals();
})();
