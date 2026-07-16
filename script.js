/* =========================================================
   ShopWave — script.js
   Vanilla JS: products, filters, cart (localStorage), UI
   ========================================================= */
// ---------- Product data ----------
const PRODUCTS = [
  { id: 1,  name: "AuroraSound Pro",       category: "Electronics", price: 249, emoji: "🎧", rating: 4.8, badge: "Bestseller" },
  { id: 2,  name: "Nimbus Smartwatch",     category: "Electronics", price: 189, emoji: "⌚", rating: 4.6 },
  { id: 3,  name: "Pulse Wireless Buds",   category: "Electronics", price:  89, emoji: "🎵", rating: 4.5, badge: "New" },
  { id: 4,  name: "LumenBook Laptop",      category: "Electronics", price: 1299, emoji: "💻", rating: 4.9 },
  { id: 5,  name: "Urban Runner Sneakers", category: "Fashion",     price: 119, emoji: "👟", rating: 4.4 },
  { id: 6,  name: "Classic Denim Jacket",  category: "Fashion",     price:  79, emoji: "🧥", rating: 4.3 },
  { id: 7,  name: "Aviator Sunglasses",    category: "Fashion",     price:  59, emoji: "🕶", rating: 4.2 },
  { id: 8,  name: "Silk Weekend Bag",      category: "Fashion",     price: 149, emoji: "👜", rating: 4.6, badge: "Hot" },
  { id: 9,  name: "Ceramic Coffee Set",    category: "Home",        price:  45, emoji: "☕", rating: 4.7 },
  { id: 10, name: "Nordic Table Lamp",     category: "Home",        price:  69, emoji: "💡", rating: 4.5 },
  { id: 11, name: "Aroma Diffuser",        category: "Home",        price:  39, emoji: "🌿", rating: 4.4 },
  { id: 12, name: "Plush Throw Blanket",   category: "Home",        price:  55, emoji: "🛋", rating: 4.6 },
  { id: 13, name: "Trail Yoga Mat",        category: "Sports",      price:  35, emoji: "🧘", rating: 4.5 },
  { id: 14, name: "Peak Water Bottle",     category: "Sports",      price:  25, emoji: "🧴", rating: 4.7, badge: "Eco" },
  { id: 15, name: "Carbon Dumbbells",      category: "Sports",      price: 129, emoji: "🏋", rating: 4.6 },
  { id: 16, name: "Alpine Backpack",       category: "Sports",      price:  89, emoji: "🎒", rating: 4.8 },
];
const CATEGORIES = [
  { name: "Electronics", icon: "📱", desc: "Gadgets & gear" },
  { name: "Fashion",     icon: "👕", desc: "Style essentials" },
  { name: "Home",        icon: "🏠", desc: "Comfort & decor" },
  { name: "Sports",      icon: "⚽", desc: "Active lifestyle" },
];
// ---------- State ----------
const state = {
  search: "",
  category: "all",
  sort: "default",
  cart: loadCart(),
};
// ---------- Helpers ----------
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const fmt = (n) => `$${n.toFixed(2)}`;
function loadCart() {
  try { return JSON.parse(localStorage.getItem("shopwave_cart")) || []; }
  catch { return []; }
}
function saveCart() {
  localStorage.setItem("shopwave_cart", JSON.stringify(state.cart));
}
// ---------- Toasts ----------
function toast(message, type = "info") {
  const wrap = $("#toasts");
  const el = document.createElement("div");
  el.className = `toast toast--${type}`;
  el.textContent = message;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(20px)";
    setTimeout(() => el.remove(), 250);
  }, 2200);
}
// ---------- Theme ----------
function initTheme() {
  const saved = localStorage.getItem("shopwave_theme");
  const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefers ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("shopwave_theme", next);
  });
}
// ---------- Render: Categories ----------
function renderCategories() {
  const grid = $("#categoriesGrid");
  grid.innerHTML = CATEGORIES.map(c => `
    <button class="category reveal" role="listitem" data-category="${c.name}">
      <div class="category__icon">${c.icon}</div>
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
    </button>
  `).join("");
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".category");
    if (!btn) return;
    state.category = btn.dataset.category;
    $("#categoryFilter").value = state.category;
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
  // Populate category filter select
  const sel = $("#categoryFilter");
  CATEGORIES.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.name; opt.textContent = c.name;
    sel.appendChild(opt);
  });
  observeReveals();
}
// ---------- Render: Products ----------
function getFilteredProducts() {
  let list = [...PRODUCTS];
  if (state.category !== "all") list = list.filter(p => p.category === state.category);
  if (state.search) {
    const q = state.search.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  switch (state.sort) {
    case "price-asc":  list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "name-asc":   list.sort((a, b) => a.name.localeCompare(b.name)); break;
  }
  return list;
}
function renderProducts() {
  const grid = $("#productsGrid");
  const list = getFilteredProducts();
  $("#noResults").hidden = list.length !== 0;
  grid.innerHTML = list.map(p => `
    <article class="product reveal" data-id="${p.id}">
      <div class="product__media" aria-hidden="true">
        ${p.badge ? `<span class="product__badge">${p.badge}</span>` : ""}
        <span>${p.emoji}</span>
      </div>
      <div class="product__body">
        <span class="product__cat">${p.category}</span>
        <h3 class="product__name">${p.name}</h3>
        <div class="product__rating">★ ${p.rating.toFixed(1)}</div>
        <div class="product__foot">
          <span class="product__price">${fmt(p.price)}</span>
          <button class="btn btn--primary btn--sm" data-add="${p.id}">Add</button>
        </div>
      </div>
    </article>
  `).join("");
  observeReveals();
}
// ---------- Cart ----------
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const item = state.cart.find(i => i.id === id);
  if (item) item.qty += 1;
  else state.cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
  saveCart();
  renderCart();
  toast(`${product.name} added to cart`, "success");
}
function updateQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}
function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
  toast("Item removed", "error");
}
function cartTotal() {
  return state.cart.reduce((s, i) => s + i.price * i.qty, 0);
}
function cartCount() {
  return state.cart.reduce((s, i) => s + i.qty, 0);
}
function renderCart() {
  $("#cartCount").textContent = cartCount();
  const wrap = $("#cartItems");
  if (state.cart.length === 0) {
    wrap.innerHTML = `<div class="cart-empty">
      <p style="font-size:48px;margin:0">🛒</p>
      <p>Your cart is empty.</p>
    </div>`;
  } else {
    wrap.innerHTML = state.cart.map(i => `
      <div class="cart-item">
        <div class="cart-item__img">${i.emoji}</div>
        <div>
          <p class="cart-item__name">${i.name}</p>
          <div class="cart-item__meta">
            <div class="qty">
              <button aria-label="Decrease" data-dec="${i.id}">−</button>
              <span>${i.qty}</span>
              <button aria-label="Increase" data-inc="${i.id}">+</button>
            </div>
            <button class="cart-item__remove" data-remove="${i.id}">Remove</button>
          </div>
        </div>
        <span class="cart-item__price">${fmt(i.price * i.qty)}</span>
      </div>
    `).join("");
  }
  $("#cartTotal").textContent = fmt(cartTotal());
}
// ---------- Drawer ----------
function openCart() { $("#cartDrawer").classList.add("open"); $("#cartDrawer").setAttribute("aria-hidden", "false"); }
function closeCart() { $("#cartDrawer").classList.remove("open"); $("#cartDrawer").setAttribute("aria-hidden", "true"); }
// ---------- Contact form validation ----------
function initContactForm() {
  const form = $("#contactForm");
  const showError = (id, msg) => {
    const err = form.querySelector(`.error[data-for="${id}"]`);
    const field = form.querySelector(`#${id}`).closest(".field");
    if (msg) { err.textContent = msg; field.classList.add("invalid"); }
    else { err.textContent = ""; field.classList.remove("invalid"); }
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cName").value.trim();
    const email = $("#cEmail").value.trim();
    const msg = $("#cMessage").value.trim();
    let ok = true;
    if (name.length < 2) { showError("cName", "Please enter your name."); ok = false; } else showError("cName", "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError("cEmail", "Enter a valid email."); ok = false; } else showError("cEmail", "");
    if (msg.length < 10) { showError("cMessage", "Message must be at least 10 characters."); ok = false; } else showError("cMessage", "");
    if (ok) {
      form.reset();
      toast("Message sent — we'll get back to you!", "success");
    }
  });
}
// ---------- Reveal on scroll ----------
let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  $$(".reveal:not(.visible)").forEach(el => revealObserver.observe(el));
}
// ---------- Nav / scroll effects ----------
function initHeader() {
  const header = $("#header");
  const backToTop = $("#backToTop");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
    backToTop.classList.toggle("visible", window.scrollY > 400);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const menu = $("#menuToggle"), nav = $("#nav");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.matches(".nav__link")) nav.classList.remove("open");
  });
  // Active link on scroll
  const links = $$(".nav__link");
  const sections = links.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));
}
// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  initTheme();
  initHeader();
  renderCategories();
  renderProducts();
  renderCart();
  initContactForm();
  observeReveals();
  // Toolbar events
  let searchTimer;
  $("#searchInput").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.search = e.target.value; renderProducts(); }, 120);
  });
  $("#categoryFilter").addEventListener("change", (e) => { state.category = e.target.value; renderProducts(); });
  $("#sortFilter").addEventListener("change", (e) => { state.sort = e.target.value; renderProducts(); });
  // Product grid delegation (add to cart)
  $("#productsGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (btn) addToCart(Number(btn.dataset.add));
  });
  // Cart drawer
  $("#cartBtn").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#cartBackdrop").addEventListener("click", closeCart);
  $("#cartItems").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    const rem = e.target.closest("[data-remove]");
    if (inc) updateQty(Number(inc.dataset.inc), +1);
    else if (dec) updateQty(Number(dec.dataset.dec), -1);
    else if (rem) removeFromCart(Number(rem.dataset.remove));
  });
  $("#checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return toast("Your cart is empty.", "error");
    state.cart = []; saveCart(); renderCart(); closeCart();
    toast("Order placed! Thank you 🎉", "success");
  });
  // Hide loader
  window.addEventListener("load", () => {
    setTimeout(() => $("#loader").classList.add("hidden"), 300);
  });
});
