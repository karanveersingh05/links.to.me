"use strict";

document.documentElement.classList.add("js");

(() => {
  /* First-visit intro (eligibility decided inline in index.html head). */
  if (document.documentElement.classList.contains("intro")) {
    const overlay = document.querySelector(".intro-overlay");
    const border = document.querySelector(".intro-border");
    const card = document.querySelector(".intro-card");
    let started = false;

    const cleanup = () => {
      overlay?.remove();
      border?.remove();
      document.documentElement.classList.remove("intro", "intro-blasting");
    };

    const blast = () => {
      if (started) return;
      started = true;
      document.documentElement.classList.add("intro-blasting");
      if (navigator.vibrate) navigator.vibrate([12, 40, 18]);

      const maxR = Math.hypot(window.innerWidth, window.innerHeight) / 2;
      const duration = 700;
      let startTime = null;
      const step = (now) => {
        if (startTime === null) startTime = now;
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        overlay.style.setProperty("--blast-r", `${(maxR * eased).toFixed(1)}px`);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      /* 0.7s spread + 0.7s wavy border + 1.4s thinning fade, then remove. */
      setTimeout(cleanup, 2850);
    };

    if (card && !card.complete) {
      card.addEventListener("load", () => setTimeout(blast, 700), { once: true });
      card.addEventListener("error", blast, { once: true });
      setTimeout(blast, 1400); /* never hold the page hostage to the image */
    } else {
      setTimeout(blast, 700); /* card visible for 0.7s */
    }
  }

  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!reducedMotion.matches && window.matchMedia("(hover: hover)").matches) {
    const glassSurfaces = document.querySelectorAll(".liquid-glass, .liquid-glass-pill");

    glassSurfaces.forEach((surface) => {
      let cachedRect = null;

      surface.addEventListener("pointerenter", () => {
        cachedRect = surface.getBoundingClientRect();
      });

      window.addEventListener("scroll", () => { cachedRect = null; }, { passive: true });
      window.addEventListener("resize", () => { cachedRect = null; }, { passive: true });

      surface.addEventListener("pointermove", (event) => {
        const rect = cachedRect || (cachedRect = surface.getBoundingClientRect());
        if (!rect.width || !rect.height) return;
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        surface.style.setProperty("--glass-x", `${x.toFixed(1)}%`);
        surface.style.setProperty("--glass-y", `${y.toFixed(1)}%`);
      });

      surface.addEventListener("pointerleave", () => {
        surface.style.removeProperty("--glass-x");
        surface.style.removeProperty("--glass-y");
      });
    });
  }

  const dock = document.querySelector(".glass-dock");
  const directoryAnchor = document.querySelector(".link-list .index-link:nth-of-type(4)");

  if (dock && directoryAnchor) {
    let ticking = false;
    let isVisible = false;
    let anchorTop = 0;

    const measureAnchor = () => {
      anchorTop = directoryAnchor.getBoundingClientRect().top + window.scrollY;
    };

    const updateDock = () => {
      ticking = false;
      const shouldShow =
        window.scrollY > 100 &&
        anchorTop - window.scrollY <= window.innerHeight * 0.72;

      if (shouldShow === isVisible) return;
      isVisible = shouldShow;
      dock.classList.toggle("is-visible", shouldShow);
      dock.inert = !shouldShow;
    };

    const requestDockUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateDock);
    };

    window.addEventListener("scroll", requestDockUpdate, { passive: true });
    window.addEventListener("resize", () => {
      measureAnchor();
      requestDockUpdate();
    }, { passive: true });
    window.addEventListener("load", () => {
      measureAnchor();
      requestDockUpdate();
    });
    measureAnchor();
    updateDock();
  }
})();
