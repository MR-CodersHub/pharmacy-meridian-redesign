// Reusable Component Loader & Shared Cart / Auth / Theme State
(function () {
  const NAVBAR_FALLBACK = `
    <div class="pm-announce-bar">
      <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2">
        <div class="d-flex align-items-center gap-2"><i class="bi bi-shield-check"></i><span>Licensed Online Pharmacy · Reg. No. MP-2291</span></div>
        <div class="d-none d-md-flex align-items-center gap-3"><span><i class="bi bi-truck me-1"></i>Free Express Dispatch Under 4 Hours</span><span class="opacity-50">|</span><span><i class="bi bi-clipboard2-check me-1"></i>100% Pharmacist Reviewed</span></div>
      </div>
    </div>
    <header class="pm-main-header sticky-top" id="pmNavbar">
      <nav class="navbar navbar-expand-xl py-2" aria-label="Main navigation">
        <div class="container">
          <a class="navbar-brand pm-logo d-flex align-items-center gap-2" href="index.html">
            <span class="pm-logo-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span>
            <span>Pharmacy <strong>Meridian</strong></span>
          </a>
          <div class="d-flex align-items-center gap-2 d-xl-none">
            <button class="pm-hdr-icon-btn" type="button" aria-label="Toggle dark/light mode" data-theme-toggle><i class="bi bi-moon" data-theme-icon></i></button>
            <button class="pm-hdr-icon-btn position-relative" type="button" aria-label="Saved wishlist" data-wishlist-trigger><i class="bi bi-heart"></i><span class="pm-cart-badge" data-wishlist-badge>0</span></button>
            <button class="pm-hdr-icon-btn position-relative" type="button" aria-label="Open cart" data-cart-trigger><i class="bi bi-bag"></i><span class="pm-cart-badge" data-cart-badge>0</span></button>
            <button class="navbar-toggler border-0 text-white" type="button" data-bs-toggle="collapse" data-bs-target="#pmNavbarCollapse" aria-controls="pmNavbarCollapse" aria-expanded="false" aria-label="Toggle navigation"><i class="bi bi-list fs-4"></i></button>
          </div>
          <div class="collapse navbar-collapse" id="pmNavbarCollapse">
            <ul class="navbar-nav mx-auto align-items-xl-center gap-xl-1">
              <li class="nav-item"><a class="nav-link pm-nav-item" href="index.html">Home</a></li>
              <li class="nav-item"><a class="nav-link pm-nav-item" href="about.html">About</a></li>
              <li class="nav-item"><a class="nav-link pm-nav-item" href="categories.html">Categories</a></li>
              <li class="nav-item"><a class="nav-link pm-nav-item" href="services.html">Healthcare Services</a></li>
              <li class="nav-item"><a class="nav-link pm-nav-item" href="health-hub.html">Health Hub</a></li>
              <li class="nav-item"><a class="nav-link pm-nav-item" href="contact.html">Contact</a></li>
            </ul>
            <div class="d-none d-xl-flex align-items-center gap-2 ms-auto">
              <button class="pm-hdr-icon-btn" id="themeToggleBtn" type="button" aria-label="Toggle dark/light mode" title="Toggle dark/light mode" data-theme-toggle><i class="bi bi-moon" data-theme-icon></i></button>
              <button class="pm-hdr-icon-btn position-relative" id="wishlistTriggerBtn" type="button" aria-label="Saved wishlist" title="Saved Wishlist" data-wishlist-trigger><i class="bi bi-heart"></i><span class="pm-cart-badge" id="wishlistCountBadge" data-wishlist-badge>0</span></button>
              <button class="pm-hdr-icon-btn position-relative" id="cartTriggerBtn" type="button" aria-label="Open shopping cart" data-cart-trigger><i class="bi bi-bag"></i><span class="pm-cart-badge" data-cart-badge>0</span></button>
              <div class="dropdown">
                <button class="pm-hdr-icon-btn" id="accountDropdownBtn" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Account"><i class="bi bi-person"></i></button>
                <ul class="dropdown-menu dropdown-menu-end pm-dropdown-menu" id="accountDropdownMenu">
                  <li class="px-3 py-2 border-bottom" id="accountGuestHeader"><span class="d-block small text-muted">Pharmacy Meridian</span><strong class="small">Guest Account</strong></li>
                  <li class="px-3 py-2 border-bottom d-none" id="accountUserHeader"><span class="d-block small text-muted" id="accountUserRole">USER</span><strong class="small" id="accountUserName">Customer</strong></li>
                  <li id="accountGuestLinks"><a class="dropdown-item" href="contact.html">Sign In / Account Help</a></li>
                  <li id="accountUserLinks" class="d-none"><button class="dropdown-item text-danger" type="button" id="navbarLogoutBtn">Sign Out</button></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  `;

  const FOOTER_FALLBACK = `
    <footer class="pm-footer">
      <div class="container">
        <div class="row g-4 g-lg-5 pb-5 pm-footer-divider">
          <div class="col-12 col-lg-4">
            <a class="pm-logo pm-logo-dark d-inline-flex align-items-center gap-2 mb-3 text-decoration-none" href="index.html">
              <span class="pm-logo-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span>
              <span>Pharmacy <strong>Meridian</strong></span>
            </a>
            <p class="pm-footer-intro mb-4">A licensed online pharmacy and medical store. Every prescription order is reviewed by a registered pharmacist before it ships.</p>
            <div class="d-flex align-items-center gap-2">
              <a href="#footer-social" class="pm-social-link" aria-label="Instagram (placeholder)"><i class="bi bi-instagram"></i></a>
              <a href="#footer-social" class="pm-social-link" aria-label="LinkedIn (placeholder)"><i class="bi bi-linkedin"></i></a>
              <a href="#footer-social" class="pm-social-link" aria-label="X (placeholder)"><i class="bi bi-twitter-x"></i></a>
              <a href="#footer-social" class="pm-social-link" aria-label="Facebook (placeholder)"><i class="bi bi-facebook"></i></a>
            </div>
          </div>
          <div class="col-6 col-md-3 col-lg-2"><h6 class="pm-footer-title">Quick Links</h6><ul class="pm-footer-list list-unstyled"><li><a href="index.html">Home</a></li><li><a href="categories.html">Categories</a></li><li><a href="about.html">About Us</a></li><li><a href="services.html">Healthcare Services</a></li><li><a href="health-hub.html">Health Hub</a></li></ul></div>
          <div class="col-6 col-md-3 col-lg-2"><h6 class="pm-footer-title">Categories</h6><ul class="pm-footer-list list-unstyled"><li><a href="#categories">Pain &amp; Fever Relief</a></li><li><a href="#categories">Heart &amp; Blood Pressure</a></li><li><a href="#categories">Vitamins &amp; Wellness</a></li><li><a href="#categories">Baby &amp; Maternal Care</a></li><li><a href="#categories">Skin &amp; Personal Care</a></li><li><a href="#categories">Diabetes Care</a></li></ul></div>
          <div class="col-6 col-md-3 col-lg-2"><h6 class="pm-footer-title">Healthcare Services</h6><ul class="pm-footer-list list-unstyled"><li><a href="services.html">Upload Prescription</a></li><li><a href="#why-meridian">Pharmacist Verification</a></li><li><a href="#why-meridian">Express Delivery</a></li><li><a href="categories.html#faq">FAQ</a></li></ul></div>
          <div class="col-6 col-md-3 col-lg-2"><h6 class="pm-footer-title">Contact &amp; Legal</h6><ul class="pm-footer-list list-unstyled"><li><span class="pm-footer-meta">Reg. No. MP-2291</span></li><li><a href="contact.html">Contact Support</a></li><li><a href="#privacy-policy">Privacy Policy</a></li><li><a href="#terms-of-service">Terms &amp; Conditions</a></li></ul></div>
        </div>
        <div class="pm-footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 pt-4">
          <span>© 2026 Pharmacy Meridian — Reg. No. MP-2291</span>
          <span>Not a substitute for professional medical advice</span>
        </div>
      </div>
    </footer>
  `;

  async function loadComponent(targetId, url, fallbackHTML, unwrap = false) {
    const container = document.getElementById(targetId);
    if (!container) return;
    let html = fallbackHTML;
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch(url);
        if (res.ok) html = await res.text();
      } catch {
        html = fallbackHTML;
      }
    }
    if (unwrap) {
      container.outerHTML = html;
    } else {
      container.innerHTML = html;
    }
  }

  window.showToast = function (message) {
    let container = document.getElementById("pmToastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "pmToastContainer";
      container.className = "pm-toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "pm-toast";
    toast.innerHTML = `<i class="bi bi-check-circle-fill" style="color:var(--pm-mint-bright);"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  };

  window.medPlusCart = JSON.parse(localStorage.getItem("medplus-cart") || "[]");

  window.updateCartUI = function () {
    const badges = document.querySelectorAll("[data-cart-badge]");
    const listEl = document.getElementById("cartItemsList");
    const totalEl = document.getElementById("cartEstimatedTotal");
    const rxWarnEl = document.getElementById("cartPrescriptionWarning");

    let totalQty = 0;
    let totalAmount = 0;
    let rxRequired = false;

    window.medPlusCart.forEach((item) => {
      totalQty += item.qty;
      totalAmount += item.price * item.qty;
      if (item.prescriptionRequired) rxRequired = true;
    });

    badges.forEach((b) => {
      b.textContent = totalQty;
      b.classList.toggle("visible", totalQty > 0);
    });

    if (totalEl) totalEl.textContent = `₹${totalAmount.toLocaleString("en-IN")}`;
    if (rxWarnEl) {
      rxWarnEl.textContent = rxRequired ? "REQUIRED — UPLOAD RX" : "NOT REQUIRED";
      rxWarnEl.className = rxRequired ? "text-warning fw-semibold" : "text-muted";
    }

    if (!listEl) return;

    if (window.medPlusCart.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-5 text-muted">
          <i class="bi bi-bag fs-1 d-block mb-2 opacity-50"></i>
          <p class="mb-0">Your cart is empty.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = window.medPlusCart
      .map(
        (item, idx) => `
      <div class="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom">
        <div class="d-flex align-items-center gap-3 min-w-0">
          <img src="${item.image}" alt="${item.name}" class="rounded-3 object-fit-cover" style="width:52px;height:52px;">
          <div class="min-w-0">
            <div class="fw-semibold small text-truncate">${item.name}</div>
            <div class="text-muted small">${item.priceConfigurable ? "Price on confirmation" : `₹${item.price.toLocaleString("en-IN")}`} × ${item.qty}${item.prescriptionRequired ? ' · <span class="fw-semibold" style="color:var(--pm-green-deep);">RX</span>' : ""}</div>
          </div>
        </div>
        <div class="d-flex align-items-center gap-1 flex-shrink-0">
          <button class="btn btn-sm btn-outline-secondary rounded-circle" style="width:28px;height:28px;padding:0;" onclick="changeCartQty(${idx}, -1)" aria-label="Decrease quantity">−</button>
          <span class="px-2 small">${item.qty}</span>
          <button class="btn btn-sm btn-outline-secondary rounded-circle" style="width:28px;height:28px;padding:0;" onclick="changeCartQty(${idx}, 1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
      )
      .join("");
  };

  window.addToCart = function (productId) {
    const product = (window.pharmacyProducts || []).find((p) => p.id === productId);
    if (!product) return;

    const existing = window.medPlusCart.find((i) => i.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      window.medPlusCart.push({
        id: product.id,
        name: product.name,
        price: product.price || 0,
        priceConfigurable: product.price === null,
        image: product.image,
        prescriptionRequired: product.rxRequired,
        qty: 1
      });
    }
    localStorage.setItem("medplus-cart", JSON.stringify(window.medPlusCart));
    window.updateCartUI();
    window.showToast(`<strong>${product.name}</strong> added to cart`);
  };

  window.changeCartQty = function (index, delta) {
    if (!window.medPlusCart[index]) return;
    window.medPlusCart[index].qty += delta;
    if (window.medPlusCart[index].qty <= 0) {
      window.medPlusCart.splice(index, 1);
    }
    localStorage.setItem("medplus-cart", JSON.stringify(window.medPlusCart));
    window.updateCartUI();
  };

  function ensureWishlistOffcanvas() {
    if (document.getElementById("wishlistOffcanvas")) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <div class="offcanvas offcanvas-end" tabindex="-1" id="wishlistOffcanvas" aria-labelledby="wishlistOffcanvasLabel">
        <div class="offcanvas-header border-bottom">
          <h5 class="offcanvas-title fw-bold d-flex align-items-center gap-2" id="wishlistOffcanvasLabel">
            <i class="bi bi-heart-fill text-danger"></i> Liked Products
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body d-flex flex-column">
          <div id="wishlistItemsList" class="flex-grow-1 overflow-auto"></div>
          <div class="border-top pt-3 mt-3 d-flex justify-content-between align-items-center gap-2">
            <a href="categories.html" class="btn btn-outline-secondary rounded-pill btn-sm px-3">Browse Categories</a>
            <button type="button" id="wishlistClearBtn" class="btn btn-sm btn-outline-danger rounded-pill px-3">Clear All</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper.firstElementChild);

    document.getElementById("wishlistClearBtn")?.addEventListener("click", () => {
      localStorage.setItem("pm-wishlist", "[]");
      document.querySelectorAll("[data-wishlist-id]").forEach((btn) => {
        btn.classList.remove("active");
        const icon = btn.querySelector("i");
        if (icon) icon.className = "bi bi-heart";
      });
      window.updateWishlistUI();
      window.showToast("Cleared liked products");
    });
  }

  window.updateWishlistUI = function () {
    const savedIds = JSON.parse(localStorage.getItem("pm-wishlist") || "[]");
    document.querySelectorAll("[data-wishlist-badge]").forEach((badge) => {
      badge.textContent = savedIds.length;
      badge.classList.toggle("visible", savedIds.length > 0);
    });

    const listEl = document.getElementById("wishlistItemsList");
    const clearBtn = document.getElementById("wishlistClearBtn");
    if (!listEl) return;

    const allProducts = window.pharmacyProducts || [];
    const likedProducts = savedIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean);

    if (clearBtn) clearBtn.classList.toggle("d-none", likedProducts.length === 0);

    if (likedProducts.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-5 text-muted">
          <i class="bi bi-heart fs-1 d-block mb-2 opacity-50"></i>
          <p class="mb-1 fw-semibold">No liked products yet.</p>
          <p class="small mb-0">Tap the heart icon on any product card to save it here.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = likedProducts
      .map(
        (prod) => `
      <div class="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom">
        <div class="d-flex align-items-center gap-3 min-w-0">
          <img src="${prod.image}" alt="${prod.name}" class="rounded-3 object-fit-cover flex-shrink-0" style="width:54px;height:54px;">
          <div class="min-w-0">
            <div class="fw-semibold small text-truncate">${prod.name}</div>
            <div class="text-muted small">${prod.price !== null ? prod.priceFormatted : "Price on confirmation"} · ${prod.rxLabel}</div>
          </div>
        </div>
        <div class="d-flex align-items-center gap-1 flex-shrink-0">
          <button type="button" class="btn btn-sm pm-btn-green px-2 py-1" onclick="addToCart('${prod.id}')" aria-label="Add ${prod.name} to cart" title="Add to Cart">
            <i class="bi bi-bag-plus"></i>
          </button>
          <button type="button" class="btn btn-sm btn-outline-secondary rounded-circle" style="width:30px;height:30px;padding:0;" data-wishlist-remove="${prod.id}" aria-label="Remove ${prod.name} from liked products" title="Remove">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
      </div>
    `
      )
      .join("");
  };

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("meridian-theme", theme);
    document.querySelectorAll("[data-theme-icon]").forEach((icon) => {
      icon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon";
    });
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    });
  }

  function bindNavbarInteractions() {
    const navbar = document.getElementById("pmNavbar");
    window.addEventListener("scroll", () => {
      if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 12);
    });

    // Active page highlight across the 6 finalized pages (including detail pages)
    const rawFile = window.location.pathname.split("/").pop() || "index.html";
    const detailParentMap = {
      "service-details.html": "services.html",
      "blog-details.html": "health-hub.html"
    };
    const currentFile = detailParentMap[rawFile] || rawFile;
    document.querySelectorAll(".pm-nav-item").forEach((link) => {
      const href = link.getAttribute("href");
      const isActive = href === currentFile || (currentFile === "" && href === "index.html");
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const savedTheme = localStorage.getItem("meridian-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    });

    document.querySelectorAll("[data-cart-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const offcanvasEl = document.getElementById("cartOffcanvas");
        if (offcanvasEl && window.bootstrap) {
          bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl).show();
        }
      });
    });

    ensureWishlistOffcanvas();

    document.querySelectorAll("[data-wishlist-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ensureWishlistOffcanvas();
        window.updateWishlistUI();
        const offcanvasEl = document.getElementById("wishlistOffcanvas");
        if (offcanvasEl && window.bootstrap) {
          bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl).show();
        }
      });
    });

    document.addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-wishlist-remove]");
      if (removeBtn) {
        const id = removeBtn.getAttribute("data-wishlist-remove");
        const current = JSON.parse(localStorage.getItem("pm-wishlist") || "[]").filter((item) => item !== id);
        localStorage.setItem("pm-wishlist", JSON.stringify(current));
        document.querySelectorAll(`[data-wishlist-id="${id}"]`).forEach((btn) => {
          btn.classList.remove("active");
          const icon = btn.querySelector("i");
          if (icon) icon.className = "bi bi-heart";
        });
        window.updateWishlistUI();
        window.showToast("Removed from liked products");
        return;
      }

      if (e.target.closest("[data-wishlist-id]")) {
        setTimeout(() => window.updateWishlistUI(), 0);
      }
    });

    const sessionUser = JSON.parse(localStorage.getItem("medplus-session-user") || "null");
    const guestHeader = document.getElementById("accountGuestHeader");
    const userHeader = document.getElementById("accountUserHeader");
    const guestLinks = document.getElementById("accountGuestLinks");
    const userLinks = document.getElementById("accountUserLinks");
    if (sessionUser) {
      guestHeader?.classList.add("d-none");
      guestLinks?.classList.add("d-none");
      userHeader?.classList.remove("d-none");
      userLinks?.classList.remove("d-none");
      const nameEl = document.getElementById("accountUserName");
      const roleEl = document.getElementById("accountUserRole");
      if (nameEl) nameEl.textContent = sessionUser.name || "Customer";
      if (roleEl) roleEl.textContent = (sessionUser.role || "USER").toUpperCase();
    }

    document.getElementById("navbarLogoutBtn")?.addEventListener("click", () => {
      localStorage.removeItem("medplus-session-user");
      window.location.reload();
    });

    window.updateCartUI();
    window.updateWishlistUI();
    window.dispatchEvent(new Event("pm:componentsLoaded"));
  }

  document.addEventListener("DOMContentLoaded", async () => {
    await Promise.all([
      loadComponent("navbar-container", "components/navbar.html", NAVBAR_FALLBACK, true),
      loadComponent("footer-container", "components/footer.html", FOOTER_FALLBACK)
    ]);
    bindNavbarInteractions();
  });
})();
