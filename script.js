/* =========================================================
   DATA KATALOG
   Edit/tambah/hapus produk cukup melalui array ini.
   Foto disimpan di folder assets/images/.
   ========================================================= */
const products = [
  { id: 1, name: "Mathilda Chocolate Cake", category: "chocolate", price: 35000, image: "matilda.jpeg", description: "Cake cokelat berlapis dengan tekstur lembut dan rasa cokelat yang kaya." },
  { id: 2, name: "Whole Mathilda Chocolate Cake", category: "chocolate", price: 300000, image: "matilda whole.jpeg", description: "Mathilda ukuran whole cake diameter 20 cm. Garnish buah dan ucapan menyesuaikan ketentuan." },
  { id: 3, name: "Mathilda 2 Slice", category: "chocolate", price: 76000, image: "matilda 2 slice.jpeg", description: "Dua potong Mathilda chocolate cake, termasuk ucapan." },
  { id: 4, name: "Mathilda 3 Slice", category: "chocolate", price: 122000, image: "matilda 3 slice  .jpeg", description: "Tiga potong Mathilda chocolate cake, termasuk ucapan." },
  { id: 5, name: "Mathilda 4 Slice", category: "chocolate", price: 162000, image: "/matilda 4 slice + ucapan.jpeg", description: "Empat potong Mathilda chocolate cake, termasuk ucapan." },
  { id: 6, name: "Mathilda Chocolate Cake Bento", category: "chocolate", price: 80000, image: "matilda bento.jpeg", description: "Mathilda bento diameter 10 cm. Pilihan garnish dan ucapan mengikuti ketentuan." },
  { id: 7, name: "Tiramisu Cheese", category: "dessert", price: 49000, image: "tiramisu cheese.jpeg", description: "Dessert lembut dan creamy dengan perpaduan savoiardi, kopi, dan taburan cokelat." },
  { id: 8, name: "Tiramisu Cheese Diameter 12", category: "dessert", price: 130000, image: "tiramisu cheese dm 12.jpeg", description: "Tiramisu cheese whole diameter 12 cm. Pemesanan minimal H-2." },
  { id: 9, name: "Tiramisu Cheese Diameter 15", category: "dessert", price: 205000, image: "tiramisu cheese dm 15 .jpeg", description: "Tiramisu cheese whole diameter 15 cm. Pemesanan minimal H-2." },
  { id: 10, name: "Tiramisu Cheese Diameter 20", category: "dessert", price: 400000, image: "tiramisu cheese dm 20.jpeg", description: "Tiramisu cheese whole diameter 20 cm. Pemesanan minimal H-2." },
  { id: 11, name: "Burnt Cheese Cake", category: "cheese", price: 42000, image: "burnt cheese cake.jpeg", description: "Cheese cake bertekstur lembut dan creamy dengan bagian luar sedikit gosong dan harum." },
  { id: 12, name: "Burnt Cheese Cake Bento Original", category: "cheese", price: 57000, image: "burnt cheese cake bento.jpeg", description: "Burnt cheese cake bento diameter 10 cm, varian original." },
  { id: 15, name: "Burnt Cheese Cake Bento Lotus Biscoff", category: "cheese", price: 63000, image: "burnt cheese cake bento lotus biscoff.jpeg", description: "Burnt cheese cake bento diameter 10 cm dengan varian Lotus Biscoff." },
  { id: 16, name: "Burnt Cheese Cake Bento Spesial Request", category: "cheese", price: 65000, image: "burnt cheese cake bento spesial req.jpeg", description: "Bento spesial request. Detail topping dan tulisan dikonfirmasi saat pemesanan." },
  { id: 17, name: "Burnt Cheese Cake 2 Slice", category: "cheese", price: 85000, image: "burnt cheese cake 2 slice + ucapan.jpeg", description: "Dua potong burnt cheese cake, dapat request varian topping." },
  { id: 18, name: "Burnt Cheese Cake 3 Slice", category: "cheese", price: 130000, image: "burnt cheese cake  3 slice spesial req.jpeg", description: "Tiga potong burnt cheese cake." },
  { id: 19, name: "Burnt Cheese Cake 4 Slice", category: "cheese", price: 170000, image: "burnt cheese cake 4 slice req ucapan.jpeg", description: "Empat potong burnt cheese cake." },
  { id: 20, name: "2 Bento Burnt Cheese Cake", category: "bundle", price: 130000, image: "mix bento burnt cheese cake.jpeg", description: "Paket dua burnt cheese cake bento. Maksimal ucapan mengikuti ketentuan." },
  { id: 21, name: "Mix Bento Burnt Cheese & Mathilda", category: "bundle", price: 150000, image: "mix bento burnt cheese cake dan matilda.jpeg", description: "Paket mix dua bento: burnt cheese cake dan Mathilda." },
  { id: 22, name: "2 Bento Mathilda", category: "bundle", price: 165000, image: "2 bento matilda.jpeg", description: "Paket dua Mathilda chocolate cake bento." },
  { id: 23, name: "4 in 1 Mix Bento · 3 Cheese, 1 Mathilda", category: "bundle", price: 285000, image: "4 in 1 mix bento 3 cheese cake 1 matilda.jpeg", description: "Paket empat bento: tiga cheese cake dan satu Mathilda." },
  { id: 24, name: "4 in 1 Mix Bento · 2 Mathilda, 2 Cheese", category: "bundle", price: 298000, image: "4 in 1 mix bento 2 cheese cake 2 matilda.jpeg", description: "Paket empat bento: dua Mathilda dan dua cheese cake." }
];

const whatsappNumber = "6285654208954";

const rupiah = (value) => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(value);

const productGrid = document.querySelector("#product-grid");

const CART_STORAGE_KEY = "huniee-cart-v1";
let cart = loadCart();

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function renderProducts(filter = "all") {
  const visibleProducts = filter === "all"
    ? products
    : products.filter(product => product.category === filter);

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="assets/images/${product.image.replace(/^\//, "")}" alt="${product.name}" loading="lazy">
        <span class="product-category">${categoryLabel(product.category)}</span>
      </div>
      <div class="product-info">
        <div class="product-title-row">
          <h3>${product.name}</h3>
          <span class="product-price">${rupiah(product.price)}</span>
        </div>
        <p>${product.description}</p>
        <div class="product-actions">
          <button class="product-order add-to-cart" type="button" data-add-to-cart="${product.id}">
            <span>+ Tambah ke keranjang</span><span>＋</span>
          </button>
          <button class="product-direct-order" type="button" data-direct-order="${product.id}">Pesan langsung <span>↗</span></button>
        </div>
      </div>
    </article>
  `).join("");
}

function categoryLabel(category) {
  const labels = {
    chocolate: "Chocolate",
    cheese: "Cheese cake",
    dessert: "Dessert",
    bundle: "Paket & mix"
  };
  return labels[category] || "Menu Huniee";
}


renderProducts();

// KERANJANG: mendukung tambah produk, ubah jumlah, hapus, dan checkout bersamaan.
const cartOverlay = document.querySelector("#cart-overlay");
const cartItems = document.querySelector("#cart-items");
const cartSummary = document.querySelector("#cart-summary");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const cartTrigger = document.querySelector("#cart-trigger");
const orderDate = document.querySelector("#order-date");
const checkoutContext = document.querySelector("#checkout-context");
let checkoutItems = null; // null = checkout keranjang; array = checkout langsung, tanpa mengubah keranjang.

// Tanggal pemesanan tidak boleh dipilih sebelum hari ini.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
orderDate.min = localToday;

function getCartDetails() {
  return cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    return product ? { ...product, quantity: item.quantity, subtotal: product.price * item.quantity } : null;
  }).filter(Boolean);
}

function updateCart() {
  const items = getCartDetails();
  const selectedItems = checkoutItems || items;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = totalQuantity;
  cartCount.classList.toggle("has-items", totalQuantity > 0);
  cartSummary.hidden = selectedItems.length === 0;
  cartTotal.textContent = rupiah(totalPrice);
  if (checkoutContext) renderCheckoutContext();

  if (!items.length) {
    cartItems.innerHTML = `<div class="cart-empty"><span>♡</span><strong>Keranjangmu masih kosong</strong><p>Pesan langsung dari kartu produk, atau tambahkan beberapa menu ke keranjang.</p><button type="button" class="button button-dark" id="continue-shopping">Lihat Produk <span>↗</span></button></div>`;
    return;
  }

  cartItems.innerHTML = items.map(item => `
    <article class="cart-item">
      <img src="assets/images/${item.image.replace(/^\//, "")}" alt="${item.name}">
      <div class="cart-item-info">
        <h3>${item.name}</h3><p>${rupiah(item.price)}</p>
        <div class="cart-item-actions">
          <div class="quantity-control" aria-label="Jumlah ${item.name}">
            <button type="button" data-quantity="minus" data-id="${item.id}" aria-label="Kurangi jumlah">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="plus" data-id="${item.id}" aria-label="Tambah jumlah">+</button>
          </div>
          <button type="button" class="remove-item" data-remove="${item.id}">Hapus</button>
        </div>
      </div>
      <strong class="cart-item-subtotal">${rupiah(item.subtotal)}</strong>
    </article>
  `).join("");
}

function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
  updateCart();
  const button = productGrid.querySelector(`[data-add-to-cart="${productId}"]`);
  if (button) {
    const original = button.innerHTML;
    button.innerHTML = "<span>✓ Ditambahkan</span><span>♡</span>";
    button.classList.add("is-added");
    window.setTimeout(() => {
      if (button.isConnected) {
        button.innerHTML = original;
        button.classList.remove("is-added");
      }
    }, 1000);
  }
}

function openCart() {
  updateCart();
  if (!checkoutItems) renderCheckoutContext();
  cartOverlay.classList.toggle("direct-checkout", Boolean(checkoutItems));
  cartOverlay.classList.add("open");
  cartOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-is-open");
  document.querySelector("#cart-close").focus();
}

function closeCart() {
  cartOverlay.classList.remove("open");
  cartOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-is-open");
}

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-to-cart]");
  const directButton = event.target.closest("[data-direct-order]");
  if (addButton) addToCart(Number(addButton.dataset.addToCart));
  if (directButton) startDirectCheckout(Number(directButton.dataset.directOrder));
});

function startDirectCheckout(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  // Checkout langsung menggunakan salinan item terpisah; isi keranjang tidak disentuh.
  checkoutItems = [{ ...product, quantity: 1, subtotal: product.price }];
  renderCheckoutContext();
  openCart();
  document.querySelector("#customer-name").focus({ preventScroll: true });
}

function renderCheckoutContext() {
  const items = checkoutItems || getCartDetails();
  const source = checkoutItems ? "Pesan langsung · 1 produk" : "Checkout keranjang";
  checkoutContext.innerHTML = `<strong>${source}</strong><span>${items.map(item => `${item.name} × ${item.quantity}`).join("; ")}</span>`;
}
cartTrigger.addEventListener("click", () => { checkoutItems = null; renderCheckoutContext(); openCart(); });
document.querySelector("#cart-close").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) closeCart();
  if (event.target.closest("#continue-shopping")) {
    closeCart();
    document.querySelector("#produk").scrollIntoView({ behavior: "smooth" });
  }
});

cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    const id = Number(quantityButton.dataset.id);
    const item = cart.find(entry => entry.id === id);
    if (!item) return;
    item.quantity += quantityButton.dataset.quantity === "plus" ? 1 : -1;
    if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  }
  if (removeButton) cart = cart.filter(entry => entry.id !== Number(removeButton.dataset.remove));
  saveCart();
  updateCart();
  if (!checkoutItems) renderCheckoutContext();
});

document.querySelector("#checkout-form").addEventListener("submit", event => {
  event.preventDefault();
  const items = checkoutItems || getCartDetails();
  if (!items.length) return;
  const customerName = document.querySelector("#customer-name").value.trim();
  const customerPhone = document.querySelector("#customer-phone").value.trim();
  const dateValue = orderDate.value;
  const dateFormatted = new Date(`${dateValue}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const note = document.querySelector("#order-note").value.trim();
  const method = document.querySelector("#order-method").value;
  const address = document.querySelector("#delivery-address").value.trim();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const orderLines = items.map((item, index) => `${index + 1}. ${item.name}\n   ${item.quantity} x ${rupiah(item.price)} = ${rupiah(item.price * item.quantity)}`).join("\n");
  const message = [
    "Halo Huniee Cake & Dessert! Saya ingin melakukan pemesanan:",
    "", `Nama: ${customerName}`, `WhatsApp pelanggan: ${customerPhone}`,
    `Tanggal pengambilan/pengiriman: ${dateFormatted}`, `Metode: ${method}`,
    method === "Pengiriman" ? `Alamat: ${address || "Akan dikonfirmasi"}` : "",
    "", "DAFTAR PESANAN:", orderLines,
    "", `TOTAL SEMENTARA: ${rupiah(total)}`,
    note ? `\nCatatan: ${note}` : "",
    "", "Mohon konfirmasi ketersediaan produk, total akhir, dan detail pemesanan. Terima kasih!"
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

const orderMethod = document.querySelector("#order-method");
const deliveryAddressWrap = document.querySelector("#delivery-address-wrap");
const deliveryAddress = document.querySelector("#delivery-address");
orderMethod.addEventListener("change", () => {
  const delivery = orderMethod.value === "Pengiriman";
  deliveryAddressWrap.hidden = !delivery;
  deliveryAddress.required = delivery;
});


updateCart();

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-button.active")?.classList.remove("active");
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

// Menu hamburger untuk layar kecil.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Filter galeri foto/video dan popup media.
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const galleryVideo = document.querySelector("#gallery-video");
const videoPlaceholderMessage = document.querySelector("#video-placeholder-message");
const galleryGrid = document.querySelector("#gallery-grid");

document.querySelectorAll(".gallery-filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".gallery-filter.active")?.classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.galleryFilter;
    galleryGrid.querySelectorAll(".gallery-item").forEach(item => {
      item.hidden = filter !== "all" && item.dataset.galleryType !== filter;
    });
  });
});

galleryGrid.addEventListener("click", event => {
  const item = event.target.closest(".gallery-item");
  if (!item) return;
  lightboxImage.hidden = true;
  galleryVideo.hidden = true;
  videoPlaceholderMessage.hidden = true;
  galleryVideo.pause();
  galleryVideo.removeAttribute("src");
  galleryVideo.load();

  if (item.dataset.galleryType === "video") {
    const source = item.dataset.videoSrc;
    galleryVideo.hidden = false;
    galleryVideo.onerror = () => {
      galleryVideo.hidden = true;
      videoPlaceholderMessage.hidden = false;
      videoPlaceholderMessage.innerHTML = `<strong>${item.dataset.videoTitle}</strong><p>Video dokumentasi belum tersedia. Tambahkan file video asli ke <code>assets/videos/</code> dengan nama <code>${source.split("/").pop()}</code>, atau ubah <code>data-video-src</code> pada kartu galeri di <code>index.html</code>.</p>`;
    };
    galleryVideo.src = source;
    galleryVideo.load();
    galleryVideo.play().catch(() => {});
  } else {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector("img").alt;
    lightboxImage.hidden = false;
  }
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-is-open");
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  galleryVideo.pause();
  galleryVideo.removeAttribute("src");
  galleryVideo.load();
  document.body.classList.remove("cart-is-open");
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
// Animasi elemen saat masuk viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Tombol kembali ke atas.
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelector("#year").textContent = new Date().getFullYear();
