// ==========================================================================
// ZYNEX CARE - PREMIUM MOBILE & LAPTOP ECOMMERCE LOGIC
// Includes: TPI (Threads Per Inch) & Quality Specifications
// Direct WhatsApp Purchase: +91 6395718874 | info@zynexcare.com
// ==========================================================================

const PRODUCTS_DATA = [
  // BANDAGES
  {
    id: "zyn-bnd-101",
    name: "ZynexCare™ Elastic Adhesive Bandage Roll (10cm x 4m)",
    category: "bandages",
    sku: "ZYN-BND-101",
    image: "crepe_bandage.jpg",
    rating: "4.8 ★ 1540",
    price: 185,
    mrp: 320,
    discount: "42% OFF",
    delivery: "Delivery: 8 Aug 2026*",
    badge: "Hospital Grade • Flesh Tone",
    tpi: "20x24 TPI Heavy Mesh",
    quality: "Grade A Porous Zinc Oxide Cotton",
    summary: "Heavy-duty porous zinc oxide adhesive coating for firm joint support and post-op dressing retention.",
    material: "100% Cotton Elastic Fabric with Zinc Oxide Adhesive",
    sterilization: "Cleanroom Packaged",
    packaging: "Box of 10 Rolls",
    shelfLife: "3 Years",
    compliance: "ISO 13485, CE Medical Class I"
  },
  {
    id: "zyn-bnd-102",
    name: "ZynexCare™ Sterile Tubular Compression Bandage",
    category: "bandages",
    sku: "ZYN-BND-102",
    image: "crepe_bandage.jpg",
    rating: "4.7 ★ 820",
    price: 240,
    mrp: 450,
    discount: "46% OFF",
    delivery: "Delivery: 8 Aug 2026*",
    badge: "Seamless Elastic",
    tpi: "28x32 TPI Circular Knit",
    quality: "Premium Medical Grade Elastane Blend",
    summary: "Continuous elastic tubular bandage providing even radial support for limbs and sprains.",
    material: "Cotton & Elastane Blend",
    sterilization: "EO Sterile",
    packaging: "Box of 1 Roll (10 Meter)",
    shelfLife: "5 Years",
    compliance: "ISO 13485, CE Certified"
  },

  // CREPE
  {
    id: "zyn-crp-201",
    name: "ZynexCare™ High Elastic Cotton Crepe Bandage (15cm x 4m)",
    category: "crepe",
    sku: "ZYN-CRP-201",
    image: "crepe_bandage.jpg",
    rating: "4.9 ★ 2180",
    price: 145,
    mrp: 280,
    discount: "48% OFF",
    delivery: "Delivery: 7 Aug 2026*",
    badge: "Woven Fast Edges",
    tpi: "24x20 TPI Woven Fast Edges",
    quality: "Superfine 99% Pure Cotton Crepe Grade A",
    summary: "Thick woven elastic crepe bandage with non-fraying edges, ideal for venous disorders and intense compression.",
    material: "99% Pure Cotton, 1% Elastic Synthetic Threads",
    sterilization: "Reusable & Autoclavable",
    packaging: "Pack of 10 Rolls with Metal Clips",
    shelfLife: "5 Years",
    compliance: "BP / IP Standard Grade"
  },
  {
    id: "zyn-crp-202",
    name: "ZynexCare™ Heavy Duty Surgical Crepe Bandage Roll (10cm)",
    category: "crepe",
    sku: "ZYN-CRP-202",
    image: "crepe_bandage.jpg",
    rating: "4.6 ★ 940",
    price: 110,
    mrp: 220,
    discount: "50% OFF",
    delivery: "Delivery: 7 Aug 2026*",
    badge: "Skin Friendly",
    tpi: "20x18 TPI Woven Crepe",
    quality: "Hospital Grade Orthopedic Compression",
    summary: "Soft breathable crepe roll engineered for orthopedic support and painful joint relief.",
    material: "Woven Cotton Elastic Blend",
    sterilization: "Cleanroom Wrapped",
    packaging: "Pack of 10 Rolls",
    shelfLife: "5 Years",
    compliance: "ISO 13485 Certified"
  },

  // GAUZE
  {
    id: "zyn-gze-301",
    name: "ZynexCare™ Sterile Surgical Gauze Swab Pack (7.5cm x 7.5cm)",
    category: "gauze",
    sku: "ZYN-GZE-301",
    image: "sterile_wound_care.jpg",
    badge: "100% Pure Cotton",
    rating: "4.9 ★ 3120",
    price: 85,
    mrp: 180,
    discount: "52% OFF",
    delivery: "Delivery: 7 Aug 2026*",
    tpi: "24x20 TPI (17-Thread USP VII Mesh)",
    quality: "100% Pure Bleached Hydrophilic Cotton",
    summary: "Ultra-absorbent 12-ply sterile gauze swabs, lint-free for OR surgical wound care.",
    material: "100% Bleached Cotton (17-Thread Mesh)",
    sterilization: "EO Sterilized Individual Pouch",
    packaging: "Box of 100 Pouches (5 Swabs/Pouch)",
    shelfLife: "3 Years",
    compliance: "USP Type VII Gauze Standard"
  },
  {
    id: "zyn-gze-302",
    name: "ZynexCare™ Absorbent Surgical Gauze Roll (90cm x 18m)",
    category: "gauze",
    sku: "ZYN-GZE-302",
    image: "sterile_wound_care.jpg",
    rating: "4.8 ★ 1760",
    price: 380,
    mrp: 750,
    discount: "49% OFF",
    delivery: "Delivery: 8 Aug 2026*",
    badge: "OR Surgical Grade",
    tpi: "20x12 TPI (13-Thread Mesh)",
    quality: "OR Surgical Grade Absorbent Cotton",
    summary: "Full length unsterilized bulk gauze Than roll for hospital dressing preparation.",
    material: "100% Cotton Hydrophilic Mesh",
    sterilization: "Autoclavable Bulk Roll",
    packaging: "Individual Polybag Roll",
    shelfLife: "5 Years",
    compliance: "IP / BP Standard"
  },

  // COTTON
  {
    id: "zyn-ctn-401",
    name: "ZynexCare™ Absorbent Surgical Cotton Wool (500g Roll)",
    category: "cotton",
    sku: "ZYN-CTN-401",
    image: "absorbent_cotton.jpg",
    rating: "4.9 ★ 4250",
    price: 220,
    mrp: 420,
    discount: "47% OFF",
    delivery: "Delivery: 7 Aug 2026*",
    badge: "High Absorbency",
    tpi: "High Density Carded Fibers",
    quality: "100% Pure Hydrophilic Hospital Quality",
    summary: "Completely carded pure white surgical cotton wool roll, highly absorbent and free of impurities.",
    material: "100% Pure Carded Cotton",
    sterilization: "Cleanroom Wrapped",
    packaging: "500g Sealed Roll",
    shelfLife: "5 Years",
    compliance: "IP / BP Hydrophilic Standard"
  },
  {
    id: "zyn-ctn-402",
    name: "ZynexCare™ Sterile Hospital Cotton Balls (Pack of 100)",
    category: "cotton",
    sku: "ZYN-CTN-402",
    image: "absorbent_cotton.jpg",
    rating: "4.7 ★ 1120",
    price: 130,
    mrp: 240,
    discount: "45% OFF",
    delivery: "Delivery: 7 Aug 2026*",
    badge: "Soft & Lint-Free",
    tpi: "Compact Fiber Density",
    quality: "Lint-Free EO Sterile Grade A",
    summary: "Pre-formed uniform sterile cotton balls for skin prep, antiseptics, and blood collection.",
    material: "100% Absorbent Cotton",
    sterilization: "EO Sterilized Pack",
    packaging: "Pack of 100 Balls",
    shelfLife: "3 Years",
    compliance: "ISO 13485 Medical Grade"
  },

  // BELT
  {
    id: "zyn-blt-501",
    name: "ZynexCare™ Orthopedic Lumbar Sacral LS Support Belt",
    category: "belt",
    sku: "ZYN-BLT-501",
    image: "crepe_bandage.jpg",
    rating: "4.8 ★ 2890",
    price: 580,
    mrp: 1250,
    discount: "53% OFF",
    delivery: "Delivery: 8 Aug 2026*",
    badge: "Flexible Splints",
    tpi: "36x40 TPI Breathable Webbing",
    quality: "CE Certified Class I Orthopedic Splint",
    summary: "Double-pull elastic spinal support belt with anatomical splints for lower back pain relief.",
    material: "Breathable Elastic Webbing & Cushion Foam",
    sterilization: "N/A",
    packaging: "Individual Box (Sizes: S, M, L, XL, XXL)",
    shelfLife: "Indefinite",
    compliance: "CE Medical Class I Orthopedic Device"
  },
  {
    id: "zyn-blt-502",
    name: "ZynexCare™ Post-Operative Abdominal Support Binder Belt",
    category: "belt",
    sku: "ZYN-BLT-502",
    image: "crepe_bandage.jpg",
    rating: "4.9 ★ 1940",
    price: 490,
    mrp: 990,
    discount: "50% OFF",
    delivery: "Delivery: 7 Aug 2026*",
    badge: "Extra Wide 20cm",
    tpi: "32x36 TPI High Tension Elastic",
    quality: "Hypoallergenic Surgical Binder Grade",
    summary: "Optimal compression binder for post-c-section and abdominal surgery incision recovery.",
    material: "Hypoallergenic Surgical Elastic Fiber",
    sterilization: "Cleanroom Packaged",
    packaging: "Individual Box",
    shelfLife: "Indefinite",
    compliance: "ISO 13485 Certified"
  }
];

// Global Products Database (Loads Live Admin Edits from LocalStorage with Self-Healing Fallback)
function getLiveProductsData() {
  const stored = localStorage.getItem("zynex_products");
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (e) {
      console.error("Error reading zynex_products from localStorage:", e);
    }
  }
  // If missing or empty array, self-heal by resetting to DEFAULT_PRODUCTS
  localStorage.setItem("zynex_products", JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS;
}

let PRODUCTS_DATA = getLiveProductsData();

let state = {
  currentCategory: "all",
  searchQuery: "",
  rfqList: []
};

document.addEventListener("DOMContentLoaded", () => {
  PRODUCTS_DATA = getLiveProductsData();
  renderCatalogue();
  setupEventListeners();
  initLucideIcons();
  setupCalculator();
  init3DHeroCanvas();
});

function initLucideIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// 3D Hero WebGL Canvas with Exact Zynex Care Logo Image
function init3DHeroCanvas() {
  const container = document.getElementById("hero3dCanvas");
  if (!container || typeof THREE === "undefined") return;

  container.innerHTML = "";

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 7;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const emblemGroup = new THREE.Group();

  // 3D Ring
  const ringGeo = new THREE.TorusGeometry(2.6, 0.09, 16, 100);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x00b4d8,
    metalness: 0.9,
    roughness: 0.1,
    emissive: 0x0052cc,
    emissiveIntensity: 0.6
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  emblemGroup.add(ringMesh);

  // Load exact Zynex Care logo image from Base64 Data URL
  const img = new Image();
  img.onload = () => {
    const texture = new THREE.Texture(img);
    texture.needsUpdate = true;
    const logoGeo = new THREE.PlaneGeometry(4.8, 2.4);
    const logoMat = new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
      roughness: 0.1,
      metalness: 0.2,
      side: THREE.DoubleSide
    });
    const logoMesh = new THREE.Mesh(logoGeo, logoMat);
    emblemGroup.add(logoMesh);
  };

  if (typeof LOGO_BASE64 !== "undefined") {
    img.src = LOGO_BASE64;
  } else {
    img.src = "./zynex_logo.png";
  }

  // Floating 3D Particles
  const particlesGeo = new THREE.BufferGeometry();
  const count = 180;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 16;
  }
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.09,
    color: 0x90e0ef,
    transparent: true,
    opacity: 0.85
  });
  const particles = new THREE.Points(particlesGeo, particleMat);
  scene.add(particles);

  scene.add(emblemGroup);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x00b4d8, 3, 20);
  pointLight1.position.set(5, 5, 5);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x0250ca, 3.5, 20);
  pointLight2.position.set(-5, -5, 5);
  scene.add(pointLight2);

  let mouseX = 0, mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate() {
    requestAnimationFrame(animate);
    emblemGroup.rotation.y += 0.006;
    emblemGroup.rotation.x = mouseY * 0.25;
    emblemGroup.rotation.z = mouseX * 0.15;
    particles.rotation.y += 0.001;
    renderer.render(scene, camera);
  }

  animate();
}

// Render SurgiNatal-Style Product Cards with TPI & Quality Labels
function renderCatalogue() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const filtered = PRODUCTS_DATA.filter((item) => {
    const matchesCategory = state.currentCategory === "all" || item.category === state.currentCategory;
    const query = state.searchQuery.toLowerCase();
    const matchesQuery =
      item.name.toLowerCase().includes(query) ||
      item.sku.toLowerCase().includes(query) ||
      item.tpi.toLowerCase().includes(query) ||
      item.quality.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem;">
        <i data-lucide="package-x" style="width: 44px; height: 44px; color: var(--text-muted); margin-bottom: 0.75rem;"></i>
        <h3 style="font-family: var(--font-accent); color: var(--primary-dark);">No Products Found</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.3rem;">Try selecting Bandages, Crepe, Gauze, Cotton, or Belt.</p>
        <button class="btn-primary" style="margin-top: 1.25rem;" onclick="resetCatalogueFilters()">Reset Category Filters</button>
      </div>
    `;
    initLucideIcons();
    return;
  }

  grid.innerHTML = filtered
    .map((product) => {
      const isInRfq = state.rfqList.some((rfq) => rfq.product.id === product.id);

      return `
      <div class="product-card surg-card" data-id="${product.id}">
        <div class="card-img-wrap" onclick="openQuickViewModal('${product.id}')" style="cursor: pointer;">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <span class="rating-badge">${product.rating}</span>
          <span class="discount-tag">${product.discount}</span>
        </div>

        <div class="surg-card-body">
          <h3 class="surg-card-title" onclick="openQuickViewModal('${product.id}')" style="cursor: pointer;">${product.name}</h3>

          <div class="tpi-quality-chip">
            <span class="chip-tpi"><i data-lucide="cpu"></i> ${product.tpi}</span>
            <span class="chip-quality"><i data-lucide="award"></i> ${product.quality}</span>
          </div>

          <div class="price-row">
            <span class="current-price">₹ ${product.price}</span>
            <span class="mrp-price">MRP ₹${product.mrp}</span>
          </div>

          <div class="delivery-tag">
            <i data-lucide="truck"></i>
            <span>${product.delivery}</span>
          </div>

          <div class="surg-card-actions">
            <button class="btn-add-cart-surg" onclick="toggleRfqItem('${product.id}')">
              ${isInRfq ? "ADDED TO CART ✓" : "ADD TO CART"}
            </button>
            <button class="btn-whatsapp-buy" onclick="buyOnWhatsApp('${product.id}')">
              <i data-lucide="message-square"></i> Buy on WhatsApp
            </button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");

  initLucideIcons();
}

window.resetCatalogueFilters = function () {
  state.currentCategory = "all";
  state.searchQuery = "";
  const input = document.getElementById("catalogueSearchInput");
  if (input) input.value = "";
  document.getElementById("clearSearchBtn").style.display = "none";

  document.querySelectorAll(".tab-btn, .category-circle-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === "all");
  });

  renderCatalogue();
};

function setupEventListeners() {
  const categoryTabs = document.getElementById("categoryTabs");
  if (categoryTabs) {
    categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      setCategory(btn.dataset.category);
    });
  }

  const categoryCircleGrid = document.getElementById("categoryCircleGrid");
  if (categoryCircleGrid) {
    categoryCircleGrid.addEventListener("click", (e) => {
      const item = e.target.closest(".category-circle-item");
      if (!item) return;
      setCategory(item.dataset.category);
    });
  }

  const searchInput = document.getElementById("catalogueSearchInput");
  const headerSearchInput = document.getElementById("headerSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      if (headerSearchInput) headerSearchInput.value = state.searchQuery;
      if (clearBtn) clearBtn.style.display = state.searchQuery ? "block" : "none";
      renderCatalogue();
    });
  }

  if (headerSearchInput) {
    headerSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      if (searchInput) searchInput.value = state.searchQuery;
      if (clearBtn) clearBtn.style.display = state.searchQuery ? "block" : "none";
      renderCatalogue();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (headerSearchInput) headerSearchInput.value = "";
      state.searchQuery = "";
      clearBtn.style.display = "none";
      renderCatalogue();
    });
  }

  const rfqDrawerBtn = document.getElementById("rfqDrawerBtn");
  const mobRfqBtn = document.getElementById("mobRfqBtn");
  const closeRfqDrawer = document.getElementById("closeRfqDrawer");
  const rfqDrawerOverlay = document.getElementById("rfqDrawerOverlay");

  if (rfqDrawerBtn) rfqDrawerBtn.addEventListener("click", openRfqDrawer);
  if (mobRfqBtn) mobRfqBtn.addEventListener("click", openRfqDrawer);
  if (closeRfqDrawer) closeRfqDrawer.addEventListener("click", closeRfqDrawerFunc);
  if (rfqDrawerOverlay) rfqDrawerOverlay.addEventListener("click", closeRfqDrawerFunc);

  const closeQuickViewModal = document.getElementById("closeQuickViewModal");
  if (closeQuickViewModal) closeQuickViewModal.addEventListener("click", () => closeModal("quickViewModal"));

  const closeSubmitRfqModal = document.getElementById("closeSubmitRfqModal");
  if (closeSubmitRfqModal) closeSubmitRfqModal.addEventListener("click", () => closeModal("submitRfqModal"));

  const rfqForm = document.getElementById("rfqForm");
  if (rfqForm) {
    rfqForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal("submitRfqModal");
      sendCartToWhatsApp();
      rfqForm.reset();
    });
  }
}

function setCategory(catKey) {
  state.currentCategory = catKey;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === catKey);
  });
  document.querySelectorAll(".category-circle-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.category === catKey);
  });
  renderCatalogue();
}

// Short & Bold WhatsApp B2B Messages
window.buyOnWhatsApp = function (productId) {
  const product = PRODUCTS_DATA.find((p) => p.id === productId);
  if (!product) return;

  const text = `🔥 *ZYNEX CARE™ ORDER INQUIRY*
*Product:* ${product.name}
*SKU:* ${product.sku} | *Price:* ₹${product.price}
*TPI:* ${product.tpi || 'Standard'} | *Quality:* ${product.quality || 'Hospital Grade'}

*Hello Zynex Care Team, I want to buy this item. Please share best wholesale price & delivery timeframe!*`;

  const url = `https://wa.me/916395718874?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
  showToast(`Directing to WhatsApp for "${product.name}"...`);
};

window.sendCartToWhatsApp = function () {
  if (state.rfqList.length === 0) {
    showToast("Your Cart is empty! Add products first.");
    return;
  }

  const itemsText = state.rfqList.map((item, idx) => `${idx + 1}. *${item.product.name}* (${item.quantity} Packs @ ₹${item.product.price})`).join("\n");

  const text = `🛒 *ZYNEX CARE™ BULK ORDER*
${itemsText}

*Hello Zynex Care Team, please send official invoice and delivery details for these items!*`;

  const url = `https://wa.me/916395718874?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
  showToast("Opening WhatsApp with your order...");
};

function toggleRfqItem(productId) {
  const product = PRODUCTS_DATA.find((p) => p.id === productId);
  if (!product) return;

  const existingIndex = state.rfqList.findIndex((item) => item.product.id === productId);

  if (existingIndex > -1) {
    state.rfqList.splice(existingIndex, 1);
    showToast(`Removed "${product.name}" from Cart`);
  } else {
    state.rfqList.push({ product, quantity: 10 });
    showToast(`Added "${product.name}" to Cart`);
  }

  updateRfqBadge();
  renderCatalogue();
  renderRfqDrawerItems();
}

function updateRfqBadge() {
  const badge = document.getElementById("rfqBadge");
  const mobBadge = document.getElementById("mobRfqBadge");
  const count = state.rfqList.length;
  if (badge) badge.textContent = count;
  if (mobBadge) mobBadge.textContent = count;
}

function openRfqDrawer() {
  renderRfqDrawerItems();
  document.getElementById("rfqDrawer").classList.add("active");
  document.getElementById("rfqDrawerOverlay").classList.add("active");
}

function closeRfqDrawerFunc() {
  document.getElementById("rfqDrawer").classList.remove("active");
  document.getElementById("rfqDrawerOverlay").classList.remove("active");
}

function renderRfqDrawerItems() {
  const listContainer = document.getElementById("rfqItemsList");
  const totalSkusEl = document.getElementById("rfqTotalSkus");

  if (!listContainer) return;

  if (state.rfqList.length === 0) {
    listContainer.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem;">
        <i data-lucide="shopping-bag" style="width: 40px; height: 40px; color: var(--text-muted); margin-bottom: 0.75rem;"></i>
        <h4 style="color: var(--primary-dark);">Your Cart is Empty</h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.3rem;">Browse Bandages, Crepe, Gauze, Cotton, or Belts and click ADD TO CART.</p>
      </div>
    `;
    if (totalSkusEl) totalSkusEl.textContent = "0 SKUs";
    initLucideIcons();
    return;
  }

  listContainer.innerHTML = state.rfqList
    .map((rfqItem, idx) => `
    <div class="rfq-item">
      <img src="${rfqItem.product.image}" alt="${rfqItem.product.name}" />
      <div class="rfq-item-info">
        <div class="rfq-item-title">${rfqItem.product.name}</div>
        <div class="rfq-item-sku">₹ ${rfqItem.product.price} | TPI: ${rfqItem.product.tpi}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeRfqQty(${idx}, -5)">-</button>
          <span style="font-weight: 800; font-size: 0.85rem; min-width: 40px; text-align: center;">${rfqItem.quantity}</span>
          <button class="qty-btn" onclick="changeRfqQty(${idx}, 5)">+</button>
        </div>
      </div>
      <button style="background:none; color: var(--text-muted);" onclick="removeRfqItem(${idx})"><i data-lucide="trash-2" style="width: 18px; height: 18px;"></i></button>
    </div>
  `)
    .join("");

  if (totalSkusEl) totalSkusEl.textContent = `${state.rfqList.length} SKUs`;
  initLucideIcons();
}

window.changeRfqQty = function (index, delta) {
  if (state.rfqList[index]) {
    state.rfqList[index].quantity = Math.max(5, state.rfqList[index].quantity + delta);
    renderRfqDrawerItems();
  }
};

window.removeRfqItem = function (index) {
  if (state.rfqList[index]) {
    state.rfqList.splice(index, 1);
    updateRfqBadge();
    renderCatalogue();
    renderRfqDrawerItems();
  }
};

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("active");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}

function openQuickViewModal(productId) {
  const product = PRODUCTS_DATA.find((p) => p.id === productId);
  if (!product) return;

  const content = document.getElementById("modalProductContent");
  if (!content) return;

  content.innerHTML = `
    <div class="qv-grid">
      <div>
        <img src="${product.image}" alt="${product.name}" class="qv-image" />
      </div>
      <div>
        <span class="qv-badge">${product.badge}</span>
        <h2 class="qv-title">${product.name}</h2>
        <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">${product.summary}</p>
        
        <div style="display:flex; align-items:baseline; gap:0.6rem; margin-bottom: 1rem;">
          <span style="font-size:1.5rem; font-weight:900; color:var(--primary-dark);">₹ ${product.price}</span>
          <span style="font-size:0.9rem; color:var(--text-muted); text-decoration:line-through;">MRP ₹${product.mrp}</span>
          <span style="background:#fee2e2; color:#dc2626; font-weight:800; font-size:0.75rem; padding:0.2rem 0.5rem; border-radius:4px;">${product.discount}</span>
        </div>

        <ul class="qv-spec-list">
          <li><span>Threads Per Inch (TPI):</span> <strong style="color:var(--primary-blue);">${product.tpi}</strong></li>
          <li><span>Material Quality Grade:</span> <strong style="color:#059669;">${product.quality}</strong></li>
          <li><span>SKU Code:</span> <strong>${product.sku}</strong></li>
          <li><span>Material Specs:</span> <strong>${product.material}</strong></li>
          <li><span>Sterilization Mode:</span> <strong>${product.sterilization}</strong></li>
          <li><span>Packaging Unit:</span> <strong>${product.packaging}</strong></li>
          <li><span>Compliance Standard:</span> <strong>${product.compliance}</strong></li>
        </ul>

        <div style="display: flex; flex-direction: column; gap: 0.6rem; margin-top: 1.25rem;">
          <button class="btn-whatsapp-buy full-width" onclick="buyOnWhatsApp('${product.id}')" style="padding: 0.85rem; font-size: 0.95rem;">
            <i data-lucide="message-square"></i> Buy on WhatsApp ("I Want This")
          </button>
          <button class="btn-add-cart-surg full-width" onclick="toggleRfqFromModal('${product.id}')" style="padding: 0.75rem;">
            ${state.rfqList.some(r => r.product.id === product.id) ? "IN CART ✓" : "+ ADD TO CART"}
          </button>
        </div>
      </div>
    </div>
  `;

  initLucideIcons();
  openModal("quickViewModal");
}

window.toggleRfqFromModal = function (productId) {
  closeModal("quickViewModal");
  toggleRfqItem(productId);
};

function setupCalculator() {
  const rangeInput = document.getElementById("unitRange");
  const rangeVal = document.getElementById("rangeVal");
  const discountPercent = document.getElementById("resDiscountPercent");
  const estTotal = document.getElementById("resEstTotal");
  const calcApplyBtn = document.getElementById("calcApplyBtn");

  if (!rangeInput) return;

  function updateCalc() {
    const units = parseInt(rangeInput.value, 10);
    if (rangeVal) rangeVal.textContent = units.toLocaleString() + " Packs";

    let pct = 18;
    if (units >= 10000) pct = 35;
    else if (units >= 5000) pct = 28;
    else if (units >= 2000) pct = 22;

    if (discountPercent) discountPercent.textContent = `-${pct}% Off List Price`;

    const basePrice = 180;
    const total = units * basePrice * ((100 - pct) / 100);
    if (estTotal) estTotal.textContent = "₹" + Math.round(total).toLocaleString("en-IN");
  }

  rangeInput.addEventListener("input", updateCalc);
  updateCalc();

  if (calcApplyBtn) {
    calcApplyBtn.addEventListener("click", () => {
      sendCartToWhatsApp();
    });
  }
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i data-lucide="check-circle-2"></i> <span>${message}</span>`;
  container.appendChild(toast);
  initLucideIcons();

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
