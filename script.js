"use strict";

document.documentElement.classList.add("js");

(() => {
  /* Intro every visit: card 0.62s, spread 0.7s, wavy glow 0.7s, fade 1.0s. */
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
    let blasted = false;
    const blast = () => {
      if (blasted) return;
      blasted = true;
      document.documentElement.classList.add("intro-blasting");
      if (navigator.vibrate) navigator.vibrate([12, 40, 18]);
      /* Drive card/overlay fade from JS with fill forwards and remove the
         overlay outright. On iPhone Low Power Mode the CSS animation can
         be throttled or repainted late, which made the card flash back
         during the glow steps; a removed node cannot flash. */
      if (overlay && overlay.animate) {
        overlay.animate(
          [{ opacity: 1 }, { opacity: 0.55, offset: 0.55 }, { opacity: 0 }],
          { duration: 700, easing: "ease-out", fill: "forwards" }
        );
      }
      if (card && card.animate) {
        card.animate(
          [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.06)" }],
          { duration: 700, easing: "ease-out", fill: "forwards" }
        );
      }
      setTimeout(() => overlay?.remove(), 730); /* no black hold, no flash-back */
      setTimeout(cleanup, 2450);
    };
    /* Start the 0.62s clock only once the card has decoded, the page is
       actually visible (not still opening from a QR scan), and two frames
       have painted. A cold first scan therefore cannot eat into the hold. */
    const decoded = card && card.decode ? card.decode().catch(() => {}) : Promise.resolve();
    const visible = () => document.visibilityState === "visible"
      ? Promise.resolve()
      : new Promise(resolve => document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") resolve();
        }, { once: true }));
    /* Cap the paint wait: Low Power Mode can throttle rAF, which would
       otherwise stretch the card hold well past 0.62s. */
    const painted = () => Promise.race([
      new Promise(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))),
      new Promise(resolve => setTimeout(resolve, 150))
    ]);
    Promise.race([decoded, new Promise(resolve => setTimeout(resolve, 2500))])
      .then(visible)
      .then(painted)
      .then(() => setTimeout(blast, 620));
    setTimeout(cleanup, 9000); /* failsafe */
  }

  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Subtle haptic tap on link clicks. Android Chrome only allows
     vibration after a user gesture, so this cannot run on page open;
     a link tap qualifies. iOS Safari ignores navigator.vibrate. */
  document.addEventListener("click", (event) => {
    if (reducedMotion.matches) return;
    if (!event.target.closest || !event.target.closest("a[href]")) return;
    if (navigator.vibrate) navigator.vibrate(15);
  }, { passive: true });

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
    let lastProgress = -1;
    let anchorBottom = 0;

    const measureAnchor = () => {
      anchorBottom = directoryAnchor.getBoundingClientRect().bottom + window.scrollY;
    };

    /* Dock opacity/position are tied to scroll distance, so it eases in
       and out at the reader's own scroll speed instead of popping. It is
       fully visible once the Pinterest row reaches the bottom of the
       screen, with the whole fade kept to the 180px before that. */
    const updateDock = () => {
      ticking = false;
      const fullAt = anchorBottom - window.innerHeight;
      const start = fullAt - 180;
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / 180));

      if (Math.abs(progress - lastProgress) < 0.001) return;
      lastProgress = progress;
      dock.style.setProperty("--dock-progress", progress.toFixed(3));
      dock.classList.toggle("is-visible", progress > 0.01);
      dock.classList.toggle("is-interactive", progress > 0.65);
      dock.inert = progress <= 0.65;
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
