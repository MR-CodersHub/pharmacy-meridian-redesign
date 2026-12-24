// Pharmacy Meridian — Individual Service Details Template Renderer
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("serviceDetailsRoot");
  const services = window.pharmacyServices || [];
  if (!root) return;

  function renderServicePage() {
    const params = new URLSearchParams(window.location.search);
    const serviceId = params.get("service") || "prescription-upload";
    const service = services.find((s) => s.id === serviceId);

    // Invalid Service ID Fallback
    if (!service) {
      document.title = "Service Not Found — Pharmacy Meridian";
      root.innerHTML = `
        <section class="pm-sd-hero">
          <div class="container text-center py-5">
            <span class="pm-section-eyebrow">Healthcare Services</span>
            <h1 class="pm-section-heading mb-3">Service Not Found</h1>
            <p class="text-muted mx-auto mb-4" style="max-width: 480px;">
              The requested service could not be found. Please return to Healthcare Services to explore our available offerings.
            </p>
            <a href="services.html" class="btn pm-btn-green px-4 py-2">
              <i class="bi bi-arrow-left me-1"></i> Back to Healthcare Services
            </a>
          </div>
        </section>
      `;
      return;
    }

    document.title = `${service.title} — Pharmacy Meridian`;
    const related = services.filter((s) => s.id !== service.id);

    const primaryCtaHtml =
      service.ctaAction === "open-rx-modal"
        ? `<button type="button" class="btn pm-btn-green px-4 py-2 open-rx-modal-btn"><i class="bi bi-upload me-1"></i> ${service.ctaLabel}</button>`
        : `<a href="${service.ctaUrl}" class="btn pm-btn-green px-4 py-2">${service.ctaLabel} <i class="bi bi-arrow-right ms-1"></i></a>`;

    root.innerHTML = `
      <!-- 1. Breadcrumb -->
      <nav class="pm-sd-breadcrumb-bar" aria-label="Breadcrumb">
        <div class="container d-flex flex-wrap align-items-center gap-2">
          <a href="index.html">Home</a>
          <span class="text-muted">/</span>
          <a href="services.html">Healthcare Services</a>
          <span class="text-muted">/</span>
          <span class="text-muted">${service.title}</span>
        </div>
      </nav>

      <!-- 2. Service Hero -->
      <section class="pm-sd-hero">
        <div class="container">
          <div class="row g-5 align-items-center">
            <div class="col-12 col-lg-6">
              <span class="pm-section-eyebrow">${service.eyebrow}</span>
              <h1 class="pm-srv-hero-title">${service.heroTitle}</h1>
              <p class="pm-section-sub mb-4">${service.heroDescription}</p>
              <div class="d-flex flex-wrap gap-3">
                ${primaryCtaHtml}
                <a href="${service.secondaryUrl}" class="btn btn-outline-secondary rounded-pill px-4 py-2">${service.secondaryLabel}</a>
              </div>
            </div>
            <div class="col-12 col-lg-6">
              <div class="pm-sd-hero-img">
                <img src="${service.image}" alt="${service.imageAlt}">
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Detailed Service Explanation -->
      <section class="pm-sd-explain">
        <div class="container">
          <div class="pm-band-head">
            <div class="pm-accent-rule" aria-hidden="true"></div>
            <span class="pm-section-eyebrow">Service Overview</span>
            <h2 class="pm-section-heading mb-0">Understanding ${service.title}</h2>
          </div>

          <div class="row g-4">
            <div class="col-12 col-md-6">
              <div class="pm-sd-info-card">
                <h3 class="h6 fw-bold mb-2">What this service is</h3>
                <p class="text-muted small mb-0">${service.explanation.whatItIs}</p>
              </div>
            </div>
            <div class="col-12 col-md-6">
              <div class="pm-sd-info-card">
                <h3 class="h6 fw-bold mb-2">Why customers use it</h3>
                <p class="text-muted small mb-0">${service.explanation.whyNeeded}</p>
              </div>
            </div>
            <div class="col-12 col-md-6">
              <div class="pm-sd-info-card">
                <h3 class="h6 fw-bold mb-2">How Pharmacy Meridian provides it</h3>
                <p class="text-muted small mb-0">${service.explanation.howProvided}</p>
              </div>
            </div>
            <div class="col-12 col-md-6">
              <div class="pm-sd-info-card">
                <h3 class="h6 fw-bold mb-2">What to expect &amp; scope</h3>
                <p class="text-muted small mb-2">${service.explanation.whatToExpect}</p>
                <p class="text-muted small mb-0"><strong>Note:</strong> ${service.explanation.scopeNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. How This Service Works -->
      <section class="pm-sd-workflow">
        <div class="container">
          <div class="pm-band-head">
            <span class="pm-section-eyebrow">Step-by-Step</span>
            <h2 class="pm-section-heading mb-0">How ${service.title} Works</h2>
          </div>
          <div class="row g-4">
            ${service.steps
              .map(
                (step) => `
              <div class="col-12 col-md-6 col-lg">
                <div class="pm-sd-step-card">
                  <div class="pm-approach-num mb-3">${step.num}</div>
                  <h3 class="h6 fw-bold mb-2">${step.title}</h3>
                  <p class="text-muted small mb-0">${step.desc}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 5 & 6. What Customers Need to Know + Service Features -->
      <section class="pm-sd-know">
        <div class="container">
          <div class="row g-5">
            <div class="col-12 col-lg-6">
              <span class="pm-section-eyebrow">Preparation</span>
              <h2 class="h3 fw-bold mb-3">What Customers Need to Know</h2>
              <ul class="list-unstyled d-flex flex-column gap-3 mb-0">
                ${service.requirements
                  .map(
                    (req) => `
                  <li class="d-flex align-items-start gap-2">
                    <i class="bi bi-check-circle-fill mt-1" style="color: var(--pm-green-deep);"></i>
                    <span>${req}</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>

            <div class="col-12 col-lg-6">
              <span class="pm-section-eyebrow">Service Highlights</span>
              <h2 class="h3 fw-bold mb-3">Key Service Features</h2>
              <div class="row g-3">
                ${service.features
                  .map(
                    (feat) => `
                  <div class="col-12 col-sm-6">
                    <div class="pm-sd-info-card">
                      <i class="bi ${service.icon} fs-5 d-block mb-2" style="color: var(--pm-green-deep);"></i>
                      <div class="fw-semibold small">${feat}</div>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. Related Services -->
      <section class="pm-sd-related">
        <div class="container">
          <div class="pm-band-head">
            <span class="pm-section-eyebrow">Continue Exploring</span>
            <h2 class="pm-section-heading mb-0">Related Healthcare Services</h2>
          </div>
          <div class="row g-4">
            ${related
              .map(
                (rel) => `
              <div class="col-12 col-md-6">
                <a href="service-details.html?service=${rel.id}" class="pm-srv-card text-decoration-none">
                  <div class="pm-srv-card-body">
                    <span class="pm-section-eyebrow mb-1">${rel.eyebrow}</span>
                    <h3 class="h5 fw-bold mb-2">${rel.title}</h3>
                    <p class="text-muted small mb-3">${rel.shortDescription}</p>
                    <span class="fw-semibold small mt-auto" style="color: var(--pm-green-deep);">
                      View Service Details <i class="bi bi-arrow-right ms-1"></i>
                    </span>
                  </div>
                </a>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 8. Service-Specific FAQ -->
      <section class="pm-sd-faq">
        <div class="container">
          <div class="row g-5">
            <div class="col-12 col-lg-5">
              <span class="pm-section-eyebrow">Service FAQ</span>
              <h2 class="pm-section-heading mb-3">${service.title} Questions</h2>
              <p class="pm-section-sub">Common questions specific to this service.</p>
            </div>
            <div class="col-12 col-lg-7">
              <div class="accordion pm-accordion" id="sdFaqAccordion">
                ${service.faqs
                  .map(
                    (f, i) => `
                  <div class="accordion-item">
                    <h3 class="accordion-header">
                      <button class="accordion-button ${i === 0 ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#sdFaq${i}" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="sdFaq${i}">
                        ${f.q}
                      </button>
                    </h3>
                    <div id="sdFaq${i}" class="accordion-collapse collapse ${i === 0 ? "show" : ""}" data-bs-parent="#sdFaqAccordion">
                      <div class="accordion-body">${f.a}</div>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 9. Final CTA -->
      <section class="pm-srv-final-cta">
        <div class="container">
          <div class="pm-about-cta-box" style="background: linear-gradient(135deg, #134E2E 0%, #1E633D 100%); color: #fff; border-radius: 28px; padding: 48px 40px;">
            <div class="row g-4 align-items-center justify-content-between">
              <div class="col-12 col-lg-7">
                <h2 class="h2 fw-bold text-white mb-2">Ready to Take the Next Step?</h2>
                <p class="text-white text-opacity-75 mb-0">${service.shortDescription}</p>
              </div>
              <div class="col-12 col-lg-5 d-flex flex-wrap justify-content-lg-end gap-3">
                ${
                  service.ctaAction === "open-rx-modal"
                    ? `<button type="button" class="btn pm-btn-mint px-4 py-2 open-rx-modal-btn">${service.ctaLabel}</button>`
                    : `<a href="${service.ctaUrl}" class="btn pm-btn-mint px-4 py-2">${service.ctaLabel}</a>`
                }
                <a href="services.html" class="btn pm-btn-outline-light px-4 py-2">All Services</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  renderServicePage();
  window.addEventListener("popstate", renderServicePage);

  // Prescription Upload Modal & Dropzone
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
});
