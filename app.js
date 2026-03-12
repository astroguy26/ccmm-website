/* === CCMM App.js === */

(function () {
  "use strict";

  // === Theme Toggle ===
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const root = document.documentElement;
  let theme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  root.setAttribute("data-theme", theme);

  function updateToggleIcon() {
    if (!themeToggle) return;
    themeToggle.innerHTML =
      theme === "dark"
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
  updateToggleIcon();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", theme);
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "切換至淺色模式" : "切換至深色模式"
      );
      updateToggleIcon();
    });
  }

  // === Header Scroll Behavior ===
  const header = document.getElementById("header");
  let lastScrollY = 0;

  function handleScroll() {
    const currentScrollY = window.scrollY;
    if (header) {
      if (currentScrollY > 50) {
        header.classList.add("header--scrolled");
      } else {
        header.classList.remove("header--scrolled");
      }
    }
    lastScrollY = currentScrollY;
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // === Mobile Menu ===
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", function () {
      const isActive = mobileMenu.classList.contains("active");
      mobileMenu.classList.toggle("active");
      mobileMenuBtn.classList.toggle("active");
      mobileMenuBtn.setAttribute("aria-expanded", String(!isActive));
    });

    // Close on link click
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("active");
        mobileMenuBtn.classList.remove("active");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // === Animate Numbers on Scroll ===
  function animateNumber(el, target, duration) {
    var start = 0;
    var startTime = null;

    function easeOut(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var easedProgress = easeOut(progress);
      var current = Math.floor(easedProgress * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(step);
  }

  var statElements = document.querySelectorAll("[data-count]");
  var animated = new Set();

  function checkStats() {
    statElements.forEach(function (el) {
      if (animated.has(el)) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
        animated.add(el);
        var target = parseInt(el.getAttribute("data-count"), 10);
        if (target > 2000) {
          // Year — don't animate, just show
          el.textContent = target;
        } else {
          animateNumber(el, target, 1200);
        }
      }
    });
  }

  window.addEventListener("scroll", checkStats, { passive: true });
  checkStats();

  // === Fade-in on Scroll (IntersectionObserver) ===
  var fadeEls = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    var fadeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    fadeEls.forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    // Fallback: show all
    fadeEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // === Smooth scroll for anchor links ===
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // === Contact Form ===
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameVal = document.getElementById("name").value;
      var phoneVal = document.getElementById("phone").value;
      var painVal = document.getElementById("pain").value;

      // Build WhatsApp message
      var message = encodeURIComponent(
        "你好！我想預約張弛肌肉保健的治療服務。\n\n姓名: " +
          nameVal +
          "\n電話: " +
          phoneVal +
          "\n痛症描述: " +
          (painVal || "未填寫")
      );
      window.open("https://wa.me/85298066775?text=" + message, "_blank");
    });
  }
})();
