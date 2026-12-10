(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* Footer year */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Mobile navigation */
  const menuButton = document.querySelector(".menu");
  const nav = document.getElementById("nav");
  if (menuButton && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      menuButton.textContent = open ? "✕" : "☰";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };
    menuButton.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) setOpen(false);
    });
  }

  /* Preloader: hides on load, with a hard timeout so it never blocks the page */
  const preloader = document.getElementById("preloader");
  const percent = document.getElementById("loader-percent");
  if (preloader) {
    const hidePreloader = () => {
      preloader.classList.add("hide");
      preloader.setAttribute("aria-hidden", "true");
    };
    if (reduceMotion) {
      hidePreloader();
    } else {
      let progress = 0;
      const counter = setInterval(() => {
        progress = Math.min(progress + 2, 100);
        if (percent) percent.textContent = progress + "%";
        if (progress >= 100) clearInterval(counter);
      }, 36);

      const minDelay = new Promise((r) => setTimeout(r, 1800));
      const loaded = document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener("load", r, { once: true }));

      Promise.all([minDelay, loaded]).then(() => {
        clearInterval(counter);
        if (percent) percent.textContent = "100%";
        setTimeout(hidePreloader, 300);
      });
      setTimeout(() => { clearInterval(counter); hidePreloader(); }, 5000);
    }
  }

  /* Typing effect for the role line (index page only) */
  const typed = document.getElementById("typed-role");
  if (typed) {
    const roles = ["developer", "creator", "entrepreneur"];
    if (reduceMotion) {
      typed.textContent = roles[0];
    } else {
      let r = 0, i = 0, deleting = false;
      const tick = () => {
        const word = roles[r];
        typed.textContent = word.slice(0, i);
        if (!deleting && i < word.length) { i++; return setTimeout(tick, 90); }
        if (!deleting) { deleting = true; return setTimeout(tick, 1600); }
        if (i > 0) { i--; return setTimeout(tick, 45); }
        deleting = false; r = (r + 1) % roles.length;
        setTimeout(tick, 300);
      };
      tick();
    }
  }

  /* Scroll reveal */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
