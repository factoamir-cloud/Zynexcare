// ==========================================================================
// ZYNEX CARE - ADMIN CONTROL PANEL LOGIC
// Full Control Over Products, Orders, WhatsApp Hotline, and Dealer Apps
// ==========================================================================

const DEFAULT_PRODUCTS = [
  {
    id: "zyn-bnd-101",
    name: "ZynexCare™ Elastic Adhesive Bandage Roll (10cm x 4m)",
    category: "bandages",
    sku: "ZYN-BND-101",
    image: "./crepe_bandage.jpg",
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
    image: "./crepe_bandage.jpg",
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
  {
    id: "zyn-crp-201",
    name: "ZynexCare™ High Elastic Cotton Crepe Bandage (15cm x 4m)",
    category: "crepe",
    sku: "ZYN-CRP-201",
    image: "./crepe_bandage.jpg",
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
    image: "./crepe_bandage.jpg",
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
  {
    id: "zyn-gze-301",
    name: "ZynexCare™ Sterile Surgical Gauze Swab Pack (7.5cm x 7.5cm)",
    category: "gauze",
    sku: "ZYN-GZE-301",
    image: "./sterile_wound_care.jpg",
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
    id: "zyn-ctn-401",
    name: "ZynexCare™ Absorbent Surgical Cotton Wool (500g Roll)",
    category: "cotton",
    sku: "ZYN-CTN-401",
    image: "./absorbent_cotton.jpg",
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
    id: "zyn-blt-501",
    name: "ZynexCare™ Orthopedic Lumbar Sacral LS Support Belt",
    category: "belt",
    sku: "ZYN-BLT-501",
    image: "./crepe_bandage.jpg",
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
  }
];

const DEFAULT_ORDERS = [
  {
    id: "ORD-98421",
    date: "2026-08-11",
    buyer: "Fortis Super Specialty Hospital",
    contact: "Priya Verma (+91 9811223344)",
    items: "ZynexCare™ Sterile Gauze (50 Packs), Crepe Bandage (100 Rolls)",
    amount: "₹ 18,750",
    status: "new"
  },
  {
    id: "ORD-98420",
    date: "2026-08-10",
    buyer: "Apex Surgical Distributors",
    contact: "Dr. K. Sharma (+91 9876543210)",
    items: "Lumbar Support Belts (20 Units), Absorbent Cotton (40 Rolls)",
    amount: "₹ 20,400",
    status: "contacted"
  },
  {
    id: "ORD-98419",
    date: "2026-08-09",
    buyer: "City Care Nursing Home",
    contact: "Rajesh Gupta (+91 9988776655)",
    items: "Elastic Adhesive Bandages (30 Rolls)",
    amount: "₹ 5,550",
    status: "completed"
  }
];

const DEFAULT_DEALERS = [
  {
    id: "DLR-101",
    company: "MedLife Healthcare Solutions Pvt Ltd",
    contact: "Suresh Mehta",
    phoneEmail: "+91 9845012345 | s.mehta@medlifehealth.com",
    territory: "North India (Delhi NCR / UP)",
    volume: "₹250,000 - ₹1,000,000",
    license: "07AAAAA1234A1Z2 / DL-8849",
    status: "pending"
  },
  {
    id: "DLR-102",
    company: "Standard Surgical & Pharma Agencies",
    contact: "Anil Kapoor",
    phoneEmail: "+91 9822011223 | anil@standardsurgical.in",
    territory: "Maharashtra & Tri-State",
    volume: "₹1,000,000+",
    license: "27BBBBA5678B1Z9 / DL-9921",
    status: "approved"
  }
];

// App State
let adminState = {
  isLoggedIn: false,
  activeTab: "overview",
  productCategoryFilter: "all",
  productSearchQuery: "",
  products: [],
  orders: [],
  dealers: [],
  settings: {
    waNumber: "+91 6395718874",
    email: "info@zynexcare.com",
    pincodeLead: "2 - 3 Business Days",
    adminPin: "admin123"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initStorageData();
  checkAuthSession();
  setupEventListeners();
  initLucideIcons();
});

function initLucideIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Storage Initialization
function initStorageData() {
  // Products
  const localProd = localStorage.getItem("zynex_products");
  if (localProd) {
    adminState.products = JSON.parse(localProd);
  } else {
    adminState.products = DEFAULT_PRODUCTS;
    saveProductsStorage();
  }

  // Orders
  const localOrders = localStorage.getItem("zynex_orders");
  if (localOrders) {
    adminState.orders = JSON.parse(localOrders);
  } else {
    adminState.orders = DEFAULT_ORDERS;
    saveOrdersStorage();
  }

  // Dealers
  const localDealers = localStorage.getItem("zynex_dealers");
  if (localDealers) {
    adminState.dealers = JSON.parse(localDealers);
  } else {
    adminState.dealers = DEFAULT_DEALERS;
    saveDealersStorage();
  }

  // Settings
  const localSettings = localStorage.getItem("zynex_settings");
  if (localSettings) {
    adminState.settings = JSON.parse(localSettings);
  }
}

function saveProductsStorage() {
  localStorage.setItem("zynex_products", JSON.stringify(adminState.products));
}

function saveOrdersStorage() {
  localStorage.setItem("zynex_orders", JSON.stringify(adminState.orders));
}

function saveDealersStorage() {
  localStorage.setItem("zynex_dealers", JSON.stringify(adminState.dealers));
}

function saveSettingsStorage() {
  localStorage.setItem("zynex_settings", JSON.stringify(adminState.settings));
}

// Authentication
function checkAuthSession() {
  const sessionAuth = sessionStorage.getItem("zynex_admin_logged");
  if (sessionAuth === "true") {
    adminState.isLoggedIn = true;
    document.getElementById("adminLoginOverlay").style.display = "none";
    document.getElementById("adminMainWrapper").style.display = "flex";
    renderDashboard();
  } else {
    document.getElementById("adminLoginOverlay").style.display = "flex";
    document.getElementById("adminMainWrapper").style.display = "none";
  }
}

function setupEventListeners() {
  // Login Form
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const pin = document.getElementById("adminPasswordInput").value;
      if (pin === adminState.settings.adminPin || pin === "admin123") {
        sessionStorage.setItem("zynex_admin_logged", "true");
        checkAuthSession();
      } else {
        alert("Invalid Admin PIN! Please try 'admin123'.");
      }
    });
  }

  // Logout
  const logoutBtn = document.getElementById("adminLogoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("zynex_admin_logged");
      checkAuthSession();
    });
  }

  // Tab Navigation
  document.querySelectorAll(".sidebar-nav .nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sidebar-nav .nav-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tabId = btn.dataset.tab;
      switchTab(tabId);
    });
  });

  // Product Filters
  const searchInput = document.getElementById("adminProductSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      adminState.productSearchQuery = e.target.value;
      renderProductsTable();
    });
  }

  document.querySelectorAll(".filter-tabs-admin .filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tabs-admin .filter-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      adminState.productCategoryFilter = tab.dataset.cat;
      renderProductsTable();
    });
  });

  // Product Form Submit
  const productForm = document.getElementById("productForm");
  if (productForm) {
    productForm.addEventListener("submit", (e) => {
      e.preventDefault();
      saveProductForm();
    });
  }

  // Settings Form Submit
  const settingsForm = document.getElementById("storeSettingsForm");
  if (settingsForm) {
    settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      adminState.settings.waNumber = document.getElementById("settingWaNumber").value;
      adminState.settings.email = document.getElementById("settingEmail").value;
      adminState.settings.pincodeLead = document.getElementById("settingPincodeLead").value;
      adminState.settings.adminPin = document.getElementById("settingAdminPin").value;

      saveSettingsStorage();
      alert("Global Store Configurations Saved Successfully!");
      renderHeaderSettings();
    });
  }
}

window.switchTab = function (tabId) {
  adminState.activeTab = tabId;
  document.querySelectorAll(".tab-content").forEach((tc) => tc.classList.remove("active"));
  const activePane = document.getElementById("tab-" + tabId);
  if (activePane) activePane.classList.add("active");

  document.querySelectorAll(".sidebar-nav .nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  const pageTitle = document.getElementById("pageTitle");
  const pageSub = document.getElementById("pageSub");

  const titleMap = {
    overview: ["Dashboard Overview", "Real-time control center for Zynex Care B2B operations."],
    products: ["Product Catalogue Control", "Add, edit, or remove items across Bandages, Crepe, Gauze, Cotton, and Belts."],
    orders: ["Orders & RFQ Requests", "Manage incoming customer purchasing inquiries sent via website & WhatsApp."],
    dealers: ["Dealer Network Applications", "Review distributor applications submitted through the partner portal."],
    settings: ["Store Configurations", "Update WhatsApp hotline numbers, pincode delivery defaults, and admin credentials."]
  };

  if (titleMap[tabId] && pageTitle && pageSub) {
    pageTitle.textContent = titleMap[tabId][0];
    pageSub.textContent = titleMap[tabId][1];
  }

  renderDashboard();
};

function renderDashboard() {
  renderSidebarCounts();
  renderHeaderSettings();

  if (adminState.activeTab === "overview") {
    renderOverview();
  } else if (adminState.activeTab === "products") {
    renderProductsTable();
  } else if (adminState.activeTab === "orders") {
    renderOrdersTable();
  } else if (adminState.activeTab === "dealers") {
    renderDealersTable();
  }
}

function renderSidebarCounts() {
  const pCount = document.getElementById("sidebarProductCount");
  const oCount = document.getElementById("sidebarOrderCount");
  const dCount = document.getElementById("sidebarDealerCount");

  if (pCount) pCount.textContent = adminState.products.length;
  if (oCount) oCount.textContent = adminState.orders.length;
  if (dCount) dCount.textContent = adminState.dealers.length;

  const statActiveSkus = document.getElementById("statActiveSkus");
  const statTotalOrders = document.getElementById("statTotalOrders");
  const statDealerApps = document.getElementById("statDealerApps");

  if (statActiveSkus) statActiveSkus.textContent = adminState.products.length;
  if (statTotalOrders) statTotalOrders.textContent = adminState.orders.length;
  if (statDealerApps) statDealerApps.textContent = adminState.dealers.length;
}

function renderHeaderSettings() {
  const waDisplay = document.getElementById("adminWaDisplay");
  if (waDisplay) waDisplay.textContent = adminState.settings.waNumber;
}

function renderOverview() {
  const tbody = document.getElementById("overviewRecentOrdersTbody");
  if (!tbody) return;

  tbody.innerHTML = adminState.orders.slice(0, 5).map((ord) => `
    <tr>
      <td><strong>${ord.id}</strong></td>
      <td>${ord.buyer}</td>
      <td style="max-width:240px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ord.items}</td>
      <td><strong>${ord.amount}</strong></td>
      <td><span class="badge-status status-${ord.status}">${ord.status.toUpperCase()}</span></td>
    </tr>
  `).join("");

  initLucideIcons();
}

function renderProductsTable() {
  const tbody = document.getElementById("productsTableTbody");
  if (!tbody) return;

  const filtered = adminState.products.filter((p) => {
    const matchCat = adminState.productCategoryFilter === "all" || p.category === adminState.productCategoryFilter;
    const q = adminState.productSearchQuery.toLowerCase();
    const matchQuery = p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || (p.tpi && p.tpi.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:2rem; color:var(--admin-muted);">No products found matching filters.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((p) => `
    <tr>
      <td><img src="${p.image}" alt="${p.name}" class="table-img" /></td>
      <td>
        <strong>${p.name}</strong><br />
        <small style="color:var(--admin-muted);">SKU: ${p.sku}</small>
      </td>
      <td><span class="badge-status status-new">${p.category.toUpperCase()}</span></td>
      <td><small><strong>${p.tpi || "Standard TPI"}</strong></small></td>
      <td><small>${p.quality || "Hospital Grade"}</small></td>
      <td>
        <strong style="color:var(--admin-dark);">₹ ${p.price}</strong><br />
        <small style="text-decoration:line-through; color:var(--admin-muted);">MRP ₹${p.mrp}</small>
      </td>
      <td><small>${p.rating || "4.8 ★"}</small></td>
      <td>
        <button class="btn-icon-action" onclick="openEditProductModal('${p.id}')" title="Edit SKU"><i data-lucide="edit-3"></i></button>
        <button class="btn-icon-action btn-del" onclick="deleteProduct('${p.id}')" title="Delete SKU"><i data-lucide="trash-2"></i></button>
      </td>
    </tr>
  `).join("");

  initLucideIcons();
}

function renderOrdersTable() {
  const tbody = document.getElementById("ordersTableTbody");
  if (!tbody) return;

  tbody.innerHTML = adminState.orders.map((ord, idx) => `
    <tr>
      <td><strong>${ord.id}</strong></td>
      <td><small>${ord.date}</small></td>
      <td><strong>${ord.buyer}</strong></td>
      <td><small>${ord.contact}</small></td>
      <td style="max-width: 220px;">${ord.items}</td>
      <td><strong style="color:var(--admin-blue);">${ord.amount}</strong></td>
      <td><span class="badge-status status-${ord.status}">${ord.status.toUpperCase()}</span></td>
      <td>
        <button class="btn-outline-admin" onclick="toggleOrderStatus(${idx})" style="padding:0.3rem 0.6rem; font-size:0.75rem;">
          Change Status
        </button>
      </td>
    </tr>
  `).join("");

  initLucideIcons();
}

window.toggleOrderStatus = function(idx) {
  const statuses = ["new", "contacted", "completed", "rejected"];
  const current = adminState.orders[idx].status;
  const nextIdx = (statuses.indexOf(current) + 1) % statuses.length;
  adminState.orders[idx].status = statuses[nextIdx];
  saveOrdersStorage();
  renderOrdersTable();
};

function renderDealersTable() {
  const tbody = document.getElementById("dealersTableTbody");
  if (!tbody) return;

  tbody.innerHTML = adminState.dealers.map((dlr, idx) => `
    <tr>
      <td><strong>${dlr.company}</strong></td>
      <td>${dlr.contact}</td>
      <td><small>${dlr.phoneEmail}</small></td>
      <td>${dlr.territory}</td>
      <td><small>${dlr.volume}</small></td>
      <td><small>${dlr.license}</small></td>
      <td><span class="badge-status status-${dlr.status === 'approved' ? 'completed' : 'contacted'}">${dlr.status.toUpperCase()}</span></td>
      <td>
        <button class="btn-admin-primary" onclick="setDealerStatus(${idx}, 'approved')" style="padding:0.3rem 0.6rem; font-size:0.75rem;">Approve</button>
      </td>
    </tr>
  `).join("");

  initLucideIcons();
}

window.setDealerStatus = function(idx, status) {
  adminState.dealers[idx].status = status;
  saveDealersStorage();
  renderDealersTable();
};

// Modal Handlers
window.openAddProductModal = function() {
  document.getElementById("productModalTitle").textContent = "Add New Product SKU";
  document.getElementById("pmEditId").value = "";
  document.getElementById("productForm").reset();
  document.getElementById("productModal").classList.add("active");
};

window.openEditProductModal = function(id) {
  const prod = adminState.products.find((p) => p.id === id);
  if (!prod) return;

  document.getElementById("productModalTitle").textContent = "Edit Product: " + prod.sku;
  document.getElementById("pmEditId").value = prod.id;
  document.getElementById("pmName").value = prod.name;
  document.getElementById("pmCategory").value = prod.category;
  document.getElementById("pmSku").value = prod.sku;
  document.getElementById("pmTpi").value = prod.tpi || "";
  document.getElementById("pmQuality").value = prod.quality || "";
  document.getElementById("pmPrice").value = prod.price;
  document.getElementById("pmMrp").value = prod.mrp;
  document.getElementById("pmRating").value = prod.rating || "";
  document.getElementById("pmImage").value = prod.image;
  document.getElementById("pmSummary").value = prod.summary || "";

  document.getElementById("productModal").classList.add("active");
};

window.closeProductModal = function() {
  document.getElementById("productModal").classList.remove("active");
};

function saveProductForm() {
  const editId = document.getElementById("pmEditId").value;
  const priceVal = parseFloat(document.getElementById("pmPrice").value);
  const mrpVal = parseFloat(document.getElementById("pmMrp").value);
  const discountCalc = Math.round(((mrpVal - priceVal) / mrpVal) * 100) + "% OFF";

  const payload = {
    id: editId || "zyn-" + document.getElementById("pmCategory").value.substring(0, 3) + "-" + Math.floor(100 + Math.random() * 900),
    name: document.getElementById("pmName").value,
    category: document.getElementById("pmCategory").value,
    sku: document.getElementById("pmSku").value,
    tpi: document.getElementById("pmTpi").value,
    quality: document.getElementById("pmQuality").value,
    price: priceVal,
    mrp: mrpVal,
    discount: discountCalc,
    delivery: "Delivery: 2 - 3 Business Days*",
    badge: "Hospital Grade",
    rating: document.getElementById("pmRating").value || "4.8 ★ 1000",
    image: document.getElementById("pmImage").value,
    summary: document.getElementById("pmSummary").value,
    material: "Hospital Grade Fabric",
    sterilization: "Cleanroom Packaged",
    packaging: "Box Packaging",
    shelfLife: "3 Years",
    compliance: "ISO 13485 Certified"
  };

  if (editId) {
    const idx = adminState.products.findIndex((p) => p.id === editId);
    if (idx > -1) adminState.products[idx] = payload;
  } else {
    adminState.products.unshift(payload);
  }

  saveProductsStorage();
  closeProductModal();
  renderProductsTable();
  renderSidebarCounts();
  alert("Product saved to Zynex Care store catalogue!");
}

window.deleteProduct = function(id) {
  if (confirm("Are you sure you want to delete this product SKU?")) {
    adminState.products = adminState.products.filter((p) => p.id !== id);
    saveProductsStorage();
    renderProductsTable();
    renderSidebarCounts();
  }
};

window.resetDefaultData = function() {
  if (confirm("Reset inventory to default catalogue dataset?")) {
    adminState.products = DEFAULT_PRODUCTS;
    saveProductsStorage();
    renderProductsTable();
    renderSidebarCounts();
    alert("Inventory restored to default dataset.");
  }
};

window.exportOrdersCSV = function() {
  let csv = "Order ID,Date,Buyer Name,Contact,Items,Amount,Status\n";
  adminState.orders.forEach((o) => {
    csv += `"${o.id}","${o.date}","${o.buyer}","${o.contact}","${o.items}","${o.amount}","${o.status}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "zynex-care-b2b-orders.csv";
  a.click();
};
