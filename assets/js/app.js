/* ==========================================================================
   APEXCELL — Shared Application Shell, Cart, Modals & Page Controllers
   Pure Vanilla JS (No Node.js / No Build Tools Required)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    CART: 'apexcell_cart_v1',
    WISHLIST: 'apexcell_wishlist_v1',
    TICKETS: 'apexcell_tickets_v1',
    PROMO: 'apexcell_promo_v1'
  };

  const PROMO_CODES = {
    APEX10: { rate: 0.10, label: '10% Off Accessories' },
    VIP15: { rate: 0.15, label: '15% VIP Bundle' }
  };

  /* ------------------------------------------------------------------------
     State Helpers
     ------------------------------------------------------------------------ */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }

  function getCart() {
    return readJSON(STORAGE_KEYS.CART, []);
  }

  function saveCart(cart) {
    writeJSON(STORAGE_KEYS.CART, cart);
    updateCartUI();
  }

  function getWishlist() {
    return readJSON(STORAGE_KEYS.WISHLIST, []);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    if (idx === -1) {
      list.push(productId);
      showToast('Saved to wishlist', 'info');
    } else {
      list.splice(idx, 1);
      showToast('Removed from wishlist', 'info');
    }
    writeJSON(STORAGE_KEYS.WISHLIST, list);
    document.querySelectorAll(`[data-wishlist-btn="${productId}"]`).forEach((btn) => {
      const active = list.includes(productId);
      btn.classList.toggle('text-rose-500', active);
      btn.classList.toggle('text-slate-400', !active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function getProductById(id) {
    return window.APEX_DATA.products.find((p) => p.id === id);
  }

  function addToCart(productId, qty = 1, variant = null) {
    const product = getProductById(productId);
    if (!product) return;

    const chosenColor = variant || (product.colors && product.colors[0]) || 'Standard';
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId && item.variant === chosenColor);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: chosenColor,
        qty: qty
      });
    }

    saveCart(cart);
    showToast(`${product.name} added to bag`, 'success');
    openCartDrawer();
  }

  function updateCartQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }

  function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function formatMoney(num) {
    return '$' + Number(num).toFixed(2);
  }

  /* ------------------------------------------------------------------------
     Toast System
     ------------------------------------------------------------------------ */
  function ensureToastContainer() {
    let container = document.getElementById('apex-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'apex-toast-container';
      container.className = 'fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm pointer-events-none';
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type = 'success') {
    const container = ensureToastContainer();
    const el = document.createElement('div');
    const iconColor =
      type === 'success' ? 'text-cyan-400' : type === 'error' ? 'text-rose-400' : 'text-sky-400';

    el.className =
      'toast-item pointer-events-auto flex items-center gap-3 rounded-xl bg-slate-900/95 backdrop-blur-md border border-slate-700/80 px-4 py-3 text-sm font-medium text-white shadow-2xl';
    el.innerHTML = `
      <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 ${iconColor}">
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
          ${
            type === 'error'
              ? '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>'
              : '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>'
          }
        </svg>
      </span>
      <span>${message}</span>
    `;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Global Header, Footer, Cart Drawer & Search Modal Injection
     ------------------------------------------------------------------------ */
  function renderNavbar(activePage) {
    const navSlot = document.getElementById('apex-navbar');
    if (!navSlot) return;

    const links = [
      { href: 'index.html', id: 'home', label: 'Home' },
      { href: 'repairs.html', id: 'repairs', label: 'Repairs' },
      { href: 'shop.html', id: 'shop', label: 'Accessories' },
      { href: 'track.html', id: 'track', label: 'Track Repair' },
      { href: 'about.html', id: 'about', label: 'Tech Lab' },
      { href: 'contact.html', id: 'contact', label: 'Contact' }
    ];

    navSlot.innerHTML = `
      <!-- Top Announcement Strip -->
      <div class="bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-cyan-500/15 border-b border-slate-800/80 bg-slate-950 text-slate-300 text-xs">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="inline-block h-2 w-2 rounded-full bg-emerald-400 pulse-dot"></span>
            <span>Express 30-Min Screen & Battery Swaps • <strong class="text-white font-semibold">12-Month ApexShield Warranty</strong></span>
          </div>
          <div class="hidden sm:flex items-center gap-4 text-slate-400">
            <span>Use code <code class="font-mono-tech text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded">APEX10</code> for 10% off gear</span>
            <span class="text-slate-700">|</span>
            <a href="track.html" class="hover:text-cyan-400 transition">Live Ticket Tracker &rarr;</a>
          </div>
        </div>
      </div>

      <!-- Main Sticky Navigation -->
      <header class="sticky top-0 z-40 glass-nav">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <!-- Brand Logo -->
          <a href="index.html" class="flex items-center gap-2.5 group shrink-0">
            <div class="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 p-[1px] shadow-lg shadow-cyan-500/20">
              <div class="h-full w-full rounded-[11px] bg-slate-950 flex items-center justify-center">
                <svg class="h-5 w-5 text-cyan-400 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="6" y="2" width="12" height="20" rx="3" />
                  <path d="M12 18h.01" stroke-linecap="round"/>
                  <path d="M10 7l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" class="text-blue-400"/>
                </svg>
              </div>
            </div>
            <div>
              <span class="font-display text-xl font-bold tracking-tight text-white">Apex<span class="text-cyan-400">Cell</span></span>
              <span class="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-slate-400 -mt-1">Repair &amp; Gear Lab</span>
            </div>
          </a>

          <!-- Desktop Nav Links -->
          <nav class="hidden lg:flex items-center gap-1" aria-label="Primary">
            ${links
              .map(
                (l) => `
              <a href="${l.href}" class="px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  activePage === l.id
                    ? 'text-cyan-400 bg-cyan-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }">${l.label}</a>`
              )
              .join('')}
          </nav>

          <!-- Action Buttons -->
          <div class="flex items-center gap-2 sm:gap-3">
            <button id="open-search-btn" type="button" title="Search gear & repairs" class="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition text-sm">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"/>
              </svg>
              <span class="hidden xl:inline text-xs text-slate-500">Search...</span>
              <kbd class="hidden xl:inline text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">/</kbd>
            </button>

            <button id="open-cart-btn" type="button" class="relative flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 hover:border-cyan-500/50 hover:text-white transition text-sm font-medium">
              <svg class="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
              <span class="hidden sm:inline">Bag</span>
              <span id="cart-badge" class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs">0</span>
            </button>

            <a href="repairs.html#book-repair" class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-semibold text-sm shadow-lg shadow-cyan-500/20 transition">
              <span>Book Repair</span>
            </a>

            <!-- Mobile Hamburger -->
            <button id="mobile-menu-btn" type="button" class="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white" aria-label="Open menu">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Menu Dropdown -->
        <div id="mobile-menu-panel" class="hidden lg:hidden border-t border-slate-800 bg-slate-950/95 px-4 py-4 space-y-1">
          ${links
            .map(
              (l) => `
            <a href="${l.href}" class="block px-4 py-2.5 rounded-xl text-sm font-medium ${
                activePage === l.id
                  ? 'bg-cyan-500/15 text-cyan-400'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }">${l.label}</a>`
            )
            .join('')}
          <div class="pt-2">
            <a href="repairs.html#book-repair" class="block text-center w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold text-sm">Book Express Repair</a>
          </div>
        </div>
      </header>
    `;

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobilePanel = document.getElementById('mobile-menu-panel');
    if (mobileBtn && mobilePanel) {
      mobileBtn.addEventListener('click', () => {
        mobilePanel.classList.toggle('hidden');
      });
    }

    const cartBtn = document.getElementById('open-cart-btn');
    if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);

    const searchBtn = document.getElementById('open-search-btn');
    if (searchBtn) searchBtn.addEventListener('click', openSearchModal);
  }

  function renderFooter() {
    const footerSlot = document.getElementById('apex-footer');
    if (!footerSlot) return;

    footerSlot.innerHTML = `
      <footer class="bg-slate-950 text-slate-300 border-t border-slate-800/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <!-- Brand & Newsletter -->
            <div class="lg:col-span-4 space-y-5">
              <a href="index.html" class="flex items-center gap-2.5">
                <div class="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 p-[1px]">
                  <div class="h-full w-full rounded-[11px] bg-slate-950 flex items-center justify-center">
                    <svg class="h-5 w-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="6" y="2" width="12" height="20" rx="3" />
                      <path d="M10 7l4 4-4 4" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
                <span class="font-display text-xl font-bold text-white">Apex<span class="text-cyan-400">Cell</span></span>
              </a>
              <p class="text-sm text-slate-400 leading-relaxed max-w-sm">
                Certified micro-soldering mobile repair lab &amp; flagship tech accessories store. Built for speed, OEM precision, and 12-month peace of mind.
              </p>
              <form id="footer-newsletter-form" class="flex gap-2 max-w-sm">
                <input type="email" required placeholder="Get 10% off your first order..." class="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"/>
                <button type="submit" class="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition shrink-0">Join</button>
              </form>
            </div>

            <!-- Repair Services -->
            <div class="lg:col-span-2 space-y-3">
              <h4 class="text-xs font-semibold uppercase tracking-wider text-white">Repair Lab</h4>
              <ul class="space-y-2 text-sm text-slate-400">
                <li><a href="repairs.html" class="hover:text-cyan-400 transition">OLED Screen Swap</a></li>
                <li><a href="repairs.html" class="hover:text-cyan-400 transition">Battery Replacement</a></li>
                <li><a href="repairs.html" class="hover:text-cyan-400 transition">Micro-Soldering</a></li>
                <li><a href="repairs.html" class="hover:text-cyan-400 transition">Water Damage Rescue</a></li>
                <li><a href="track.html" class="hover:text-cyan-400 transition">Track Repair Status</a></li>
              </ul>
            </div>

            <!-- Accessories -->
            <div class="lg:col-span-3 space-y-3">
              <h4 class="text-xs font-semibold uppercase tracking-wider text-white">Gear Categories</h4>
              <ul class="space-y-2 text-sm text-slate-400">
                <li><a href="shop.html?cat=cases" class="hover:text-cyan-400 transition">Aramid MagSafe Cases</a></li>
                <li><a href="shop.html?cat=chargers" class="hover:text-cyan-400 transition">100W GaN &amp; Qi2 Chargers</a></li>
                <li><a href="shop.html?cat=audio" class="hover:text-cyan-400 transition">ANC Wireless Earbuds</a></li>
                <li><a href="shop.html?cat=power" class="hover:text-cyan-400 transition">MagSafe Power Banks</a></li>
                <li><a href="shop.html?cat=protection" class="hover:text-cyan-400 transition">Sapphire Screen &amp; Lens Guards</a></li>
              </ul>
            </div>

            <!-- Contact Info -->
            <div class="lg:col-span-3 space-y-3">
              <h4 class="text-xs font-semibold uppercase tracking-wider text-white">Flagship Lab</h4>
              <ul class="space-y-2.5 text-sm text-slate-400">
                <li class="flex items-start gap-2.5">
                  <svg class="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <span>${window.APEX_DATA.brand.address}</span>
                </li>
                <li class="flex items-center gap-2.5">
                  <svg class="h-4 w-4 text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  <span>${window.APEX_DATA.brand.phone}</span>
                </li>
                <li class="flex items-center gap-2.5">
                  <svg class="h-4 w-4 text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  <span>${window.APEX_DATA.brand.hours}</span>
                </li>
              </ul>
              <div class="flex gap-2 pt-1">
                <a href="about.html" class="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition">About Lab</a>
                <a href="contact.html" class="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition">Support &amp; FAQ</a>
              </div>
            </div>
          </div>

          <div class="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; 2026 ApexCell Repair &amp; Gear Lab. All rights reserved.</p>
            <div class="flex items-center gap-3">
              <span class="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">VISA</span>
              <span class="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">Mastercard</span>
              <span class="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">Apple Pay</span>
              <span class="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">12-Mo Warranty</span>
            </div>
          </div>
        </div>
      </footer>
    `;

    const nlForm = document.getElementById('footer-newsletter-form');
    if (nlForm) {
      nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        nlForm.reset();
        showToast('Subscribed! Use APEX10 at checkout for 10% off.', 'success');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Cart Drawer & Checkout Modal
     ------------------------------------------------------------------------ */
  function injectCartAndModals() {
    if (document.getElementById('apex-cart-drawer')) return;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <!-- Slide-Over Cart Drawer -->
      <div id="apex-cart-drawer" class="drawer-backdrop fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex justify-end">
        <div class="drawer-panel w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col text-white shadow-2xl">
          <div class="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 class="font-display text-lg font-bold">Your Gear Bag</h3>
              <p id="cart-item-count-text" class="text-xs text-slate-400">0 items selected</p>
            </div>
            <button id="close-cart-btn" type="button" class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition" aria-label="Close bag">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div id="cart-items-list" class="flex-1 overflow-y-auto px-6 py-4 space-y-4"></div>

          <div class="border-t border-slate-800 p-6 space-y-4 bg-slate-950/60">
            <!-- Promo Code -->
            <form id="cart-promo-form" class="flex gap-2">
              <input id="cart-promo-input" type="text" placeholder="Promo code (try APEX10)" class="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-white placeholder-slate-500 uppercase focus:outline-none focus:border-cyan-500"/>
              <button type="submit" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition">Apply</button>
            </form>

            <div class="space-y-1.5 text-sm">
              <div class="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span id="cart-subtotal">$0.00</span>
              </div>
              <div id="cart-discount-row" class="hidden flex justify-between text-emerald-400">
                <span id="cart-discount-label">Promo</span>
                <span id="cart-discount-val">-$0.00</span>
              </div>
              <div class="flex justify-between text-slate-400">
                <span>Express Shipping</span>
                <span id="cart-shipping" class="text-emerald-400">FREE</span>
              </div>
              <div class="flex justify-between text-base font-bold text-white pt-2 border-t border-slate-800">
                <span>Total</span>
                <span id="cart-total">$0.00</span>
              </div>
            </div>

            <button id="checkout-trigger-btn" type="button" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 transition disabled:opacity-40 disabled:cursor-not-allowed">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>

      <!-- Checkout Modal -->
      <div id="apex-checkout-modal" class="hidden fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-2xl overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h3 class="font-display text-lg font-bold">Express Checkout</h3>
            <button id="close-checkout-btn" type="button" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
          <div id="checkout-body" class="p-6">
            <form id="checkout-form" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
                  <input required type="text" placeholder="Alex Mercer" class="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"/>
                </div>
                <div>
                  <label class="block text-xs font-medium text-slate-400 mb-1">Phone / WhatsApp</label>
                  <input required type="tel" placeholder="+1 555 234 5678" class="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"/>
                </div>
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-1">Email Address</label>
                <input required type="email" placeholder="alex@example.com" class="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"/>
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-1">Delivery Address or Store Pickup</label>
                <input required type="text" placeholder="123 Tech Ave, Apt 4B (or In-Store Lab Pickup)" class="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"/>
              </div>
              <div class="rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex items-center justify-between text-sm">
                <span class="text-slate-400">Order Total</span>
                <span id="checkout-modal-total" class="font-bold text-cyan-400 text-base">$0.00</span>
              </div>
              <button type="submit" class="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm hover:from-cyan-300 hover:to-blue-400 transition">
                Place Order Now
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- Quick View Product Modal -->
      <div id="apex-quickview-modal" class="hidden fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-2xl overflow-hidden">
          <div class="flex justify-end p-3 border-b border-slate-800/80">
            <button id="close-quickview-btn" type="button" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
          <div id="quickview-content" class="p-6"></div>
        </div>
      </div>

      <!-- Global Search Modal -->
      <div id="apex-search-modal" class="hidden fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
        <div class="w-full max-w-xl rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-2xl overflow-hidden">
          <div class="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
            <svg class="h-5 w-5 text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"/>
            </svg>
            <input id="global-search-input" type="text" placeholder="Search MagSafe cases, GaN chargers, iPhone 16 screen repair..." class="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"/>
            <button id="close-search-btn" type="button" class="text-xs px-2 py-1 rounded bg-slate-800 text-slate-400 hover:text-white">ESC</button>
          </div>
          <div id="global-search-results" class="max-h-96 overflow-y-auto p-3 space-y-1.5"></div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper);

    // Cart Drawer Events
    const drawer = document.getElementById('apex-cart-drawer');
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeCartDrawer();
    });
    document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);

    document.getElementById('cart-promo-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('cart-promo-input').value.trim().toUpperCase();
      if (PROMO_CODES[code]) {
        writeJSON(STORAGE_KEYS.PROMO, code);
        showToast(`Promo ${code} applied (${PROMO_CODES[code].label})`, 'success');
        updateCartUI();
      } else {
        showToast('Invalid promo code. Try APEX10', 'error');
      }
    });

    document.getElementById('checkout-trigger-btn').addEventListener('click', () => {
      closeCartDrawer();
      const modal = document.getElementById('apex-checkout-modal');
      modal.classList.remove('hidden');
    });

    document.getElementById('close-checkout-btn').addEventListener('click', () => {
      document.getElementById('apex-checkout-modal').classList.add('hidden');
    });

    document.getElementById('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const orderNum = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      saveCart([]);
      writeJSON(STORAGE_KEYS.PROMO, null);
      document.getElementById('checkout-body').innerHTML = `
        <div class="text-center py-6 space-y-4">
          <div class="mx-auto h-14 w-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          </div>
          <h4 class="font-display text-2xl font-bold text-white">Order Confirmed!</h4>
          <p class="text-sm text-slate-400">Order <span class="font-mono-tech text-cyan-400 font-semibold">${orderNum}</span> is being packed at our Fulfillment Lab. Confirmation sent to your email.</p>
          <button onclick="document.getElementById('apex-checkout-modal').classList.add('hidden'); location.reload();" class="mt-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition">Continue Exploring</button>
        </div>
      `;
    });

    // Quick View Modal
    const qv = document.getElementById('apex-quickview-modal');
    qv.addEventListener('click', (e) => {
      if (e.target === qv) qv.classList.add('hidden');
    });
    document.getElementById('close-quickview-btn').addEventListener('click', () => qv.classList.add('hidden'));

    // Search Modal
    const sm = document.getElementById('apex-search-modal');
    sm.addEventListener('click', (e) => {
      if (e.target === sm) closeSearchModal();
    });
    document.getElementById('close-search-btn').addEventListener('click', closeSearchModal);
    document.getElementById('global-search-input').addEventListener('input', (e) => {
      renderGlobalSearchResults(e.target.value);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        closeSearchModal();
        closeCartDrawer();
        qv.classList.add('hidden');
        document.getElementById('apex-checkout-modal').classList.add('hidden');
      }
    });
  }

  function openCartDrawer() {
    const drawer = document.getElementById('apex-cart-drawer');
    if (drawer) {
      updateCartUI();
      drawer.classList.add('open');
    }
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('apex-cart-drawer');
    if (drawer) drawer.classList.remove('open');
  }

  function updateCartUI() {
    const cart = getCart();
    const badge = document.getElementById('cart-badge');
    const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
    if (badge) badge.textContent = totalCount;

    const listEl = document.getElementById('cart-items-list');
    const countText = document.getElementById('cart-item-count-text');
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    const shippingEl = document.getElementById('cart-shipping');
    const discountRow = document.getElementById('cart-discount-row');
    const discountLabel = document.getElementById('cart-discount-label');
    const discountVal = document.getElementById('cart-discount-val');
    const checkoutBtn = document.getElementById('checkout-trigger-btn');
    const checkoutModalTotal = document.getElementById('checkout-modal-total');

    if (!listEl) return;

    if (countText) countText.textContent = `${totalCount} item${totalCount === 1 ? '' : 's'} selected`;

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-14 space-y-3">
          <div class="mx-auto h-14 w-14 rounded-2xl bg-slate-800/80 flex items-center justify-center text-slate-500">
            <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
          </div>
          <p class="text-sm font-medium text-slate-300">Your gear bag is empty</p>
          <p class="text-xs text-slate-500">Explore MagSafe cases, 100W GaN bricks, and ANC audio.</p>
          <a href="shop.html" class="inline-block mt-2 px-4 py-2 rounded-xl bg-cyan-500/15 text-cyan-400 text-xs font-semibold hover:bg-cyan-500/25 transition">Browse Accessories &rarr;</a>
        </div>
      `;
      subtotalEl.textContent = '$0.00';
      totalEl.textContent = '$0.00';
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    if (checkoutBtn) checkoutBtn.disabled = false;

    listEl.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="flex gap-3.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
        <img src="${item.image}" alt="${item.name}" class="h-20 w-20 rounded-lg object-cover bg-slate-800 shrink-0"/>
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <h4 class="text-sm font-semibold text-white truncate">${item.name}</h4>
            <button onclick="window.APEX_APP.removeFromCart(${idx})" type="button" class="text-slate-500 hover:text-rose-400 transition" aria-label="Remove">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
          <p class="text-xs text-slate-400 mt-0.5">${item.variant}</p>
          <div class="mt-2.5 flex items-center justify-between">
            <div class="inline-flex items-center rounded-lg bg-slate-900 border border-slate-800">
              <button onclick="window.APEX_APP.updateCartQty(${idx}, -1)" type="button" class="px-2.5 py-1 text-xs text-slate-300 hover:text-white">-</button>
              <span class="px-2 text-xs font-semibold">${item.qty}</span>
              <button onclick="window.APEX_APP.updateCartQty(${idx}, 1)" type="button" class="px-2.5 py-1 text-xs text-slate-300 hover:text-white">+</button>
            </div>
            <span class="text-sm font-bold text-cyan-400">${formatMoney(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const activePromo = readJSON(STORAGE_KEYS.PROMO, null);
    let discount = 0;

    if (activePromo && PROMO_CODES[activePromo]) {
      discount = subtotal * PROMO_CODES[activePromo].rate;
      discountRow.classList.remove('hidden');
      discountLabel.textContent = `Promo (${activePromo})`;
      discountVal.textContent = '-' + formatMoney(discount);
    } else {
      discountRow.classList.add('hidden');
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = afterDiscount >= 50 ? 0 : 6.99;
    const total = afterDiscount + shipping;

    subtotalEl.textContent = formatMoney(subtotal);
    shippingEl.textContent = shipping === 0 ? 'FREE' : formatMoney(shipping);
    shippingEl.className = shipping === 0 ? 'text-emerald-400 font-medium' : 'text-slate-300';
    totalEl.textContent = formatMoney(total);
    if (checkoutModalTotal) checkoutModalTotal.textContent = formatMoney(total);
  }

  /* ------------------------------------------------------------------------
     Quick View & Global Search
     ------------------------------------------------------------------------ */
  function openQuickView(productId) {
    const product = getProductById(productId);
    const modal = document.getElementById('apex-quickview-modal');
    const content = document.getElementById('quickview-content');
    if (!product || !modal || !content) return;

    content.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div class="rounded-xl overflow-hidden bg-slate-950 border border-slate-800 aspect-square">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover"/>
        </div>
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-cyan-400">${product.categoryLabel}</span>
            <span class="text-xs text-amber-400 font-medium">★ ${product.rating} (${product.reviewsCount})</span>
          </div>
          <h3 class="font-display text-2xl font-bold text-white leading-tight">${product.name}</h3>
          <div class="flex items-baseline gap-2.5">
            <span class="text-2xl font-bold text-white">${formatMoney(product.price)}</span>
            ${product.compareAtPrice ? `<span class="text-sm text-slate-500 line-through">${formatMoney(product.compareAtPrice)}</span>` : ''}
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">${product.shortDesc}</p>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1.5">Finish / Option</label>
            <select id="qv-variant" class="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500">
              ${product.colors.map((c) => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
          <div class="flex gap-2.5 pt-2">
            <button onclick="window.APEX_APP.addToCart('${product.id}', 1, document.getElementById('qv-variant').value); document.getElementById('apex-quickview-modal').classList.add('hidden');" class="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm hover:from-cyan-300 hover:to-blue-400 transition">
              Add to Bag
            </button>
            <a href="product.html?id=${product.id}" class="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium transition">
              Full Specs
            </a>
          </div>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
  }

  function openSearchModal() {
    const sm = document.getElementById('apex-search-modal');
    const input = document.getElementById('global-search-input');
    if (!sm || !input) return;
    sm.classList.remove('hidden');
    input.value = '';
    renderGlobalSearchResults('');
    setTimeout(() => input.focus(), 50);
  }

  function closeSearchModal() {
    const sm = document.getElementById('apex-search-modal');
    if (sm) sm.classList.add('hidden');
  }

  function renderGlobalSearchResults(query) {
    const container = document.getElementById('global-search-results');
    if (!container) return;
    const q = query.trim().toLowerCase();

    const matchedProducts = window.APEX_DATA.products.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q)
    ).slice(0, 5);

    const repairHints = [
      { title: 'iPhone 16 / 15 OLED Screen Replacement', url: 'repairs.html', tag: 'Repair Service' },
      { title: 'Samsung S24 Ultra AMOLED & Battery', url: 'repairs.html', tag: 'Repair Service' },
      { title: 'Water Damage & Logic Board Micro-Soldering', url: 'repairs.html', tag: 'Lab Service' },
      { title: 'Track Active Repair Ticket (APX-2048)', url: 'track.html', tag: 'Tracker' }
    ].filter((r) => !q || r.title.toLowerCase().includes(q));

    let html = '';
    if (matchedProducts.length) {
      html += `<div class="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Accessories</div>`;
      html += matchedProducts
        .map(
          (p) => `
        <a href="product.html?id=${p.id}" class="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/80 transition">
          <img src="${p.image}" alt="${p.name}" class="h-11 w-11 rounded-lg object-cover bg-slate-800"/>
          <div class="flex-1 min-w-0">
            <div class="text-sm font-medium text-white truncate">${p.name}</div>
            <div class="text-xs text-slate-400">${p.categoryLabel}</div>
          </div>
          <span class="text-sm font-bold text-cyan-400">${formatMoney(p.price)}</span>
        </a>
      `
        )
        .join('');
    }

    if (repairHints.length) {
      html += `<div class="px-2 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Repairs &amp; Tools</div>`;
      html += repairHints
        .map(
          (r) => `
        <a href="${r.url}" class="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800/80 transition">
          <span class="text-sm text-slate-200">${r.title}</span>
          <span class="text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400">${r.tag}</span>
        </a>
      `
        )
        .join('');
    }

    if (!html) {
      html = `<div class="text-center py-8 text-sm text-slate-500">No matches found for "${query}".</div>`;
    }
    container.innerHTML = html;
  }

  /* ------------------------------------------------------------------------
     Shared Product Card HTML Builder
     ------------------------------------------------------------------------ */
  function buildProductCardHTML(product, darkSurface = false) {
    const wishlist = getWishlist();
    const isFav = wishlist.includes(product.id);
    const discountPct = product.compareAtPrice
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

    const cardBg = darkSurface
      ? 'bg-slate-900/90 border-slate-800 text-white'
      : 'bg-white border-slate-200/90 text-slate-900 shadow-sm';
    const subText = darkSurface ? 'text-slate-400' : 'text-slate-500';
    const titleText = darkSurface ? 'text-white' : 'text-slate-900';

    return `
      <article class="group rounded-2xl border ${cardBg} overflow-hidden card-lift flex flex-col">
        <div class="relative aspect-square bg-slate-950 overflow-hidden product-img-zoom">
          <a href="product.html?id=${product.id}" class="block w-full h-full">
            <img src="${product.image}" alt="${product.name}" loading="lazy" class="w-full h-full object-cover"/>
          </a>
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            ${product.badge ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-950/85 backdrop-blur-md text-cyan-400 border border-cyan-500/30">${product.badge}</span>` : ''}
            ${discountPct > 0 ? `<span class="px-2 py-1 rounded-full text-[11px] font-bold bg-emerald-500 text-slate-950">-${discountPct}%</span>` : ''}
          </div>
          <div class="absolute top-3 right-3 flex flex-col gap-2">
            <button data-wishlist-btn="${product.id}" onclick="window.APEX_APP.toggleWishlist('${product.id}')" type="button" class="h-9 w-9 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/70 flex items-center justify-center ${isFav ? 'text-rose-500' : 'text-slate-400'} hover:text-rose-400 transition" title="Save to Wishlist">
              <svg class="h-4 w-4" fill="${isFav ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>
            <button onclick="window.APEX_APP.openQuickView('${product.id}')" type="button" class="h-9 w-9 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/70 flex items-center justify-center text-slate-300 hover:text-cyan-400 transition opacity-0 group-hover:opacity-100" title="Quick View">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </button>
          </div>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <div class="flex items-center justify-between text-xs mb-1.5">
              <span class="font-semibold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">${product.categoryLabel}</span>
              <span class="text-amber-500 font-semibold">★ ${product.rating} <span class="${subText} font-normal">(${product.reviewsCount})</span></span>
            </div>
            <a href="product.html?id=${product.id}" class="block font-display text-base font-bold ${titleText} hover:text-cyan-500 transition leading-snug">${product.name}</a>
            <p class="mt-1.5 text-xs ${subText} line-clamp-2 leading-relaxed">${product.shortDesc}</p>
          </div>
          <div class="flex items-center justify-between pt-2 border-t ${darkSurface ? 'border-slate-800' : 'border-slate-100'}">
            <div class="flex items-baseline gap-2">
              <span class="text-lg font-bold ${titleText}">${formatMoney(product.price)}</span>
              ${product.compareAtPrice ? `<span class="text-xs text-slate-400 line-through">${formatMoney(product.compareAtPrice)}</span>` : ''}
            </div>
            <button onclick="window.APEX_APP.addToCart('${product.id}')" type="button" class="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-cyan-500 text-white hover:text-slate-950 text-xs font-bold transition shadow-sm">
              + Add
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     Repair Ticket Persistence Helper
     ------------------------------------------------------------------------ */
  function saveRepairTicket(ticket) {
    const custom = readJSON(STORAGE_KEYS.TICKETS, {});
    custom[ticket.id] = ticket;
    writeJSON(STORAGE_KEYS.TICKETS, custom);
  }

  function findRepairTicket(ticketId) {
    const key = (ticketId || '').trim().toUpperCase();
    const custom = readJSON(STORAGE_KEYS.TICKETS, {});
    return custom[key] || window.APEX_DATA.demoTickets[key] || null;
  }

  /* ------------------------------------------------------------------------
     Public API
     ------------------------------------------------------------------------ */
  window.APEX_APP = {
    initPage: function (activePage) {
      renderNavbar(activePage);
      renderFooter();
      injectCartAndModals();
      updateCartUI();
      initScrollReveal();
    },
    addToCart,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
    openQuickView,
    openCartDrawer,
    closeCartDrawer,
    showToast,
    formatMoney,
    buildProductCardHTML,
    saveRepairTicket,
    findRepairTicket
  };
})();
