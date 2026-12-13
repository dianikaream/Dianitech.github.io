(function () {
  "use strict";

  var defaults = {
    bookingUrl: "https://calendly.com/dianikaream/new-meeting",
    contactEmail: "dianikaream@gmail.com",
    domain: "https://dianikaream.github.io/Dianitech.github.io/",
    mifConceptDescription: "The ignition concept is staged. Earlier stages are lower-cost development steps, for design, modeling, and tests. Stage 3 is the most feasible path toward ignition, and building that stage would require major capital investment, on the order of billions of dollars.",
    fabricabioUrl: "https://github.com/dianikaream/fabricabio",
    githubUrl: "https://github.com/dianikaream",
  };

  var config = defaults;
  if (window.DIANITECH_CONFIG && typeof window.DIANITECH_CONFIG === "object") {
    Object.keys(defaults).forEach(function (key) {
      if (typeof window.DIANITECH_CONFIG[key] === "string") {
        config[key] = window.DIANITECH_CONFIG[key];
      }
    });
  }

  function isPlaceholder(value) {
    var v = String(value || "").trim();
    return v === "" || v.charAt(0) === "[";
  }

  function safeHttp(value) {
    var v = String(value || "").trim();
    if (isPlaceholder(v)) return "";
    if (/^https?:\/\//i.test(v)) return v;
    if (/^[\w.-]+\.[a-z]{2,}([\/?#].*)?$/i.test(v)) return "https://" + v;
    return "";
  }

  function bookingHref(value) {
    var v = String(value || "").trim();
    if (!v || isPlaceholder(v)) return "#contact";
    if (/^https?:\/\//i.test(v)) return v;
    if (v.charAt(0) === "#" || v.charAt(0) === "/" || v.charAt(0) === "?") return v;
    if (/^[\w.-]+\.[a-z]{2,}([\/?#].*)?$/i.test(v)) return "https://" + v;
    return "#contact";
  }

  function bookingIsConfigured(value) {
    var href = bookingHref(value);
    return href !== "#contact";
  }

  function fillEmail(el, value) {
    var raw = String(value || "").trim();
    el.textContent = "";
    el.classList.remove("ph");
    if (isPlaceholder(raw) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
      el.textContent = raw || "[CONTACT EMAIL]";
      el.classList.add("ph");
      return;
    }
    var link = document.createElement("a");
    link.href = "mailto:" + raw;
    link.textContent = raw;
    el.appendChild(link);
  }

  function fillLink(el, value) {
    var raw = String(value || "").trim();
    var href = safeHttp(raw);
    el.textContent = "";
    el.classList.remove("ph");
    if (!href) {
      el.textContent = raw || "[LINK]";
      el.classList.add("ph");
      return;
    }
    var link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = el.getAttribute("data-slot-label") || href;
    el.appendChild(link);
  }

  function applyConfig() {
    var href = bookingHref(config.bookingUrl);
    var external = /^https?:\/\//i.test(href);

    document.querySelectorAll("[data-slot]").forEach(function (el) {
      var key = el.getAttribute("data-slot");
      var type = el.getAttribute("data-slot-type") || "text";
      var value = config[key];
      if (typeof value !== "string") return;

      if (type === "booking") {
        el.setAttribute("href", href);
        if (external) {
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener");
        } else {
          el.removeAttribute("target");
          el.removeAttribute("rel");
        }
        return;
      }

      if (type === "email") {
        fillEmail(el, value);
        return;
      }

      if (type === "link") {
        fillLink(el, value);
        return;
      }

      el.textContent = value.trim();
      var concept = el.closest("[data-concept-slot]");
      if (concept) {
        concept.classList.toggle("is-placeholder", isPlaceholder(value));
      } else {
        el.classList.toggle("ph", isPlaceholder(value));
      }
    });

    var note = document.querySelector("[data-booking-note]");
    if (note) note.hidden = bookingIsConfigured(config.bookingUrl);
  }

  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!document.body.classList.contains("nav-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        var wasOpen = document.body.classList.contains("nav-open");
        setOpen(false);
        if (wasOpen) toggle.focus();
      }
    });
  }

  function initCurrentSection() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    var sections = links
      .map(function (link) {
        var id = (link.getAttribute("href") || "").replace("#", "");
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);
    var header = document.querySelector(".site-header");
    if (!sections.length) return;

    function update() {
      var offset = (header ? header.offsetHeight : 0) + 24;
      var marker = window.scrollY + offset;
      var currentId = "";
      sections.forEach(function (section) {
        var top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) currentId = section.id;
      });
      links.forEach(function (link) {
        var on = link.getAttribute("href") === "#" + currentId;
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      document.body.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          ticking = false;
          update();
        });
      },
      { passive: true }
    );
    update();
  }

  function initReveal() {
    var nodes = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    nodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        node.classList.add("is-in");
      }
    });
    document.documentElement.classList.add("can-reveal");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach(function (node) {
      if (!node.classList.contains("is-in")) observer.observe(node);
    });
  }

  function initStars() {
    var canvas = document.getElementById("starfield");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var stars = [];
    var width = 0;
    var height = 0;
    var running = false;
    var last = 0;
    var frame = 0;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    function rand(seed) {
      var value = seed;
      return function () {
        value = (value * 1664525 + 1013904223) % 4294967296;
        return value / 4294967296;
      };
    }

    function makeStars() {
      var count = width < 700 ? 90 : 170;
      var random = rand(8677);
      stars = [];
      for (var i = 0; i < count; i += 1) {
        stars.push({
          x: random(),
          y: random(),
          r: random() * 1.15 + 0.25,
          a: random() * 0.45 + 0.12,
          s: random() * 0.012 + 0.003,
          drift: (random() - 0.5) * 0.004,
          blue: random() > 0.82,
        });
      }
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!stars.length) makeStars();
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < stars.length; i += 1) {
        var star = stars[i];
        ctx.globalAlpha = star.a;
        ctx.fillStyle = star.blue ? "#3DD6FF" : "#E8ECF5";
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function step(now) {
      if (!running) return;
      var dt = last ? Math.min(48, now - last) : 16;
      last = now;
      var seconds = dt / 1000;
      for (var i = 0; i < stars.length; i += 1) {
        var star = stars[i];
        star.y -= star.s * seconds;
        star.x += star.drift * seconds;
        if (star.y < 0) star.y += 1;
        if (star.x < 0) star.x += 1;
        if (star.x > 1) star.x -= 1;
      }
      draw();
      frame = window.requestAnimationFrame(step);
    }

    function start() {
      if (running || reduce.matches || document.hidden) return;
      running = true;
      last = 0;
      frame = window.requestAnimationFrame(step);
    }

    function stop() {
      running = false;
      if (frame) window.cancelAnimationFrame(frame);
    }

    window.addEventListener("resize", function () {
      var nextCount = window.innerWidth < 700 ? 90 : 170;
      resize();
      if (stars.length !== nextCount) {
        stars = [];
        makeStars();
        draw();
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else start();
    });

    if (reduce.addEventListener) {
      reduce.addEventListener("change", function () {
        if (reduce.matches) {
          stop();
          draw();
        } else {
          start();
        }
      });
    }

    resize();
    if (!reduce.matches) start();
  }

  applyConfig();
  initNav();
  initCurrentSection();
  initReveal();
  initStars();
})();
