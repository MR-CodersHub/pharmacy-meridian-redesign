// Pharmacy Meridian — Individual Blog / Article Details Renderer
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("blogDetailsRoot");
  const articles = window.healthHubArticles || [];
  if (!root) return;

  function renderArticle() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("article") || "understanding-medicine-labels";
    const idx = articles.findIndex((a) => a.slug === slug);
    const article = articles[idx];

    // Invalid Article Slug Fallback
    if (!article) {
      document.title = "Article Not Found — Pharmacy Meridian Health Hub";
      root.innerHTML = `
        <section class="pm-bd-hero">
          <div class="container text-center py-5">
            <span class="pm-section-eyebrow">Health Hub</span>
            <h1 class="pm-section-heading mb-3">Article Not Found</h1>
            <p class="text-muted mx-auto mb-4" style="max-width: 480px;">
              The requested Health Hub article could not be found. Return to the Health Hub to browse all educational articles.
            </p>
            <a href="health-hub.html" class="btn pm-btn-green px-4 py-2">
              <i class="bi bi-arrow-left me-1"></i> Back to Health Hub
            </a>
          </div>
        </section>
      `;
      return;
    }

    document.title = `${article.title} — Pharmacy Meridian Health Hub`;

    const prevArticle = idx > 0 ? articles[idx - 1] : null;
    const nextArticle = idx < articles.length - 1 ? articles[idx + 1] : null;
    const related = (article.relatedIds || [])
      .map((id) => articles.find((a) => a.id === id))
      .filter(Boolean)
      .slice(0, 3);

    const tocLinks = article.sections
      .map((sec, i) => `<a href="#${sec.id}" class="pm-bd-toc-link ${i === 0 ? "active" : ""}" data-toc-target="${sec.id}">${sec.heading}</a>`)
      .join("");

    const sectionsHtml = article.sections
      .map(
        (sec) => `
      <section id="${sec.id}" class="mb-4">
        <h2>${sec.heading}</h2>
        ${sec.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        ${
          sec.bullets && sec.bullets.length
            ? `<ul class="mb-3">${sec.bullets.map((b) => `<li class="mb-1">${b}</li>`).join("")}</ul>`
            : ""
        }
      </section>
    `
      )
      .join("");

    root.innerHTML = `
      <!-- A. Breadcrumb -->
      <nav class="pm-bd-breadcrumb" aria-label="Breadcrumb">
        <div class="container d-flex flex-wrap align-items-center gap-2">
          <a href="index.html">Home</a>
          <span class="text-muted">/</span>
          <a href="health-hub.html">Health Hub</a>
          <span class="text-muted">/</span>
          <a href="health-hub.html?topic=${article.categoryId}">${article.category}</a>
          <span class="text-muted">/</span>
          <span class="text-muted text-truncate" style="max-width: 260px;">${article.title}</span>
        </div>
      </nav>

      <!-- B. Article Hero -->
      <header class="pm-bd-hero">
        <div class="container" style="max-width: 980px;">
          <span class="pm-section-eyebrow">${article.category}</span>
          <h1 class="pm-bd-hero-title">${article.title}</h1>
          <p class="lead text-muted mb-4">${article.excerpt}</p>

          <div class="pm-bd-meta mb-4">
            <span><i class="bi bi-person me-1"></i>${article.author}</span>
            <span><i class="bi bi-clock me-1"></i>${article.readingTime} min read</span>
            <span><i class="bi bi-calendar3 me-1"></i>Published ${article.publishedDate}</span>
            <span><i class="bi bi-arrow-repeat me-1"></i>Updated ${article.updatedDate}</span>
          </div>

          <div class="pm-bd-featured-img">
            <img src="${article.featuredImage}" alt="${article.imageAlt}">
          </div>
        </div>
      </header>

      <!-- C-I. Article Body + Sticky Table of Contents -->
      <section class="pm-bd-body-section">
        <div class="container" style="max-width: 1100px;">
          <div class="row g-5">
            <!-- Table of Contents -->
            <aside class="col-12 col-lg-4">
              <div class="pm-bd-toc">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="pm-section-eyebrow mb-0">Table of Contents</span>
                  <button class="btn btn-sm btn-link d-lg-none p-0 text-decoration-none" type="button" data-bs-toggle="collapse" data-bs-target="#tocCollapse" aria-expanded="true">Toggle</button>
                </div>
                <nav class="collapse show" id="tocCollapse" aria-label="Article sections">
                  ${tocLinks}
                </nav>
              </div>
            </aside>

            <!-- Article Content -->
            <article class="col-12 col-lg-8 pm-bd-article-content">
              <p class="fs-5 fw-medium mb-4">${article.introduction}</p>

              <!-- Key Takeaways -->
              <div class="pm-bd-takeaways">
                <h2 class="h6 fw-bold text-uppercase mb-3 mt-0" style="color: var(--pm-green-deep); letter-spacing: 0.05em;">Key Takeaways</h2>
                <ul class="mb-0 ps-3">
                  ${article.keyTakeaways.map((k) => `<li class="mb-2">${k}</li>`).join("")}
                </ul>
              </div>

              ${sectionsHtml}

              <!-- Reader Note -->
              <div class="pm-bd-reader-note">
                <strong class="d-block mb-1" style="color: var(--pm-green-deep);">Important Reader Note</strong>
                <p class="small mb-0">${article.readerNote}</p>
              </div>

              <!-- References & Sources -->
              <div class="pm-bd-references">
                <h2 class="h6 fw-bold text-uppercase mb-3 mt-0" style="letter-spacing: 0.05em;">References &amp; Authoritative Sources</h2>
                <ol class="small mb-2 ps-3">
                  ${article.references
                    .map(
                      (ref) => `
                    <li class="mb-2">
                      <strong>${ref.org}:</strong>
                      <a href="${ref.url}" target="_blank" rel="noopener noreferrer">${ref.title} <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                    </li>
                  `
                    )
                    .join("")}
                </ol>
                <div class="text-muted" style="font-size: 0.76rem;">Last updated: ${article.updatedDate}</div>
              </div>

              <!-- Health Disclaimer -->
              <div class="pm-bd-disclaimer">
                <strong>Health Disclaimer:</strong> Health Hub articles are provided for general educational and awareness purposes only. They are not a substitute for professional medical advice, diagnosis or treatment. Always consult a qualified healthcare professional regarding individual health concerns or medicine-related decisions.
              </div>

              <!-- Prev / Next / Back Navigation -->
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 pt-4 mt-4 border-top">
                <div>
                  ${
                    prevArticle
                      ? `<a href="blog-details.html?article=${prevArticle.slug}" class="btn btn-sm btn-outline-secondary rounded-pill px-3"><i class="bi bi-arrow-left me-1"></i> Previous Article</a>`
                      : ""
                  }
                </div>
                <a href="health-hub.html" class="fw-semibold small" style="color: var(--pm-green-deep);">Back to Health Hub</a>
                <div>
                  ${
                    nextArticle
                      ? `<a href="blog-details.html?article=${nextArticle.slug}" class="btn btn-sm btn-outline-secondary rounded-pill px-3">Next Article <i class="bi bi-arrow-right ms-1"></i></a>`
                      : ""
                  }
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- J. Related Articles -->
      <section class="pm-bd-related-section">
        <div class="container">
          <div class="pm-band-head">
            <span class="pm-section-eyebrow">Continue Reading</span>
            <h2 class="pm-section-heading mb-0">Related Articles</h2>
          </div>
          <div class="row row-cols-1 row-cols-md-3 g-4">
            ${related
              .map(
                (rel) => `
              <div class="col">
                <article class="pm-article-card">
                  <a href="blog-details.html?article=${rel.slug}" class="pm-article-img d-block">
                    <span class="pm-article-topic-badge">${rel.category}</span>
                    <img src="${rel.featuredImage}" alt="${rel.imageAlt}" loading="lazy">
                  </a>
                  <div class="pm-article-body">
                    <div class="small text-muted mb-2">${rel.readingTime} min read</div>
                    <h3 class="h6 fw-bold mb-2"><a href="blog-details.html?article=${rel.slug}">${rel.title}</a></h3>
                    <p class="text-muted small mb-3">${rel.excerpt}</p>
                    <a href="blog-details.html?article=${rel.slug}" class="mt-auto fw-semibold small" style="color: var(--pm-green-deep);">
                      Read Article <i class="bi bi-arrow-right ms-1"></i>
                    </a>
                  </div>
                </article>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- L. Final CTA -->
      <section class="pm-hh-final-cta">
        <div class="container">
          <div class="pm-about-cta-box" style="background: linear-gradient(135deg, #134E2E 0%, #1E633D 100%); color: #fff; border-radius: 28px; padding: 48px 40px;">
            <div class="row g-4 align-items-center justify-content-between">
              <div class="col-12 col-lg-7">
                <h2 class="h2 fw-bold text-white mb-2">Explore More Healthcare Knowledge</h2>
                <p class="text-white text-opacity-75 mb-0">Return to the Health Hub or browse Pharmacy Meridian's organized product categories.</p>
              </div>
              <div class="col-12 col-lg-5 d-flex flex-wrap justify-content-lg-end gap-3">
                <a href="health-hub.html" class="btn pm-btn-mint px-4 py-2">Explore More Articles</a>
                <a href="categories.html" class="btn pm-btn-outline-light px-4 py-2">Browse Categories</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    // Active Table of Contents Highlighting on Scroll
    const tocItems = root.querySelectorAll("[data-toc-target]");
    if (tocItems.length && "IntersectionObserver" in window) {
      const tocObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              tocItems.forEach((l) => l.classList.toggle("active", l.getAttribute("data-toc-target") === entry.target.id));
            }
          });
        },
        { rootMargin: "-20% 0px -65% 0px" }
      );
      article.sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) tocObserver.observe(el);
      });
    }
  }

  renderArticle();
  window.addEventListener("popstate", renderArticle);

  // Reading Progress Bar
  const progressBar = document.getElementById("readProgressBar");
  if (progressBar) {
    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct.toFixed(1)}%`;
      },
      { passive: true }
    );
  }
});
