// Pharmacy Meridian — Healthcare Services Page Logic
document.addEventListener("DOMContentLoaded", () => {
  const services = window.pharmacyServices || [];
  const cardsGrid = document.getElementById("servicesCardsGrid");

  // 1. Render Asymmetric Service Cards from Centralized Data
  if (cardsGrid && services.length) {
    cardsGrid.innerHTML = services
      .map((srv, idx) => {
        const isFeatured = idx === 0;
        const colClass = isFeatured ? "col-12" : "col-12 col-lg-6";
        const cardClass = isFeatured ? "pm-srv-card pm-srv-card-featured" : "pm-srv-card pm-srv-card-std";
        return `
        <div class="${colClass} pm-reveal-up pm-stagger-${idx + 1}">
          <article class="${cardClass}">
            <a href="service-details.html?service=${srv.id}" class="pm-srv-card-media d-block" aria-label="Explore ${srv.title}">
              <span class="pm-srv-num-badge">${srv.number}</span>
              <img src="${srv.image}" alt="${srv.imageAlt}" loading="lazy">
            </a>
            <div class="pm-srv-card-body">
              <div class="d-flex align-items-center gap-2 mb-2">
                <span class="pm-rail-icon"><i class="bi ${srv.icon}"></i></span>
                <span class="pm-section-eyebrow mb-0">${srv.eyebrow}</span>
              </div>
              <h3 class="h4 fw-bold mb-2">${srv.title}</h3>
              <p class="text-muted mb-4">${srv.shortDescription}</p>
              <div class="mt-auto">
                <a href="service-details.html?service=${srv.id}" class="btn pm-btn-green pm-btn-sm">
                  Explore Service <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </article>
        </div>
      `;
      })
      .join("");
  }

  // 2. Prescription Upload Modal & Dropzone
  const rxModalEl = document.getElementById("rxUploadModal");
  const rxDropzone = document.getElementById("rxModalDropzone");
  const rxFileInput = document.getElementById("rxModalFile");
  const rxFileLabel = document.getElementById("rxFileLabel");
  const rxForm = document.getElementById("globalRxForm");

  document.addEventListener("click", (e) => {
    if (e.target.closest(".open-rx-modal-btn")) {
      e.preventDefault();
      if (rxModalEl && window.bootstrap) {
        document.getElementById("rxModalFormView")?.classList.remove("d-none");
        document.getElementById("rxModalSuccessView")?.classList.add("d-none");
        bootstrap.Modal.getOrCreateInstance(rxModalEl).show();
      }
    }
  });

  if (rxDropzone && rxFileInput) {
    rxDropzone.addEventListener("click", () => rxFileInput.click());
    rxDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      rxDropzone.classList.add("dragover");
    });
    rxDropzone.addEventListener("dragleave", () => rxDropzone.classList.remove("dragover"));
    rxDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      rxDropzone.classList.remove("dragover");
      if (e.dataTransfer.files.length > 0) {
        rxFileInput.files = e.dataTransfer.files;
        rxFileLabel.textContent = `Selected: ${e.dataTransfer.files[0].name}`;
      }
    });
    rxFileInput.addEventListener("change", () => {
      if (rxFileInput.files.length > 0) {
        rxFileLabel.textContent = `Selected: ${rxFileInput.files[0].name}`;
      }
    });
  }

  if (rxForm) {
    rxForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!rxFileInput?.files?.length) {
        window.showToast("Please attach your prescription image or PDF.");
        return;
      }
      document.getElementById("rxSuccessPhone").textContent = document.getElementById("rxModalPhone")?.value.trim() || "";
      document.getElementById("rxSuccessAddress").textContent = `${document.getElementById("rxModalAddress")?.value.trim() || ""}, ${document.getElementById("rxModalCity")?.value.trim() || ""}`;
      document.getElementById("rxModalFormView")?.classList.add("d-none");
      document.getElementById("rxModalSuccessView")?.classList.remove("d-none");
      rxForm.reset();
      rxFileLabel.textContent = "Click or Drag & Drop Prescription";
    });
  }

  // 3. Scroll Reveal Observer
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".pm-reveal-up, .pm-flow-bridge, .pm-flow-inline");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }
  }

  // 4. Connected Journey Stage Highlighting (Desktop Scroll + Hover)
  const stageNodes = Array.from(document.querySelectorAll("[data-srv-stage]"));
  if (stageNodes.length) {
    let activeStageIdx = 0;
    const setStage = (idx) => {
      activeStageIdx = idx;
      stageNodes.forEach((node, i) => node.classList.toggle("active", i === idx));
    };

    stageNodes.forEach((node, idx) => {
      node.addEventListener("mouseenter", () => setStage(idx));
    });

    if (!prefersReducedMotion) {
      window.addEventListener(
        "scroll",
        () => {
          if (window.innerWidth < 992) return;
          const y = window.scrollY;
          const nextIdx = y < 90 ? 0 : y < 220 ? 1 : 2;
          if (nextIdx !== activeStageIdx) setStage(nextIdx);
        },
        { passive: true }
      );
    }
  }
});
