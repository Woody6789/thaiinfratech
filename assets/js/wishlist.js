/**
 * Thaiinfratech — Wishlist JS
 * localStorage-based wishlist CRUD
 */

const WISHLIST_KEY = 'thaiinfratech_wishlist';

function getWishlist() {
  return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function toggleWishlist(productId) {
  let list = getWishlist();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
    saveWishlist(list);
    updateWishlistBadge();
    updateWishlistBtns(productId, false);
    showToast('ลบออกจาก Wishlist แล้ว', 'info');
    return false;
  } else {
    list.push(productId);
    saveWishlist(list);
    updateWishlistBadge();
    updateWishlistBtns(productId, true);
    showToast('เพิ่มลง Wishlist แล้ว ❤️', 'success');
    return true;
  }
}

function updateWishlistBtns(productId, active) {
  document.querySelectorAll(`[data-wishlist-id="${productId}"]`).forEach(btn => {
    if (active) {
      btn.classList.add('active');
      btn.title = 'ลบออกจาก Wishlist';
    } else {
      btn.classList.remove('active');
      btn.title = 'เพิ่มลง Wishlist';
    }
  });
}

function initWishlistBtns() {
  document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
    const id = btn.getAttribute('data-wishlist-id');
    if (isInWishlist(id)) btn.classList.add('active');
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(id);
    });
  });
}

document.addEventListener('DOMContentLoaded', initWishlistBtns);
