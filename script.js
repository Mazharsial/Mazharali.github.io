/* ============================================================
   Mazhar Ali — Portfolio interactions
   Vanilla JS, no dependencies. Fails gracefully.
   ============================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- footer year ---- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- nav: scrolled state + mobile toggle ---- */
  var nav = document.getElementById("nav");
  var onScroll = function () { if (nav) nav.classList.toggle("scrolled", window.scrollY > 24); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var toggle = document.getElementById("navToggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
    });
  }
  /* close mobile menu on link click */
  var navLinks = document.getElementById("navLinks");
  if (navLinks) navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.innerHTML = '<i class="fas fa-bars"></i>'; }
    }
  });

  /* ---- active nav link on scroll (scroll-spy) ---- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("section[id], header[id]"));
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.id;
          links.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- scroll reveal ---- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- project filtering ---- */
  var filterBar = document.getElementById("filters");
  var cards = Array.prototype.slice.call(document.querySelectorAll("#projGrid .card"));
  if (filterBar) {
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      filterBar.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-f");
      cards.forEach(function (c) {
        var show = f === "all" || c.getAttribute("data-cat") === f;
        c.classList.toggle("hide", !show);
      });
    });
  }

  /* ---- WhatsApp contact form ---- */
  var form = document.getElementById("waForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("cName").value || "").trim();
      var msg = (document.getElementById("cMsg").value || "").trim();
      if (!name || !msg) return;
      var phone = "923044335771";
      var text = "*New Portfolio Inquiry*%0A%0A*Name:* " + encodeURIComponent(name) + "%0A*Message:* " + encodeURIComponent(msg);
      window.open("https://wa.me/" + phone + "?text=" + text, "_blank", "noopener");
    });
  }

  /* ---- GitHub repos: live fetch with graceful fallback ---- */
  var grid = document.getElementById("repoGrid");
  var note = document.getElementById("repoNote");

  var FALLBACK = [
    { name: "ai-real-estate-platform", description: "AI-driven real-estate deal evaluation and lead handling with conversational agents.", language: "Python", html_url: "https://github.com/Mazharsial/ai-real-estate-platform", stargazers_count: 0, forks_count: 0 },
    { name: "lead-gen-Pro", description: "Automated lead-generation and outreach system with workflow automation.", language: "Python", html_url: "https://github.com/Mazharsial/lead-gen-Pro", stargazers_count: 0, forks_count: 0 },
    { name: "care-clinics-ai", description: "AI automation for healthcare / clinic document workflows and patient interaction.", language: "Python", html_url: "https://github.com/Mazharsial/care-clinics-ai", stargazers_count: 0, forks_count: 0 },
    { name: "spice-restaurant-ai-whatsapp-bot", description: "AI chatbot that automates restaurant ordering and queries over WhatsApp.", language: "HTML", html_url: "https://github.com/Mazharsial/spice-restaurant-ai-whatsapp-bot", stargazers_count: 0, forks_count: 0 },
    { name: "AI-chatbot-support-platform", description: "AI chatbot for automated customer support with LLM responses.", language: "Python", html_url: "https://github.com/Mazharsial/AI-chatbot-support-platform", stargazers_count: 0, forks_count: 0 },
    { name: "Blood-Group-Type-Detection-using-YOLOV8m", description: "Computer-vision blood-group detection with a fine-tuned YOLOv8m model.", language: "Python", html_url: "https://github.com/Mazharsial/Blood-Group-Type-Detection-using-YOLOV8m", stargazers_count: 0, forks_count: 0 },
    { name: "Vehicle-number-plate-detection", description: "License-plate detection with YOLOv8 and OCR text extraction.", language: "Jupyter Notebook", html_url: "https://github.com/Mazharsial/Vehicle-number-plate-detection", stargazers_count: 0, forks_count: 0 },
    { name: "Movie-recommeder-system", description: "Content-based movie recommender using TF-IDF and cosine similarity.", language: "Python", html_url: "https://github.com/Mazharsial/Movie-recommeder-system", stargazers_count: 0, forks_count: 0 },
    { name: "Machine-Learning-Basic-Projects", description: "Beginner-friendly ML projects: classification, regression and clustering.", language: "Jupyter Notebook", html_url: "https://github.com/Mazharsial/Machine-Learning-Basic-Projects", stargazers_count: 0, forks_count: 0 }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function render(repos, live) {
    if (!grid) return;
    grid.innerHTML = "";
    repos.forEach(function (r) {
      var el = document.createElement("article");
      el.className = "repo reveal";
      el.innerHTML =
        '<div class="rn"><i class="fab fa-github"></i> ' + esc(r.name) + '</div>' +
        '<div class="rd">' + esc(r.description || "No description provided.") + '</div>' +
        '<div class="rm">' +
          (r.language ? '<span><span class="lang-dot"></span>' + esc(r.language) + '</span>' : '') +
          '<span><i class="fas fa-star"></i> ' + (r.stargazers_count || 0) + '</span>' +
          '<span><i class="fas fa-code-branch"></i> ' + (r.forks_count || 0) + '</span>' +
        '</div>' +
        '<a class="link-i" href="' + esc(r.html_url) + '" target="_blank" rel="noopener">View repository <i class="fas fa-arrow-right"></i></a>';
      grid.appendChild(el);
      requestAnimationFrame(function () { el.classList.add("in"); });
    });
    if (note) note.textContent = live
      ? "Showing the latest public repositories, loaded live from GitHub."
      : "Showing a curated selection of public repositories.";
  }

  function pick(list) {
    return list
      .filter(function (r) { return !r.fork && r.name.toLowerCase() !== "mazharsial" && r.name.toLowerCase() !== "mazharsial.github.io"; })
      .sort(function (a, b) { return new Date(b.updated_at || 0) - new Date(a.updated_at || 0); })
      .slice(0, 9);
  }

  render(FALLBACK, false); // instant content; replaced by live data if available
  if (grid && "fetch" in window) {
    fetch("https://api.github.com/users/Mazharsial/repos?per_page=100&sort=updated", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (res) { if (!res.ok) throw new Error("gh " + res.status); return res.json(); })
      .then(function (data) {
        if (!Array.isArray(data) || !data.length) return;
        var repos = pick(data);
        if (repos.length) render(repos, true);
      })
      .catch(function () { /* keep fallback silently */ });
  }
})();
