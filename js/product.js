/**
 * product.js
 * Dynamic product page renderer + 360° rotation feature
 */

// ─── State ────────────────────────────────────────────────────────────────────
let currentProduct = null;
let currentImageIndex = 0;
let selectedColorIndex = 0;
let quantity = 1;

// ─── 360° Rotation State ───────────────────────────────────────────────────────
const rotateState = {
  isDragging: false,
  startX: 0,
  currentIndex: 0,
  totalFrames: 0,
  sensitivity: 8, // px per frame
  velocity: 0,
  lastX: 0,
  animFrame: null,
  isLoaded: false,
};

// ─── Init Product Page ─────────────────────────────────────────────────────────
function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    showProductError('No product specified.');
    return;
  }

  const product = getProductById(id);
  if (!product) {
    showProductError('Product not found.');
    return;
  }

  currentProduct = product;
  renderProductPage(product);
  initRotateViewer(product);
  initQuantityControls();
  initColorSelector();
  initAddToCart();
  renderRelatedProducts(product);
  updateCartBadge();
  initNavbar();
}

// ─── Render Product Details ────────────────────────────────────────────────────
function renderProductPage(product) {
  document.title = `${product.name} — Luxe Furniture`;

  // Breadcrumb
  const bc = document.getElementById('breadcrumb-name');
  if (bc) bc.textContent = product.name;

  // Title & meta
  setEl('product-title', product.name);
  setEl('product-category', product.category.charAt(0).toUpperCase() + product.category.slice(1));
  setEl('product-price', `$${product.price.toLocaleString()}`);
  setEl('product-description', product.description);

  // Original price + discount
  const origEl = document.getElementById('product-original-price');
  const discEl = document.getElementById('product-discount');
  if (product.originalPrice) {
    if (origEl) { origEl.textContent = `$${product.originalPrice.toLocaleString()}`; origEl.style.display = 'inline'; }
    if (discEl) { discEl.textContent = `-${Math.round((1 - product.price / product.originalPrice) * 100)}%`; discEl.style.display = 'inline-flex'; }
  }

  // Rating
  const ratingEl = document.getElementById('product-rating');
  if (ratingEl) ratingEl.innerHTML = renderStars(product.rating);
  setEl('product-review-count', `${product.reviewCount} reviews`);
  setEl('product-rating-number', product.rating);

  // Specs
  setEl('spec-material', product.material);
  setEl('spec-width', product.dimensions.width);
  setEl('spec-depth', product.dimensions.depth);
  setEl('spec-height', product.dimensions.height);

  // Badge
  if (product.badge) {
    const badgeEl = document.getElementById('product-badge');
    if (badgeEl) {
      badgeEl.textContent = product.badge;
      badgeEl.className = `product-badge product-badge--${product.badge.toLowerCase().replace(' ', '-')}`;
      badgeEl.style.display = 'inline-flex';
    }
  }

  // Colors
  renderColorOptions(product);

  // Thumbnails
  renderThumbnails(product);
}

function setEl(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ─── Color Selector ────────────────────────────────────────────────────────────
function renderColorOptions(product) {
  const container = document.getElementById('color-options');
  if (!container) return;
  container.innerHTML = product.colors.map((color, i) => `
    <button class="color-swatch ${i === 0 ? 'active' : ''}"
      style="background:${color}"
      title="${product.colorNames[i]}"
      data-index="${i}"
      aria-label="${product.colorNames[i]}">
    </button>
  `).join('');

  const nameEl = document.getElementById('selected-color-name');
  if (nameEl) nameEl.textContent = product.colorNames[0];

  container.querySelectorAll('.color-swatch').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.color-swatch').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedColorIndex = parseInt(btn.dataset.index);
      if (nameEl) nameEl.textContent = product.colorNames[selectedColorIndex];
    });
  });
}

// ─── Thumbnails ────────────────────────────────────────────────────────────────
function renderThumbnails(product) {
  const strip = document.getElementById('thumbnail-strip');
  if (!strip) return;
  strip.innerHTML = product.images.map((img, i) => `
    <button class="thumb ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="View image ${i + 1}">
      <img src="${img}" alt="${product.name} view ${i + 1}" loading="lazy" />
    </button>
  `).join('');

  strip.querySelectorAll('.thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      setRotateFrame(idx);
      strip.querySelectorAll('.thumb').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

function updateActiveThumbnail(index) {
  document.querySelectorAll('.thumb').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });
}

// ─── 360° Rotate Viewer ────────────────────────────────────────────────────────
function initRotateViewer(product) {
  const viewer = document.getElementById('rotate-viewer');
  const canvas = document.getElementById('rotate-canvas');
  const hint = document.getElementById('rotate-hint');
  const loadingEl = document.getElementById('rotate-loading');

  if (!viewer || !canvas) return;

  rotateState.totalFrames = product.images.length;
  rotateState.currentIndex = 0;

  const images = [];
  let loadedCount = 0;

  // Pre-load all frames
  product.images.forEach((src, i) => {
    const img = new Image();
    img.onload = () => {
      loadedCount++;
      if (loadingEl) {
        const pct = Math.round((loadedCount / product.images.length) * 100);
        loadingEl.querySelector('.loading-text').textContent = `Loading... ${pct}%`;
        loadingEl.querySelector('.loading-bar-fill').style.width = `${pct}%`;
      }
      if (loadedCount === product.images.length) {
        rotateState.isLoaded = true;
        if (loadingEl) loadingEl.style.display = 'none';
        drawFrame(0);
        setTimeout(() => { if (hint) hint.classList.add('hint--visible'); }, 500);
        setTimeout(() => { if (hint) hint.classList.remove('hint--visible'); }, 3000);
      }
    };
    img.src = src;
    images.push(img);
  });

  function drawFrame(index) {
    const ctx = canvas.getContext('2d');
    const img = images[index];
    if (!img || !img.complete) return;
    canvas.width = canvas.offsetWidth || 600;
    canvas.height = canvas.offsetHeight || 500;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Fit image in canvas
    const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width - img.width * scale) / 2;
    const y = (canvas.height - img.height * scale) / 2;
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    updateActiveThumbnail(index);
  }

  window.setRotateFrame = function(index) {
    rotateState.currentIndex = ((index % rotateState.totalFrames) + rotateState.totalFrames) % rotateState.totalFrames;
    drawFrame(rotateState.currentIndex);
  };

  // Mouse events
  viewer.addEventListener('mousedown', e => {
    if (!rotateState.isLoaded) return;
    rotateState.isDragging = true;
    rotateState.startX = e.clientX;
    rotateState.lastX = e.clientX;
    rotateState.velocity = 0;
    viewer.style.cursor = 'grabbing';
    if (hint) hint.classList.remove('hint--visible');
    cancelAnimationFrame(rotateState.animFrame);
  });

  window.addEventListener('mousemove', e => {
    if (!rotateState.isDragging) return;
    const dx = e.clientX - rotateState.lastX;
    rotateState.velocity = dx;
    rotateState.lastX = e.clientX;
    const totalDx = e.clientX - rotateState.startX;
    const frameShift = Math.round(totalDx / rotateState.sensitivity);
    if (frameShift !== 0) {
      setRotateFrame(rotateState.currentIndex - frameShift);
      rotateState.startX = e.clientX;
    }
  });

  window.addEventListener('mouseup', () => {
    if (!rotateState.isDragging) return;
    rotateState.isDragging = false;
    viewer.style.cursor = 'grab';
    // Momentum
    let vel = rotateState.velocity;
    function momentum() {
      if (Math.abs(vel) < 0.5) return;
      vel *= 0.92;
      setRotateFrame(rotateState.currentIndex - Math.sign(vel));
      rotateState.animFrame = requestAnimationFrame(momentum);
    }
    momentum();
  });

  // Touch events
  viewer.addEventListener('touchstart', e => {
    if (!rotateState.isLoaded) return;
    rotateState.isDragging = true;
    rotateState.startX = e.touches[0].clientX;
    rotateState.lastX = e.touches[0].clientX;
    cancelAnimationFrame(rotateState.animFrame);
  }, { passive: true });

  viewer.addEventListener('touchmove', e => {
    if (!rotateState.isDragging) return;
    const dx = e.touches[0].clientX - rotateState.lastX;
    rotateState.lastX = e.touches[0].clientX;
    const totalDx = e.touches[0].clientX - rotateState.startX;
    const frameShift = Math.round(totalDx / rotateState.sensitivity);
    if (frameShift !== 0) {
      setRotateFrame(rotateState.currentIndex - frameShift);
      rotateState.startX = e.touches[0].clientX;
    }
  }, { passive: true });

  viewer.addEventListener('touchend', () => { rotateState.isDragging = false; });

  // Arrow buttons
  document.getElementById('rotate-prev')?.addEventListener('click', () => setRotateFrame(rotateState.currentIndex - 1));
  document.getElementById('rotate-next')?.addEventListener('click', () => setRotateFrame(rotateState.currentIndex + 1));

  // Resize redraw
  window.addEventListener('resize', () => drawFrame(rotateState.currentIndex));

  // Auto-spin on load
  let autoIdx = 0;
  const autoSpin = setInterval(() => {
    if (rotateState.isLoaded) {
      clearInterval(autoSpin);
      let spin = 0;
      function doSpin() {
        if (spin++ < rotateState.totalFrames) {
          setRotateFrame(rotateState.currentIndex + 1);
          setTimeout(doSpin, 80);
        }
      }
      setTimeout(doSpin, 1000);
    }
  }, 100);
}

// ─── Quantity Controls ─────────────────────────────────────────────────────────
function initQuantityControls() {
  const qtyDisplay = document.getElementById('qty-display');
  document.getElementById('qty-minus')?.addEventListener('click', () => {
    if (quantity > 1) { quantity--; if (qtyDisplay) qtyDisplay.textContent = quantity; }
  });
  document.getElementById('qty-plus')?.addEventListener('click', () => {
    quantity++;
    if (qtyDisplay) qtyDisplay.textContent = quantity;
  });
}

// ─── Add to Cart & Buy Now ─────────────────────────────────────────────────────
function initAddToCart() {
  document.getElementById('add-to-cart-btn')?.addEventListener('click', () => {
    if (!currentProduct) return;
    addToCart(currentProduct.id, quantity);
  });

  document.getElementById('buy-now-btn')?.addEventListener('click', () => {
    if (!currentProduct) return;
    addToCart(currentProduct.id, quantity);
    showToast('Redirecting to checkout...');
    setTimeout(() => showToast('Checkout coming soon!'), 1500);
  });
}

// ─── Related Products ──────────────────────────────────────────────────────────
function renderRelatedProducts(product) {
  const grid = document.getElementById('related-grid');
  if (!grid) return;
  const related = products
    .filter(p => p.id !== product.id && (p.category === product.category || p.featured))
    .slice(0, 4);
  grid.innerHTML = related.map(p => createProductCard(p)).join('');
  initCardAnimations();
}

// ─── Error State ───────────────────────────────────────────────────────────────
function showProductError(msg) {
  document.getElementById('product-page')?.insertAdjacentHTML('afterbegin', `
    <div style="text-align:center;padding:6rem 2rem">
      <h2 style="font-size:1.5rem;margin-bottom:1rem">${msg}</h2>
      <a href="shop.html" class="btn btn--primary">Browse Products</a>
    </div>
  `);
}

// ─── Stars (reused) ─────────────────────────────────────────────────────────
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) stars += `<svg class="star star--full" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`;
    else if (i === full && half) stars += `<svg class="star star--half" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="currentColor" opacity="0.5"/></svg>`;
    else stars += `<svg class="star star--empty" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`;
  }
  return `<div class="stars">${stars}</div>`;
}

// ─── DOM Ready ────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', initProductPage);
