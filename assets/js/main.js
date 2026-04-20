// ─── ByteHub MNL — Main JS ───────────────────────────────────────────────────

// ── Cart State ────────────────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('bytehub-cart') || '[]');

function saveCart() {
  localStorage.setItem('bytehub-cart', JSON.stringify(cart));
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const counts = document.querySelectorAll('.cart-count');
  counts.forEach(el => {
    el.textContent = getCartCount();
    el.style.display = getCartCount() > 0 ? 'flex' : 'none';
  });
}

function addToCart(id, name, price, img) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, img, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${name} added to cart`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

// ── Toast Notification ────────────────────────────────────────────────────────
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position:fixed;bottom:24px;right:24px;z-index:9999;
      background:var(--color-brand);color:#0A0E1A;
      font-family:var(--font-display);font-size:13px;font-weight:600;
      padding:12px 20px;border-radius:6px;
      transform:translateY(80px);opacity:0;
      transition:all 0.3s ease;
      display:flex;align-items:center;gap:8px;
    `;
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> ${msg}`;
  toast.style.transform = 'translateY(0)';
  toast.style.opacity = '1';
  setTimeout(() => {
    toast.style.transform = 'translateY(80px)';
    toast.style.opacity = '0';
  }, 2500);
}

// ── Dark / Light Mode Toggle ──────────────────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem('bytehub-theme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
    updateThemeIcon(true);
  }
}

function toggleTheme() {
  const isLight = document.body.classList.toggle('light-mode');
  localStorage.setItem('bytehub-theme', isLight ? 'light' : 'dark');
  updateThemeIcon(isLight);
}

function updateThemeIcon(isLight) {
  const btns = document.querySelectorAll('.theme-toggle-btn');
  btns.forEach(btn => {
    btn.innerHTML = isLight
      ? `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  });
}

// ── Mobile Menu ───────────────────────────────────────────────────────────────
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (!menu) return;
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

// ── Scroll Animations ─────────────────────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        entry.target.classList.remove('opacity-0');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-animate]').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

// ── Cart Page Render ──────────────────────────────────────────────────────────
function renderCart() {
  const container = document.getElementById('cart-items');
  const summaryEl = document.getElementById('cart-summary');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:80px 24px;">
        <div style="font-size:64px;margin-bottom:16px;">🛒</div>
        <p style="font-family:var(--font-display);font-size:20px;font-weight:700;margin-bottom:8px;">Your cart is empty</p>
        <p style="color:var(--color-muted);margin-bottom:24px;">Add some gear to get started.</p>
        <a href="products.html" class="btn-primary">Browse products</a>
      </div>`;
    if (summaryEl) summaryEl.innerHTML = '';
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;
    return `
    <div class="product-card" style="display:flex;align-items:center;gap:16px;padding:16px;margin-bottom:12px;" data-id="${item.id}">
      <img src="${item.img}" alt="${item.name}" style="width:80px;height:80px;object-fit:contain;background:var(--color-surface-3);border-radius:6px;padding:8px;flex-shrink:0;">
      <div style="flex:1;min-width:0;">
        <p style="font-family:var(--font-display);font-weight:700;font-size:15px;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.name}</p>
        <p class="price" style="font-size:16px;">₱${item.price.toLocaleString()}</p>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
        <button class="qty-btn" onclick="updateQty('${item.id}',-1)">−</button>
        <span style="font-family:var(--font-display);font-weight:700;min-width:24px;text-align:center;">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty('${item.id}',1)">+</button>
      </div>
      <div style="text-align:right;flex-shrink:0;min-width:100px;">
        <p style="font-family:var(--font-display);font-weight:700;color:var(--color-brand);">₱${itemTotal.toLocaleString()}</p>
        <button onclick="removeFromCart('${item.id}')" style="font-size:11px;color:var(--color-muted);background:none;border:none;cursor:pointer;margin-top:4px;font-family:var(--font-body);" onmouseover="this.style.color='#FF4C4C'" onmouseout="this.style.color='var(--color-muted)'">Remove</button>
      </div>
    </div>`;
  }).join('');

  const shipping = subtotal > 5000 ? 0 : 299;
  const total = subtotal + shipping;

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div style="background:var(--color-surface-2);border:1px solid var(--color-border);border-radius:8px;padding:24px;">
        <h3 style="font-family:var(--font-display);font-size:18px;font-weight:700;margin-bottom:20px;">Order Summary</h3>
        <div style="display:flex;justify-content:space-between;margin-bottom:10px;font-size:14px;">
          <span style="color:var(--color-muted);">Subtotal</span>
          <span style="font-weight:500;">₱${subtotal.toLocaleString()}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:10px;font-size:14px;">
          <span style="color:var(--color-muted);">Shipping</span>
          <span style="font-weight:500;color:${shipping === 0 ? 'var(--color-brand)' : 'inherit'};">${shipping === 0 ? 'FREE' : '₱299'}</span>
        </div>
        ${shipping === 0 ? '<p style="font-size:11px;color:var(--color-brand);margin-bottom:10px;">✓ Free delivery on orders above ₱5,000</p>' : `<p style="font-size:11px;color:var(--color-muted);margin-bottom:10px;">Free delivery on orders above ₱5,000</p>`}
        <hr style="border:none;border-top:1px solid var(--color-border);margin:16px 0;">
        <div style="display:flex;justify-content:space-between;margin-bottom:20px;">
          <span style="font-family:var(--font-display);font-weight:700;">Total</span>
          <span style="font-family:var(--font-display);font-weight:700;font-size:20px;color:var(--color-brand);">₱${total.toLocaleString()}</span>
        </div>
        <button class="btn-primary" style="width:100%;justify-content:center;" onclick="showToast('Checkout coming soon!')">
          Proceed to Checkout
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
        <input type="text" class="input" placeholder="Enter promo code" style="margin-top:12px;">
      </div>`;
  }
}

// ── Product Filter (products page) ────────────────────────────────────────────
function filterProducts(category) {
  document.querySelectorAll('[data-category]').forEach(card => {
    const cat = card.getAttribute('data-category');
    card.style.display = (category === 'all' || cat === category) ? 'block' : 'none';
  });
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === category);
  });
}

// ── Navbar active state ───────────────────────────────────────────────────────
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === path) link.classList.add('active');
  });
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCartUI();
  initScrollAnimations();
  setActiveNav();
  renderCart();
});
