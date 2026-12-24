// Pharmacy Meridian — Interactive Categories Page Logic (Single Source of Truth)
document.addEventListener("DOMContentLoaded", () => {
  const categories = window.pharmacyCategories || [];
  const products = window.pharmacyProducts || [];
  const wishlist = new Set(JSON.parse(localStorage.getItem("pm-wishlist") || "[]"));

  function updateWishlistBadge() {
    const badge = document.getElementById("wishlistCountBadge");
    if (!badge) return;
    badge.textContent = wishlist.size;
    badge.classList.toggle("visible", wishlist.size > 0);
  }
  window.addEventListener("pm:componentsLoaded", updateWishlistBadge);

  function getCategoryProducts(categoryId) {
    if (categoryId === "all") return products;
    return products.filter((p) => p.categoryId === categoryId);
  }

  function sortProducts(list, sortMode) {
    const copy = [...list];
    if (sortMode === "price-asc") {
      copy.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    } else if (sortMode === "price-desc") {
      copy.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return copy;
  }

  function renderProductCardHTML(product) {
    const isWished = wishlist.has(product.id);
    const priceDisplay =
      product.price !== null
        ? `<span class="pm-prod-price">${product.priceFormatted}</span> <span class="pm-prod-unit">${product.unit}</span>`
        : `<span class="pm-prod-unit fw-semibold">${product.priceFormatted} · ${product.unit}</span>`;

    const metaParts = [product.brand, product.packSize].filter(Boolean).join(" · ");

    return `
      <div class="col">
        <article class="pm-prod-card pm-cat-prod-card">
          <div class="pm-prod-img">
            <span class="pm-rx-pill ${product.rxRequired ? "rx" : "otc"}">${product.rxLabel}</span>
            <button type="button" class="pm-wish-btn ${isWished ? "active" : ""}" data-wishlist-id="${product.id}" aria-label="Save ${product.name} to wishlist">
              <i class="bi ${isWished ? "bi-heart-fill" : "bi-heart"}"></i>
            </button>
            <a href="${product.url}" aria-label="View ${product.name}">
              <img src="${product.image}" alt="${product.imageAlt || product.name}" loading="lazy">
            </a>
          </div>
          <div class="pm-prod-body">
            <span class="pm-prod-cat">${product.category}</span>
            <h3 class="pm-prod-title">
              <a href="${product.url}">${product.name}</a>
            </h3>
            <div class="pm-prod-meta-line">${metaParts}</div>
            <p class="pm-prod-desc-sm">${product.description}</p>
            <div class="pm-prod-price-row">${priceDisplay}</div>
            <button type="button" class="pm-add-cart-full" data-add-cart="${product.id}">
              <i class="bi bi-bag-plus"></i> Add to Cart
            </button>
          </div>
        </article>
      </div>
    `;
  }

  // 1. Featured Category Explorer (Section 03) with Search, Sort & Actual Counts
  const explorerRail = document.getElementById("categoryExplorerRail");
  const explorerPanel = document.getElementById("categoryExplorerPanel");
  const urlCat = new URLSearchParams(window.location.search).get("category");
  let activeCategoryId = categories.some((c) => c.id === urlCat) ? urlCat : categories[0]?.id || "pain-fever";
  let searchTerm = "";
  let sortOrder = "default";

  function renderExplorerRail() {
    if (!explorerRail) return;
    const allTab = `
      <button type="button" class="pm-explorer-tab ${activeCategoryId === "all" ? "active" : ""}" data-select-cat="all" aria-pressed="${activeCategoryId === "all"}">
        <span>All Verified Products</span>
        <span class="small opacity-75">${products.length}</span>
      </button>
    `;
    const catTabs = categories
      .map((cat) => {
        const count = getCategoryProducts(cat.id).length;
        return `
        <button type="button" class="pm-explorer-tab ${cat.id === activeCategoryId ? "active" : ""}" data-select-cat="${cat.id}" aria-pressed="${cat.id === activeCategoryId}">
          <span>${cat.name}</span>
          <span class="small opacity-75">${count}</span>
        </button>
      `;
      })
      .join("");
    explorerRail.innerHTML = allTab + catTabs;
  }

  function renderExplorerPanel(categoryId) {
    if (!explorerPanel) return;
    const isAll = categoryId === "all";
    const cat = isAll
      ? {
          id: "all",
          name: "All Verified Products",
          intro: "Complete Pharmacy Meridian verified product catalogue across all categories.",
          image: "assets/images/promo-healthcare.jpg",
          subcategories: [],
          catalogUrl: "#categoryCollectionsContainer"
        }
      : categories.find((c) => c.id === categoryId) || categories[0];
    if (!cat) return;

    explorerPanel.classList.add("switching");
    setTimeout(() => {
      let catProducts = getCategoryProducts(cat.id);
      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        catProducts = catProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            (p.brand && p.brand.toLowerCase().includes(q)) ||
            p.description.toLowerCase().includes(q)
        );
      }
      catProducts = sortProducts(catProducts, sortOrder);

      const subcatHtml = cat.subcategories.length
        ? `<div class="d-flex flex-wrap gap-2 mb-3">
            ${cat.subcategories.map((s) => `<span class="pm-subcat-pill">${s}</span>`).join("")}
           </div>`
        : "";

      const productsHtml = catProducts.length
        ? `<div class="row row-cols-2 row-cols-md-3 row-cols-xl-4 g-3">
            ${catProducts.map(renderProductCardHTML).join("")}
           </div>`
        : `<div class="p-4 rounded-4 border bg-light text-center">
            <i class="bi bi-search fs-2 d-block mb-2" style="color: var(--pm-green-deep);"></i>
            <h4 class="h6 fw-bold mb-1">No Matching Products Found</h4>
            <p class="text-muted small mb-0">Try clearing the search filter or switching to All Verified Products.</p>
           </div>`;

      explorerPanel.innerHTML = `
        <div class="pm-explorer-banner mb-4">
          <img src="${cat.image}" alt="${cat.name}">
        </div>
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-3">
          <div>
            <span class="pm-section-eyebrow">${isAll ? "Full Catalogue" : "Active Category"} · ${catProducts.length} ${catProducts.length === 1 ? "Product" : "Products"}</span>
            <h3 class="h3 fw-bold mb-1">${cat.name}</h3>
            <p class="text-muted mb-0">${cat.intro}</p>
          </div>
          <a href="${cat.catalogUrl}" class="fw-semibold small text-nowrap" style="color: var(--pm-green-deep);">
            View Collection <i class="bi bi-arrow-down ms-1"></i>
          </a>
        </div>
        ${subcatHtml}
        <div class="pm-explorer-toolbar">
          <div class="input-group input-group-sm" style="max-width: 280px;">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input type="search" id="explorerSearchInput" class="form-control" placeholder="Search by name or brand..." value="${searchTerm}">
          </div>
          <select id="explorerSortSelect" class="form-select form-select-sm" style="max-width: 200px;" aria-label="Sort products by price">
            <option value="default" ${sortOrder === "default" ? "selected" : ""}>Sort: Featured</option>
            <option value="price-asc" ${sortOrder === "price-asc" ? "selected" : ""}>Price: Low to High</option>
            <option value="price-desc" ${sortOrder === "price-desc" ? "selected" : ""}>Price: High to Low</option>
          </select>
        </div>
        ${productsHtml}
      `;

      document.getElementById("explorerSearchInput")?.addEventListener("input", (e) => {
        searchTerm = e.target.value;
        renderExplorerPanel(activeCategoryId);
      });

      document.getElementById("explorerSortSelect")?.addEventListener("change", (e) => {
        sortOrder = e.target.value;
        renderExplorerPanel(activeCategoryId);
      });

      explorerPanel.classList.remove("switching");
    }, 120);
  }

  window.selectPharmacyCategory = function (catId, scrollToExplorer = false) {
    activeCategoryId = catId;
    searchTerm = "";
    renderExplorerRail();
    renderExplorerPanel(catId);
    document.querySelectorAll("[data-bento-cat]").forEach((card) => {
      card.classList.toggle("active", card.getAttribute("data-bento-cat") === catId);
    });
    if (scrollToExplorer) {
      document.getElementById("featured-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  renderExplorerRail();
  renderExplorerPanel(activeCategoryId);

  // 2. Category-Specific Collections (Section 04) + Separate Prescription Catalogue
  const collectionsContainer = document.getElementById("categoryCollectionsContainer");
  if (collectionsContainer) {
    const categoryBands = categories.map((cat, index) => {
      const catProducts = getCategoryProducts(cat.id);
      const bandClass = index % 2 === 1 ? "pm-collection-band pm-collection-band-mint" : "pm-collection-band";
      const gridHtml = catProducts.length
        ? `<div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
            ${catProducts.map(renderProductCardHTML).join("")}
           </div>`
        : `<div class="p-4 rounded-4 border bg-white text-center">
            <p class="text-muted small mb-0">Expandable category ready for additional verified ${cat.name.toLowerCase()} products.</p>
           </div>`;

      return `
        <div class="${bandClass} pm-reveal-up" id="collection-${cat.id}">
          <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-4">
            <div>
              <span class="pm-section-eyebrow">0${index + 1} · ${cat.name} (${catProducts.length} verified)</span>
              <h3 class="h4 fw-bold mb-1">${cat.name}</h3>
              <p class="text-muted small mb-0">${cat.intro}</p>
            </div>
          </div>
          ${gridHtml}
        </div>
      `;
    });

    const rxProducts = getCategoryProducts("prescription-medicines");
    if (rxProducts.length) {
      categoryBands.push(`
        <div class="pm-collection-band pm-reveal-up" id="collection-prescription-medicines">
          <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-4">
            <div>
              <span class="pm-section-eyebrow">Prescription Medicines (${rxProducts.length} verified)</span>
              <h3 class="h4 fw-bold mb-1">Prescription-Required Medicines</h3>
              <p class="text-muted small mb-0">Requires a valid prescription and pharmacist verification prior to dispatch.</p>
            </div>
          </div>
          <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
            ${rxProducts.map(renderProductCardHTML).join("")}
          </div>
        </div>
      `);
    }

    collectionsContainer.innerHTML = categoryBands.join("");
  }

  // 3. Browse by Healthcare Needs (Section 05)
  const needsGrid = document.getElementById("needsFilteredGrid");
  const needFilters = {
    all: () => products,
    devices: () => products.filter((p) => p.category === "Cardio" || p.category === "Devices"),
    baby: () => products.filter((p) => p.categoryId === "baby-maternal"),
    hygiene: () => products.filter((p) => p.categoryId === "skin-personal"),
    rx: () => products.filter((p) => p.rxRequired)
  };

  function renderNeedsProducts(filterKey) {
    if (!needsGrid) return;
    const list = (needFilters[filterKey] || needFilters.all)();
    needsGrid.innerHTML = list.map(renderProductCardHTML).join("");
  }
  renderNeedsProducts("all");

  // Global Delegated Clicks
  document.addEventListener("click", (e) => {
    const selectTab = e.target.closest("[data-select-cat]");
    if (selectTab) {
      window.selectPharmacyCategory(selectTab.getAttribute("data-select-cat"), false);
      return;
    }

    const bentoCard = e.target.closest("[data-bento-cat]");
    if (bentoCard) {
      e.preventDefault();
      window.selectPharmacyCategory(bentoCard.getAttribute("data-bento-cat"), true);
      return;
    }

    const needChip = e.target.closest("[data-need-filter]");
    if (needChip) {
      document.querySelectorAll("[data-need-filter]").forEach((c) => c.classList.remove("active"));
      needChip.classList.add("active");
      renderNeedsProducts(needChip.getAttribute("data-need-filter"));
      return;
    }

    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      window.addToCart(addBtn.getAttribute("data-add-cart"));
      return;
    }

    const wishBtn = e.target.closest("[data-wishlist-id]");
    if (wishBtn) {
      const id = wishBtn.getAttribute("data-wishlist-id");
      if (wishlist.has(id)) {
        wishlist.delete(id);
        window.showToast("Removed from wishlist");
      } else {
        wishlist.add(id);
        window.showToast("Saved to wishlist");
      }
      localStorage.setItem("pm-wishlist", JSON.stringify([...wishlist]));
      updateWishlistBadge();
      document.querySelectorAll(`[data-wishlist-id="${id}"]`).forEach((btn) => {
        const active = wishlist.has(id);
        btn.classList.toggle("active", active);
        btn.innerHTML = `<i class="bi ${active ? "bi-heart-fill" : "bi-heart"}"></i>`;
      });
      return;
    }

    if (e.target.closest(".open-rx-modal-btn")) {
      e.preventDefault();
      const rxModalEl = document.getElementById("rxUploadModal");
      if (rxModalEl && window.bootstrap) {
        document.getElementById("rxModalFormView")?.classList.remove("d-none");
        document.getElementById("rxModalSuccessView")?.classList.add("d-none");
        bootstrap.Modal.getOrCreateInstance(rxModalEl).show();
      }
    }
  });

  // Prescription Upload Form & Dropzone
  const rxDropzone = document.getElementById("rxModalDropzone");
  const rxFileInput = document.getElementById("rxModalFile");
  const rxFileLabel = document.getElementById("rxFileLabel");
  const rxForm = document.getElementById("globalRxForm");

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

  // Scroll Reveal Observer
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

  // Subtle Foreground Parallax on Kinetic Visual Canvas (Desktop only)
  const kvcCanvas = document.getElementById("catKineticCanvas");
  if (kvcCanvas && !prefersReducedMotion) {
    const kvcLayers = kvcCanvas.querySelectorAll("[data-kvc-parallax]");
    kvcCanvas.addEventListener("mousemove", (e) => {
      if (window.innerWidth < 992) return;
      const rect = kvcCanvas.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      kvcLayers.forEach((layer) => {
        if (layer.matches(":hover")) return;
        const depth = Number(layer.getAttribute("data-kvc-parallax") || 12);
        layer.style.transform = `translate3d(${(relX * depth).toFixed(1)}px, ${(relY * depth).toFixed(1)}px, 0)`;
      });
    });
    kvcCanvas.addEventListener("mouseleave", () => {
      kvcLayers.forEach((layer) => {
        layer.style.transform = "";
      });
    });
  }
});
