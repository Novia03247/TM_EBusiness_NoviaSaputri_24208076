const STORAGE_KEY = "ekantin_sekolah_cart_v1";

function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateNavbarBadge();
}

function updateNavbarBadge() {
  const badge = document.getElementById("nav-cart-count");
  if (!badge) return;
  const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;
}

function showToast(message) {
  const toast = document.getElementById("toast-notification");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function addToCart(menuId, qty = 1) {
  const product = MENU_ITEMS.find((m) => m.id === menuId);
  if (!product || !product.available) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === menuId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty });
  }
  saveCart(cart);
  showToast(`"${product.name}" (${qty}x) ditambahkan ke keranjang.`);
}

function renderMenuCard(item) {
  return `
    <article class="menu-card">
      <div class="menu-thumb">
        <span class="category-tag">${item.category}</span>
        <span class="stock-tag ${item.available ? "" : "soldout"}">
          ${item.available ? "Tersedia" : "Habis"}
        </span>
        ${getMenuIllustration(item, 82)}
      </div>
      <div class="menu-body">
        <h2 class="menu-title">${item.name}</h2>
        <p class="menu-desc">${item.description}</p>
        <div class="menu-price">${formatRupiah(item.price)}</div>
        <div class="card-actions">
          <a href="detail.html?id=${item.id}" class="btn-secondary">Detail</a>
          <button
            type="button"
            class="btn-primary"
            ${item.available ? "" : "disabled"}
            onclick="addToCart(${item.id}, 1)"
          >
            ${item.available ? "+ Pesan" : "Habis"}
          </button>
        </div>
      </div>
    </article>
  `;
}

/* ================= 1. LOGIKA HALAMAN KATALOG (index.html) ================= */
function initCatalogPage() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const searchInput = document.getElementById("search-input");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const emptyState = document.getElementById("empty-state");
  let activeCategory = "Semua";

  function renderFilteredMenu() {
    const keyword = searchInput.value.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchCategory = activeCategory === "Semua" || item.category === activeCategory;
      const matchKeyword =
        item.name.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword);
      return matchCategory && matchKeyword;
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
    } else {
      emptyState.classList.add("hidden");
      grid.innerHTML = filtered.map(renderMenuCard).join("");
    }
  }

  searchInput.addEventListener("input", renderFilteredMenu);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderFilteredMenu();
    });
  });

  renderFilteredMenu();
}

/* ================= 2. LOGIKA HALAMAN DETAIL (detail.html) ================= */
function initDetailPage() {
  const detailContainer = document.getElementById("detail-container");
  if (!detailContainer) return;

  const params = new URLSearchParams(window.location.search);
  const idParam = parseInt(params.get("id"), 10);
  const item = MENU_ITEMS.find((m) => m.id === idParam) || MENU_ITEMS[0];
  let selectedQty = 1;

  detailContainer.innerHTML = `
    <div class="detail-visual">
      ${getMenuIllustration(item, 150)}
    </div>
    <div class="detail-info">
      <div class="detail-meta">
        <span class="pill">${item.category}</span>
        <span class="pill">${item.available ? "Stok Tersedia" : "Stok Habis"}</span>
        <span class="pill">Estimasi: ${item.prepTime}</span>
      </div>
      <h1>${item.name}</h1>
      <div class="detail-price">${formatRupiah(item.price)}</div>
      <p>${item.description}</p>
      <div class="detail-specs">
        <p><strong>Ukuran Porsi:</strong> ${item.portion}</p>
        <p><strong>Komposisi Bahan:</strong> ${item.ingredients}</p>
      </div>
      <div>
        <div class="qty-control" aria-label="Pengatur Jumlah">
          <button type="button" id="qty-minus">-</button>
          <span id="qty-value">1</span>
          <button type="button" id="qty-plus">+</button>
        </div>
        <button
          type="button"
          id="detail-add-btn"
          class="btn-primary"
          ${item.available ? "" : "disabled"}
        >
          ${item.available ? "Masukkan ke Keranjang" : "Menu Sedang Habis"}
        </button>
      </div>
    </div>
  `;

  const qtyValueEl = document.getElementById("qty-value");
  document.getElementById("qty-minus").addEventListener("click", () => {
    if (selectedQty > 1) {
      selectedQty--;
      qtyValueEl.textContent = selectedQty;
    }
  });
  document.getElementById("qty-plus").addEventListener("click", () => {
    if (selectedQty < 20) {
      selectedQty++;
      qtyValueEl.textContent = selectedQty;
    }
  });
  document.getElementById("detail-add-btn").addEventListener("click", () => {
    addToCart(item.id, selectedQty);
  });

  const relatedGrid = document.getElementById("related-grid");
  if (relatedGrid) {
    const others = MENU_ITEMS.filter((m) => m.id !== item.id).slice(0, 4);
    relatedGrid.innerHTML = others.map(renderMenuCard).join("");
  }
}

/* ================= 3. LOGIKA HALAMAN PEMESANAN (order.html) ================= */
function initOrderPage() {
  const cartContainer = document.getElementById("cart-items-container");
  const form = document.getElementById("preorder-form");
  if (!cartContainer || !form) return;

  const totalItemsEl = document.getElementById("summary-total-items");
  const totalPriceEl = document.getElementById("summary-total-price");
  const alertBox = document.getElementById("form-alert");
  const receiptBox = document.getElementById("receipt-box");
  const receiptDetails = document.getElementById("receipt-details");

  function renderCart() {
    const cart = getCart();
    if (cart.length === 0) {
      cartContainer.innerHTML = `
        <p class="empty-state">
          Keranjang masih kosong. Silakan pilih menu terlebih dahulu di
          <a href="index.html">Katalog Menu</a>.
        </p>
      `;
      totalItemsEl.textContent = "0 porsi";
      totalPriceEl.textContent = "Rp 0";
      return;
    }

    let totalQty = 0;
    let totalCost = 0;

    cartContainer.innerHTML = cart
      .map((item) => {
        const subtotal = item.price * item.qty;
        totalQty += item.qty;
        totalCost += subtotal;
        return `
          <div class="cart-item">
            <div class="cart-item-info">
              <h3>${item.name}</h3>
              <p>${formatRupiah(item.price)} x ${item.qty} = <strong>${formatRupiah(subtotal)}</strong></p>
            </div>
            <div class="cart-item-actions">
              <button type="button" class="mini-btn" data-action="dec" data-id="${item.id}">-</button>
              <span>${item.qty}</span>
              <button type="button" class="mini-btn" data-action="inc" data-id="${item.id}">+</button>
              <button type="button" class="btn-text-danger" data-action="del" data-id="${item.id}">Hapus</button>
            </div>
          </div>
        `;
      })
      .join("");

    totalItemsEl.textContent = `${totalQty} porsi`;
    totalPriceEl.textContent = formatRupiah(totalCost);
  }

  cartContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = parseInt(btn.dataset.id, 10);
    const action = btn.dataset.action;
    let cart = getCart();
    const target = cart.find((c) => c.id === id);
    if (!target) return;

    if (action === "inc") target.qty += 1;
    if (action === "dec") {
      target.qty -= 1;
      if (target.qty <= 0) cart = cart.filter((c) => c.id !== id);
    }
    if (action === "del") {
      cart = cart.filter((c) => c.id !== id);
    }

    saveCart(cart);
    renderCart();
  });

  document.getElementById("clear-cart-btn").addEventListener("click", () => {
    saveCart([]);
    renderCart();
  });

  function setFieldError(inputEl, errorElId, message) {
    const errEl = document.getElementById(errorElId);
    if (message) {
      inputEl.classList.add("invalid");
      errEl.textContent = message;
    } else {
      inputEl.classList.remove("invalid");
      errEl.textContent = "";
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alertBox.classList.add("hidden");

    const cart = getCart();
    const nameInput = document.getElementById("customer-name");
    const roleInput = document.getElementById("customer-role");
    const sessionInput = document.getElementById("pickup-session");
    const paymentInput = document.getElementById("payment-method");
    const notesInput = document.getElementById("order-notes");

    let isValid = true;

    if (nameInput.value.trim().length < 3) {
      setFieldError(nameInput, "err-name", "Nama pemesan wajib diisi minimal 3 karakter.");
      isValid = false;
    } else {
      setFieldError(nameInput, "err-name", "");
    }

    if (!roleInput.value) {
      setFieldError(roleInput, "err-role", "Silakan pilih peran atau kelas simulasi.");
      isValid = false;
    } else {
      setFieldError(roleInput, "err-role", "");
    }

    if (!sessionInput.value) {
      setFieldError(sessionInput, "err-session", "Silakan pilih sesi pengambilan pesanan.");
      isValid = false;
    } else {
      setFieldError(sessionInput, "err-session", "");
    }

    if (cart.length === 0) {
      alertBox.className = "alert error";
      alertBox.textContent = "Gagal memproses pesanan: keranjang belanja masih kosong. Pilih minimal 1 menu.";
      alertBox.classList.remove("hidden");
      return;
    }

    if (!isValid) {
      alertBox.className = "alert error";
      alertBox.textContent = "Mohon periksa kembali kolom formulir yang ditandai merah.";
      alertBox.classList.remove("hidden");
      return;
    }

    // Jika valid, buat bukti konfirmasi pesanan simulasi
    const queueCode = "KTN-" + Math.floor(100 + Math.random() * 900);
    const totalCost = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsListHtml = cart
      .map((i) => `<li>${i.name} (${i.qty}x) — ${formatRupiah(i.price * i.qty)}</li>`)
      .join("");

    receiptDetails.innerHTML = `
      <p><strong>Kode Antrean Simulasi:</strong> ${queueCode}</p>
      <p><strong>Nama Pemesan:</strong> ${nameInput.value.trim()} (${roleInput.value})</p>
      <p><strong>Sesi Pengambilan:</strong> ${sessionInput.value}</p>
      <p><strong>Metode Pembayaran:</strong> ${paymentInput.value}</p>
      <p><strong>Catatan:</strong> ${notesInput.value.trim() || "-"}</p>
      <div>
        <strong>Rincian Menu:</strong>
        <ul style="margin-left: 1.25rem; margin-top: 0.25rem;">${itemsListHtml}</ul>
      </div>
      <p><strong>Total Pembayaran:</strong> ${formatRupiah(totalCost)}</p>
    `;

    receiptBox.classList.remove("hidden");
    alertBox.className = "alert success";
    alertBox.textContent = `Berhasil! Pesanan pre-order Anda tercatat dengan kode antrean ${queueCode}.`;
    alertBox.classList.remove("hidden");

    saveCart([]);
    renderCart();
    form.reset();
    receiptBox.scrollIntoView({ behavior: "smooth" });
  });

  renderCart();
}

document.addEventListener("DOMContentLoaded", () => {
  updateNavbarBadge();
  initCatalogPage();
  initDetailPage();
  initOrderPage();
});