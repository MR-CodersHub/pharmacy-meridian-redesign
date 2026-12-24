// Pharmacy Meridian — Home1 Page Interactivity
document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.getElementById("popularProductsGrid");
  const wishlist = new Set(JSON.parse(localStorage.getItem("pm-wishlist") || "[]"));

  function updateWishlistBadge() {
    const badge = document.getElementById("wishlistCountBadge");
    if (!badge) return;
    badge.textContent = wishlist.size;
    badge.classList.toggle("visible", wishlist.size > 0);
  }

  window.addEventListener("pm:componentsLoaded", updateWishlistBadge);

  function renderProducts() {
    if (!productGrid || !window.pharmacyProducts) return;
    productGrid.innerHTML = window.pharmacyProducts
      .map((product, idx) => {
        const isWished = wishlist.has(product.id);
        const staggerClass = `pm-stagger-${(idx % 4) + 1}`;
        const priceDisplay =
          product.price !== null
            ? `<span class="pm-prod-price">${product.priceFormatted}</span> <span class="pm-prod-unit">${product.unit}</span>`
            : `<span class="pm-prod-unit fw-semibold">${product.priceFormatted} · ${product.unit}</span>`;
        return `
        <div class="col pm-reveal-up ${staggerClass}">
          <article class="pm-prod-card">
            <div class="pm-prod-img">
              <span class="pm-rx-pill ${product.rxRequired ? "rx" : "otc"}">${product.rxLabel}</span>
              <button type="button" class="pm-wish-btn ${isWished ? "active" : ""}" data-wishlist-id="${product.id}" aria-label="Save ${product.name} to wishlist">
                <i class="bi ${isWished ? "bi-heart-fill" : "bi-heart"}"></i>
              </button>
              <a href="${product.url}" aria-label="View ${product.name}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
              </a>
            </div>
            <div class="pm-prod-body">
              <span class="pm-prod-cat">${product.category}</span>
              <h3 class="pm-prod-title">
                <a href="${product.url}">${product.name}</a>
              </h3>
              <p class="pm-prod-desc-sm">${product.description}</p>
              <div class="pm-prod-price-row">${priceDisplay}</div>
              <button type="button" class="pm-add-cart-full" data-add-cart="${product.id}">
                <i class="bi bi-bag-plus"></i> Add to Cart
              </button>
            </div>
          </article>
        </div>
      `;
      })
      .join("");
  }

  renderProducts();
  updateWishlistBadge();

  // Delegated Add to Cart & Wishlist
  document.addEventListener("click", (e) => {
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
        wishBtn.classList.remove("active");
        wishBtn.innerHTML = '<i class="bi bi-heart"></i>';
        window.showToast("Removed from wishlist");
      } else {
        wishlist.add(id);
        wishBtn.classList.add("active");
        wishBtn.innerHTML = '<i class="bi bi-heart-fill"></i>';
        window.showToast("Saved to wishlist");
      }
      localStorage.setItem("pm-wishlist", JSON.stringify([...wishlist]));
      updateWishlistBadge();
    }
  });

  // Cart Checkout
  document.getElementById("cartCheckoutBtn")?.addEventListener("click", () => {
    if (!window.medPlusCart || window.medPlusCart.length === 0) {
      window.showToast("Your cart is empty.");
      return;
    }
    const rxRequired = window.medPlusCart.some((i) => i.prescriptionRequired);
    window.medPlusCart = [];
    localStorage.removeItem("medplus-cart");
    window.updateCartUI();
    const offcanvasEl = document.getElementById("cartOffcanvas");
    if (offcanvasEl && window.bootstrap) {
      bootstrap.Offcanvas.getInstance(offcanvasEl)?.hide();
    }
    window.showToast(
      rxRequired
        ? "Order queued. Please upload your prescription for pharmacist verification."
        : "Order placed! Pharmacist verification is underway."
    );
  });

  // Subtle 3D Mouse Parallax for Product Showcase
  const showcaseSection = document.getElementById("productShowcaseSection");
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (showcaseSection && !prefersReducedMotion) {
    const layers = showcaseSection.querySelectorAll("[data-parallax]");
    showcaseSection.addEventListener("pointermove", (e) => {
      const rect = showcaseSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      layers.forEach((layer) => {
        const depth = parseFloat(layer.getAttribute("data-parallax")) || 10;
        layer.style.setProperty("--px", `${(nx * depth).toFixed(1)}px`);
        layer.style.setProperty("--py", `${(ny * depth).toFixed(1)}px`);
      });
    });

    showcaseSection.addEventListener("pointerleave", () => {
      layers.forEach((layer) => {
        layer.style.setProperty("--px", "0px");
        layer.style.setProperty("--py", "0px");
      });
    });
  }

  // Scroll-triggered reveals & Meridian Flow SVG path drawing
  const revealItems = document.querySelectorAll(".pm-reveal-up, .pm-flow-bridge");
  if (revealItems.length) {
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
        { threshold: 0.12 }
      );
      revealItems.forEach((el) => io.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add("in"));
    }
  }
});
