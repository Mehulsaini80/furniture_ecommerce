/**
 * main.js
 * Homepage logic: navigation, featured products, animations, cart
 */

// ─── Cart State ───────────────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('luxe_cart') || '[]');

function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    const product = getProductById(productId);
    if (product) cart.push({ id: productId, qty, name: product.name, price: product.price });
  }
  saveCart();
  showToast(`Added to cart!`);
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

// ─── Toast Notification ───────────────────────────────────────────────────────
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>✓</span> ${message}`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast--show'));
  setTimeout(() => {
    toast.classList.remove('toast--show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function initNavbar() {
  const nav = document.querySelector('.navbar');
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('navbar--scrolled', window.scrollY > 50);
  });

  burger?.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      burger?.classList.remove('open');
      navLinks?.classList.remove('open');
    });
  });
}

// ─── Hero Parallax ────────────────────────────────────────────────────────────
function initHeroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    hero.style.setProperty('--parallax-y', `${y * 0.4}px`);
  });
}

// ─── Render Featured Products ─────────────────────────────────────────────────
function renderFeaturedProducts() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const featured = getFeaturedProducts();
  grid.innerHTML = featured.map(p => createProductCard(p)).join('');
  initCardAnimations();
}

// ─── Render All Products (shop page) ─────────────────────────────────────────
function renderAllProducts(list = products) {
  const grid = document.getElementById('shop-grid');
  if (!grid) return;
  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results"><p>No products found.</p></div>`;
    return;
  }
  grid.innerHTML = list.map(p => createProductCard(p)).join('');
  initCardAnimations();
}

// ─── Product Card HTML ────────────────────────────────────────────────────────
function createProductCard(product) {
  const stars = renderStars(product.rating);
  const badge = product.badge
    ? `<span class="card__badge card__badge--${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</span>`
    : '';
  const originalPrice = product.originalPrice
    ? `<span class="card__original-price">$${product.originalPrice.toLocaleString()}</span>`
    : '';
  const discount = product.originalPrice
    ? `<span class="card__discount">-${Math.round((1 - product.price / product.originalPrice) * 100)}%</span>`
    : '';

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="card__image-wrap">
        ${badge}
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy" class="card__img" />
        <div class="card__overlay">
          <a href="product.html?id=${product.id}" class="card__view-btn">View Product</a>
          <button class="card__cart-btn" onclick="addToCart(${product.id})" aria-label="Add to cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
        </div>
      </div>
      <div class="card__body">
        <p class="card__category">${product.category}</p>
        <h3 class="card__name"><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="card__desc">${product.shortDescription}</p>
        <div class="card__rating">${stars} <span class="card__review-count">(${product.reviewCount})</span></div>
        <div class="card__pricing">
          <span class="card__price">$${product.price.toLocaleString()}</span>
          ${originalPrice}
          ${discount}
        </div>
      </div>
    </div>`;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) stars += `<svg class="star star--full" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`;
    else if (i === full && half) stars += `<svg class="star star--half" viewBox="0 0 24 24"><defs><linearGradient id="hg"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="url(#hg)"/></svg>`;
    else stars += `<svg class="star star--empty" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`;
  }
  return `<div class="stars">${stars}</div><span class="rating-number">${rating}</span>`;
}

// ─── Card Intersection Animations ────────────────────────────────────────────
function initCardAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('card--visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.product-card').forEach(card => {
    card.classList.add('card--hidden');
    observer.observe(card);
  });
}

// ─── Shop Filters ─────────────────────────────────────────────────────────────
function initShopFilters() {
  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const sortFilter = document.getElementById('sort-filter');
  const countEl = document.getElementById('product-count');

  function applyFilters() {
    let list = [...products];
    if (searchInput?.value) list = searchProducts(searchInput.value);
    if (categoryFilter?.value && categoryFilter.value !== 'all') {
      list = list.filter(p => p.category === categoryFilter.value);
    }
    if (sortFilter?.value) list = sortProducts(list, sortFilter.value);
    if (countEl) countEl.textContent = `${list.length} products`;
    renderAllProducts(list);
  }

  searchInput?.addEventListener('input', debounce(applyFilters, 300));
  categoryFilter?.addEventListener('change', applyFilters);
  sortFilter?.addEventListener('change', applyFilters);
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

// ─── Category Cards ───────────────────────────────────────────────────────────
function initCategoryCards() {
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      window.location.href = `shop.html?category=${cat}`;
    });
  });
}

// ─── Scroll Animations ─────────────────────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate--in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ─── Number Counter Animation ─────────────────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
    }, 16);
  });
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroParallax();
  updateCartBadge();
  renderFeaturedProducts();
  renderAllProducts();
  initShopFilters();
  initCategoryCards();
  initScrollAnimations();

  // URL param: pre-select category on shop page
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('category');
  if (catParam) {
    const catFilter = document.getElementById('category-filter');
    if (catFilter) { catFilter.value = catParam; catFilter.dispatchEvent(new Event('change')); }
  }

  // Stats counter
  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { animateCounters(); obs.disconnect(); }
    }, { threshold: 0.5 });
    obs.observe(statsSection);
  }
});
