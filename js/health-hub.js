// Pharmacy Meridian — Health Hub Listing, Topic Filtering & Search
document.addEventListener("DOMContentLoaded", () => {
  const topics = window.healthHubTopics || [];
  const articles = window.healthHubArticles || [];

  const topicsNavGrid = document.getElementById("healthTopicsNav");
  const featuredWrap = document.getElementById("featuredArticleWrap");
  const articlesGrid = document.getElementById("latestArticlesGrid");
  const topicGalleryGrid = document.getElementById("topicGalleryGrid");
  const editorsSelectionGrid = document.getElementById("editorsSelectionGrid");
  const searchInput = document.getElementById("healthHubSearch");
  const sortSelect = document.getElementById("healthHubSort");

  const urlTopic = new URLSearchParams(window.location.search).get("topic");
  let activeTopicId = topics.some((t) => t.id === urlTopic) ? urlTopic : "all";
  let searchQuery = "";
  let sortMode = "newest";

  function renderArticleCardHTML(article) {
    return `
      <div class="col">
        <article class="pm-article-card">
          <a href="blog-details.html?article=${article.slug}" class="pm-article-img d-block" aria-label="Read ${article.title}">
            <span class="pm-article-topic-badge">${article.category}</span>
            <img src="${article.featuredImage}" alt="${article.imageAlt}" loading="lazy">
          </a>
          <div class="pm-article-body">
            <div class="small text-muted mb-2">
              <span>${article.readingTime} min read</span> · <span>Updated ${article.updatedDate}</span>
            </div>
            <h3 class="h5 fw-bold mb-2">
              <a href="blog-details.html?article=${article.slug}">${article.title}</a>
            </h3>
            <p class="text-muted small mb-3">${article.excerpt}</p>
            <a href="blog-details.html?article=${article.slug}" class="mt-auto fw-semibold small" style="color: var(--pm-green-deep);">
              Read Article <i class="bi bi-arrow-right ms-1"></i>
            </a>
          </div>
        </article>
      </div>
    `;
  }

  // 1. Render Topics Navigation (Section 02)
  function renderTopicsNav() {
    if (!topicsNavGrid) return;
    const allPill = `
      <div class="col-12 col-sm-6 col-lg-3">
        <button type="button" class="pm-topic-pill ${activeTopicId === "all" ? "active" : ""}" data-topic-select="all">
          <div>
            <div class="fw-bold small">All Health Topics</div>
            <div class="text-muted" style="font-size: 0.75rem;">${articles.length} articles</div>
          </div>
          <i class="bi bi-grid"></i>
        </button>
      </div>
    `;
    const topicPills = topics
      .map((t) => {
        const count = articles.filter((a) => a.categoryId === t.id).length;
        return `
        <div class="col-12 col-sm-6 col-lg-3">
          <button type="button" class="pm-topic-pill ${activeTopicId === t.id ? "active" : ""}" data-topic-select="${t.id}">
            <div>
              <div class="fw-bold small">${t.name}</div>
              <div class="text-muted" style="font-size: 0.75rem;">${count} ${count === 1 ? "article" : "articles"}</div>
            </div>
            <i class="bi ${t.icon}"></i>
          </button>
        </div>
      `;
      })
      .join("");
    topicsNavGrid.innerHTML = allPill + topicPills;
  }

  // 2. Render Featured Article (Section 03)
  if (featuredWrap) {
    const featured = articles.find((a) => a.featured) || articles[0];
    if (featured) {
      featuredWrap.innerHTML = `
        <div class="pm-hh-featured-card pm-reveal-up">
          <div class="row g-0 align-items-stretch">
            <div class="col-12 col-lg-6">
              <div class="pm-hh-featured-img">
                <img src="${featured.featuredImage}" alt="${featured.imageAlt}">
              </div>
            </div>
            <div class="col-12 col-lg-6 d-flex flex-column justify-content-center p-4 p-lg-5">
              <span class="pm-section-eyebrow mb-2">${featured.category}</span>
              <h3 class="h2 fw-bold mb-3">${featured.title}</h3>
              <p class="text-muted mb-4">${featured.excerpt}</p>
              <div class="small text-muted mb-4">
                <span><i class="bi bi-clock me-1"></i>${featured.readingTime} min read</span>
                <span class="mx-2">·</span>
                <span>Updated ${featured.updatedDate}</span>
              </div>
              <div>
                <a href="blog-details.html?article=${featured.slug}" class="btn pm-btn-green px-4 py-2">
                  Read Article <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  // 3. Render Latest Articles (Section 04)
  function renderLatestArticles() {
    if (!articlesGrid) return;
    let list = articles.filter((a) => (activeTopicId === "all" ? true : a.categoryId === activeTopicId));

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    if (sortMode === "newest") {
      list.sort((a, b) => new Date(b.updatedDate) - new Date(a.updatedDate));
    } else if (sortMode === "reading-asc") {
      list.sort((a, b) => a.readingTime - b.readingTime);
    }

    if (list.length === 0) {
      articlesGrid.innerHTML = `
        <div class="col-12">
          <div class="p-5 rounded-4 border bg-white text-center">
            <i class="bi bi-journal-x fs-1 d-block mb-2 text-muted"></i>
            <h3 class="h5 fw-bold mb-1">No Articles Match Your Search</h3>
            <p class="text-muted small mb-3">Try clearing your search term or selecting All Health Topics.</p>
            <button type="button" class="btn pm-btn-green pm-btn-sm" id="resetHealthHubFilters">Show All Articles</button>
          </div>
        </div>
      `;
      return;
    }

    articlesGrid.innerHTML = list.map(renderArticleCardHTML).join("");
  }

  // 4. Render Browse by Health Topics Gallery (Section 05)
  if (topicGalleryGrid) {
    topicGalleryGrid.innerHTML = topics
      .map((t, i) => {
        const count = articles.filter((a) => a.categoryId === t.id).length;
        const colClass = i === 0 ? "col-12 col-lg-6" : "col-12 col-md-6 col-lg-3";
        return `
        <div class="${colClass}">
          <a href="#latest-articles" class="pm-cat-bento-card pm-cat-bento-sm" data-gallery-topic="${t.id}">
            <img src="${t.image}" alt="${t.name}" loading="lazy">
            <div class="pm-cat-bento-overlay">
              <span class="small text-white text-opacity-75 mb-1">${count} ${count === 1 ? "article" : "articles"}</span>
              <h3 class="h6 fw-bold text-white mb-0">${t.name}</h3>
            </div>
          </a>
        </div>
      `;
      })
      .join("");
  }

  // 5. Render Editor's Selection (Section 06)
  if (editorsSelectionGrid) {
    const picks = articles.filter((a) => a.editorsPick).slice(0, 3);
    editorsSelectionGrid.innerHTML = picks.map(renderArticleCardHTML).join("");
  }

  renderTopicsNav();
  renderLatestArticles();

  // Event Listeners
  document.addEventListener("click", (e) => {
    const topicBtn = e.target.closest("[data-topic-select]");
    if (topicBtn) {
      activeTopicId = topicBtn.getAttribute("data-topic-select");
      renderTopicsNav();
      renderLatestArticles();
      return;
    }

    const galleryCard = e.target.closest("[data-gallery-topic]");
    if (galleryCard) {
      e.preventDefault();
      activeTopicId = galleryCard.getAttribute("data-gallery-topic");
      renderTopicsNav();
      renderLatestArticles();
      document.getElementById("latest-articles")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (e.target.id === "resetHealthHubFilters") {
      activeTopicId = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      renderTopicsNav();
      renderLatestArticles();
    }
  });

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderLatestArticles();
  });

  sortSelect?.addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderLatestArticles();
  });

  // Newsletter Form Validation (Honest local feedback)
  const nlForm = document.getElementById("healthHubNewsletterForm");
  const nlInput = document.getElementById("hhNewsletterEmail");
  const nlFeedback = document.getElementById("hhNewsletterFeedback");
  nlForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = nlInput?.value.trim() || "";
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      nlInput?.classList.add("is-invalid");
      if (nlFeedback) {
        nlFeedback.className = "small mt-2 text-warning";
        nlFeedback.textContent = "Please enter a valid email address.";
      }
      return;
    }
    nlInput?.classList.remove("is-invalid");
    if (nlFeedback) {
      nlFeedback.className = "small mt-2 text-white";
      nlFeedback.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i>Thank you — ${email} validated for Health Hub updates (connect backend endpoint to store subscriptions).`;
    }
    nlForm.reset();
  });

  // Scroll Reveal Observer
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".pm-reveal-up");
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

  // Subtle Editorial Cover Parallax on Desktop
  const hhCoverPhoto = document.getElementById("hhCoverPhoto");
  if (hhCoverPhoto && !prefersReducedMotion) {
    window.addEventListener(
      "scroll",
      () => {
        if (window.innerWidth < 992) {
          hhCoverPhoto.style.transform = "";
          return;
        }
        const y = Math.min(window.scrollY, 420);
        hhCoverPhoto.style.transform = `translate3d(0, ${(y * 0.045).toFixed(1)}px, 0)`;
      },
      { passive: true }
    );
  }
});
