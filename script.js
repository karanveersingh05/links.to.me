"use strict";

document.documentElement.classList.add("js");

(() => {
  /* Intro every visit: card 0.7s, spread 0.7s, wavy glow 0.7s, fade 1.4s. */
  if (document.documentElement.classList.contains("intro")) {
    const overlay = document.querySelector(".intro-overlay");
    const border = document.querySelector(".intro-border");
    const blastEl = document.querySelector(".intro-blast");
    const rim = document.querySelector(".intro-rim");
    const card = document.querySelector(".intro-card");
    const cleanup = () => {
      overlay?.remove(); border?.remove(); blastEl?.remove(); rim?.remove();
      document.documentElement.classList.remove("intro", "intro-blasting");
    };
    const blast = () => {
      document.documentElement.classList.add("intro-blasting");
      if (navigator.vibrate) navigator.vibrate([12, 40, 18]);
      setTimeout(() => overlay?.remove(), 750); /* no black hold */
      setTimeout(cleanup, 2850);
    };
    /* Start the 0.7s clock only once the card has decoded, the page is
       actually visible (not still opening from a QR scan), and two frames
       have painted. A cold first scan therefore cannot eat into the hold. */
    const decoded = card && card.decode ? card.decode().catch(() => {}) : Promise.resolve();
    const visible = () => document.visibilityState === "visible"
      ? Promise.resolve()
      : new Promise(resolve => document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") resolve();
        }, { once: true }));
    const painted = () => new Promise(resolve =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)));
    Promise.race([decoded, new Promise(resolve => setTimeout(resolve, 2500))])
      .then(visible)
      .then(painted)
      .then(() => setTimeout(blast, 700));
    setTimeout(cleanup, 9000); /* failsafe */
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
