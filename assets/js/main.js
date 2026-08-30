/**
 * Thaiinfratech — Main JS
 * Shared utilities: Mobile Menu, Notifications, Cart Count, Navbar active link
 */

// ============================
// Mobile Menu
// ============================
function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const menu   = document.getElementById('mobile-menu');
  const bars   = document.getElementById('hamburger-icon');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('hidden');
    bars.innerHTML = isOpen
      ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`
      : `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
  });
}

// ============================
// Toast Notifications
// ============================
function showToast(message, type = 'info', duration = 3000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const icon = type === 'success' ? '✔' : type === 'error' ? '✖' : 'ℹ';
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'success' : type === 'error' ? 'error' : ''}`;
  toast.innerHTML = `<span style="font-size:16px;">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

// ============================
// Cart Count (Snipcart)
// ============================
function updateCartCount() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  document.addEventListener('snipcart.ready', () => {
    Snipcart.events.on('item.added',   () => refreshCartBadge());
    Snipcart.events.on('item.removed', () => refreshCartBadge());
    Snipcart.events.on('cart.opened',  () => refreshCartBadge());
    refreshCartBadge();
  });
}
function refreshCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  try {
    const count = Snipcart.store.getState().cart.items.count || 0;
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  } catch(e) {}
}

// ============================
// Active Nav Link
// ============================
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) {
      link.classList.add('active');
    }
  });
}

// ============================
// Wishlist Count Badge
// ============================
function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-count');
  if (!badge) return;
  const list = JSON.parse(localStorage.getItem('thaiinfratech_wishlist') || '[]');
  badge.textContent = list.length;
  badge.style.display = list.length > 0 ? 'flex' : 'none';
}

// ============================
// Compare Bar
// ============================
let compareList = JSON.parse(localStorage.getItem('thaiinfratech_compare') || '[]');

function initCompareBar() {
  renderCompareBar();
}

function addToCompare(productId) {
  if (compareList.includes(productId)) {
    showToast('สินค้านี้อยู่ใน Compare แล้ว', 'info');
    return;
  }
  if (compareList.length >= 3) {
    showToast('เปรียบเทียบได้สูงสุด 3 รายการ', 'error');
    return;
  }
  compareList.push(productId);
  saveCompare();
  renderCompareBar();
  showToast('เพิ่มลง Compare แล้ว', 'success');
}

function removeFromCompare(productId) {
  compareList = compareList.filter(id => id !== productId);
  saveCompare();
  renderCompareBar();
}

function saveCompare() {
  localStorage.setItem('thaiinfratech_compare', JSON.stringify(compareList));
}

function renderCompareBar() {
  const bar = document.getElementById('compare-bar');
  if (!bar) return;

  if (compareList.length === 0) {
    bar.classList.remove('visible');
    return;
  }
  bar.classList.add('visible');

  const items = compareList.map(id => {
    if (typeof PRODUCTS !== 'undefined') {
      const p = PRODUCTS.find(x => x.id === id);
      if (p) return `
        <div style="display:flex;align-items:center;gap:8px;background:var(--bg-card);padding:6px 10px;border-radius:8px;border:1px solid var(--border-color);">
          <img src="${p.image}" alt="${p.name}" style="width:40px;height:40px;object-fit:contain;border-radius:4px;">
          <span style="font-size:12px;color:var(--text-secondary);max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${p.name}</span>
          <button onclick="removeFromCompare('${id}')" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:14px;padding:0 4px;">✕</button>
        </div>`;
    }
    return '';
  }).join('');

  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
      <span style="color:var(--accent-blue);font-weight:700;font-size:14px;">เปรียบเทียบสินค้า</span>
      <span style="color:var(--text-muted);font-size:13px;">(${compareList.length}/3)</span>
    </div>
    <div style="display:flex;gap:8px;flex:1;flex-wrap:wrap;">${items}</div>
    <div style="display:flex;gap:8px;margin-left:auto;">
      <button class="btn btn-primary btn-sm" onclick="openCompareModal()">เปรียบเทียบ</button>
      <button class="btn btn-ghost btn-sm" onclick="clearCompare()">ล้าง</button>
    </div>`;
}

function clearCompare() {
  compareList = [];
  saveCompare();
  renderCompareBar();
}

function openCompareModal() {
  if (compareList.length < 2) { showToast('กรุณาเลือกอย่างน้อย 2 รายการ', 'error'); return; }
  window.location.href = `wishlist.html?compare=1`;
}

// ============================
// Animate on Scroll
// ============================
function initScrollAnimation() {
  const els = document.querySelectorAll('.animate-on-scroll');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('fade-in-up');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
}

// ============================
// Search Bar Toggle
// ============================
function initSearchBar() {
  const btn   = document.getElementById('search-toggle');
  const panel = document.getElementById('search-panel');
  const input = document.getElementById('search-input');
  if (!btn || !panel) return;

  btn.addEventListener('click', () => {
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden') && input) input.focus();
  });

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        window.location.href = `products.html?q=${encodeURIComponent(input.value.trim())}`;
      }
    });
  }
}

// ============================
// Init all on DOMContentLoaded
// ============================
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  updateCartCount();
  updateWishlistBadge();
  setActiveNavLink();
  initCompareBar();
  initScrollAnimation();
  initSearchBar();
});
