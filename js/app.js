/**
 * MyBud Storefront & Account Logic
 * Shared across index.html (homepage) and login.html (login page).
 */

const PRODUCTS = [
  {
    id: "kip",
    name: "Kip",
    tagline: "Blue Cap Collector Edition",
    price: 50,
    originalPrice: null,
    isNew: true,
    isSale: false,
    model: "figure3/3dstagermodel3 copy.glb",
    cameraOrbit: "15deg 78deg 105%",
    variants: [
      { id: "figure3-2", label: "Kip — Forest Green", src: "figure3/3dstagermodel3 copy.glb" },
      { id: "figure3-1", label: "Kip — Sky Blue", src: "figure3/3dstagermodel3.glb" },
      { id: "figure3-3", label: "Kip — Deep Navy", src: "figure3/3dstagermodel3 copy 2.glb" }
    ],
    description:
      "Kip brings easygoing street-studio charm to your desk with his signature oversized cap, rounded clay proportions, and relaxed stance. Sculpted in a velvety matte finish so every light angle highlights his clean silhouette.",
    specs: [
      { label: "Edition", value: "Blue Cap Collector Edition" },
      { label: "Material", value: "Matte Soft-Touch Resin" },
      { label: "Height", value: "5.2 in (13.2 cm)" },
      { label: "Preview", value: "Interactive 360° 3D + AR" }
    ]
  },
  {
    id: "mochi",
    name: "Mochi",
    tagline: "Cozy Clay Studio Edition",
    price: 50,
    originalPrice: null,
    isNew: true,
    isSale: false,
    model: "figure2/3dstagermodel2.glb",
    cameraOrbit: "0deg 78deg 105%",
    variants: [
      { id: "figure2-1", label: "Mochi — Espresso", src: "figure2/3dstagermodel2.glb" },
      { id: "figure2-2", label: "Mochi — Umber", src: "figure2/3dstagermodel2 copy.glb" },
      { id: "figure2-3", label: "Mochi — Slate", src: "figure2/3dstagermodel2 copy 2.glb" }
    ],
    description:
      "Mochi is sculpted for calm workspaces and cozy shelves, pairing soft rounded contours with a balanced minimal posture. Designed to blend effortlessly into sunlit desks, minimalist plinths, or modern studio rooms.",
    specs: [
      { label: "Edition", value: "Cozy Clay Studio Edition" },
      { label: "Material", value: "Matte Soft-Touch Resin" },
      { label: "Height", value: "5.0 in (12.7 cm)" },
      { label: "Preview", value: "Interactive 360° 3D + AR" }
    ]
  },
  {
    id: "zeke",
    name: "Zeke",
    tagline: "Spiky Dreamer Series",
    price: 40,
    originalPrice: 50,
    isNew: false,
    isSale: true,
    model: "figure1/3dstagermodel.glb",
    cameraOrbit: "-15deg 78deg 105%",
    variants: [
      { id: "figure1-1", label: "Zeke — Cobalt", src: "figure1/3dstagermodel.glb" },
      { id: "figure1-2", label: "Zeke — Violet", src: "figure1/3dstagermodel copy.glb" },
      { id: "figure1-3", label: "Zeke — Amber", src: "figure1/3dstagermodel copy 2.glb" }
    ],
    description:
      "Zeke stands out with his sculpted spiky hair, chunky rounded headphones, and wide-leg studio silhouette. Equal parts playful and architectural, he anchors any shelf display with unmistakable MyBud character.",
    specs: [
      { label: "Edition", value: "Spiky Dreamer Series" },
      { label: "Material", value: "Matte Soft-Touch Resin" },
      { label: "Height", value: "5.4 in (13.7 cm)" },
      { label: "Preview", value: "Interactive 360° 3D + AR" }
    ]
  },
  {
    id: "taro",
    name: "Taro",
    tagline: "Collector Edition",
    price: 50,
    originalPrice: null,
    isNew: false,
    isSale: false,
    model: "figure4/3dstagermodel4.glb",
    cameraOrbit: "0deg 78deg 105%",
    variants: [
      { id: "figure4-1", label: "Taro — Charcoal", src: "figure4/3dstagermodel4.glb" },
      { id: "figure4-2", label: "Taro — Stone Grey", src: "figure4/3dstagermodel4 copy.glb" },
      { id: "figure4-3", label: "Taro — Midnight", src: "figure4/3dstagermodel4 copy 2.glb" }
    ],
    description:
      "Taro pairs crisp sculpted contours with a warm matte finish and studio-balanced stance, crafted to stand out cleanly on any desk or display shelf.",
    specs: [
      { label: "Edition", value: "Collector Edition" },
      { label: "Material", value: "Matte Soft-Touch Resin" },
      { label: "Height", value: "5.2 in (13.2 cm)" },
      { label: "Preview", value: "Interactive 360° 3D + AR" }
    ]
  },
  {
    id: "lumi",
    name: "Lumi",
    tagline: "Studio Clay Series",
    price: 50,
    originalPrice: null,
    isNew: false,
    isSale: false,
    model: "figure5/3dstagermodel7.glb",
    cameraOrbit: "0deg 78deg 105%",
    variants: [
      { id: "figure5-1", label: "Lumi — Terracotta", src: "figure5/3dstagermodel7.glb" },
      { id: "figure5-2", label: "Lumi — Slate Blue", src: "figure5/3dstagermodel7 copy.glb" },
      { id: "figure5-3", label: "Lumi — Plum", src: "figure5/3dstagermodel7 copy 2.glb" }
    ],
    description:
      "Lumi features rich tonal colorways and smooth clay-inspired proportions, designed for effortless 360° viewing and shelf styling.",
    specs: [
      { label: "Edition", value: "Studio Clay Series" },
      { label: "Material", value: "Matte Soft-Touch Resin" },
      { label: "Height", value: "5.2 in (13.2 cm)" },
      { label: "Preview", value: "Interactive 360° 3D + AR" }
    ]
  },
  {
    id: "max",
    name: "Max",
    tagline: "Warm Neutral Edition",
    price: 50,
    originalPrice: null,
    isNew: false,
    isSale: false,
    model: "figure6/3dstagermodel6.glb",
    cameraOrbit: "0deg 78deg 105%",
    variants: [
      { id: "figure6-1", label: "Max — Espresso", src: "figure6/3dstagermodel6.glb" },
      { id: "figure6-2", label: "Max — Caramel", src: "figure6/3dstagermodel6 copy.glb" }
    ],
    description:
      "Max brings warm neutral tones and soft sculptural geometry together in a compact collectible silhouette built for modern workspaces.",
    specs: [
      { label: "Edition", value: "Warm Neutral Edition" },
      { label: "Material", value: "Matte Soft-Touch Resin" },
      { label: "Height", value: "5.2 in (13.2 cm)" },
      { label: "Preview", value: "Interactive 360° 3D + AR" }
    ]
  },
  {
    id: "otis",
    name: "Otis",
    tagline: "Metallic Finish Series",
    price: 50,
    originalPrice: null,
    isNew: false,
    isSale: false,
    model: "figure7/3dstagermodel5 copy 2.glb",
    cameraOrbit: "0deg 78deg 105%",
    variants: [
      { id: "figure7-3", label: "Otis — Silver", src: "figure7/3dstagermodel5 copy 2.glb" },
      { id: "figure7-1", label: "Otis — Bronze", src: "figure7/3dstagermodel5.glb" },
      { id: "figure7-2", label: "Otis — Gold", src: "figure7/3dstagermodel5 copy.glb" }
    ],
    description:
      "Otis showcases a sleek metallic finish across three signature metal tones, catching studio highlights from every angle.",
    specs: [
      { label: "Edition", value: "Metallic Finish Series" },
      { label: "Material", value: "Metallic Finish Resin" },
      { label: "Height", value: "5.2 in (13.2 cm)" },
      { label: "Preview", value: "Interactive 360° 3D + AR" }
    ]
  }
];

const STORAGE_CART_KEY = "mybud_cart_v1";
const STORAGE_USER_KEY = "mybud_user_v1";

const state = {
  filter: "all",
  search: "",
  cart: loadJSON(STORAGE_CART_KEY, []),
  user: loadJSON(STORAGE_USER_KEY, null)
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted modes
  }
}

/* ==========================================================================
   Toast Helper
   ========================================================================== */

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

/* ==========================================================================
   Cart Management & Slide-Over Drawer
   ========================================================================== */

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveJSON(STORAGE_CART_KEY, state.cart);
  renderCartUI();
  showToast(`Added ${product.name} to your bag`);
}

function updateCartQty(productId, delta) {
  const idx = state.cart.findIndex((item) => item.id === productId);
  if (idx === -1) return;

  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveJSON(STORAGE_CART_KEY, state.cart);
  renderCartUI();
}

function renderCartUI() {
  const badge = document.getElementById("cartBadge");
  const count = getCartCount();
  if (badge) {
    badge.textContent = String(count);
    badge.hidden = count === 0;
  }

  const itemsContainer = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (!itemsContainer || !subtotalEl || !checkoutBtn) return;

  if (state.cart.length === 0) {
    itemsContainer.innerHTML = `<div class="cart-empty">Your bag is empty. Add a MyBud character to get started.</div>`;
    subtotalEl.textContent = "$0";
    checkoutBtn.disabled = true;
    return;
  }

  let subtotal = 0;
  itemsContainer.innerHTML = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return "";
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <span class="cart-item-name">${escapeHTML(product.name)}</span>
            <span class="cart-item-price">$${product.price} each</span>
          </div>
          <div class="cart-qty-controls">
            <button type="button" class="qty-btn" data-qty-id="${product.id}" data-qty-delta="-1" aria-label="Decrease quantity of ${escapeHTML(product.name)}">-</button>
            <span>${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${product.id}" data-qty-delta="1" aria-label="Increase quantity of ${escapeHTML(product.name)}">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  subtotalEl.textContent = `$${subtotal}`;
  checkoutBtn.disabled = false;
}

function setCartOpen(isOpen) {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  if (!drawer || !backdrop) return;
  drawer.hidden = !isOpen;
  backdrop.hidden = !isOpen;
  if (isOpen) {
    document.getElementById("cartCloseBtn")?.focus();
  }
}

/* ==========================================================================
   Navigation, Search & Mobile Drawer
   ========================================================================== */

function initNavigation() {
  const isHomePage = Boolean(document.getElementById("productGrid"));

  // Parse query params (e.g. index.html?filter=new&q=kip)
  const params = new URLSearchParams(window.location.search);
  const paramFilter = params.get("filter");
  const paramQuery = params.get("q");
  if (paramFilter && ["all", "new", "sale"].includes(paramFilter)) {
    state.filter = paramFilter;
  }
  if (paramQuery) {
    state.search = paramQuery.trim();
  }

  // Update Login link text/title if user is signed in
  updateNavUserState();

  // Category filter buttons on Homepage
  document.querySelectorAll("[data-filter]").forEach((el) => {
    el.addEventListener("click", (event) => {
      const targetFilter = el.getAttribute("data-filter");
      if (!isHomePage) return; // Allow normal link navigation to index.html?filter=...
      event.preventDefault();
      state.filter = targetFilter;
      updateActiveNavTabs();
      renderProducts();
      closeMobileDrawer();
    });
  });

  // Search toggle & input
  const searchToggle = document.getElementById("searchToggleBtn");
  const searchPanel = document.getElementById("searchBarPanel");
  const searchInput = document.getElementById("searchInput");
  const searchClear = document.getElementById("searchClearBtn");
  const searchForm = document.getElementById("searchForm");

  if (searchInput && state.search) {
    searchInput.value = state.search;
    if (searchPanel) searchPanel.hidden = false;
  }

  searchToggle?.addEventListener("click", () => {
    if (!searchPanel) return;
    const willOpen = searchPanel.hidden;
    searchPanel.hidden = !willOpen;
    if (willOpen) {
      searchInput?.focus();
    }
  });

  searchInput?.addEventListener("input", () => {
    if (!isHomePage) return;
    state.search = searchInput.value.trim();
    renderProducts();
  });

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const q = searchInput?.value.trim() || "";
    if (!isHomePage) {
      const dest = q ? `index.html?q=${encodeURIComponent(q)}` : "index.html";
      window.location.href = dest;
      return;
    }
    state.search = q;
    renderProducts();
  });

  searchClear?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    state.search = "";
    if (isHomePage) {
      renderProducts();
    }
    if (searchPanel) searchPanel.hidden = true;
  });

  // Mobile Menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn?.addEventListener("click", () => {
    const open = mobileDrawer?.classList.toggle("is-open");
    mobileBtn.setAttribute("aria-expanded", String(Boolean(open)));
  });

  // Cart Drawer Events
  document.getElementById("cartToggleBtn")?.addEventListener("click", () => setCartOpen(true));
  document.getElementById("cartCloseBtn")?.addEventListener("click", () => setCartOpen(false));
  document.getElementById("drawerBackdrop")?.addEventListener("click", () => setCartOpen(false));

  document.getElementById("cartItems")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-qty-id]");
    if (!btn) return;
    const id = btn.getAttribute("data-qty-id");
    const delta = Number(btn.getAttribute("data-qty-delta"));
    updateCartQty(id, delta);
  });

  document.getElementById("checkoutBtn")?.addEventListener("click", () => {
    const totalCount = getCartCount();
    if (totalCount === 0) return;
    state.cart = [];
    saveJSON(STORAGE_CART_KEY, state.cart);
    renderCartUI();
    setCartOpen(false);
    showToast(`Order placed for ${totalCount} MyBud character${totalCount > 1 ? "s" : ""}!`);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setCartOpen(false);
      if (searchPanel && !searchPanel.hidden) {
        searchPanel.hidden = true;
      }
      closeMobileDrawer();
    }
  });

  if (isHomePage) {
    updateActiveNavTabs();
  }
}

function closeMobileDrawer() {
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  mobileDrawer?.classList.remove("is-open");
  mobileBtn?.setAttribute("aria-expanded", "false");
}

function updateActiveNavTabs() {
  document.querySelectorAll("[data-filter]").forEach((el) => {
    const isMatch = el.getAttribute("data-filter") === state.filter;
    el.classList.toggle("is-active", isMatch);
    if (isMatch) {
      el.setAttribute("aria-current", "page");
    } else {
      el.removeAttribute("aria-current");
    }
  });
}

function updateNavUserState() {
  document.querySelectorAll(".nav-login").forEach((link) => {
    if (state.user) {
      link.textContent = state.user.name;
      link.title = `Signed in as ${state.user.email}`;
    } else {
      link.textContent = "Login";
      link.title = "Sign in to MyBud";
    }
  });
}

/* ==========================================================================
   Homepage — 3D Product Grid
   ========================================================================== */

function getFilteredProducts() {
  return PRODUCTS.filter((product) => {
    if (state.filter === "new" && !product.isNew) return false;
    if (state.filter === "sale" && !product.isSale) return false;
    if (state.search) {
      const q = state.search.toLowerCase();
      const hay = `${product.name} ${product.tagline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const status = document.getElementById("catalogStatus");
  if (!grid) return;

  const items = getFilteredProducts();

  if (status) {
    const labelMap = {
      all: "All Characters",
      new: "New Arrivals",
      sale: "On Sale"
    };
    const label = labelMap[state.filter] || "All Characters";
    const searchPart = state.search ? ` matching “${state.search}”` : "";
    status.innerHTML = `Showing <strong>${items.length}</strong> ${items.length === 1 ? "character" : "characters"} in <strong>${label}</strong>${escapeHTML(searchPart)}`;
  }

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h2>No characters found</h2>
        <p>Try clearing your search or switching back to all MyBud characters.</p>
        <button type="button" class="btn-secondary" id="resetCatalogBtn">Show All Characters</button>
      </div>
    `;
    document.getElementById("resetCatalogBtn")?.addEventListener("click", () => {
      state.filter = "all";
      state.search = "";
      const input = document.getElementById("searchInput");
      if (input) input.value = "";
      updateActiveNavTabs();
      renderProducts();
    });
    return;
  }

  grid.innerHTML = items
    .map((product) => {
      const badgeHTML = product.isSale
        ? `<span class="product-badge badge-sale">Sale</span>`
        : product.isNew
          ? `<span class="product-badge">New</span>`
          : "";

      const priceHTML = product.originalPrice
        ? `<span class="product-price-old">$${product.originalPrice}</span>$${product.price}`
        : `$${product.price}`;

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-viewport">
            ${badgeHTML}
            <model-viewer
              src="${encodeURI(product.model)}"
              alt="${escapeHTML(product.name)} 3D character"
              camera-controls
              touch-action="pan-y"
              ar
              shadow-intensity="1"
              exposure="1"
              tone-mapping="neutral"
              camera-orbit="${product.cameraOrbit}"
              interaction-prompt="none"
            ></model-viewer>
            <span class="viewport-interact-pill">3D • Drag &amp; Zoom</span>
          </div>
          <div class="product-meta">
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-name">${escapeHTML(product.name)}</a>
            <span class="product-dots" aria-hidden="true"></span>
            <span class="product-price">${priceHTML}</span>
          </div>
          <div class="product-actions">
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-tagline">${escapeHTML(product.tagline)}</a>
            <button type="button" class="add-to-cart-btn" data-add-id="${product.id}">+ Add to Bag</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function initHomepage() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  renderProducts();

  let pointerStart = null;

  grid.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    if (event.target.closest("[data-add-id]")) {
      pointerStart = null;
      return;
    }
    pointerStart = { x: event.clientX, y: event.clientY };
  });

  grid.addEventListener("pointerup", (event) => {
    if (!pointerStart || event.button !== 0) return;
    const dx = Math.abs(event.clientX - pointerStart.x);
    const dy = Math.abs(event.clientY - pointerStart.y);
    pointerStart = null;

    if (dx > 6 || dy > 6) return;
    if (event.target.closest("a, button")) return;

    const card = event.target.closest(".product-card[data-product-id]");
    if (!card) return;
    const productId = card.getAttribute("data-product-id");
    window.location.href = `product.html?id=${encodeURIComponent(productId)}`;
  });

  grid.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-id]");
    if (!addBtn) return;
    addToCart(addBtn.getAttribute("data-add-id"));
  });
}

/* ==========================================================================
   Product Detail Page — Layout & 3D Model Variant Switcher
   ========================================================================== */

function initProductDetailPage() {
  const detailMain = document.getElementById("productDetailMain");
  if (!detailMain) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const product = PRODUCTS.find((p) => p.id === requestedId) || PRODUCTS[0];

  document.title = `${product.name} — MyBud`;

  const viewer = document.getElementById("detailModelViewer");
  const badge = document.getElementById("detailBadge");
  const titleEl = document.getElementById("detailTitle");
  const priceEl = document.getElementById("detailPrice");
  const descEl = document.getElementById("detailDescription");
  const specsEl = document.getElementById("detailSpecs");
  const modelPicker = document.getElementById("detailModelPicker");
  const moreBtn = document.getElementById("moreDetailsBtn");
  const morePanel = document.getElementById("moreDetailsPanel");
  const addBtn = document.getElementById("detailAddToCartBtn");

  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [{ id: `${product.id}-default`, label: product.name, src: product.model }];

  if (badge) {
    if (product.isSale) {
      badge.textContent = "Sale";
      badge.className = "product-badge badge-sale";
      badge.hidden = false;
    } else if (product.isNew) {
      badge.textContent = "New";
      badge.className = "product-badge";
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  if (titleEl) {
    titleEl.textContent = product.name;
  }

  if (priceEl) {
    priceEl.innerHTML = product.originalPrice
      ? `<span class="product-price-old">$${product.originalPrice}</span>$${product.price}`
      : `$${product.price}`;
  }

  if (descEl) {
    descEl.textContent = product.description;
  }

  if (specsEl) {
    specsEl.innerHTML = product.specs
      .map(
        (spec) => `
          <div class="detail-spec-row">
            <dt>${escapeHTML(spec.label)}</dt>
            <dd>${escapeHTML(spec.value)}</dd>
          </div>
        `
      )
      .join("");
  }

  function applyModelVariant(variantId) {
    const selected = variants.find((variant) => variant.id === variantId) || variants[0];
    if (viewer && selected) {
      viewer.setAttribute("src", encodeURI(selected.src));
      viewer.setAttribute("alt", `${selected.label} 3D character`);
      viewer.setAttribute("camera-orbit", product.cameraOrbit);
    }
    modelPicker?.querySelectorAll(".detail-model-thumb").forEach((btn) => {
      const isActive = btn.getAttribute("data-variant-id") === selected.id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  if (modelPicker) {
    modelPicker.innerHTML = variants.map(
      (variant, idx) => `
        <button
          type="button"
          class="detail-model-thumb${idx === 0 ? " is-active" : ""}"
          data-variant-id="${variant.id}"
          aria-label="${escapeHTML(variant.label)} 3D model"
          aria-pressed="${idx === 0 ? "true" : "false"}"
          title="${escapeHTML(variant.label)}"
        >
          <model-viewer
            src="${encodeURI(variant.src)}"
            alt="${escapeHTML(variant.label)} 3D preview"
            shadow-intensity="0.8"
            exposure="1"
            tone-mapping="neutral"
            camera-orbit="${product.cameraOrbit}"
            interaction-prompt="none"
          ></model-viewer>
        </button>
      `
    ).join("");

    modelPicker.addEventListener("click", (event) => {
      const thumb = event.target.closest("[data-variant-id]");
      if (!thumb) return;
      applyModelVariant(thumb.getAttribute("data-variant-id"));
    });
  }

  applyModelVariant(variants[0].id);

  moreBtn?.addEventListener("click", () => {
    if (!morePanel) return;
    const isExpanded = moreBtn.getAttribute("aria-expanded") === "true";
    moreBtn.setAttribute("aria-expanded", String(!isExpanded));
    morePanel.hidden = isExpanded;
  });

  addBtn?.addEventListener("click", () => {
    addToCart(product.id);
  });
}

/* ==========================================================================
   Login Page — Form & Account State
   ========================================================================== */

function initLoginPage() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const feedback = document.getElementById("loginFeedback");
  const formContainer = document.getElementById("loginFormContainer");
  const signedInPanel = document.getElementById("signedInPanel");
  const signedInAvatar = document.getElementById("signedInAvatar");
  const signedInName = document.getElementById("signedInName");
  const signedInEmail = document.getElementById("signedInEmail");
  const signOutBtn = document.getElementById("signOutBtn");

  function syncLoginView() {
    if (!formContainer || !signedInPanel) return;
    if (state.user) {
      formContainer.hidden = true;
      signedInPanel.hidden = false;
      if (signedInAvatar) {
        signedInAvatar.textContent = state.user.name.slice(0, 1).toUpperCase();
      }
      if (signedInName) {
        signedInName.textContent = `Signed in as ${state.user.name}`;
      }
      if (signedInEmail) {
        signedInEmail.textContent = `${state.user.email} • via ${state.user.provider}`;
      }
    } else {
      formContainer.hidden = false;
      signedInPanel.hidden = true;
    }
    updateNavUserState();
  }

  function completeSignIn(email, provider) {
    const rawName = email.split("@")[0] || "Friend";
    const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1, 14);
    state.user = {
      name: displayName,
      email,
      provider
    };
    saveJSON(STORAGE_USER_KEY, state.user);
    syncLoginView();
    showToast(`Welcome back, ${displayName}!`);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput?.value.trim() || "";
    const password = passwordInput?.value || "";

    if (!email || !email.includes("@")) {
      if (feedback) {
        feedback.textContent = "Please enter a valid email address.";
      }
      emailInput?.focus();
      return;
    }

    if (password.length < 4) {
      if (feedback) {
        feedback.textContent = "Password must be at least 4 characters.";
      }
      passwordInput?.focus();
      return;
    }

    if (feedback) {
      feedback.textContent = "";
    }
    completeSignIn(email, "Email");
  });

  document.getElementById("googleSignInBtn")?.addEventListener("click", () => {
    completeSignIn("buddy@gmail.com", "Google");
  });

  document.getElementById("appleSignInBtn")?.addEventListener("click", () => {
    completeSignIn("buddy@icloud.com", "Apple");
  });

  signOutBtn?.addEventListener("click", () => {
    state.user = null;
    saveJSON(STORAGE_USER_KEY, null);
    if (passwordInput) passwordInput.value = "";
    syncLoginView();
    showToast("Signed out of MyBud");
  });

  document.getElementById("zekeMascotStage")?.addEventListener("click", () => {
    showToast("Zeke waves hello!");
  });

  syncLoginView();
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderCartUI();
  initHomepage();
  initProductDetailPage();
  initLoginPage();
});
