/* ================= DATA PRODUK ================= */
/* Ganti "img" dengan URL foto produk asli untuk mengganti gambar katalog */
const products = [
  {
    id: 1,
    name: "Pashmina Viscose",
    category: "Pashmina",
    price: 150000,
    img: "images/pashmina-viscose.png",
  },
  {
    id: 2,
    name: "Hijab Segi Empat",
    category: "Hijab Segi Empat",
    price: 65000,
    img: "images/hijab-segiempat.jpg",
  },
  {
    id: 3,
    name: "Hijab Instan",
    category: "Hijab Instan",
    price: 50000,
    img: "images/hijab-instan.jpg",
  },
  {
    id: 4,
    name: "Abaya",
    category: "Abaya",
    price: 350000,
    img: "images/abaya.png",
  },
  {
    id: 5,
    name: "Gamis Premium",
    category: "Gamis",
    price: 500000,
    img: "images/gamis-premium.png",
  },
  {
    id: 6,
    name: "Tunik",
    category: "Tunik",
    price: 99000,
    img: "images/tunik.png",
  },
  {
    id: 7,
    name: "Inner Hijab",
    category: "Inner Hijab",
    price: 35000,
    img: "images/inner-hijab.png",
  },
  {
    id: 8,
    name: "Peniti & Bros",
    category: "Aksesoris",
    price: 25000,
    img: "images/peniti-bros.png",
  },
  {
    id: 9,
    name: "Rok Islami",
    category: "Rok Islami",
    price: 165000,
    img: "images/rok-islami.jpg",
  },
  {
    id: 10,
    name: "Scrunchie Satin",
    category: "Scrunchie",
    price: 20000,
    img: "images/scrunchie-satin.jpg",
  },
];

let cart = []; // { id, qty }
let activeCategory = "Semua";
let searchTerm = "";
let selectedPayMethod = "cash";

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

/* ================= RENDER PRODUK ================= */
function renderProducts(highlightId) {
  const grid = document.getElementById("productGrid");
  const term = searchTerm.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchCat =
      activeCategory === "Semua" || p.category === activeCategory;
    const matchSearch =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML =
      '<div class="no-result">Produk tidak ditemukan 🔍<br>Coba kata kunci lain ya!</div>';
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
    <div class="product-card ${
      p.id === highlightId ? "highlight" : ""
    }" id="product-${p.id}">
      <div class="product-img">
        <span class="product-cat-tag">${p.category}</span>
        <img src="${p.img}" alt="${p.name}">
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${formatRp(p.price)}</div>
        <button class="product-add" onclick="addToCart(${
          p.id
        })">+ Keranjang</button>
      </div>
    </div>
  `
    )
    .join("");
}

/* ================= KATEGORI (sidebar & chip) ================= */
function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".cat-link").forEach((el) => {
    el.classList.toggle("active", el.dataset.cat === cat);
  });
  document.querySelectorAll(".chip").forEach((el) => {
    el.classList.toggle("active", el.dataset.cat === cat);
  });
  renderProducts();
}

document.querySelectorAll(".cat-link").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    setCategory(el.dataset.cat);
    closeSidebarMobile();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
});
document.querySelectorAll(".chip").forEach((el) => {
  el.addEventListener("click", () => setCategory(el.dataset.cat));
});

/* ================= SEARCH ================= */
const searchInput = document.getElementById("searchInput");
function runSearch() {
  searchTerm = searchInput.value;
  setCategory("Semua");
  const term = searchTerm.trim().toLowerCase();
  const match = products.find(
    (p) => term && p.name.toLowerCase().includes(term)
  );
  renderProducts(match ? match.id : null);
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  if (match) {
    setTimeout(() => {
      const el = document.getElementById("product-" + match.id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 300);
  }
}
searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value;
  renderProducts();
});
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") runSearch();
});
document.getElementById("searchBtn").addEventListener("click", runSearch);

/* ================= HERO CAROUSEL ================= */
const heroTrack = document.getElementById("heroTrack");
const slides = document.querySelectorAll(".hero-slide");
const dotsWrap = document.getElementById("heroDots");
let heroIndex = 0;

slides.forEach((s, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dotsWrap.appendChild(dot);
  s.addEventListener("click", () => {
    const pid = parseInt(s.dataset.product);
    const p = products.find((x) => x.id === pid);
    activeCategory = "Semua";
    searchTerm = "";
    searchInput.value = "";
    renderProducts(pid);
    setCategory("Semua");
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const el = document.getElementById("product-" + pid);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 350);
  });
});

function updateHero() {
  heroTrack.style.transform = `translateX(-${heroIndex * 100}%)`;
  dotsWrap
    .querySelectorAll("span")
    .forEach((d, i) => d.classList.toggle("active", i === heroIndex));
}
document.getElementById("heroPrev").addEventListener("click", (e) => {
  e.stopPropagation();
  heroIndex = (heroIndex - 1 + slides.length) % slides.length;
  updateHero();
});
document.getElementById("heroNext").addEventListener("click", (e) => {
  e.stopPropagation();
  heroIndex = (heroIndex + 1) % slides.length;
  updateHero();
});

/* ================= CART ================= */
function addToCart(id) {
  const item = cart.find((c) => c.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  renderCart();
  showToast("Produk ditambahkan ke keranjang 🛍️");
  openCart();
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  renderCart();
}

function resetCart() {
  cart = [];
  renderCart();
  showToast("Keranjang telah direset");
}

function cartTotalValue() {
  return cart.reduce((sum, c) => {
    const p = products.find((x) => x.id === c.id);
    return sum + (p ? p.price * c.qty : 0);
  }, 0);
}

function renderCart() {
  const wrap = document.getElementById("cartItems");
  const badge = document.getElementById("cartBadge");
  const totalCount = cart.reduce((s, c) => s + c.qty, 0);
  badge.textContent = totalCount;

  if (cart.length === 0) {
    wrap.innerHTML =
      '<div class="cart-empty">Keranjang masih kosong.<br>Yuk pilih produk favoritmu! 🩷</div>';
  } else {
    wrap.innerHTML = cart
      .map((c) => {
        const p = products.find((x) => x.id === c.id);
        return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.name}">
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">${formatRp(p.price)}</div>
            <div class="qty-control">
              <button onclick="changeQty(${p.id},-1)">−</button>
              <span>${c.qty}</span>
              <button onclick="changeQty(${p.id},1)">+</button>
            </div>
            <div class="cart-item-remove" onclick="removeFromCart(${
              p.id
            })">Hapus</div>
          </div>
        </div>
      `;
      })
      .join("");
  }
  document.getElementById("cartTotal").textContent = formatRp(cartTotalValue());
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("drawerOverlay").style.display = "block";
}
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("drawerOverlay").style.display = "none";
}
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("drawerOverlay").addEventListener("click", closeCart);
document.getElementById("resetCartBtn").addEventListener("click", resetCart);

/* ================= CHECKOUT MODAL ================= */
let orderSelection = {}; // id -> boolean checked

function openCheckout() {
  if (cart.length === 0) {
    showToast("Keranjang kosong. Tambahkan produk dahulu ya!");
    return;
  }
  orderSelection = {};
  cart.forEach((c) => (orderSelection[c.id] = true));
  renderOrderList();
  document.getElementById("checkoutModal").classList.add("open");
  closeCart();
}

function renderOrderList() {
  const wrap = document.getElementById("orderList");
  wrap.innerHTML = cart
    .map((c) => {
      const p = products.find((x) => x.id === c.id);
      const checked = orderSelection[c.id] ? "checked" : "";
      return `
      <div class="order-row">
        <input type="checkbox" ${checked} onchange="toggleOrderItem(${
        p.id
      }, this.checked)">
        <span class="name">${p.name} x${c.qty}</span>
        <span>${formatRp(p.price * c.qty)}</span>
      </div>
    `;
    })
    .join("");
  updateOrderTotal();
}

function toggleOrderItem(id, checked) {
  orderSelection[id] = checked;
  updateOrderTotal();
}

function updateOrderTotal() {
  const total = cart.reduce((sum, c) => {
    if (!orderSelection[c.id]) return sum;
    const p = products.find((x) => x.id === c.id);
    return sum + p.price * c.qty;
  }, 0);
  document.getElementById("orderTotal").textContent = formatRp(total);
  return total;
}

document.getElementById("checkoutBtn").addEventListener("click", openCheckout);

/* ================= LANJUTKAN PEMBAYARAN -> PILIH METODE ================= */
let pendingOrderItems = []; // snapshot item yang dipesan saat validasi lolos
let pendingCustomer = {};

document.getElementById("proceedPayBtn").addEventListener("click", () => {
  const name = document.getElementById("custName").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const anySelected = Object.values(orderSelection).some((v) => v);

  if (!name || !address || !phone) {
    showToast("Lengkapi semua data pemesan terlebih dahulu");
    return;
  }
  if (!anySelected) {
    showToast("Pilih minimal satu produk untuk dipesan");
    return;
  }

  pendingCustomer = { name, address, phone };
  pendingOrderItems = cart
    .filter((c) => orderSelection[c.id])
    .map((c) => {
      const p = products.find((x) => x.id === c.id);
      return {
        name: p.name,
        qty: c.qty,
        price: p.price,
        subtotal: p.price * c.qty,
      };
    });

  const total = updateOrderTotal();
  document.getElementById("pmTotal").textContent = formatRp(total);
  document.getElementById("checkoutModal").classList.remove("open");
  document.getElementById("paymentMethodModal").classList.add("open");
});

/* Klik salah satu metode pembayaran -> buat invoice */
document.querySelectorAll("#payMethods .pay-method").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedPayMethod = btn.dataset.method;
    document.getElementById("paymentMethodModal").classList.remove("open");
    createOrder(selectedPayMethod);
  });
});

/* ================= RIWAYAT PESANAN (DAFTAR PEMESANAN) ================= */
let orderHistory = []; // { invoiceNo, date, customer, items, total, method }
let invoiceCounter = 1;

function createOrder(method) {
  const total = pendingOrderItems.reduce((s, i) => s + i.subtotal, 0);
  const invoiceNo = "INV-" + String(invoiceCounter).padStart(4, "0");
  invoiceCounter++;

  const order = {
    invoiceNo,
    date: new Date(),
    customer: { ...pendingCustomer },
    items: [...pendingOrderItems],
    total,
    method,
  };
  orderHistory.unshift(order);

  // Kurangi/hapus produk yang sudah dipesan dari keranjang
  cart = cart.filter((c) => !orderSelection[c.id]);
  renderCart();

  renderInvoice(order);
  document.getElementById("invoiceModal").classList.add("open");
  showToast("Pesanan berhasil dibuat 🎉");
}

function formatDate(d) {
  return (
    d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }) +
    " " +
    d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
  );
}

function methodLabel(method) {
  if (method === "cash") return "COD / Cash";
  if (method === "qris") return "QRIS";
  if (method === "dana") return "DANA";
  return method;
}

function renderInvoice(order) {
  const wrap = document.getElementById("invoiceContent");

  const itemsRows = order.items
    .map(
      (i) => `
    <tr>
      <td>${i.name}</td>
      <td class="num">${i.qty}</td>
      <td class="num">${formatRp(i.price)}</td>
      <td class="num">${formatRp(i.subtotal)}</td>
    </tr>
  `
    )
    .join("");

  let payBox = "";
  if (order.method === "cash") {
    payBox = `
      <div class="invoice-pay">
        <div style="font-size:2rem;">💵</div>
        <div style="font-weight:700; color:var(--brown-600); margin-top:4px;">Bayar Tunai di Tempat</div>
        <div style="font-size:.8rem; color:var(--text-soft); margin-top:6px;">
          COD atau ambil langsung di toko kami:<br>Jln. Rancaekek, Bandung
        </div>
      </div>`;
  } else if (order.method === "qris") {
    const qrData = encodeURIComponent(
      `MRhijab-by-maharani-QRIS-${order.invoiceNo}-Total-${order.total}`
    );
    payBox = `
      <div class="invoice-pay">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${qrData}" width="180" height="180" alt="QRIS Code">
        <div style="font-size:.75rem; color:var(--text-soft);">Scan QR di atas untuk membayar</div>
      </div>`;
  } else if (order.method === "dana") {
    payBox = `
      <div class="invoice-pay">
        <div style="font-size:1.8rem;">💙</div>
        <div style="font-weight:700; color:var(--brown-600); margin-top:4px;">DANA a.n. MRhijab by maharani</div>
        <div class="acc-number">12345678902</div>
        <button class="copy-btn" onclick="copyDana()">Salin Nomor</button>
      </div>`;
  }

  wrap.innerHTML = `
    <div class="invoice-box" id="printableInvoice">
      <div class="invoice-head">
        <div class="inv-brand">MRhijab by maharani</div>
        <div class="inv-no">Invoice: ${order.invoiceNo}</div>
        <div class="inv-no">${formatDate(order.date)}</div>
      </div>
      <div class="invoice-meta">
        <div><b>Nama:</b> ${order.customer.name}</div>
        <div><b>No. HP:</b> ${order.customer.phone}</div>
        <div><b>Alamat:</b> ${order.customer.address}</div>
        <div><b>Metode Pembayaran:</b> ${methodLabel(order.method)}</div>
      </div>
      <table class="invoice-table">
        <thead>
          <tr><th>Produk</th><th class="num">Qty</th><th class="num">Harga</th><th class="num">Subtotal</th></tr>
        </thead>
        <tbody>${itemsRows}</tbody>
      </table>
      <div class="invoice-total-row"><span>Total</span><span>${formatRp(
        order.total
      )}</span></div>
      ${payBox}
      <div class="invoice-foot">Terima kasih telah berbelanja di MRhijab by maharani 🩷</div>
    </div>
  `;
}

function copyDana() {
  navigator.clipboard
    .writeText("12345678902")
    .then(() => showToast("Nomor DANA disalin!"));
}

/* ================= CETAK INVOICE ================= */
function printInvoiceHTML(innerHtml) {
  const win = window.open("", "_blank", "width=480,height=700");
  win.document.write(`
    <html>
    <head>
      <title>Cetak Invoice</title>
      <style>
        body{ font-family:'Quicksand',sans-serif; padding:20px; color:#4A3226; }
        .invoice-box{ border:1.5px dashed #D4AC88; border-radius:16px; padding:20px; }
        .invoice-head{ text-align:center; margin-bottom:14px; padding-bottom:14px; border-bottom:2px solid #F1E0D0; }
        .invoice-head .inv-brand{ font-size:1.2rem; font-weight:700; color:#6B4630; }
        .invoice-head .inv-no{ font-size:.85rem; color:#8A7264; margin-top:4px; }
        .invoice-meta{ font-size:.85rem; margin-bottom:14px; }
        .invoice-meta div{ margin-bottom:3px; }
        .invoice-table{ width:100%; border-collapse:collapse; font-size:.85rem; margin-bottom:12px; }
        .invoice-table th{ text-align:left; border-bottom:1.5px solid #E7CBB4; padding:6px 4px; }
        .invoice-table td{ padding:6px 4px; border-bottom:1px solid #F1E0D0; }
        .invoice-table .num{ text-align:right; }
        .invoice-total-row{ display:flex; justify-content:space-between; font-weight:700; font-size:1.05rem; padding-top:8px; border-top:2px solid #F1E0D0; margin-bottom:12px; }
        .invoice-pay{ background:#F1E0D0; border-radius:14px; padding:14px; text-align:center; }
        .invoice-pay img{ margin:0 auto 10px; }
        .acc-number{ font-size:1.1rem; font-weight:700; margin:6px 0; }
        .copy-btn{ display:none; }
        .invoice-foot{ text-align:center; font-size:.78rem; color:#8A7264; margin-top:14px; }
      </style>
    </head>
    <body>${innerHtml}</body>
    </html>
  `);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
  }, 300);
}

document.getElementById("printInvoiceBtn").addEventListener("click", () => {
  const el = document.getElementById("printableInvoice");
  if (el) printInvoiceHTML(el.outerHTML);
});

/* ================= RIWAYAT / DAFTAR PEMESANAN ================= */
function openOrderHistory() {
  const wrap = document.getElementById("orderHistoryList");
  if (orderHistory.length === 0) {
    wrap.innerHTML =
      '<div class="history-empty">Belum ada pesanan yang dibuat.</div>';
  } else {
    wrap.innerHTML = orderHistory
      .map(
        (o, idx) => `
      <div class="history-item">
        <div class="h-top"><span>${o.invoiceNo}</span><span>${methodLabel(
          o.method
        )}</span></div>
        <div class="h-meta">${o.customer.name} • ${formatDate(o.date)}</div>
        <div class="h-total">${formatRp(o.total)}</div>
        <button class="h-print" onclick="reprintOrder(${idx})">🖨️ Cetak Invoice</button>
      </div>
    `
      )
      .join("");
  }
  document.getElementById("orderHistoryModal").classList.add("open");
}

function reprintOrder(idx) {
  const order = orderHistory[idx];
  renderInvoice(order);
  document.getElementById("orderHistoryModal").classList.remove("open");
  document.getElementById("invoiceModal").classList.add("open");
}

document.getElementById("orderHistoryNav").addEventListener("click", (e) => {
  e.preventDefault();
  openOrderHistory();
  closeSidebarMobile();
});

/* ================= MODAL CLOSE ================= */
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).classList.remove("open");
  });
});
document.querySelectorAll(".modal-overlay").forEach((ov) => {
  ov.addEventListener("click", (e) => {
    if (e.target === ov) ov.classList.remove("open");
  });
});

/* ================= TOAST ================= */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ================= SIDEBAR MOBILE ================= */
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
function openSidebarMobile() {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("show");
}
function closeSidebarMobile() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("show");
}
document
  .getElementById("hamburgerBtn")
  .addEventListener("click", openSidebarMobile);
document
  .getElementById("sidebarClose")
  .addEventListener("click", closeSidebarMobile);
sidebarOverlay.addEventListener("click", closeSidebarMobile);

/* ================= INIT ================= */
renderProducts();
renderCart();
updateHero();
