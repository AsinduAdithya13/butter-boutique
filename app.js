/* ==========================================================================
   Butter Boutique — Interactive Ordering, Cart & Custom Inquiry Logic
   ========================================================================== */

(() => {
  'use strict';

  // Store WhatsApp Number (Colombo Flagship Concierge)
  const STORE_WHATSAPP = '94775551890';
  const STORAGE_KEY = 'butter_boutique_cart_v1';

  // Category display names
  const CATEGORY_LABELS = {
    'festive-drinks': 'Sip the Christmas Magic ✨',
    'signature-cakes': 'Cake Slices',
    'cheesecakes': 'Cheesecakes',
    'brownies-bars': 'Cookies, Rolls & Bakes',
    'coffee-beverages': 'Coffee, Matcha & Drinks',
  };

  // Highlighted Authentic Butter Boutique Items (Exact Published LKR Prices — No Invented Combos)
  const OFFERS = {
    'highlight-tres-leches': {
      id: 'bb-tres-leches',
      name: 'Tres Leches (Slice)',
      variant: 'Slice',
      price: 1750,
      image: 'https://images.unsplash.com/photo-1776267067895-3047149a69cf?auto=format&fit=crop&w=600&q=80',
    },
    'highlight-pistachio-can': {
      id: 'bb-pistachio-white-choco',
      name: 'Pistachio Mousse Cake Can',
      variant: 'Cake Can',
      price: 2200,
      image: 'https://images.unsplash.com/photo-1716579862099-acd0967de37b?auto=format&fit=crop&w=600&q=80',
    },
  };

  // 100% Authentic Butter Boutique (70 Rosmead Pl, Colombo 00700) Menu — Exact Published LKR Prices
  const MENU_ITEMS = [
    // --- CAKE SLICES (6 Verified Items) ---
    {
      id: 'bb-tres-leches',
      category: 'signature-cakes',
      name: 'Tres Leches',
      description: 'Butter Boutique’s iconic airy sponge cake soaked in three milks and topped with light whipped cream.',
      image: 'https://images.unsplash.com/photo-1776267067895-3047149a69cf?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: '#1 Signature', style: 'rose' },
        { label: 'Rosmead Menu', style: 'primary' },
      ],
      variants: [
        { label: 'Slice', price: 1750 },
      ],
    },
    {
      id: 'bb-double-choco-fudge',
      category: 'signature-cakes',
      name: 'Double Chocolate Fudge Cake',
      description: 'Rich double-layer cocoa sponge coated in smooth, decadent chocolate fudge frosting.',
      image: 'assets/images/cake-chocolate.jpg',
      tags: [
        { label: 'Bestseller', style: 'rose' },
        { label: 'Double Fudge', style: 'primary' },
      ],
      variants: [
        { label: 'Slice', price: 1550 },
      ],
    },
    {
      id: 'bb-choco-mousse-raspberry',
      category: 'signature-cakes',
      name: 'Chocolate Mousse & Raspberry',
      description: 'Velvety dark chocolate cake layered with airy chocolate mousse and vibrant raspberry compote.',
      image: 'assets/images/hero-cake.jpg',
      tags: [
        { label: 'House Favorite', style: 'primary' },
        { label: 'Fresh Berry', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1600 },
      ],
    },
    {
      id: 'bb-raspberry-meringue',
      category: 'signature-cakes',
      name: 'Raspberry Meringue Cake',
      description: 'Delicate sponge layered with sweet berry cream, crisp meringue, and tart raspberry notes.',
      image: 'assets/images/cake-redvelvet.jpg',
      tags: [
        { label: 'Rosmead Menu', style: 'rose' },
        { label: 'Berry Meringue', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1400 },
      ],
    },
    {
      id: 'bb-dark-choco-nutella',
      category: 'signature-cakes',
      name: 'Dark Choco Salted Caramel & Nutella Cake',
      description: 'Choose between Butter Boutique’s Dark Chocolate Salted Caramel, Black Forest, or signature Nutella Cake slice.',
      image: 'https://images.unsplash.com/photo-1587848882769-7b46e062b0e4?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Crowd Favorite', style: 'primary' },
        { label: 'Rich Cocoa', style: 'subtle' },
      ],
      variants: [
        { label: 'Salted Caramel', price: 1600 },
        { label: 'Black Forest', price: 1650 },
        { label: 'Nutella Slice', price: 1700 },
      ],
    },
    {
      id: 'bb-pistachio-white-choco',
      category: 'signature-cakes',
      name: 'Pistachio White Chocolate & Mousse Can',
      description: 'Roasted pistachio cake paired with smooth white chocolate cream—available as a slice or our famous Pistachio Mousse Cake Can.',
      image: 'https://images.unsplash.com/photo-1716579862099-acd0967de37b?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Viral Cake Can', style: 'rose' },
        { label: 'Pistachio', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1650 },
        { label: 'Mousse Can', price: 2200 },
      ],
    },

    // --- CHEESECAKES (3 Verified Items) ---
    {
      id: 'bb-burnt-cheesecake',
      category: 'cheesecakes',
      name: 'Burnt Cheesecake',
      description: 'Butter Boutique’s signature caramelized Burnt Basque Cheesecake with an ultra-creamy custardy center.',
      image: 'https://images.unsplash.com/photo-1623659194932-2029be969235?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Bestseller', style: 'rose' },
        { label: 'San Sebastian', style: 'primary' },
      ],
      variants: [
        { label: 'Slice', price: 2600 },
      ],
    },
    {
      id: 'bb-blueberry-cheesecake',
      category: 'cheesecakes',
      name: 'Blueberry Cheesecake',
      description: 'Creamy baked cheesecake on a buttery biscuit crust topped with rich whole-berry blueberry compote.',
      image: 'https://images.unsplash.com/photo-1578294178279-bb0fac077249?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Rosmead Classic', style: 'primary' },
        { label: 'Whole Berries', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 2400 },
      ],
    },
    {
      id: 'bb-japanese-cheesecake',
      category: 'cheesecakes',
      name: 'Japanese Cheesecake',
      description: 'Feather-light, soufflé-soft Japanese baked cheesecake with delicate vanilla flavor.',
      image: 'https://images.unsplash.com/photo-1778448528845-db6bb69c3298?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Light & Fluffy', style: 'primary' },
        { label: 'Soufflé Baked', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1700 },
      ],
    },

    // --- COOKIES, ROLLS & BAKES (3 Verified Rosmead Items) ---
    {
      id: 'bb-cinnamon-nutella-rolls',
      category: 'brownies-bars',
      name: 'Cinnamon Roll & Nutella Roll',
      description: 'Soft baked brioche spirals swirled with Ceylon cinnamon sugar or creamy Nutella.',
      image: 'https://images.unsplash.com/photo-1764281469526-e1c378515e6f?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Baked Fresh', style: 'primary' },
        { label: 'Rosmead Menu', style: 'subtle' },
      ],
      variants: [
        { label: 'Cinnamon Roll', price: 1250 },
        { label: 'Nutella Roll', price: 1250 },
      ],
    },
    {
      id: 'bb-butter-cake-ribbon',
      category: 'brownies-bars',
      name: 'BB Butter Cake & Ribbon Cake',
      description: 'Butter Boutique’s signature 250g pure-butter cake loaf or classic Sri Lankan Ribbon Cake slice.',
      image: 'https://images.unsplash.com/photo-1772369241885-8597e9405ce3?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Pure Butter', style: 'rose' },
        { label: 'House Staple', style: 'subtle' },
      ],
      variants: [
        { label: 'BB Butter Cake (250g)', price: 1150 },
        { label: 'Ribbon Cake Slice', price: 1150 },
      ],
    },
    {
      id: 'bb-choco-chip-cookies',
      category: 'brownies-bars',
      name: 'Chocolate Chip Cookies',
      description: 'Warm, chewy pure-butter cookies loaded with melted chocolate chips (pack of 3 cookies).',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Pack of 3', style: 'primary' },
        { label: 'Pure Butter', style: 'subtle' },
      ],
      variants: [
        { label: '3 Cookies', price: 1150 },
      ],
    },

    // --- SPECIALTY COFFEE & BEVERAGES (Exact Uber Eats Rosmead Place LKR Prices) ---
    {
      id: 'bb-iced-matcha',
      category: 'coffee-beverages',
      name: 'BB Kyoto Iced Matcha Latte Bar',
      description: 'Ceremonial-grade Kyoto Japanese green matcha whisked over chilled milk—available Sweetened, Unsweetened, Strawberry, Vanilla, or Banana Matcha.',
      image: 'https://images.unsplash.com/photo-1749280447307-31a68eb38673?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Kyoto Ceremonial', style: 'rose' },
        { label: 'Uber Eats Price', style: 'subtle' },
      ],
      variants: [
        { label: 'Reg (Sweet)', price: 1800 },
        { label: 'Lrg (Sweet)', price: 2100 },
        { label: 'Strawberry (Lrg)', price: 2250 },
        { label: 'Vanilla (Lrg)', price: 2250 },
        { label: 'Banana (Lrg)', price: 2300 },
        { label: 'Unsweet (Lrg)', price: 2450 },
      ],
    },
    {
      id: 'bb-iced-latte-macchiato',
      category: 'coffee-beverages',
      name: 'Iced Latte, Vanilla & Salted Caramel',
      description: 'Freshly pulled double espresso poured over crystal ice and cold milk—choose classic Iced Latte, Iced Vanilla Latte, or Salted Caramel Macchiato.',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Chilled Brew', style: 'primary' },
        { label: 'Uber Eats Price', style: 'subtle' },
      ],
      variants: [
        { label: 'Iced Latte (Reg)', price: 1300 },
        { label: 'Iced Latte (Lrg)', price: 1650 },
        { label: 'Iced Vanilla (Lrg)', price: 1900 },
        { label: 'Salted Caramel (Lrg)', price: 1900 },
      ],
    },
    {
      id: 'bb-flat-white-frostino',
      category: 'coffee-beverages',
      name: 'Flat White, Milo Crunch & Frostinos',
      description: 'Velvety hot Flat White, refreshing Passion Soda Bubbles, signature Milo Crunch, and our rich blended Nutella Frostino.',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Hot & Blended', style: 'primary' },
        { label: 'Barista Bar', style: 'subtle' },
      ],
      variants: [
        { label: 'Flat White', price: 1150 },
        { label: 'Passion Soda', price: 2150 },
        { label: 'Milo Crunch (Lrg)', price: 2200 },
        { label: 'Nutella Frostino', price: 2500 },
      ],
    },

    // --- SIP THE CHRISTMAS MAGIC — OFFICIAL FESTIVE DRINKS MENU (9 Real Butter Boutique Drinks) ---
    {
      id: 'bb-xmas-raspberry-magic',
      category: 'festive-drinks',
      name: 'Raspberry Magic',
      description: 'Tri-layered chilled cocoa, creamy milk, and whipped pink raspberry foam finished with festive holiday sprinkles.',
      image: 'assets/images/drink-raspberry-magic.jpg',
      tags: [
        { label: 'Christmas Special', style: 'rose' },
        { label: 'Iced Layered', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 1650 },
      ],
    },
    {
      id: 'bb-xmas-choco-mocha-frappe',
      category: 'festive-drinks',
      name: 'Choco Mocha Frappe',
      description: 'Rich blended Belgian chocolate and specialty espresso frappe crowned with fluffy whipped cream, choco chips, and a candy cane.',
      image: 'assets/images/drink-choco-mocha.jpg',
      tags: [
        { label: 'Festive Frappe', style: 'rose' },
        { label: 'Candy Cane', style: 'primary' },
      ],
      variants: [
        { label: 'Standard', price: 2050 },
      ],
    },
    {
      id: 'bb-xmas-banana-milo',
      category: 'festive-drinks',
      name: 'Banana Milo',
      description: 'Nostalgic Sri Lankan Milo chocolate malt layered beneath velvety chilled banana milk and dusted with rich Milo powder.',
      image: 'assets/images/drink-banana-milo.jpg',
      tags: [
        { label: 'Christmas Special', style: 'rose' },
        { label: 'Colombo Classic', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 1850 },
      ],
    },
    {
      id: 'bb-xmas-banana-cloud',
      category: 'festive-drinks',
      name: 'Banana Cloud',
      description: 'Ultra-creamy whipped banana milk topped with a cloud of vanilla cream and luscious golden caramel drizzle.',
      image: 'assets/images/drink-banana-cloud.jpg',
      tags: [
        { label: 'Creamy Cloud', style: 'rose' },
        { label: 'Caramel Swirl', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 2050 },
      ],
    },
    {
      id: 'bb-xmas-nutella-bliss',
      category: 'festive-drinks',
      name: 'Nutella Bliss',
      description: 'Indulgent chilled milk swirled over real hazelnut Nutella chocolate fudge—smooth, rich, and irresistibly comforting.',
      image: 'assets/images/drink-nutella-bliss.jpg',
      tags: [
        { label: 'Real Nutella', style: 'rose' },
        { label: 'Chilled', style: 'primary' },
      ],
      variants: [
        { label: 'Standard', price: 1900 },
      ],
    },
    {
      id: 'bb-xmas-pink-frost',
      category: 'festive-drinks',
      name: 'Pink Frost',
      description: 'Butter Boutique’s signature berry-pink festive creation swirled with strawberry cream, whipped frosting, and a classic candy cane.',
      image: 'assets/images/drink-pink-frost.jpg',
      tags: [
        { label: 'Signature Pink', style: 'rose' },
        { label: 'Limited Edition', style: 'primary' },
      ],
      variants: [
        { label: 'Standard', price: 1850 },
      ],
    },
    {
      id: 'bb-xmas-tiramisu-mocha',
      category: 'festive-drinks',
      name: 'Tiramisu Mocha',
      description: 'Bold dark mocha espresso layered beneath silky tiramisu-inspired mascarpone milk and dusted with fine cocoa.',
      image: 'assets/images/drink-tiramisu-mocha.jpg',
      tags: [
        { label: 'Coffee Lover', style: 'primary' },
        { label: 'Christmas Special', style: 'rose' },
      ],
      variants: [
        { label: 'Standard', price: 1850 },
      ],
    },
    {
      id: 'bb-xmas-mango-matcha',
      category: 'festive-drinks',
      name: 'Mango Paradise Matcha',
      description: 'Tropical golden Sri Lankan mango puree layered with chilled milk and ceremonial Kyoto green matcha—bright and refreshing.',
      image: 'assets/images/drink-mango-matcha.jpg',
      tags: [
        { label: 'Kyoto Matcha', style: 'rose' },
        { label: 'Tropical Mango', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 1950 },
      ],
    },
    {
      id: 'bb-xmas-banana-shot',
      category: 'festive-drinks',
      name: 'Banana Cool Shot',
      description: 'A punchy chilled espresso shot poured over velvety banana cream—the ultimate sweet afternoon pick-me-up.',
      image: 'assets/images/drink-banana-shot.jpg',
      tags: [
        { label: 'Espresso Shot', style: 'primary' },
        { label: 'Festive Mini', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 1100 },
      ],
    },
  ];

  // Application State
  let activeCategory = 'all';
  const selectedVariantIdx = {};
  MENU_ITEMS.forEach((item) => {
    selectedVariantIdx[item.id] = 0;
  });

  let cart = loadCart();

  // DOM References
  const siteHeader = document.getElementById('site-header');
  const menuGrid = document.getElementById('menu-grid');
  const categoryTabs = document.getElementById('category-tabs');
  const navCartCount = document.getElementById('nav-cart-count');
  const openCartBtn = document.getElementById('open-cart-btn');
  const footerOpenCart = document.getElementById('footer-open-cart');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartBrowseBtn = document.getElementById('cart-browse-btn');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartEmpty = document.getElementById('cart-empty');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartCheckoutForm = document.getElementById('cart-checkout-form');
  const cartFooter = document.getElementById('cart-footer');
  const cartItemSummary = document.getElementById('cart-item-summary');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartGrandTotalEl = document.getElementById('cart-grand-total');
  const cartErrorEl = document.getElementById('cart-error');
  const cartAddressGroup = document.getElementById('cart-address-group');
  const whatsappCheckoutBtn = document.getElementById('whatsapp-checkout-btn');

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  // Custom Cake Form
  const customCakeForm = document.getElementById('custom-cake-form');
  const ccErrorEl = document.getElementById('cc-error');
  const ccModalSubmitBtn = document.getElementById('cc-modal-submit-btn');
  const ccDateInput = document.getElementById('cc-date');

  // Modals
  const confirmationModal = document.getElementById('confirmation-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPreviewText = document.getElementById('modal-preview-text');
  const modalWaLink = document.getElementById('modal-wa-link');
  const modalCopyBtn = document.getElementById('modal-copy-btn');

  // Lightbox
  const lightboxModal = document.getElementById('lightbox-modal');
  const closeLightboxBtn = document.getElementById('close-lightbox-btn');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const toastContainer = document.getElementById('toast-container');

  // Helpers
  function formatLKR(amount) {
    return `LKR ${Number(amount).toLocaleString('en-LK')}`;
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color:var(--gold-light)">✦</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function setMinimumCustomDate() {
    if (!ccDateInput) return;
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 2);
    const yyyy = minDate.getFullYear();
    const mm = String(minDate.getMonth() + 1).padStart(2, '0');
    const dd = String(minDate.getDate()).padStart(2, '0');
    ccDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // =========================================================================
  // Menu Rendering & Variant Selection
  // =========================================================================
  function renderMenu() {
    const filtered = activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

    menuGrid.innerHTML = filtered
      .map((item) => {
        const vIdx = selectedVariantIdx[item.id] ?? 0;
        const activeVariant = item.variants[vIdx];

        const tagsHtml = item.tags
          .map((t) => `<span class="p-tag p-tag-${t.style}">${t.label}</span>`)
          .join('');

        const variantsHtml = item.variants
          .map(
            (v, idx) => `
            <button
              type="button"
              class="variant-btn ${idx === vIdx ? 'active' : ''}"
              data-product-id="${item.id}"
              data-variant-idx="${idx}"
              aria-pressed="${idx === vIdx}"
            >
              ${v.label}
            </button>`
          )
          .join('');

        return `
          <article class="product-card" data-product-card="${item.id}">
            <div class="product-media">
              <img src="${item.image}" onerror="this.onerror=null;this.src='assets/images/cake-chocolate.jpg';" alt="${item.name}" loading="lazy" />
              <div class="product-tags">${tagsHtml}</div>
            </div>
            <div class="product-body">
              <span class="product-category-label">${CATEGORY_LABELS[item.category]}</span>
              <h3 class="product-title">${item.name}</h3>
              <p class="product-desc">${item.description}</p>

              <div class="variant-section">
                <span class="variant-label">Select Size / Option</span>
                <div class="variant-pills">${variantsHtml}</div>
              </div>

              <div class="product-footer">
                <div class="product-price-wrap">
                  <span class="price-currency">Price</span>
                  <span class="product-price" data-price-for="${item.id}">${formatLKR(activeVariant.price)}</span>
                </div>
                <button type="button" class="btn-add-cart" data-add-id="${item.id}">
                  <span>+ Add to Order</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Handle category filter clicks
  categoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    activeCategory = btn.dataset.category;

    categoryTabs.querySelectorAll('.cat-tab').forEach((tab) => {
      const isActive = tab === btn;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    renderMenu();
  });

  // Handle variant clicks and Add to Order clicks inside menuGrid
  menuGrid.addEventListener('click', (e) => {
    const variantBtn = e.target.closest('.variant-btn');
    if (variantBtn) {
      const productId = variantBtn.dataset.productId;
      const idx = Number(variantBtn.dataset.variantIdx);
      const product = MENU_ITEMS.find((p) => p.id === productId);
      if (!product) return;

      selectedVariantIdx[productId] = idx;

      // Update active button state in this card
      const card = variantBtn.closest('.product-card');
      card.querySelectorAll('.variant-btn').forEach((b) => {
        const active = Number(b.dataset.variantIdx) === idx;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      // Dynamically update price with subtle animation
      const priceEl = card.querySelector(`[data-price-for="${productId}"]`);
      if (priceEl) {
        priceEl.textContent = formatLKR(product.variants[idx].price);
        priceEl.classList.remove('price-pop');
        void priceEl.offsetWidth;
        priceEl.classList.add('price-pop');
        setTimeout(() => priceEl.classList.remove('price-pop'), 260);
      }
      return;
    }

    const addBtn = e.target.closest('.btn-add-cart');
    if (addBtn) {
      const productId = addBtn.dataset.addId;
      const product = MENU_ITEMS.find((p) => p.id === productId);
      if (!product) return;
      const vIdx = selectedVariantIdx[productId] ?? 0;
      const variant = product.variants[vIdx];

      addToCart({
        id: product.id,
        name: product.name,
        variant: variant.label,
        price: variant.price,
        image: product.image,
      });

      // Micro feedback on button
      const origHtml = addBtn.innerHTML;
      addBtn.classList.add('added');
      addBtn.innerHTML = '<span>✓ Added</span>';
      setTimeout(() => {
        addBtn.classList.remove('added');
        addBtn.innerHTML = origHtml;
      }, 950);
    }
  });

  // Claim Special Highlights buttons & jump-to-festive helper
  document.querySelectorAll('.claim-offer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.jumpCategory) {
        const targetTab = categoryTabs.querySelector(`[data-category="${btn.dataset.jumpCategory}"]`);
        if (targetTab) targetTab.click();
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const offer = OFFERS[btn.dataset.offerId];
      if (!offer) return;
      addToCart(offer);
      openCartDrawer();
    });
  });

  // =========================================================================
  // Cart State Management & Drawer UI
  // =========================================================================
  function addToCart(entry) {
    const key = `${entry.id}__${entry.variant}`;
    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        id: entry.id,
        name: entry.name,
        variant: entry.variant,
        price: entry.price,
        image: entry.image,
        qty: 1,
      });
    }
    saveCart();
    renderCart();
    bumpCartBadge();
    showToast(`Added ${entry.name} (${entry.variant}) to your order`);
  }

  function updateCartQty(key, delta) {
    const idx = cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(key) {
    cart = cart.filter((i) => i.key !== key);
    saveCart();
    renderCart();
  }

  function bumpCartBadge() {
    navCartCount.classList.remove('bump');
    void navCartCount.offsetWidth;
    navCartCount.classList.add('bump');
    setTimeout(() => navCartCount.classList.remove('bump'), 300);
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    navCartCount.textContent = String(totalCount);
    cartItemSummary.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'} selected`;
    cartSubtotalEl.textContent = formatLKR(subtotal);
    cartGrandTotalEl.textContent = formatLKR(subtotal);

    const hasItems = cart.length > 0;
    cartEmpty.style.display = hasItems ? 'none' : 'block';
    cartItemsList.style.display = hasItems ? 'grid' : 'none';
    cartCheckoutForm.style.display = hasItems ? 'block' : 'none';
    cartFooter.style.display = hasItems ? 'block' : 'none';

    if (!hasItems) {
      cartItemsList.innerHTML = '';
      cartErrorEl.textContent = '';
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item-row" data-cart-key="${item.key}">
          <img src="${item.image}" onerror="this.onerror=null;this.src='assets/images/cake-chocolate.jpg';" alt="${item.name}" class="cart-item-img" />
          <div>
            <div class="cart-item-top">
              <span class="cart-item-title">${item.name}</span>
              <button type="button" class="cart-remove-btn" data-remove="${item.key}" aria-label="Remove ${item.name}">&times;</button>
            </div>
            <span class="cart-item-variant">${item.variant}</span>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-qty-minus="${item.key}" aria-label="Decrease quantity">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-plus="${item.key}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-item-price">${formatLKR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  cartItemsList.addEventListener('click', (e) => {
    const minus = e.target.closest('[data-qty-minus]');
    if (minus) return updateCartQty(minus.dataset.qtyMinus, -1);

    const plus = e.target.closest('[data-qty-plus]');
    if (plus) return updateCartQty(plus.dataset.qtyPlus, 1);

    const rem = e.target.closest('[data-remove]');
    if (rem) return removeCartItem(rem.dataset.remove);
  });

  // Order Type toggle (shows delivery address field only for Delivery)
  document.querySelectorAll('input[name="orderType"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!cartAddressGroup) return;
      cartAddressGroup.style.display = radio.value === 'Delivery' ? 'block' : 'none';
    });
  });

  function openCartDrawer() {
    cartBackdrop.classList.add('open');
    cartDrawer.classList.add('open');
    cartBackdrop.setAttribute('aria-hidden', 'false');
    cartDrawer.setAttribute('aria-hidden', 'false');
    openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    cartBackdrop.classList.remove('open');
    cartDrawer.classList.remove('open');
    cartBackdrop.setAttribute('aria-hidden', 'true');
    cartDrawer.setAttribute('aria-hidden', 'true');
    openCartBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  openCartBtn.addEventListener('click', openCartDrawer);
  closeCartBtn.addEventListener('click', closeCartDrawer);
  cartBackdrop.addEventListener('click', closeCartDrawer);

  if (footerOpenCart) {
    footerOpenCart.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  }

  if (cartBrowseBtn) {
    cartBrowseBtn.addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // =========================================================================
  // WhatsApp Order Formatter & Checkout
  // =========================================================================
  whatsappCheckoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;

    const name = document.getElementById('cart-customer-name').value.trim();
    const phone = document.getElementById('cart-customer-phone').value.trim();
    const address = document.getElementById('cart-customer-address').value.trim();
    const notes = document.getElementById('cart-order-notes').value.trim();
    const orderType = document.querySelector('input[name="orderType"]:checked')?.value || 'Delivery';

    if (!name || !phone) {
      cartErrorEl.textContent = 'Please enter your Name and Contact Number to place your order.';
      return;
    }

    cartErrorEl.textContent = '';

    const grandTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsText = cart
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (${item.variant}) × ${item.qty} — ${formatLKR(item.price * item.qty)}`
      )
      .join('\n');

    const lines = [
      '✨ *NEW ORDER — BUTTER BOUTIQUE COLOMBO* ✨',
      '━━━━━━━━━━━━━━━━━━━━━━',
      `📋 *Order Type:* ${orderType}`,
      `👤 *Customer:* ${name}`,
      `📞 *Contact:* ${phone}`,
    ];

    if (orderType === 'Delivery' && address) {
      lines.push(`📍 *Delivery Address:* ${address}`);
    }

    lines.push(
      '━━━━━━━━━━━━━━━━━━━━━━',
      '🍰 *Order Summary:*',
      itemsText,
      '━━━━━━━━━━━━━━━━━━━━━━',
      `💰 *Total Amount:* *${formatLKR(grandTotal)}*`
    );

    if (notes) {
      lines.push(`📝 *Special Notes:* ${notes}`);
    }

    lines.push('', 'Please confirm availability & estimated timing. Thank you! 💛');

    const formattedMsg = lines.join('\n');
    const waUrl = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(formattedMsg)}`;

    closeCartDrawer();
    openConfirmationModal({
      title: 'Your Order Bill is Ready!',
      desc: 'Review your formatted Butter Boutique order below. Click "Open WhatsApp Now" to send directly to our Colombo café team.',
      message: formattedMsg,
      waUrl,
    });

    // Attempt to open WhatsApp directly in a new tab as well
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  // =========================================================================
  // Custom Cake Inquiry Form
  // =========================================================================
  function buildCustomCakeInquiry() {
    const occasion = document.getElementById('cc-occasion').value;
    const flavor = document.getElementById('cc-flavor').value;
    const weight = document.querySelector('input[name="weight"]:checked')?.value || '1 kg';
    const eventDate = document.getElementById('cc-date').value;
    const cakeMessage = document.getElementById('cc-message').value.trim() || 'None specified';
    const name = document.getElementById('cc-name').value.trim();
    const phone = document.getElementById('cc-phone').value.trim();
    const notes = document.getElementById('cc-notes').value.trim() || 'Will share inspiration photos on WhatsApp.';

    if (!occasion || !flavor || !eventDate || !name || !phone) {
      ccErrorEl.textContent = 'Please fill in all required fields (* Occasion, Flavor, Event Date, Name, and Contact Number).';
      return null;
    }

    ccErrorEl.textContent = '';

    const refId = `BB-${Math.floor(1000 + Math.random() * 9000)}`;
    const message = [
      `🎂 *CUSTOM CAKE INQUIRY (${refId}) — BUTTER BOUTIQUE*`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      `🎉 *Occasion:* ${occasion}`,
      `🍰 *Preferred Flavor:* ${flavor}`,
      `⚖️ *Cake Weight:* ${weight}`,
      `📅 *Event Date:* ${eventDate}`,
      `✍️ *Message on Cake:* "${cakeMessage}"`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      `👤 *Client Name:* ${name}`,
      `📞 *Contact:* ${phone}`,
      `🎨 *Design & Dietary Notes:* ${notes}`,
      '',
      'Kindly advise on availability and bespoke pricing. Thank you! ✨',
    ].join('\n');

    return {
      refId,
      message,
      waUrl: `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`,
    };
  }

  customCakeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inquiry = buildCustomCakeInquiry();
    if (!inquiry) return;

    openConfirmationModal({
      title: `Custom Inquiry ${inquiry.refId} Ready`,
      desc: 'Your bespoke cake brief is formatted for our Pastry Atelier team. Continue in WhatsApp to attach reference photos.',
      message: inquiry.message,
      waUrl: inquiry.waUrl,
    });

    window.open(inquiry.waUrl, '_blank', 'noopener,noreferrer');
    showToast(`Custom Cake Inquiry ${inquiry.refId} prepared!`);
  });

  ccModalSubmitBtn.addEventListener('click', () => {
    const inquiry = buildCustomCakeInquiry();
    if (!inquiry) return;

    openConfirmationModal({
      title: `Inquiry ${inquiry.refId} Saved!`,
      desc: 'Our Colombo Cake Atelier team will review your celebration details. You can also send this directly via WhatsApp for instant confirmation.',
      message: inquiry.message,
      waUrl: inquiry.waUrl,
    });
    showToast(`Inquiry ${inquiry.refId} saved successfully!`);
  });

  // =========================================================================
  // Confirmation Modal & Instagram Lightbox
  // =========================================================================
  let lastModalMessage = '';

  function openConfirmationModal({ title, desc, message, waUrl }) {
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalPreviewText.textContent = message;
    modalWaLink.href = waUrl;
    lastModalMessage = message;

    confirmationModal.classList.add('open');
    confirmationModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeConfirmationModal() {
    confirmationModal.classList.remove('open');
    confirmationModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeModalBtn.addEventListener('click', closeConfirmationModal);
  confirmationModal.addEventListener('click', (e) => {
    if (e.target === confirmationModal) closeConfirmationModal();
  });

  modalCopyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(lastModalMessage);
      showToast('Formatted message copied to clipboard!');
    } catch {
      showToast('Select and copy the message from the preview box.');
    }
  });

  // Instagram Lightbox
  document.querySelectorAll('.insta-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      lightboxImg.src = tile.dataset.img;
      lightboxImg.alt = tile.dataset.caption;
      lightboxCaption.textContent = tile.dataset.caption;
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Escape key closes active overlays
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (confirmationModal.classList.contains('open')) closeConfirmationModal();
    if (lightboxModal.classList.contains('open')) closeLightbox();
    if (cartDrawer.classList.contains('open')) closeCartDrawer();
  });

  // =========================================================================
  // Sticky Header, Active Section Spy, Mobile Menu & Scroll Reveal
  // =========================================================================
  function handleScroll() {
    siteHeader.classList.toggle('scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNavDrawer.classList.toggle('open');
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNavDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavDrawer.classList.remove('open');
      mobileMenuBtn.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNavDrawer.setAttribute('aria-hidden', 'true');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // Scroll Reveal Observer (responsive-safe: reveals early & never leaves elements stuck hidden)
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  function revealVisibleElements() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach((el) => {
      if (el.classList.contains('visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 60) {
        el.classList.add('visible');
        revealObserver.unobserve(el);
      }
    });
  }
  window.addEventListener('scroll', revealVisibleElements, { passive: true });
  revealVisibleElements();

  // Set current year in footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initialize UI
  setMinimumCustomDate();
  renderMenu();
  renderCart();
})();
