// Pharmacy Meridian — About Us Page Interactions & Motion
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Trigger Hero Clip-Path Reveal Immediately
  const heroClips = document.querySelectorAll(".pm-clip-reveal");
  if (prefersReducedMotion) {
    heroClips.forEach((el) => el.classList.add("in"));
  } else {
    requestAnimationFrame(() => {
      heroClips.forEach((el) => el.classList.add("in"));
    });
  }

  // 2. Scroll-Triggered Reveals & Animated SVG Story Paths
  const revealEls = document.querySelectorAll(".pm-reveal-up, .pm-flow-bridge, .pm-flow-inline");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }
  }

  // 3. Subtle Scroll Parallax on Promise Background
  const promiseBg = document.querySelector(".pm-promise-bg");
  if (promiseBg && !prefersReducedMotion) {
    window.addEventListener(
      "scroll",
      () => {
        const section = promiseBg.closest(".pm-promise-section");
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (rect.top / window.innerHeight) * 28;
          promiseBg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
        }
      },
      { passive: true }
    );
  }
});
