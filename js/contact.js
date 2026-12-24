// Pharmacy Meridian — Contact Page Rendering, Enquiry Selection & Validation
document.addEventListener("DOMContentLoaded", () => {
  const data = window.pharmacyContactData;
  if (!data) return;

  // 1. Render Asymmetric Contact Information (Section 03)
  const infoGrid = document.getElementById("contactInfoGrid");
  if (infoGrid) {
    const socialItemsHtml = data.socialLinks
      .map((s) => {
        if (s.url) {
          return `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="pm-social-demo-pill text-decoration-none" aria-label="${s.name} (${s.handle})">
            <i class="bi ${s.icon}"></i><span>${s.name}: ${s.handle}</span>
          </a>`;
        }
        return `<span class="pm-social-demo-pill" title="Social profile link not yet configured">
          <i class="bi ${s.icon}"></i><span>${s.name}: ${s.handle}</span>
        </span>`;
      })
      .join("");

    infoGrid.innerHTML = `
      <div class="col-12 col-lg-5 pm-reveal-up">
        <div class="pm-cnt-featured-card">
          <div>
            <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
              <div class="pm-why-icon"><i class="bi bi-geo-alt"></i></div>
              ${data.address.isDemo ? '<span class="badge bg-white text-dark rounded-pill px-3 py-1">Sample City-Level Address</span>' : ""}
            </div>
            <h3 class="h4 fw-bold text-white mb-2">${data.address.officeName}</h3>
            <p class="text-white text-opacity-85 mb-2">${data.address.city}, ${data.address.state}, ${data.address.country}.</p>
            <p class="small text-white text-opacity-75 mb-4">${data.address.note}</p>
          </div>
          <div>
            <a href="#map-location" class="btn pm-btn-mint btn-sm px-4">
              View Map <i class="bi bi-arrow-down ms-1"></i>
            </a>
          </div>
        </div>
      </div>

      <div class="col-12 col-lg-7">
        <div class="row g-4 h-100">
          <div class="col-12 col-md-6 pm-reveal-up pm-stagger-1">
            <div class="pm-cnt-info-card">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="pm-why-icon"><i class="bi bi-telephone"></i></div>
                ${data.phone.isDemo ? '<span class="pm-demo-badge">Demo Number</span>' : ""}
              </div>
              <h3 class="h6 fw-bold mb-1">Phone Number</h3>
              <div class="fs-5 fw-bold mb-2">${data.phone.display}</div>
              <p class="text-muted small mb-3">${data.phone.note}</p>
              ${
                data.phone.isDemo
                  ? `<span class="small text-muted fw-semibold"><i class="bi bi-info-circle me-1"></i>Demo number (not operational)</span>`
                  : `<a href="tel:${data.phone.display.replace(/\s+/g, "")}" class="btn pm-btn-green pm-btn-sm">Call Now</a>`
              }
            </div>
          </div>

          <div class="col-12 col-md-6 pm-reveal-up pm-stagger-2">
            <div class="pm-cnt-info-card">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="pm-why-icon"><i class="bi bi-envelope"></i></div>
                ${data.email.isDemo ? '<span class="pm-demo-badge">Demo Email</span>' : ""}
              </div>
              <h3 class="h6 fw-bold mb-1">Email Address</h3>
              <div class="fw-bold small mb-2 text-break">${data.email.display}</div>
              <p class="text-muted small mb-3">${data.email.note}</p>
              ${
                data.email.isDemo
                  ? `<a href="#contact-form-section" class="btn pm-btn-green pm-btn-sm">Use Enquiry Form</a>`
                  : `<a href="mailto:${data.email.display}" class="btn pm-btn-green pm-btn-sm">Send Email</a>`
              }
            </div>
          </div>

          <div class="col-12 pm-reveal-up pm-stagger-3">
            <div class="pm-cnt-info-card">
              <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <h3 class="h6 fw-bold mb-0">Social Profiles</h3>
                <span class="pm-demo-badge">Sample Profiles · Links Not Yet Configured</span>
              </div>
              <div class="d-flex flex-wrap gap-2">
                ${socialItemsHtml}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // 2. Render Integrated Map Location (Section 05)
  const mapShell = document.getElementById("contactMapShell");
  if (mapShell) {
    mapShell.innerHTML = `
      <div class="row g-0 align-items-stretch">
        <div class="col-12 col-lg-8">
          <iframe
            class="pm-map-frame"
            title="Indicative city-level map of ${data.map.city}"
            src="${data.map.embedUrl}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div class="col-12 col-lg-4 p-4 p-lg-5 d-flex flex-column justify-content-center bg-white">
          ${data.map.isDemoLocation ? '<span class="pm-demo-badge mb-3" style="width:fit-content;">Indicative Demo Location</span>' : ""}
          <div class="pm-why-icon mb-3"><i class="bi bi-geo-alt"></i></div>
          <h3 class="h5 fw-bold mb-1">${data.address.officeName}</h3>
          <p class="text-muted small mb-3">${data.map.city}</p>
          <p class="text-muted small mb-4">${data.address.note}</p>
          <div>
            <a href="${data.map.largerMapUrl}" target="_blank" rel="noopener noreferrer" class="btn pm-btn-green pm-btn-sm">
              View Larger Map <i class="bi bi-box-arrow-up-right ms-1"></i>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // 3. Render Office Hours (Section 06 — no "Open Now" indicator)
  const hoursList = document.getElementById("officeHoursList");
  if (hoursList) {
    hoursList.innerHTML = data.officeHours
      .map(
        (item) => `
      <div class="pm-hours-row ${item.type}">
        <div class="d-flex align-items-center gap-2">
          <i class="bi bi-clock" style="color: var(--pm-green-deep);"></i>
          <span class="fw-semibold small">${item.day}</span>
        </div>
        <span class="small ${item.type === "closed" ? "text-muted fw-semibold" : "fw-bold"}">${item.hours}</span>
      </div>
    `
      )
      .join("");
  }

  // 4. Enquiry Topic Selection (Section 02 -> Subject Dropdown)
  const subjectSelect = document.getElementById("contactSubject");
  document.querySelectorAll("[data-enquiry-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-enquiry-topic]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const topic = btn.getAttribute("data-enquiry-topic");
      if (subjectSelect && topic) {
        subjectSelect.value = topic;
        subjectSelect.classList.remove("is-invalid");
      }
      document.getElementById("contact-form-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => document.getElementById("contactName")?.focus({ preventScroll: true }), 450);
    });
  });

  // 5. Contact Form Validation, Live Character Counter & Demo/Endpoint Submission
  const form = document.getElementById("contactEnquiryForm");
  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const phoneInput = document.getElementById("contactPhone");
  const msgInput = document.getElementById("contactMessage");
  const consentInput = document.getElementById("contactConsent");
  const charCount = document.getElementById("messageCharCount");
  const submitBtn = document.getElementById("contactSubmitBtn");
  const feedbackEl = document.getElementById("contactFormFeedback");

  if (msgInput && charCount) {
    msgInput.addEventListener("input", () => {
      charCount.textContent = `${msgInput.value.length} / 600`;
    });
  }

  let isSubmitting = false;

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    let valid = true;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const subjectVal = subjectSelect.value.trim();
    const msgVal = msgInput.value.trim();

    if (nameVal.length < 2) {
      nameInput.classList.add("is-invalid");
      valid = false;
    } else {
      nameInput.classList.remove("is-invalid");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      emailInput.classList.add("is-invalid");
      valid = false;
    } else {
      emailInput.classList.remove("is-invalid");
    }

    if (!/^(\+91[\s-]?)?[0-9\s-]{7,15}$/.test(phoneVal)) {
      phoneInput.classList.add("is-invalid");
      valid = false;
    } else {
      phoneInput.classList.remove("is-invalid");
    }

    if (!subjectVal) {
      subjectSelect.classList.add("is-invalid");
      valid = false;
    } else {
      subjectSelect.classList.remove("is-invalid");
    }

    if (msgVal.length < 10) {
      msgInput.classList.add("is-invalid");
      valid = false;
    } else {
      msgInput.classList.remove("is-invalid");
    }

    if (!consentInput.checked) {
      consentInput.classList.add("is-invalid");
      valid = false;
    } else {
      consentInput.classList.remove("is-invalid");
    }

    if (!valid) {
      feedbackEl?.classList.add("d-none");
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Processing...`;

    try {
      if (data.formEndpoint) {
        const res = await fetch(data.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: nameVal, email: emailVal, phone: phoneVal, subject: subjectVal, message: msgVal })
        });
        if (!res.ok) throw new Error("Submission failed");

        feedbackEl.className = "mt-4 alert alert-success rounded-4";
        feedbackEl.innerHTML = `<strong>Enquiry Submitted!</strong> Thank you, ${nameVal}. Your message regarding <strong>${subjectVal}</strong> has been received.`;
        form.reset();
        if (charCount) charCount.textContent = "0 / 600";
      } else {
        // Honest demonstration confirmation when no backend endpoint is configured
        feedbackEl.className = "mt-4 alert alert-info rounded-4";
        feedbackEl.innerHTML = `
          <strong>Demo Validation Passed (No Backend Connected):</strong>
          Your enquiry for <strong>${subjectVal}</strong> was validated locally. Configure <code>formEndpoint</code> in <code>js/contact-data.js</code> to enable live email/backend delivery.
        `;
        form.reset();
        if (charCount) charCount.textContent = "0 / 600";
      }
    } catch {
      feedbackEl.className = "mt-4 alert alert-danger rounded-4";
      feedbackEl.textContent = "Unable to send your enquiry right now. Please try again later.";
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.innerHTML = `Send Your Message <i class="bi bi-arrow-right ms-1"></i>`;
    }
  });

  // 6. Scroll Reveal Observer
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".pm-reveal-up, .pm-flow-bridge");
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
});
