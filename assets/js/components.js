// Shared navigation component
const NAV_HTML = `
<nav class="navbar">
  <div style="max-width:1280px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;height:64px;">
    <!-- Logo -->
    <a href="index.html" style="display:flex;align-items:center;gap:10px;text-decoration:none;">
      <div style="width:32px;height:32px;background:var(--color-brand);border-radius:4px;display:flex;align-items:center;justify-content:center;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A0E1A"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
      </div>
      <span style="font-family:var(--font-display);font-size:18px;font-weight:800;color:var(--color-text);">Byte<span style="color:var(--color-brand);">Hub</span></span>
    </a>

    <!-- Desktop Nav -->
    <div class="desktop-nav" style="display:flex;align-items:center;gap:32px;">
      <a href="index.html" class="nav-link">Home</a>
      <a href="products.html" class="nav-link">Products</a>
      <a href="product-detail.html" class="nav-link">Deals</a>
      <a href="contact.html" class="nav-link">About</a>
    </div>

    <!-- Actions -->
    <div style="display:flex;align-items:center;gap:12px;">
      <button class="theme-toggle-btn btn-ghost" onclick="toggleTheme()" style="padding:8px 10px;" title="Toggle theme">
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      </button>
      <a href="cart.html" style="position:relative;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:4px;border:1px solid var(--color-border);color:var(--color-text);text-decoration:none;transition:border-color 0.2s;" onmouseover="this.style.borderColor='var(--color-brand)'" onmouseout="this.style.borderColor='var(--color-border)'">
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        <span class="cart-count" style="display:none;">0</span>
      </a>
      <button class="mobile-toggle btn-ghost" onclick="toggleMobileMenu()" style="padding:8px 10px;">
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>
  </div>
</nav>

<!-- Mobile Menu -->
<div id="mobile-menu" class="mobile-menu">
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <span style="font-family:var(--font-display);font-size:18px;font-weight:800;">Byte<span style="color:var(--color-brand);">Hub</span></span>
    <button onclick="toggleMobileMenu()" class="btn-ghost" style="padding:8px 10px;">
      <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  </div>
  <hr class="divider">
  <a href="index.html" class="nav-link" style="font-size:24px;font-weight:700;" onclick="toggleMobileMenu()">Home</a>
  <a href="products.html" class="nav-link" style="font-size:24px;font-weight:700;" onclick="toggleMobileMenu()">Products</a>
  <a href="product-detail.html" class="nav-link" style="font-size:24px;font-weight:700;" onclick="toggleMobileMenu()">Deals</a>
  <a href="contact.html" class="nav-link" style="font-size:24px;font-weight:700;" onclick="toggleMobileMenu()">About</a>
  <a href="cart.html" class="btn-primary" style="margin-top:auto;justify-content:center;" onclick="toggleMobileMenu()">View Cart</a>
</div>
`;

const FOOTER_HTML = `
<footer>
  <div style="max-width:1280px;margin:0 auto;padding:56px 24px 32px;">
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:40px;margin-bottom:48px;">
      <div>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
          <div style="width:28px;height:28px;background:var(--color-brand);border-radius:4px;display:flex;align-items:center;justify-content:center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#0A0E1A"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <span style="font-family:var(--font-display);font-size:16px;font-weight:800;">Byte<span style="color:var(--color-brand);">Hub</span> <span style="font-weight:400;opacity:0.5;">MNL</span></span>
        </div>
        <p style="font-size:13px;color:var(--color-muted);line-height:1.7;max-width:220px;">Your local source for premium PC components. Built for Filipino gamers, creators & pros.</p>
        <div style="display:flex;gap:12px;margin-top:16px;">
          <a href="#" style="color:var(--color-muted);transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-muted)'">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="#" style="color:var(--color-muted);transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-muted)'">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="#" style="color:var(--color-muted);transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-muted)'">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.86 1.56V6.79a4.85 4.85 0 01-1.09-.1z"/></svg>
          </a>
        </div>
      </div>
      <div>
        <p style="font-family:var(--font-display);font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--color-muted);margin-bottom:16px;">Products</p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <a href="products.html" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">Graphics Cards</a>
          <a href="products.html" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">Processors (CPUs)</a>
          <a href="products.html" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">Storage & SSDs</a>
          <a href="products.html" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">Monitors</a>
          <a href="products.html" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">Memory (RAM)</a>
        </div>
      </div>
      <div>
        <p style="font-family:var(--font-display);font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--color-muted);margin-bottom:16px;">Company</p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <a href="contact.html" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">About ByteHub</a>
          <a href="contact.html" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">Contact Us</a>
          <a href="#" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">Warranty Policy</a>
          <a href="#" style="font-size:14px;color:var(--color-text);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--color-brand)'" onmouseout="this.style.color='var(--color-text)'">Build Guides</a>
        </div>
      </div>
      <div>
        <p style="font-family:var(--font-display);font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--color-muted);margin-bottom:16px;">Visit Us</p>
        <p style="font-size:13px;color:var(--color-muted);line-height:1.7;margin-bottom:12px;">Unit 3B, GreenBelt 5<br>Ayala Center, Makati City<br>Metro Manila, Philippines</p>
        <p style="font-size:13px;color:var(--color-muted);">Mon–Sat: 10AM – 8PM<br>Sun: 11AM – 6PM</p>
        <p style="font-size:13px;color:var(--color-brand);margin-top:8px;">+63 917 555 8HUB</p>
      </div>
    </div>
    <hr class="divider" style="margin-bottom:24px;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <p style="font-size:12px;color:var(--color-muted);">© 2025 ByteHub MNL. All rights reserved. Built for Filipino gamers 🇵🇭</p>
      <div style="display:flex;gap:20px;">
        <a href="#" style="font-size:12px;color:var(--color-muted);text-decoration:none;" onmouseover="this.style.color='var(--color-text)'" onmouseout="this.style.color='var(--color-muted)'">Privacy Policy</a>
        <a href="#" style="font-size:12px;color:var(--color-muted);text-decoration:none;" onmouseover="this.style.color='var(--color-text)'" onmouseout="this.style.color='var(--color-muted)'">Terms of Use</a>
      </div>
    </div>
  </div>
</footer>
`;

// Inject nav and footer into page
document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) navPlaceholder.outerHTML = NAV_HTML;
  if (footerPlaceholder) footerPlaceholder.outerHTML = FOOTER_HTML;
});
