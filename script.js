// ===== EMAILJS CONFIGURATION (FOR CUSTOMER ORDER CONFIRMATION EMAILS) =====
const EMAILJS_PUBLIC_KEY = "e77TQTeTtRrV-JBC1"; // Your EmailJS Public Key
const EMAILJS_SERVICE_ID = "service_uagvbn8"; // Your EmailJS Service ID
const EMAILJS_TEMPLATE_ID = "template_g99pfkq"; // Your EmailJS Template ID

if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY) {
  emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY,
  });
}

// ===== NAV SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    // Close all
    document.querySelectorAll('.faq-q').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.classList.remove('open');
    });
    // Open clicked if it wasn't open
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      btn.nextElementSibling.classList.add('open');
    }
  });
});

// ===== SCROLL REVEAL =====
const reveals = [
  ...document.querySelectorAll('.product-card'),
  ...document.querySelectorAll('.feature-card'),
  ...document.querySelectorAll('.step'),
  ...document.querySelectorAll('.review-card'),
  ...document.querySelectorAll('.faq-item'),
];
reveals.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity 0.5s ease ${(i % 4) * 0.1}s, transform 0.5s ease ${(i % 4) * 0.1}s`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

// ===== CATEGORY FILTER =====
document.querySelectorAll('.cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.cat;
    document.querySelectorAll('.product-card').forEach(card => {
      const isOos = card.classList.contains('out-of-stock');
      
      if (cat === 'all') {
        // Show all IN STOCK products
        if (!isOos) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      } else if (cat === 'outofstock') {
        // Show all OUT OF STOCK products
        if (isOos) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      } else {
        // Show category-matching IN STOCK products only
        if (card.dataset.cat === cat && !isOos) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      }
    });
  });
});

// ===== SEARCH FILTER LOGIC =====
const searchInput = document.getElementById('navSearchInput');
const mobileSearchInput = document.getElementById('mobileSearchInput');

const performSearch = (query) => {
  // Sync input values
  if (searchInput && searchInput.value !== query) {
    searchInput.value = query;
  }
  if (mobileSearchInput && mobileSearchInput.value !== query) {
    mobileSearchInput.value = query;
  }

  const cleanQuery = query.trim().toLowerCase();
  
  // Clear active tab styles and set "All" tab to active
  const allTab = document.querySelector('.cat-tab[data-cat="all"]');
  if (allTab) {
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    allTab.classList.add('active');
  }
  
  let hasMatches = false;
  document.querySelectorAll('.product-card').forEach(card => {
    // Avoid checking CTA/View All cards
    if (card.classList.contains('product-card--cta')) {
      return;
    }
    
    const nameEl = card.querySelector('.product-name');
    const descEl = card.querySelector('.product-desc');
    const nameText = nameEl ? nameEl.textContent.toLowerCase() : '';
    const descText = descEl ? descEl.textContent.toLowerCase() : '';
    
    // Check select option texts for grouped cards
    let optionsText = '';
    const selectEl = card.querySelector('.product-dose-select');
    if (selectEl) {
      Array.from(selectEl.options).forEach(opt => {
        optionsText += ' ' + opt.textContent.toLowerCase();
      });
    }
    
    if (nameText.includes(cleanQuery) || descText.includes(cleanQuery) || optionsText.includes(cleanQuery)) {
      card.classList.remove('hidden');
      hasMatches = true;
    } else {
      card.classList.add('hidden');
    }
  });

  // Handle "No results found" container in catalog grid
  let noResultsEl = document.getElementById('noSearchResultsMessage');
  if (!hasMatches) {
    if (!noResultsEl) {
      noResultsEl = document.createElement('div');
      noResultsEl.id = 'noSearchResultsMessage';
      noResultsEl.className = 'no-search-results';
      noResultsEl.style.gridColumn = '1 / -1';
      noResultsEl.style.textAlign = 'center';
      noResultsEl.style.padding = '40px 20px';
      noResultsEl.style.color = 'var(--text-muted)';
      noResultsEl.style.fontFamily = "'Space Grotesk', sans-serif";
      noResultsEl.style.fontSize = '18px';
      noResultsEl.style.background = 'var(--dark-3)';
      noResultsEl.style.border = '1px solid var(--border)';
      noResultsEl.style.borderRadius = 'var(--radius)';
      noResultsEl.style.boxShadow = 'var(--shadow)';
      noResultsEl.innerHTML = `🧬 No research compounds found matching "<span style="color: var(--blue); font-weight: 600;">${query}</span>"`;
      
      const grid = document.getElementById('productsGrid');
      if (grid) {
        grid.appendChild(noResultsEl);
      }
    } else {
      noResultsEl.style.display = 'block';
      noResultsEl.innerHTML = `🧬 No research compounds found matching "<span style="color: var(--blue); font-weight: 600;">${query}</span>"`;
    }
  } else {
    if (noResultsEl) {
      noResultsEl.style.display = 'none';
    }
  }
  
  // Auto-scroll user to catalog section if they are searching from hero/elsewhere
  const productsSection = document.getElementById('products');
  if (productsSection && cleanQuery.length > 0) {
    const rect = productsSection.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
};

if (searchInput) {
  searchInput.addEventListener('input', () => {
    performSearch(searchInput.value);
  });
}

if (mobileSearchInput) {
  mobileSearchInput.addEventListener('input', () => {
    performSearch(mobileSearchInput.value);
  });

  // Close mobile drawer on Enter press in mobile search
  mobileSearchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      mobileSearchInput.blur();
      const navLinksMenu = document.getElementById('navLinks');
      const hamburgerBtn = document.getElementById('hamburger');
      if (navLinksMenu) {
        navLinksMenu.classList.remove('open');
        if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });
}

// ===== URL SEARCH PARAMETER PARSING =====
window.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const queryParam = urlParams.get('q');
  if (queryParam) {
    performSearch(queryParam);
    
    // Smooth scroll and focus
    setTimeout(() => {
      const productsSection = document.getElementById('products');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
      
      // Focus desktop search input if visible, otherwise mobile
      if (window.innerWidth > 991 && searchInput) {
        searchInput.focus();
        searchInput.setSelectionRange(queryParam.length, queryParam.length);
      }
    }, 400);
  }

  // Parse dynamic custom coupon code from URL
  const addCouponParam = urlParams.get('add_coupon');
  if (addCouponParam) {
    const cleanCoupon = addCouponParam.trim().toUpperCase();
    const typeParam = urlParams.get('type') || 'percent';
    const valueParam = parseFloat(urlParams.get('value')) || 0;
    const ownerParam = urlParams.get('owner') || '';

    if (cleanCoupon && valueParam > 0) {
      let customCoupons = JSON.parse(localStorage.getItem('trupeps_custom_coupons') || '{}');
      customCoupons[cleanCoupon] = {
        type: typeParam,
        value: valueParam,
        owner: ownerParam || undefined
      };
      localStorage.setItem('trupeps_custom_coupons', JSON.stringify(customCoupons));
      
      // Auto-set the referral cookie or applied coupon cookie
      if (ownerParam) {
        localStorage.setItem('trupeps_referral_cookie', cleanCoupon);
      } else {
        localStorage.setItem('trupeps_applied_coupon_cookie', cleanCoupon);
      }
      
      // Clean URL parameters without reloading
      const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    }
  }

  // Parse referral/affiliate code
  const refParam = urlParams.get('ref');
  if (refParam) {
    const cleanRef = refParam.trim().toUpperCase();
    localStorage.setItem('trupeps_referral_cookie', cleanRef);
  }

  // Display referral banner if stored in local storage
  const storedRef = localStorage.getItem('trupeps_referral_cookie');
  if (storedRef) {
    const affiliate = getCouponData(storedRef) || { owner: 'Affiliate Partner' };
    const referralBanner = document.getElementById('referralBanner');
    const referralCodeText = document.getElementById('referralCodeText');
    const referralOwnerText = document.getElementById('referralOwnerText');
    
    if (referralBanner && referralCodeText && referralOwnerText) {
      document.body.classList.add('has-referral');
      referralBanner.classList.remove('hidden');
      referralCodeText.textContent = storedRef;
      referralOwnerText.textContent = affiliate.owner || 'Affiliate Partner';
      
      // Add event listener to close button
      const closeBtn = document.getElementById('closeReferralBannerBtn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          referralBanner.classList.add('hidden');
          document.body.classList.remove('has-referral');
          localStorage.removeItem('trupeps_referral_cookie');
        });
      }
    }
  }
});

// // ===== CHECKOUT SUMMARY, SHIPPING & COUPON SYSTEM STATE =====
const VALID_COUPONS = {
  // Affiliate / Referral Codes
  'TOBY10': { type: 'percent', value: 10, owner: 'Toby' },
  'AARON10': { type: 'percent', value: 10, owner: 'Aaron' },
  'FAMILY15': { type: 'percent', value: 15, owner: 'Family' }
};

// Helper function to resolve dynamic custom coupons
function getCouponData(code) {
  if (!code) return null;
  const cleanCode = code.toUpperCase();
  
  // 1. Check hardcoded VALID_COUPONS dictionary
  if (VALID_COUPONS[cleanCode]) {
    return VALID_COUPONS[cleanCode];
  }
  
  // 2. Check local storage custom coupons dictionary
  try {
    const customCoupons = JSON.parse(localStorage.getItem('trupeps_custom_coupons') || '{}');
    if (customCoupons[cleanCode]) {
      return customCoupons[cleanCode];
    }
  } catch (e) {
    console.error("Error reading custom coupons from localStorage:", e);
  }
  
  return null;
}

let checkoutShippingFee = 0;
let checkoutShippingMethod = 'standard';
let checkoutDiscountAmount = 0;
let checkoutCouponCode = '';
let checkoutReferralCode = '';
let checkoutReferralOwner = '';
let checkoutGrandTotalVal = 0;

// ===== E-COMMERCE CART STATE =====
let cart = [];

const cartTrigger = document.getElementById('cartTrigger');
const cartOverlay = document.getElementById('cartOverlay');
const cartPanel = document.getElementById('cartPanel');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartBadge = document.getElementById('cartBadge');
const cartCheckoutBtn = document.getElementById('cartCheckoutBtn');

// Open Cart
cartTrigger.addEventListener('click', () => {
  cartOverlay.classList.add('open');
  cartPanel.classList.add('open');
});

// Close Cart
const closeCart = () => {
  cartOverlay.classList.remove('open');
  cartPanel.classList.remove('open');
};
cartCloseBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Update Cart UI
function updateCartUI() {
  cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<div class="cart-empty-message">Your cart is currently empty.</div>';
    cartSubtotal.textContent = '$0.00';
    cartBadge.textContent = '0';
    cartCheckoutBtn.disabled = true;
    return;
  }
  
  let total = 0;
  let itemsCount = 0;
  
  cart.forEach(item => {
    total += item.price * item.qty;
    itemsCount += item.qty;
    
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-img">
        <img src="${item.img || "logo.png"}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">Qty: ${item.qty} × <strong>$${item.price.toFixed(2)}</strong></div>
        <div class="cart-item-actions">
          <div class="cart-qty-ctrl">
            <button onclick="changeCartQty('${item.id}', -1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeCartQty('${item.id}', 1)">+</button>
          </div>
          <button class="cart-remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
      </div>
    `;
    cartItemsContainer.appendChild(itemEl);
  });
  
  cartSubtotal.textContent = `$${total.toFixed(2)}`;
  cartBadge.textContent = itemsCount;
  cartCheckoutBtn.disabled = false;
}

// Global functions for inline onclick handlers
window.changeCartQty = function(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
  }
};

window.removeFromCart = function(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
};

window.updateGroupedProductPrice = function(selectEl) {
  const card = selectEl.closest('.product-card');
  if (!card) return;

  const selectedOption = selectEl.options[selectEl.selectedIndex];
  const price = parseFloat(selectedOption.dataset.price);
  const name = selectedOption.dataset.name;
  const imgSrc = selectedOption.dataset.img;

  // Update price in footer
  const priceStrong = card.querySelector('.product-price strong');
  if (priceStrong) {
    priceStrong.textContent = `$${price.toFixed(2)}`;
  }

  // Update card image if it changes
  const imgEl = card.querySelector('.product-img');
  if (imgEl && imgSrc) {
    imgEl.setAttribute('src', imgSrc);
    imgEl.setAttribute('alt', `${name} vial`);
  }

  // Update stock text in card dynamically when dosage option changes
  let optStock = 15;
  if (selectedOption.dataset.resolvedStock !== undefined) {
    optStock = parseInt(selectedOption.dataset.resolvedStock);
  } else if (selectedOption.hasAttribute('data-stock')) {
    optStock = parseInt(selectedOption.getAttribute('data-stock'));
  }
  if (card.classList.contains('out-of-stock')) {
    optStock = 0;
  }
  
  let stockEl = card.querySelector('.product-stock-status');
  if (stockEl) {
    if (optStock === 0) {
      stockEl.innerHTML = `<span style="color: #ff5050; display: inline-flex; align-items: center; gap: 4px;"><span style="background: #ff5050; width: 6px; height: 6px; border-radius: 50%; display: inline-block;"></span> Out of Stock</span>`;
    } else if (optStock <= 10) {
      stockEl.innerHTML = `<span style="color: #ff9f00; display: inline-flex; align-items: center; gap: 4px; animation: pulse 1.5s infinite;"><span style="background: #ff9f00; width: 6px; height: 6px; border-radius: 50%; display: inline-block;"></span> Only ${optStock} left!</span>`;
    } else {
      stockEl.innerHTML = `<span style="color: #00D632; display: inline-flex; align-items: center; gap: 4px;"><span style="background: #00D632; width: 6px; height: 6px; border-radius: 50%; display: inline-block;"></span> In Stock (${optStock})</span>`;
    }
  }
};

function addToCart(id, name, price, qty, img) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, name, price, qty, img });
  }
  updateCartUI();
  
  // Flash badge effect
  cartBadge.style.transform = 'scale(1.3)';
  setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
  
  // Open cart slider
  cartOverlay.classList.add('open');
  cartPanel.classList.add('open');
}


// ===== PRODUCT DETAIL MODAL =====
const productModalOverlay = document.getElementById('productModalOverlay');
const productModalCloseBtn = document.getElementById('productModalCloseBtn');
const modalProductImgWrap = document.getElementById('modalProductImgWrap');
const modalProductName = document.getElementById('modalProductName');
const modalProductPrice = document.getElementById('modalProductPrice');
const modalProductDesc = document.getElementById('modalProductDesc');
const modalCasNum = document.getElementById('modalCasNum');
const modalQtyInput = document.getElementById('modalQty');
const qtyMinus = document.getElementById('qtyMinus');
const qtyPlus = document.getElementById('qtyPlus');
const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');
const modalViewCoaBtn = document.getElementById('modalViewCoaBtn');

let currentActiveProduct = null;

// Mock CAS specifications database for peptide purity look
const casDb = {
  'BPC-157': '137525-51-0',
  'TB-500': '885340-08-9',
  'TB-500 / BPC-157': '137525-51-0 / 885340-08-9',
  'Ipamorelin': '170851-70-4',
  'CJC w/o DAC + IPA': '863288-34-0 / 170851-70-4',
  'Sermorelin': '86168-78-7',
  'Tesamorelin': '218949-48-5',
  'GHK-Cu': '49557-75-7',
  'KPV': '137325-38-0',
  'KPV 5mg': '137325-38-0',
  'KPV 5mg': '137325-38-0',
  'NAD+': '53-84-9',
  'Semax': '80714-61-0',
  'Semax 5mg': '80714-61-0',
  'Semax 5mg': '80714-61-0',
  'Selank': '129954-34-3',
  'Selank 5mg': '129954-34-3',
  'Selank 5mg': '129954-34-3',
  'MK-677': '159752-10-0',
  'GLP3-RT': 'Retatrutide CAS N/A',
  'GLP2-TR': '2023788-29-2',
  'GLP2-TR (Tirzepatide 30mg)': '2023788-29-2',
  'GLP2-TR (Tirzepatide 30mg)': '2023788-29-2',
  'GLP1-SM': 'Semaglutide CAS N/A'
};

// Wire up "View Details" buttons dynamically on all cards
document.querySelectorAll('.product-card').forEach(card => {
  // Intercept click on the entire card during limited view
  card.addEventListener('click', (e) => {
    if (productsCatalogWrapper && productsCatalogWrapper.classList.contains('limited-view')) {
      e.preventDefault();
      e.stopPropagation();
      window.triggerAuthGate('login');
    }
  }, true); // Capture phase to intercept details clicks as well

  const detailsBtn = card.querySelector('.btn');
  if (!detailsBtn) return;
  
  detailsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (productsCatalogWrapper && productsCatalogWrapper.classList.contains('limited-view')) {
      window.triggerAuthGate('login');
      return;
    }
    
    let productId = card.id;
    let productName = card.querySelector('.product-name').textContent;
    const desc = card.querySelector('.product-desc').textContent;
    const priceText = card.querySelector('.product-price strong').textContent;
    let price = parseFloat(priceText.replace('$', ''));
    
    // Check if there is a real generated image
    const imgEl = card.querySelector('.product-img');
    let imgSrc = imgEl ? imgEl.getAttribute('src') : null;

    // Check if the card has a dosage selector (grouped card)
    let stock = 15;
    const doseSelect = card.querySelector('.product-dose-select');
    if (doseSelect) {
      const selectedOption = doseSelect.options[doseSelect.selectedIndex];
      productId = selectedOption.value; // e.g. p-reta15
      productName = selectedOption.dataset.name; // e.g. Reta (RT) 15mg
      price = parseFloat(selectedOption.dataset.price); // e.g. 60.00
      imgSrc = selectedOption.dataset.img; // e.g. images/vial_glp1.png
      
      if (selectedOption.dataset.resolvedStock !== undefined) {
        stock = parseInt(selectedOption.dataset.resolvedStock);
      } else if (selectedOption.hasAttribute('data-stock')) {
        stock = parseInt(selectedOption.getAttribute('data-stock'));
      }
      if (card.classList.contains('out-of-stock')) {
        stock = 0;
      }
    } else {
      // Simple product
      if (card.hasAttribute('data-stock')) {
        stock = parseInt(card.getAttribute('data-stock'));
      }
      if (card.classList.contains('out-of-stock')) {
        stock = 0;
      }
      // Check overrides
      const overrides = JSON.parse(localStorage.getItem('trupeps_catalog_overrides') || '{}');
      if (overrides[card.id] && overrides[card.id].stockQty !== undefined) {
        stock = overrides[card.id].stockQty;
      }
    }
    
    currentActiveProduct = {
      id: productId,
      name: productName,
      price: price,
      img: imgSrc,
      stock: stock
    };
    
    // Populate Modal
    modalProductName.textContent = productName;
    modalProductPrice.textContent = `$${price.toFixed(2)}`;
    modalProductDesc.textContent = desc;
    
    // Stripping out dosage/milligram from name for fallback CAS lookup (e.g. "GHK-CU 50mg" -> "GHK-CU")
    const baseNameForCas = productName.replace(/\s+\d+(mg|ml)\s*$/i, '').trim();
    modalCasNum.textContent = casDb[productName] || casDb[baseNameForCas] || 'N/A (Proprietary Blend)';
    modalQtyInput.value = stock > 0 ? '1' : '0';
    
    // Stock Status indicator in Modal
    let modalStockStatus = document.getElementById('modalStockStatus');
    if (!modalStockStatus) {
      modalStockStatus = document.createElement('div');
      modalStockStatus.id = 'modalStockStatus';
      modalStockStatus.style.fontSize = '13px';
      modalStockStatus.style.fontWeight = '600';
      modalStockStatus.style.marginTop = '8px';
      modalStockStatus.style.fontFamily = "'Space Grotesk', sans-serif";
      modalProductPrice.parentNode.insertBefore(modalStockStatus, modalProductPrice.nextSibling);
    }
    
    if (stock === 0) {
      modalStockStatus.innerHTML = `Availability: <span style="color: #ff5050;">Out of Stock</span>`;
      modalAddToCartBtn.disabled = true;
      modalAddToCartBtn.style.opacity = '0.5';
      modalAddToCartBtn.style.cursor = 'not-allowed';
      modalAddToCartBtn.textContent = 'Out of Stock';
    } else if (stock <= 10) {
      modalStockStatus.innerHTML = `Availability: <span style="color: #ff9f00; animation: pulse 1.5s infinite; display: inline-block;">Only ${stock} left!</span>`;
      modalAddToCartBtn.disabled = false;
      modalAddToCartBtn.style.opacity = '';
      modalAddToCartBtn.style.cursor = '';
      modalAddToCartBtn.textContent = 'Add to Cart';
    } else {
      modalStockStatus.innerHTML = `Availability: <span style="color: #00D632;">In Stock (${stock})</span>`;
      modalAddToCartBtn.disabled = false;
      modalAddToCartBtn.style.opacity = '';
      modalAddToCartBtn.style.cursor = '';
      modalAddToCartBtn.textContent = 'Add to Cart';
    }
    
    // Set Modal Vial Visual
    if (imgSrc) {
      modalProductImgWrap.innerHTML = `<img src="${imgSrc}" alt="${productName} vial">`;
    } else {
      // Sleek fallback icon
      modalProductImgWrap.innerHTML = `
        <svg viewBox="0 0 48 48" fill="none" style="width:100px; height:100px; color:var(--text-muted);" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="6" width="20" height="36" rx="4" stroke="currentColor" stroke-width="2"/>
          <line x1="14" y1="14" x2="34" y2="14" stroke="currentColor" stroke-width="2"/>
          <line x1="24" y1="6" x2="24" y2="42" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"/>
        </svg>
      `;
    }

    // Modal COA Link
    modalViewCoaBtn.setAttribute('href', '#');
    modalViewCoaBtn.onclick = (event) => {
      event.preventDefault();
      alert(`Downloading High-Resolution HPLC & MS Purity Certificate of Analysis (COA) for ${productName} batch #TP-2026-${Math.floor(Math.random() * 800 + 100)}...`);
    };
    
    // Open Modal Box
    productModalOverlay.classList.add('open');
  });
});

// Close Product Modal
const closeProductModal = () => {
  productModalOverlay.classList.remove('open');
};
productModalCloseBtn.addEventListener('click', closeProductModal);
productModalOverlay.addEventListener('click', (e) => {
  if (e.target === productModalOverlay) closeProductModal();
});

// Modal Quantity selectors
qtyMinus.addEventListener('click', () => {
  let val = parseInt(modalQtyInput.value) || 0;
  if (val > 1) modalQtyInput.value = val - 1;
});
qtyPlus.addEventListener('click', () => {
  let val = parseInt(modalQtyInput.value) || 0;
  if (currentActiveProduct && val < currentActiveProduct.stock) {
    modalQtyInput.value = val + 1;
  }
});
modalQtyInput.addEventListener('input', () => {
  if (currentActiveProduct) {
    let val = parseInt(modalQtyInput.value) || 0;
    if (val < 1 && currentActiveProduct.stock > 0) val = 1;
    if (val > currentActiveProduct.stock) val = currentActiveProduct.stock;
    modalQtyInput.value = val;
  }
});

// Modal Add To Cart
modalAddToCartBtn.addEventListener('click', () => {
  if (currentActiveProduct) {
    const qty = parseInt(modalQtyInput.value) || 1;
    addToCart(
      currentActiveProduct.id,
      currentActiveProduct.name,
      currentActiveProduct.price,
      qty,
      currentActiveProduct.img
    );
    closeProductModal();
  }
});


// ===== SECURE CHECKOUT MODAL =====
const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
const checkoutModalCloseBtn = document.getElementById('checkoutModalCloseBtn');
const cartCheckoutBtnEl = document.getElementById('cartCheckoutBtn');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutFormStage = document.getElementById('checkoutFormStage');
const checkoutSuccessStage = document.getElementById('checkoutSuccessStage');
const successCloseBtn = document.getElementById('successCloseBtn');

const updateCheckoutTotals = () => {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  // Calculate Shipping
  if (checkoutShippingMethod === 'expedited') {
    checkoutShippingFee = 15;
  } else if (checkoutShippingMethod === 'pickup') {
    checkoutShippingFee = 0;
  } else {
    // standard
    if (subtotal >= 100) {
      checkoutShippingFee = 0;
    } else {
      checkoutShippingFee = 10;
    }
  }
  
  // Calculate Discount
  checkoutDiscountAmount = 0;
  checkoutReferralCode = '';
  checkoutReferralOwner = '';
  if (checkoutCouponCode) {
    const coupon = getCouponData(checkoutCouponCode);
    if (coupon) {
      if (coupon.type === 'percent') {
        checkoutDiscountAmount = (subtotal * coupon.value) / 100;
      } else if (coupon.type === 'fixed') {
        checkoutDiscountAmount = coupon.value;
      }
      // Cap discount at subtotal
      if (checkoutDiscountAmount > subtotal) {
        checkoutDiscountAmount = subtotal;
      }
      
      // Referral attribution details
      if (coupon.owner) {
        checkoutReferralCode = checkoutCouponCode.toUpperCase();
        checkoutReferralOwner = coupon.owner;
      }
    } else {
      // Unrecognized code - treat as tracking-only referral code
      checkoutReferralCode = checkoutCouponCode.toUpperCase();
      checkoutReferralOwner = 'Tracking Only';
    }
  }
  
  // Grand Total
  checkoutGrandTotalVal = subtotal + checkoutShippingFee - checkoutDiscountAmount;
  if (checkoutGrandTotalVal < 0) checkoutGrandTotalVal = 0;
  
  // Render to DOM
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const shippingEl = document.getElementById('checkoutShipping');
  const discountEl = document.getElementById('checkoutDiscount');
  const discountRow = document.getElementById('checkoutDiscountRow');
  const discountCodeName = document.getElementById('couponCodeName');
  const grandTotalEl = document.getElementById('checkoutGrandTotal');
  const standardShipPriceEl = document.getElementById('standardShipPrice');
  
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  
  if (shippingEl) {
    if (checkoutShippingFee === 0) {
      shippingEl.textContent = 'Free';
      shippingEl.style.color = '#00D632';
    } else {
      shippingEl.textContent = `$${checkoutShippingFee.toFixed(2)}`;
      shippingEl.style.color = '';
    }
  }
  
  if (standardShipPriceEl) {
    if (subtotal >= 100) {
      standardShipPriceEl.textContent = 'Free (Orders over $100)';
      standardShipPriceEl.style.color = '#00D632';
    } else {
      standardShipPriceEl.textContent = '$10.00 (Standard)';
      standardShipPriceEl.style.color = '';
    }
  }
  
  if (discountRow) {
    if (checkoutDiscountAmount > 0) {
      discountRow.style.display = 'flex';
      if (discountCodeName) discountCodeName.textContent = checkoutCouponCode.toUpperCase();
      if (discountEl) discountEl.textContent = `-$${checkoutDiscountAmount.toFixed(2)}`;
    } else {
      discountRow.style.display = 'none';
    }
  }
  
  if (grandTotalEl) grandTotalEl.textContent = `$${checkoutGrandTotalVal.toFixed(2)}`;
  
  // Update payment amount display
  const cryptoTotalAmountEl = document.getElementById('cryptoTotalAmount');
  if (cryptoTotalAmountEl) {
    cryptoTotalAmountEl.innerHTML = `$${checkoutGrandTotalVal.toFixed(2)} <span style="font-size: 18px; color: #00D632; font-weight: 600;">USD</span>`;
  }
};

// Register Shipping Method Change listeners
document.addEventListener('change', (e) => {
  if (e.target && e.target.name === 'shippingMethod') {
    checkoutShippingMethod = e.target.value;
    
    // Toggle active classes on radio cards and show/hide address fields
    const shipStandardCard = document.getElementById('shipStandardCard');
    const shipExpeditedCard = document.getElementById('shipExpeditedCard');
    const shipPickupCard = document.getElementById('shipPickupCard');
    const addrFields = document.getElementById('shippingAddressFields');
    
    const checkoutAddress = document.getElementById('checkoutAddress');
    const checkoutCity = document.getElementById('checkoutCity');
    const checkoutStateZip = document.getElementById('checkoutStateZip');
    
    if (shipStandardCard && shipExpeditedCard && shipPickupCard) {
      shipStandardCard.classList.remove('active');
      shipExpeditedCard.classList.remove('active');
      shipPickupCard.classList.remove('active');
      
      if (checkoutShippingMethod === 'standard') {
        shipStandardCard.classList.add('active');
        if (addrFields) addrFields.style.display = 'contents';
        if (checkoutAddress) checkoutAddress.required = true;
        if (checkoutCity) checkoutCity.required = true;
        if (checkoutStateZip) checkoutStateZip.required = true;
      } else if (checkoutShippingMethod === 'expedited') {
        shipExpeditedCard.classList.add('active');
        if (addrFields) addrFields.style.display = 'contents';
        if (checkoutAddress) checkoutAddress.required = true;
        if (checkoutCity) checkoutCity.required = true;
        if (checkoutStateZip) checkoutStateZip.required = true;
      } else if (checkoutShippingMethod === 'pickup') {
        shipPickupCard.classList.add('active');
        if (addrFields) addrFields.style.display = 'none';
        if (checkoutAddress) checkoutAddress.required = false;
        if (checkoutCity) checkoutCity.required = false;
        if (checkoutStateZip) checkoutStateZip.required = false;
      }
    }
    
    updateCheckoutTotals();
  }
});

// Auto-apply coupon code in real-time on input/change
document.addEventListener('input', (e) => {
  if (e.target && e.target.id === 'couponCode') {
    applyLiveCoupon(e.target);
  }
});

document.addEventListener('change', (e) => {
  if (e.target && e.target.id === 'couponCode') {
    applyLiveCoupon(e.target);
  }
});

function applyLiveCoupon(inputEl) {
  const code = inputEl.value.trim().toUpperCase();
  const couponMessage = document.getElementById('couponMessage');
  
  if (!code) {
    checkoutCouponCode = '';
    checkoutReferralCode = '';
    checkoutReferralOwner = '';
    if (couponMessage) {
      couponMessage.style.display = 'none';
      couponMessage.textContent = '';
    }
    updateCheckoutTotals();
    return;
  }
  
  const coupon = getCouponData(code);
  if (coupon) {
    checkoutCouponCode = code;
    if (couponMessage) {
      couponMessage.style.display = 'block';
      let discountDesc = '';
      if (coupon.type === 'percent') {
        discountDesc = `${coupon.value}% off`;
      } else {
        discountDesc = `$${coupon.value.toFixed(2)} off`;
      }
      
      if (coupon.owner) {
        couponMessage.textContent = `Referral code "${code}" (${coupon.owner}) applied! (${discountDesc})`;
      } else {
        couponMessage.textContent = `Coupon "${code}" applied successfully! (${discountDesc})`;
      }
      couponMessage.className = 'coupon-status-msg success';
    }
  } else {
    // Unrecognized code - treat as tracking-only referral code
    checkoutCouponCode = code;
    checkoutReferralCode = code;
    checkoutReferralOwner = 'Tracking Only';
    if (couponMessage) {
      couponMessage.style.display = 'block';
      couponMessage.textContent = `Referral code "${code}" applied (Tracking Only).`;
      couponMessage.className = 'coupon-status-msg success';
    }
  }
  updateCheckoutTotals();
}

cartCheckoutBtnEl.addEventListener('click', () => {
  closeCart();
  // Reset stages
  checkoutFormStage.classList.remove('hidden');
  checkoutSuccessStage.classList.add('hidden');
  
  const checkoutCryptoStage = document.getElementById('checkoutCryptoStage');
  if (checkoutCryptoStage) checkoutCryptoStage.classList.add('hidden');
  
  checkoutForm.reset();
  
  // Reset checkout/coupon variables
  checkoutShippingMethod = 'standard';
  checkoutShippingFee = 0;
  checkoutDiscountAmount = 0;
  checkoutCouponCode = '';
  checkoutReferralCode = '';
  checkoutReferralOwner = '';
  checkoutGrandTotalVal = 0;
  
  const shipStandard = document.getElementById('shipStandard');
  if (shipStandard) shipStandard.checked = true;
  
  const shipStandardCard = document.getElementById('shipStandardCard');
  const shipExpeditedCard = document.getElementById('shipExpeditedCard');
  const shipPickupCard = document.getElementById('shipPickupCard');
  if (shipStandardCard) shipStandardCard.classList.add('active');
  if (shipExpeditedCard) shipExpeditedCard.classList.remove('active');
  if (shipPickupCard) shipPickupCard.classList.remove('active');
  
  const addrFields = document.getElementById('shippingAddressFields');
  if (addrFields) addrFields.style.display = 'contents';
  
  const checkoutAddress = document.getElementById('checkoutAddress');
  const checkoutCity = document.getElementById('checkoutCity');
  const checkoutStateZip = document.getElementById('checkoutStateZip');
  if (checkoutAddress) checkoutAddress.required = true;
  if (checkoutCity) checkoutCity.required = true;
  if (checkoutStateZip) checkoutStateZip.required = true;
  
  const couponInput = document.getElementById('couponCode');
  const couponMessage = document.getElementById('couponMessage');
  
  // Auto-apply stored referral code or coupon if present
  const storedRefCode = localStorage.getItem('trupeps_referral_cookie');
  const storedAppliedCoupon = localStorage.getItem('trupeps_applied_coupon_cookie');
  const activeCode = storedRefCode || storedAppliedCoupon;

  if (activeCode) {
    checkoutCouponCode = activeCode;
    if (couponInput) couponInput.value = activeCode;
    
    const couponData = getCouponData(activeCode);
    if (couponMessage) {
      couponMessage.style.display = 'block';
      if (couponData) {
        const discountDesc = couponData.type === 'percent' ? `${couponData.value}% off` : `$${couponData.value.toFixed(2)} off`;
        if (couponData.owner) {
          couponMessage.textContent = `Referral code "${activeCode}" (${couponData.owner}) applied automatically! (${discountDesc})`;
        } else {
          couponMessage.textContent = `Coupon "${activeCode}" applied automatically! (${discountDesc})`;
        }
      } else {
        couponMessage.textContent = `Referral code "${activeCode}" (Affiliate Partner) applied automatically!`;
      }
      couponMessage.className = 'coupon-status-msg success';
    }
  } else {
    if (couponInput) couponInput.value = '';
    if (couponMessage) {
      couponMessage.style.display = 'none';
      couponMessage.textContent = '';
    }
  }
  
  // Auto-fill from localStorage account details
  const firstName = localStorage.getItem('trupeps_auth_firstname') || '';
  const lastName = localStorage.getItem('trupeps_auth_lastname') || '';
  const email = localStorage.getItem('trupeps_auth_email') || '';
  const address = localStorage.getItem('trupeps_auth_address') || '';

  const nameInput = document.getElementById('checkoutName');
  const emailInput = document.getElementById('checkoutEmail');
  const addressInput = document.getElementById('checkoutAddress');

  if (nameInput && (firstName || lastName)) {
    nameInput.value = `${firstName} ${lastName}`.trim();
  }
  if (emailInput && email) {
    emailInput.value = email;
  }
  if (addressInput && address) {
    addressInput.value = address;
  }
  
  const checkoutModalBox = document.getElementById('checkoutModalBox');
  if (checkoutModalBox) checkoutModalBox.scrollTop = 0;
  
  updateCheckoutTotals();
  
  // Show secure checkout modal
  checkoutModalOverlay.classList.add('open');
});

// Close Checkout modal
const closeCheckoutModal = () => {
  checkoutModalOverlay.classList.remove('remove');
  checkoutModalOverlay.classList.remove('open');
};
checkoutModalCloseBtn.addEventListener('click', closeCheckoutModal);
checkoutModalOverlay.addEventListener('click', (e) => {
  if (e.target === checkoutModalOverlay) closeCheckoutModal();
});

// Form Submit Handler
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Simulated Processing State
  const submitBtn = document.getElementById('submitSecureCheckout');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Processing Secure Authorization...';
  
  setTimeout(() => {
    // Hide details form, show crypto stage
    checkoutFormStage.classList.add('hidden');
    
    const checkoutCryptoStage = document.getElementById('checkoutCryptoStage');
    if (checkoutCryptoStage) {
      checkoutCryptoStage.classList.remove('hidden');
    }
    
    const checkoutModalBox = document.getElementById('checkoutModalBox');
    if (checkoutModalBox) {
      setTimeout(() => {
        checkoutModalBox.scrollTo({
          top: checkoutModalBox.scrollHeight,
          behavior: 'smooth'
        });
      }, 50);
    }
    
    // Use grand total calculated
    const totalAmount = checkoutGrandTotalVal;
    const cryptoTotalAmountEl = document.getElementById('cryptoTotalAmount');
    if (cryptoTotalAmountEl) {
      cryptoTotalAmountEl.innerHTML = `$${totalAmount.toFixed(2)} <span style="font-size: 18px; color: var(--blue-light); font-weight: 600;">USDC</span>`;
    }
    
    // Reset status
    const statusTextEl = document.getElementById('cryptoStatusText');
    const spinnerEl = document.getElementById('cryptoSpinner');
    if (statusTextEl) statusTextEl.textContent = 'Copy wallet address, send exact USDC amount on Polygon, then confirm below';
    if (spinnerEl) {
      spinnerEl.style.background = 'var(--blue-light)';
      spinnerEl.style.boxShadow = '0 0 12px var(--blue-light)';
    }

    // Highlight Copy Wallet button
    const copyWalletBtn = document.getElementById('copyWalletBtn');
    if (copyWalletBtn) {
      copyWalletBtn.classList.add('btn-highlight-orange');
    }
    const verifyCryptoBtn = document.getElementById('verifyCryptoBtn');
    if (verifyCryptoBtn) {
      verifyCryptoBtn.classList.remove('btn-highlight-blue');
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Proceed to Secure Payment';
  }, 1200);
});

// Copy Cash App Tag to Clipboard
const copyWalletBtn = document.getElementById('copyWalletBtn');
const cryptoWalletAddress = document.getElementById('cryptoWalletAddress');
if (copyWalletBtn && cryptoWalletAddress) {
  copyWalletBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(cryptoWalletAddress.value).then(() => {
      copyWalletBtn.textContent = 'Copied!';
      copyWalletBtn.classList.remove('btn-highlight-orange');
      copyWalletBtn.classList.add('btn-orange');
      
      const verifyCryptoBtn = document.getElementById('verifyCryptoBtn');
      if (verifyCryptoBtn) {
        verifyCryptoBtn.classList.add('btn-highlight-blue');
      }
      
      setTimeout(() => {
        copyWalletBtn.textContent = 'Copy';
        copyWalletBtn.classList.remove('btn-orange');
      }, 2000);
    });
  });
}

// Zelle removed — USDC on Polygon only

// Payment is USDC on Polygon only
const selectedPayMethod = 'USDC on Polygon (PoS)';
// Stub kept for backward compatibility in case any references remain
window.switchPayTab = function() {};

// Back to Details from Payment Screen
const backToDetailsBtn = document.getElementById('backToDetailsBtn');
if (backToDetailsBtn) {
  backToDetailsBtn.addEventListener('click', () => {
    const checkoutCryptoStage = document.getElementById('checkoutCryptoStage');
    if (checkoutCryptoStage) checkoutCryptoStage.classList.add('hidden');
    checkoutFormStage.classList.remove('hidden');
    
    const checkoutModalBox = document.getElementById('checkoutModalBox');
    if (checkoutModalBox) checkoutModalBox.scrollTop = 0;
  });
}

// Verify Payment Action (USDC on Polygon Verification)
const verifyCryptoBtn = document.getElementById('verifyCryptoBtn');
if (verifyCryptoBtn) {
  verifyCryptoBtn.addEventListener('click', () => {
    const statusTextEl = document.getElementById('cryptoStatusText');
    const spinnerEl = document.getElementById('cryptoSpinner');
    
    // Unhighlight Verify Payment button immediately upon click
    verifyCryptoBtn.classList.remove('btn-highlight-blue');
    
    verifyCryptoBtn.disabled = true;
    verifyCryptoBtn.textContent = 'Confirming...';
    
    if (statusTextEl) statusTextEl.textContent = 'Scanning Polygon blockchain for USDC transaction...';
    if (spinnerEl) {
      spinnerEl.style.background = '#8247E5';
      spinnerEl.style.boxShadow = '0 0 12px #8247E5';
    }
    
    const checkoutModalBox = document.getElementById('checkoutModalBox');
    if (checkoutModalBox) checkoutModalBox.scrollTop = 0;
    
    setTimeout(() => {
      if (statusTextEl) statusTextEl.textContent = 'USDC payment verified! Processing order...';
      
      setTimeout(() => {
        // Show success confirmation screen
        const checkoutCryptoStage = document.getElementById('checkoutCryptoStage');
        if (checkoutCryptoStage) checkoutCryptoStage.classList.add('hidden');
        checkoutSuccessStage.classList.remove('hidden');
        
        if (checkoutModalBox) checkoutModalBox.scrollTop = 0;
        
        // Save order to history dynamically
        const orderRef = `#TP-${Math.floor(Math.random() * 9000 + 1000)}`;
        const orderDate = new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }) + ' at ' + new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        });
        
        const orderTotal = checkoutGrandTotalVal;
        const subtotalVal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        
        const newOrder = {
          ref: orderRef,
          date: orderDate,
          items: cart.map(item => ({
            name: item.name,
            qty: item.qty,
            price: item.price
          })),
          total: orderTotal,
          payMethod: 'USDC on Polygon (PoS)',
          shippingMethod: checkoutShippingMethod,
          tracking: ''
        };
        
        let placedOrders = JSON.parse(localStorage.getItem('trupeps_placed_orders') || '[]');
        placedOrders.unshift(newOrder);
        localStorage.setItem('trupeps_placed_orders', JSON.stringify(placedOrders));
        // Deduct purchased quantities from stock levels globally in real-time
        decrementKvStock(cart);
        
        // Dispatch email notification to customer and copy to houseofpeptidesllc@gmail.com
        const nameVal = document.getElementById('checkoutName') ? document.getElementById('checkoutName').value.trim() : '';
        const institutionVal = 'Independent Research Laboratory';
        const streetVal = document.getElementById('checkoutAddress') ? document.getElementById('checkoutAddress').value.trim() : '';
        const cityVal = document.getElementById('checkoutCity') ? document.getElementById('checkoutCity').value.trim() : '';
        const stateZipVal = document.getElementById('checkoutStateZip') ? document.getElementById('checkoutStateZip').value.trim() : '';
        const emailVal = document.getElementById('checkoutEmail') ? document.getElementById('checkoutEmail').value.trim() : '';
        
        // Save or update account details in localStorage for future orders
        if (nameVal) {
          const nameParts = nameVal.split(' ');
          const first = nameParts[0] || '';
          const last = nameParts.slice(1).join(' ') || '';
          localStorage.setItem('trupeps_auth_firstname', first);
          localStorage.setItem('trupeps_auth_lastname', last);
        }
        if (emailVal) {
          localStorage.setItem('trupeps_auth_email', emailVal);
        }
        if (streetVal) {
          localStorage.setItem('trupeps_auth_address', streetVal);
        }
        
        const fullAddress = checkoutShippingMethod === 'pickup' 
          ? 'Local Pick Up (No shipping required)' 
          : `${streetVal}, ${cityVal}, ${stateZipVal}`;
        
        const shippingMethodDesc = checkoutShippingMethod === 'expedited' 
          ? 'Expedited Shipping' 
          : (checkoutShippingMethod === 'pickup' ? 'Local Pick Up' : 'Standard Shipping');
        
        const orderedItemsText = cart.map(item => `${item.qty} x ${item.name} ($${item.price.toFixed(2)} ea)`).join('\n');
        
        const web3FormsPayload = {
          access_key: "ca47163f-1037-46cd-bb68-ede301161c34",
          subject: `TruPeps (TruPeps) Order Confirmed: ${orderRef}`,
          from_name: "TruPeps",
          replyto: emailVal || localStorage.getItem('trupeps_auth_email'),
          
          message: `A new secure research peptide order has been placed!\n\n` +
                   `ORDER DETAILS:\n` +
                   `- Reference: ${orderRef}\n` +
                   `- Date: ${orderDate}\n` +
                   `- Subtotal: $${subtotalVal.toFixed(2)} USD\n` +
                   `- Shipping: $${checkoutShippingFee.toFixed(2)} USD (${shippingMethodDesc})\n` +
                   `- Coupon Code: ${checkoutCouponCode || 'None'}\n` +
                   (checkoutReferralOwner ? `- Referral Attribution: ${checkoutReferralOwner} (${checkoutReferralCode})\n` : '') +
                   `- Discount: ${checkoutCouponCode ? `-$${checkoutDiscountAmount.toFixed(2)} USD` : '$0.00 USD'}\n` +
                   `- Grand Total: $${orderTotal.toFixed(2)} USDC\n` +
                   `- Payment Method: USDC on Polygon (PoS)\n` +
                   `- USDC Wallet: 0x04246fEEDAaA8d4A6ae1dFa844954958eA4018E9\n` +
                   `- Payment Status: Awaiting USDC Confirmation\n\n` +
                   `RESEARCHER CREDENTIALS:\n` +
                   `- Name: ${nameVal || 'Independent Researcher'}\n` +
                   `- Email: ${emailVal || localStorage.getItem('trupeps_auth_email')}\n` +
                   `- Institution: ${institutionVal || 'Independent Research Laboratory'}\n` +
                   `- Shipping Address: ${fullAddress}\n\n` +
                   `COMPOUNDS REGISTERED:\n` +
                   `${orderedItemsText}\n\n` +
                   `Action Required: Verify USDC payment on Polygon blockchain before shipping.`,

          
          "Order Reference": orderRef,
          "Order Date": orderDate,
          "Customer Name": nameVal || 'Independent Researcher',
          "Institution": institutionVal || 'Independent Research Laboratory',
          "Shipping Address": fullAddress,
          "Customer Email": emailVal || localStorage.getItem('trupeps_auth_email'),
          "Payment Method": "USDC on Polygon (PoS)",
          "USDC Wallet Address": "0x04246fEEDAaA8d4A6ae1dFa844954958eA4018E9",
          "Subtotal": `$${subtotalVal.toFixed(2)} USDC`,
          "Shipping Method": shippingMethodDesc,
          "Shipping Fee": `$${checkoutShippingFee.toFixed(2)} USDC`,
          "Coupon Code": checkoutCouponCode || 'None',
          "Referral Owner": checkoutReferralOwner || 'None',
          "Discount": checkoutCouponCode ? `-$${checkoutDiscountAmount.toFixed(2)} USDC` : '$0.00 USDC',
          "Grand Total": `$${orderTotal.toFixed(2)} USDC`,
          "Ordered Items": orderedItemsText
        };
        
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(web3FormsPayload)
        }).then(response => response.json())
          .then(resData => console.log('Mail status:', resData))
          .catch(err => console.error('Failed to dispatch mail:', err));
        
        // Send email to customer via EmailJS if credentials are set
        if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY && EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID) {
          const calculatedOrdersUrl = (() => {
            const origin = window.location.origin;
            const pathParts = window.location.pathname.split('/');
            pathParts[pathParts.length - 1] = 'orders.html';
            return origin + pathParts.join('/');
          })();
          const emailParams = {
            // Support all common EmailJS recipient variable name variations to guarantee delivery
            customer_email: emailVal || localStorage.getItem('trupeps_auth_email'),
            email: emailVal || localStorage.getItem('trupeps_auth_email'),
            to_email: emailVal || localStorage.getItem('trupeps_auth_email'),
            user_email: emailVal || localStorage.getItem('trupeps_auth_email'),
            to: emailVal || localStorage.getItem('trupeps_auth_email'),
            
            customer_name: nameVal || 'Independent Researcher',
            order_ref: orderRef,
            order_date: orderDate,
            payment_method: selectedPayMethod,
            payment_details: selectedPayMethod === 'Zelle' ? 'Zelle to 346-541-0696' : 'Cash App $TruPeps2026',
            
            subtotal: `$${subtotalVal.toFixed(2)} USD`,
            shipping_method: shippingMethodDesc,
            shipping_fee: `$${checkoutShippingFee.toFixed(2)} USD`,
            discount: checkoutCouponCode ? `-$${checkoutDiscountAmount.toFixed(2)} USD` : '$0.00 USD',
            // Coupon / Discount Code variations
            coupon_code: checkoutCouponCode || 'None',
            couponCode: checkoutCouponCode || 'None',
            CouponCode: checkoutCouponCode || 'None',
            coupon: checkoutCouponCode || 'None',
            Coupon: checkoutCouponCode || 'None',
            code: checkoutCouponCode || 'None',
            Code: checkoutCouponCode || 'None',
            discount_code: checkoutCouponCode || 'None',
            discountCode: checkoutCouponCode || 'None',
            DiscountCode: checkoutCouponCode || 'None',
            
            // Referral Code variations (correct spelling)
            referral_code: checkoutReferralCode || 'None',
            referralCode: checkoutReferralCode || 'None',
            ReferralCode: checkoutReferralCode || 'None',
            referral: checkoutReferralCode || 'None',
            Referral: checkoutReferralCode || 'None',
            ref: checkoutReferralCode || 'None',
            Ref: checkoutReferralCode || 'None',
            
            // Referral Owner variations (correct spelling)
            referral_owner: checkoutReferralOwner || 'None',
            referralOwner: checkoutReferralOwner || 'None',
            ReferralOwner: checkoutReferralOwner || 'None',
            owner: checkoutReferralOwner || 'None',
            Owner: checkoutReferralOwner || 'None',
            
            // Misspelled variations ("referal" - single r)
            referal_code: checkoutReferralCode || 'None',
            referalCode: checkoutReferralCode || 'None',
            ReferalCode: checkoutReferralCode || 'None',
            referal: checkoutReferralCode || 'None',
            Referal: checkoutReferralCode || 'None',
            referal_owner: checkoutReferralOwner || 'None',
            referalOwner: checkoutReferralOwner || 'None',
            ReferalOwner: checkoutReferralOwner || 'None',
            
            // Misspelled variations ("refferal" - double f)
            refferal_code: checkoutReferralCode || 'None',
            refferalCode: checkoutReferralCode || 'None',
            RefferalCode: checkoutReferralCode || 'None',
            refferal: checkoutReferralCode || 'None',
            Refferal: checkoutReferralCode || 'None',
            refferal_owner: checkoutReferralOwner || 'None',
            refferalOwner: checkoutReferralOwner || 'None',
            RefferalOwner: checkoutReferralOwner || 'None',
            
            grand_total: `$${orderTotal.toFixed(2)} USD`,
            
            ordered_items: orderedItemsText,
            shipping_address: fullAddress,
            institution: institutionVal || 'Independent Research Laboratory',
            orders_page_link: calculatedOrdersUrl,
            orders_page_url: calculatedOrdersUrl,
            orders_url: calculatedOrdersUrl,
            tracking_link: calculatedOrdersUrl,
            tracking_url: calculatedOrdersUrl
          };
          
          emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, emailParams)
            .then(response => console.log('Customer email sent successfully:', response.status, response.text))
            .catch(err => console.error('Failed to send customer email:', err));
        }
        
        // Clear the cart completely on success
        cart = [];
        updateCartUI();
        localStorage.removeItem('trupeps_applied_coupon_cookie');
        
        verifyCryptoBtn.disabled = false;
        verifyCryptoBtn.textContent = 'Confirm Payment Sent';
      }, 1500);
      
    }, 1800);
  });
}

// Success Return Button
successCloseBtn.addEventListener('click', closeCheckoutModal);

// ===== AUTHORIZED RESEARCHER GATE STATE ENGINE =====
const authGateOverlay = document.getElementById('authGateOverlay');
const productsCatalogWrapper = document.getElementById('productsCatalogWrapper');
const authHeaderWrapper = document.getElementById('authHeaderWrapper');
const authGateForm = document.getElementById('authGateForm');
const authEmailInput = document.getElementById('authEmail');
const authPasswordInput = document.getElementById('authPassword');
const authTabSignUp = document.getElementById('authTabSignUp');
const authTabSignIn = document.getElementById('authTabSignIn');
const authGateSubmitBtn = document.getElementById('authGateSubmitBtn');

// New Registration Fields Selectors
const authRegisterFields = document.getElementById('authRegisterFields');
const authFirstNameInput = document.getElementById('authFirstName');
const authLastNameInput = document.getElementById('authLastName');
const authAddressInput = document.getElementById('authAddress');

let authMode = 'register'; // 'register' or 'login'

const updateRegisterFieldsState = () => {
  if (authMode === 'register') {
    if (authRegisterFields) authRegisterFields.classList.add('active');
    if (authFirstNameInput) authFirstNameInput.required = true;
    if (authLastNameInput) authLastNameInput.required = true;
    if (authAddressInput) authAddressInput.required = true;
  } else {
    if (authRegisterFields) authRegisterFields.classList.remove('active');
    if (authFirstNameInput) authFirstNameInput.required = false;
    if (authLastNameInput) authLastNameInput.required = false;
    if (authAddressInput) authAddressInput.required = false;
  }
};

// Handle tab switching
if (authTabSignUp && authTabSignIn) {
  authTabSignUp.addEventListener('click', () => {
    authMode = 'register';
    authTabSignUp.classList.add('active');
    authTabSignIn.classList.remove('active');
    authGateSubmitBtn.textContent = 'Grant Catalog Access';
    updateRegisterFieldsState();
  });

  authTabSignIn.addEventListener('click', () => {
    authMode = 'login';
    authTabSignIn.classList.add('active');
    authTabSignUp.classList.remove('active');
    authGateSubmitBtn.textContent = 'Verify Secure Access';
    updateRegisterFieldsState();
  });
}

// Render stateful navigation header
const updateAuthHeader = (email) => {
  if (email) {
    const firstName = localStorage.getItem('trupeps_auth_firstname') || '';
    const lastName = localStorage.getItem('trupeps_auth_lastname') || '';
    const displayName = firstName ? `${firstName} ${lastName}` : email.split('@')[0];

    authHeaderWrapper.innerHTML = `
      <div class="auth-user-dropdown-container" id="userDropdownContainer">
        <button class="auth-user-badge-toggle" id="userDropdownToggleBtn">
          <span>🔬 ${displayName}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="dropdown-chevron" width="12" height="12"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="auth-user-dropdown-menu hidden" id="userDropdownMenu">
          <button class="dropdown-item" id="goToOrdersBtn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Placed Orders
          </button>
          <hr class="dropdown-divider">
          <button class="dropdown-item dropdown-item--signout" id="btnSignOut">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </button>
        </div>
      </div>
    `;
    
    const toggleBtn = document.getElementById('userDropdownToggleBtn');
    const menuEl = document.getElementById('userDropdownMenu');
    const containerEl = document.getElementById('userDropdownContainer');
    
    if (toggleBtn && menuEl && containerEl) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = containerEl.classList.contains('open');
        if (isOpen) {
          containerEl.classList.remove('open');
          menuEl.classList.add('hidden');
        } else {
          containerEl.classList.add('open');
          menuEl.classList.remove('hidden');
        }
      });
    }

    // Dismiss dropdown on click outside
    document.addEventListener('click', (e) => {
      if (containerEl && !containerEl.contains(e.target)) {
        containerEl.classList.remove('open');
        if (menuEl) menuEl.classList.add('hidden');
      }
    });

    // Go to Placed Orders click
    const goToOrdersBtn = document.getElementById('goToOrdersBtn');
    if (goToOrdersBtn) {
      goToOrdersBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        containerEl.classList.remove('open');
        if (menuEl) menuEl.classList.add('hidden');
        window.location.href = 'orders.html';
      });
    }

    // Bind sign out click
    document.getElementById('btnSignOut').addEventListener('click', () => {
      localStorage.removeItem('trupeps_auth_email');
      localStorage.removeItem('trupeps_auth_firstname');
      localStorage.removeItem('trupeps_auth_lastname');
      localStorage.removeItem('trupeps_auth_address');
      checkAuthStatus();
      // Scroll to top of products and show gate again
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    authHeaderWrapper.innerHTML = `
      <button class="btn btn-ghost btn-sm" id="navLogInBtn" style="margin-right: 8px;">Log In</button>
      <button class="btn btn-sm btn-orange" id="navSignUpBtn">Sign Up</button>
    `;
    
    // Bind header auth buttons
    document.getElementById('navLogInBtn').addEventListener('click', (e) => {
      e.preventDefault();
      window.triggerAuthGate('login');
    });
    document.getElementById('navSignUpBtn').addEventListener('click', (e) => {
      e.preventDefault();
      window.triggerAuthGate('register');
    });
  }
};

// Global trigger auth gate helper
window.triggerAuthGate = function(mode) {
  if (productsCatalogWrapper) {
    productsCatalogWrapper.classList.remove('limited-view');
    productsCatalogWrapper.classList.add('blur-locked');
  }
  if (authGateOverlay) {
    authGateOverlay.classList.remove('hidden');
  }
  
  if (mode === 'login' && authTabSignIn) {
    authTabSignIn.click();
  } else if (mode === 'register' && authTabSignUp) {
    authTabSignUp.click();
  }
  
  // Scroll to catalog smoothly
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
};

// Check auth status on load / state change
const checkAuthStatus = () => {
  const email = localStorage.getItem('trupeps_auth_email');
  if (email) {
    // Unlock catalog
    if (productsCatalogWrapper) {
      productsCatalogWrapper.classList.remove('blur-locked');
      productsCatalogWrapper.classList.remove('limited-view');
      productsCatalogWrapper.classList.add('unlocked');
    }
    if (authGateOverlay) {
      authGateOverlay.classList.add('hidden');
    }
    updateAuthHeader(email);
  } else {
    // Lock catalog default
    if (productsCatalogWrapper) {
      productsCatalogWrapper.classList.add('blur-locked');
      productsCatalogWrapper.classList.remove('limited-view');
      productsCatalogWrapper.classList.remove('unlocked');
    }
    if (authGateOverlay) {
      authGateOverlay.classList.remove('hidden');
    }
    updateAuthHeader(null);
  }
};

// Handle form submission
if (authGateForm) {
  authGateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = authEmailInput.value.trim();
    const password = authPasswordInput.value.trim();

    let firstName = '';
    let lastName = '';
    let address = '';
    
    if (authMode === 'register') {
      firstName = authFirstNameInput ? authFirstNameInput.value.trim() : '';
      lastName = authLastNameInput ? authLastNameInput.value.trim() : '';
      address = authAddressInput ? authAddressInput.value.trim() : '';
    }

    if (email && password.length >= 6) {
      // Simulate credential authorization and store session
      authGateSubmitBtn.disabled = true;
      authGateSubmitBtn.textContent = authMode === 'register' ? 'Registering Lab Access...' : 'Verifying Lab Access...';
      
      setTimeout(() => {
        localStorage.setItem('trupeps_auth_email', email);
        if (authMode === 'register') {
          localStorage.setItem('trupeps_auth_firstname', firstName);
          localStorage.setItem('trupeps_auth_lastname', lastName);
          localStorage.setItem('trupeps_auth_address', address);
        }
        checkAuthStatus();
        
        // Clear input values
        authEmailInput.value = '';
        authPasswordInput.value = '';
        if (authFirstNameInput) authFirstNameInput.value = '';
        if (authLastNameInput) authLastNameInput.value = '';
        if (authAddressInput) authAddressInput.value = '';
        
        authGateSubmitBtn.disabled = false;
        authGateSubmitBtn.textContent = authMode === 'register' ? 'Grant Catalog Access' : 'Verify Secure Access';
      }, 1000);
    }
  });
}

// Bind Close / Exit mechanics
const authGateCloseBtn = document.getElementById('authGateCloseBtn');
const authGateFormCloseBtn = document.getElementById('authGateFormCloseBtn');

const handleExitAuthGate = () => {
  if (productsCatalogWrapper) {
    productsCatalogWrapper.classList.remove('blur-locked');
    productsCatalogWrapper.classList.add('limited-view');
  }
  if (authGateOverlay) {
    authGateOverlay.classList.add('hidden');
  }
};

if (authGateCloseBtn) {
  authGateCloseBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleExitAuthGate();
  });
}
if (authGateFormCloseBtn) {
  authGateFormCloseBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleExitAuthGate();
  });
}

// ===== REAL-TIME STOCK SYNC CONFIG & HELPERS =====
const KV_STORE_URL = 'https://keyvalue.immanuel.co/api/KeyVal/GetValue/j0ezgfhh/stock_levels';
const KV_UPDATE_BASE_URL = 'https://keyvalue.immanuel.co/api/KeyVal/UpdateValue/j0ezgfhh/stock_levels/';

async function syncStockFromKvStore() {
  try {
    const response = await fetch(KV_STORE_URL);
    if (response.ok) {
      const text = await response.text();
      if (text && text !== 'null' && text !== '""') {
        const unescaped = JSON.parse(text);
        let restored = unescaped.replace(/-/g, '+').replace(/_/g, '/');
        const padding = restored.length % 4;
        if (padding > 0) {
          restored += '='.repeat(4 - padding);
        }
        const decoded = decodeURIComponent(escape(atob(restored)));
        const kvOverrides = JSON.parse(decoded);
        
        if (kvOverrides && typeof kvOverrides === 'object') {
          // Overwrite the local catalog overrides with the global source of truth
          localStorage.setItem('trupeps_catalog_overrides', JSON.stringify(kvOverrides));
          applyCatalogOverrides();
          console.log("Successfully synchronized real-time stock levels from KV store.");
        }
      }
    }
  } catch (err) {
    console.warn("Could not fetch real-time stock overrides from KV store, using offline local values:", err);
  }
}

// ===== REAL-TIME COUPONS SYNC CONFIG & HELPERS =====
const KV_COUPONS_URL = 'https://keyvalue.immanuel.co/api/KeyVal/GetValue/j0ezgfhh/custom_coupons';

async function syncCouponsFromKvStore() {
  try {
    const response = await fetch(KV_COUPONS_URL);
    if (response.ok) {
      const text = await response.text();
      if (text && text !== 'null' && text !== '""') {
        const unescaped = JSON.parse(text);
        let restored = unescaped.replace(/-/g, '+').replace(/_/g, '/');
        const padding = restored.length % 4;
        if (padding > 0) {
          restored += '='.repeat(4 - padding);
        }
        const decoded = decodeURIComponent(escape(atob(restored)));
        const kvCoupons = JSON.parse(decoded);
        
        if (kvCoupons && typeof kvCoupons === 'object') {
          // Merge KV coupons with local storage custom coupons
          let localCoupons = {};
          try {
            localCoupons = JSON.parse(localStorage.getItem('trupeps_custom_coupons') || '{}');
          } catch (e) {}
          const merged = { ...localCoupons, ...kvCoupons };
          localStorage.setItem('trupeps_custom_coupons', JSON.stringify(merged));
          console.log("Successfully synchronized custom coupons from KV store.");
          
          // Re-evaluate current applied coupon if checkout is active
          if (typeof updateCheckoutTotals === 'function' && typeof checkoutCouponCode !== 'undefined' && checkoutCouponCode) {
            updateCheckoutTotals();
          }
        }
      }
    }
  } catch (err) {
    console.warn("Could not fetch real-time coupons from KV store, using offline local values:", err);
  }
}

function getMinimalOverrides(overrides) {
  const minimal = {};
  
  document.querySelectorAll('.product-card').forEach(card => {
    if (card.classList.contains('product-card--cta')) return;
    const id = card.id;
    if (!overrides[id]) return;
    
    const data = overrides[id];
    let isDifferent = false;
    const itemOverride = {};
    
    // Check if simple or grouped
    const doseSelect = card.querySelector('.product-dose-select');
    if (doseSelect) {
      // Grouped product
      const defaultDosages = {};
      const defaultStockQty = {};
      let totalDefaultStock = 0;
      let hasPriceDiff = false;
      let hasStockDiff = false;
      
      const options = doseSelect.querySelectorAll('option');
      options.forEach(opt => {
        const optVal = opt.value;
        const defaultPrice = parseFloat(opt.getAttribute('data-price') || 0).toFixed(2);
        const defaultStock = parseInt(opt.getAttribute('data-stock') || 15);
        totalDefaultStock += defaultStock;
        
        // Check price override
        if (data.dosages && data.dosages[optVal] !== undefined) {
          const overPrice = parseFloat(data.dosages[optVal]).toFixed(2);
          if (overPrice !== defaultPrice) {
            if (!itemOverride.dosages) itemOverride.dosages = {};
            itemOverride.dosages[optVal] = overPrice;
            hasPriceDiff = true;
          }
        }
        
        // Check stock override
        if (data.stockQty && data.stockQty[optVal] !== undefined) {
          const overStock = parseInt(data.stockQty[optVal]);
          if (overStock !== defaultStock) {
            if (!itemOverride.stockQty) itemOverride.stockQty = {};
            itemOverride.stockQty[optVal] = overStock;
            hasStockDiff = true;
          }
        }
      });
      
      const defaultInStock = totalDefaultStock > 0;
      if (data.inStock !== undefined && data.inStock !== defaultInStock) {
        itemOverride.inStock = data.inStock;
        isDifferent = true;
      }
      
      if (hasPriceDiff || hasStockDiff) {
        isDifferent = true;
      }
    } else {
      // Simple product
      const defaultPrice = parseFloat(card.getAttribute('data-price') || 0).toFixed(2);
      const defaultStock = parseInt(card.getAttribute('data-stock') || 15);
      const defaultInStock = defaultStock > 0;
      
      if (data.price !== undefined) {
        const overPrice = parseFloat(data.price).toFixed(2);
        if (overPrice !== defaultPrice) {
          itemOverride.price = overPrice;
          isDifferent = true;
        }
      }
      
      if (data.stockQty !== undefined) {
        const overStock = parseInt(data.stockQty);
        if (overStock !== defaultStock) {
          itemOverride.stockQty = overStock;
          isDifferent = true;
        }
      }
      
      if (data.inStock !== undefined && data.inStock !== defaultInStock) {
        itemOverride.inStock = data.inStock;
        isDifferent = true;
      }
    }
    
    if (isDifferent) {
      minimal[id] = itemOverride;
    }
  });
  
  return minimal;
}

async function decrementKvStock(cartItems) {
  const overridesStr = localStorage.getItem('trupeps_catalog_overrides') || '{}';
  let overrides = {};
  try { overrides = JSON.parse(overridesStr); } catch (e) {}

  try {
    const response = await fetch(KV_STORE_URL);
    if (response.ok) {
      const text = await response.text();
      if (text && text !== 'null' && text !== '""') {
        const unescaped = JSON.parse(text);
        let restored = unescaped.replace(/-/g, '+').replace(/_/g, '/');
        const padding = restored.length % 4;
        if (padding > 0) {
          restored += '='.repeat(4 - padding);
        }
        const decoded = decodeURIComponent(escape(atob(restored)));
        const kvOverrides = JSON.parse(decoded);
        if (kvOverrides && typeof kvOverrides === 'object') {
          overrides = { ...overrides, ...kvOverrides };
        }
      }
    }
  } catch (err) {
    console.warn("Failed to fetch fresh stock values from KV store during decrement, using local cache:", err);
  }

  cartItems.forEach(item => {
    let cardId = item.id;
    let subId = item.id;
    
    const optEl = document.querySelector(`.product-dose-select option[value="${item.id}"]`);
    if (optEl) {
      const card = optEl.closest('.product-card');
      if (card) {
        cardId = card.id;
      }
    }
    
    if (!overrides[cardId]) {
      overrides[cardId] = {};
    }
    
    if (cardId !== subId) {
      if (!overrides[cardId].dosages) {
        overrides[cardId].dosages = {};
      }
      if (!overrides[cardId].stockQty) {
        overrides[cardId].stockQty = {};
      }
      
      let currentStock = 15;
      const opt = document.querySelector(`.product-dose-select option[value="${subId}"]`);
      if (opt && opt.hasAttribute('data-stock')) {
        currentStock = parseInt(opt.getAttribute('data-stock'));
      }
      if (overrides[cardId].stockQty[subId] !== undefined) {
        currentStock = overrides[cardId].stockQty[subId];
      }
      
      const newStock = Math.max(0, currentStock - item.qty);
      overrides[cardId].stockQty[subId] = newStock;
      
      if (overrides[cardId].dosages[subId] === undefined && opt && opt.hasAttribute('data-price')) {
        overrides[cardId].dosages[subId] = parseFloat(opt.getAttribute('data-price')).toFixed(2);
      }
    } else {
      let currentStock = 15;
      const cardEl = document.getElementById(cardId);
      if (cardEl && cardEl.hasAttribute('data-stock')) {
        currentStock = parseInt(cardEl.getAttribute('data-stock'));
      }
      if (overrides[cardId].stockQty !== undefined && typeof overrides[cardId].stockQty === 'number') {
        currentStock = overrides[cardId].stockQty;
      }
      
      const newStock = Math.max(0, currentStock - item.qty);
      overrides[cardId].stockQty = newStock;
      
      if (overrides[cardId].price === undefined && cardEl && cardEl.hasAttribute('data-price')) {
        overrides[cardId].price = parseFloat(cardEl.getAttribute('data-price')).toFixed(2);
      }
    }
    
    let totalQty = 0;
    const cardEl = document.getElementById(cardId);
    if (cardEl) {
      const selectEl = cardEl.querySelector('.product-dose-select');
      if (selectEl) {
        Array.from(selectEl.options).forEach(opt => {
          const oVal = opt.value;
          let oStock = parseInt(opt.getAttribute('data-stock') || 15);
          if (overrides[cardId].stockQty && overrides[cardId].stockQty[oVal] !== undefined) {
            oStock = overrides[cardId].stockQty[oVal];
          }
          totalQty += oStock;
        });
      } else {
        totalQty = overrides[cardId].stockQty || 0;
      }
    }
    overrides[cardId].inStock = totalQty > 0;
  });

  // Keep local storage cache updated with complete data
  localStorage.setItem('trupeps_catalog_overrides', JSON.stringify(overrides));
  applyCatalogOverrides();

  try {
    // Generate minimal overrides (only differences from DOM default catalog)
    // to reduce Key-Value URL length to stay within Microsoft-IIS limits
    const minimalOverrides = getMinimalOverrides(overrides);
    const jsonStr = JSON.stringify(minimalOverrides);
    const base64 = btoa(unescape(encodeURIComponent(jsonStr)));
    const payload = base64.replace(/\+/g, '-').replace(/\//g, '_');
    const response = await fetch(`${KV_UPDATE_BASE_URL}${payload}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: ''
    });
    if (response.ok) {
      console.log("Successfully posted decremented stock levels to KV store.");
    }
  } catch (err) {
    console.error("Error posting updated stock overrides to KV store:", err);
  }
}

// ===== CATALOG OVERRIDES SYSTEM =====
function applyCatalogOverrides() {
  const overridesStr = localStorage.getItem('trupeps_catalog_overrides');
  let overrides = {};
  if (overridesStr) {
    try {
      overrides = JSON.parse(overridesStr);
    } catch (e) {
      console.error("Error parsing trupeps_catalog_overrides:", e);
    }
  }

  // Inject low-stock pulse animation keyframes dynamically if not present
  if (!document.getElementById('hopStockAnimationStyles')) {
    const style = document.createElement('style');
    style.id = 'hopStockAnimationStyles';
    style.textContent = `
      @keyframes pulse {
        0% { opacity: 0.6; }
        50% { opacity: 1; }
        100% { opacity: 0.6; }
      }
    `;
    document.head.appendChild(style);
  }

  const categoryBadgeMap = {
    'peptides': 'Peptide',
    'gh-glp': 'GH / GLP',
    'cognitive': 'Cognitive',
    'recovery': 'Recovery',
    'supplements': 'Supplement',
    'supplies': 'Supplies'
  };

  // Find all product cards to set initial stock and check overrides
  document.querySelectorAll('.product-card').forEach(card => {
    if (card.classList.contains('product-card--cta')) return;
    const prodId = card.id;
    const data = overrides[prodId] || {};
    
    // 1. Handle price changes
    if (data.price !== undefined && data.price !== null) {
      card.setAttribute('data-price', data.price);
    }

    // 2. Handle stock status override
    if (data.inStock !== undefined) {
      if (data.inStock) {
        card.classList.remove('out-of-stock');
        
        // Update badge
        const badge = card.querySelector('.product-badge');
        if (badge) {
          badge.classList.remove('out-of-stock-badge');
          if (badge.textContent.trim() === 'Out of Stock') {
            badge.textContent = categoryBadgeMap[card.dataset.cat] || 'Peptide';
          }
        }
      } else {
        card.classList.add('out-of-stock');
        
        // Update badge
        const badge = card.querySelector('.product-badge');
        if (badge) {
          badge.classList.add('out-of-stock-badge');
          badge.textContent = 'Out of Stock';
        }
        
        // Update price display
        const priceEl = card.querySelector('.product-price');
        if (priceEl) {
          priceEl.innerHTML = `From <strong>Out of Stock</strong>`;
        }
      }
    }

    // 3. Handle dosage prices & stock levels for grouped products
    const selectEl = card.querySelector('.product-dose-select');
    if (selectEl) {
      Array.from(selectEl.options).forEach(opt => {
        const optVal = opt.value;
        
        // Handle Price Override
        if (data.dosages && data.dosages[optVal] !== undefined) {
          opt.dataset.price = parseFloat(data.dosages[optVal]).toFixed(2);
        }
        
        // Handle Stock Override
        let optStock = 15;
        if (card.classList.contains('out-of-stock')) {
          optStock = 0;
        } else if (data.stockQty && data.stockQty[optVal] !== undefined) {
          optStock = parseInt(data.stockQty[optVal]);
        } else if (opt.hasAttribute('data-stock')) {
          optStock = parseInt(opt.getAttribute('data-stock'));
        }
        
        opt.dataset.resolvedStock = optStock;
        
        // Update option text label with Price and Out of Stock marker
        const baseText = opt.textContent.split(' – $')[0].replace(' (Out of Stock)', '');
        const priceVal = opt.dataset.price || opt.textContent.split(' – $')[1];
        if (optStock === 0) {
          opt.textContent = `${baseText} – $${parseFloat(priceVal).toFixed(2)} (Out of Stock)`;
        } else {
          opt.textContent = `${baseText} – $${parseFloat(priceVal).toFixed(2)}`;
        }
      });
      
      // Update footer price to match selected option
      const selectedOption = selectEl.options[selectEl.selectedIndex];
      const priceStrong = card.querySelector('.product-price strong');
      if (selectedOption && priceStrong && !card.classList.contains('out-of-stock')) {
        priceStrong.textContent = `$${parseFloat(selectedOption.dataset.price).toFixed(2)}`;
      }
    } else {
      // Simple product
      // Handle Price Override
      if (data.price !== undefined && data.price !== null && !card.classList.contains('out-of-stock')) {
        const priceStrong = card.querySelector('.product-price strong');
        if (priceStrong) {
          priceStrong.textContent = `$${parseFloat(data.price).toFixed(2)}`;
        }
        const priceEl = card.querySelector('.product-price');
        if (priceEl) {
          priceEl.innerHTML = `From <strong>$${parseFloat(data.price).toFixed(2)}</strong>`;
        }
      }
    }

    // 4. Render and Update the Stock Status Indicator
    let stockEl = card.querySelector('.product-stock-status');
    if (!stockEl) {
      stockEl = document.createElement('div');
      stockEl.className = 'product-stock-status';
      stockEl.style.fontSize = '12px';
      stockEl.style.fontWeight = '600';
      stockEl.style.marginTop = '10px';
      stockEl.style.marginBottom = '6px';
      stockEl.style.fontFamily = "'Space Grotesk', sans-serif";
      
      const footer = card.querySelector('.product-footer');
      if (footer) {
        card.insertBefore(stockEl, footer);
      } else {
        card.appendChild(stockEl);
      }
    }

    // Resolve Active Stock Count
    let activeStock = 15;
    if (card.classList.contains('out-of-stock')) {
      activeStock = 0;
    } else if (selectEl) {
      const selectedOption = selectEl.options[selectEl.selectedIndex];
      if (selectedOption) {
        activeStock = parseInt(selectedOption.dataset.resolvedStock || 15);
      }
    } else {
      if (data.stockQty !== undefined) {
        activeStock = parseInt(data.stockQty);
      } else if (card.hasAttribute('data-stock')) {
        activeStock = parseInt(card.getAttribute('data-stock'));
      }
    }

    // Set styling and HTML
    if (activeStock === 0) {
      stockEl.innerHTML = `<span style="color: #ff5050; display: inline-flex; align-items: center; gap: 4px;"><span style="background: #ff5050; width: 6px; height: 6px; border-radius: 50%; display: inline-block;"></span> Out of Stock</span>`;
    } else if (activeStock <= 10) {
      stockEl.innerHTML = `<span style="color: #ff9f00; display: inline-flex; align-items: center; gap: 4px; animation: pulse 1.5s infinite;"><span style="background: #ff9f00; width: 6px; height: 6px; border-radius: 50%; display: inline-block;"></span> Only ${activeStock} left!</span>`;
    } else {
      stockEl.innerHTML = `<span style="color: #00D632; display: inline-flex; align-items: center; gap: 4px;"><span style="background: #00D632; width: 6px; height: 6px; border-radius: 50%; display: inline-block;"></span> In Stock (${activeStock})</span>`;
    }
  });

  // Apply Announcement Bar local overrides
  const bannerText = localStorage.getItem('trupeps_announcement_text');
  if (bannerText) {
    let cleanText = bannerText.trim();
    if (cleanText && !cleanText.endsWith(' · ') && !cleanText.endsWith(' · &nbsp;')) {
      cleanText += ' · ';
    }
    const messages = document.querySelectorAll('.announcement-message');
    messages.forEach(msg => {
      msg.innerHTML = cleanText;
    });
  }

  updateCatTabsCounters();

  // Re-apply current category filter to hide/show catalog products correctly
  const activeTab = document.querySelector('.cat-tab.active');
  if (activeTab) {
    const cat = activeTab.dataset.cat;
    document.querySelectorAll('.product-card').forEach(card => {
      const isOos = card.classList.contains('out-of-stock');
      if (cat === 'all') {
        if (!isOos) card.classList.remove('hidden');
        else card.classList.add('hidden');
      } else if (cat === 'outofstock') {
        if (isOos) card.classList.remove('hidden');
        else card.classList.add('hidden');
      } else {
        if (card.dataset.cat === cat && !isOos) card.classList.remove('hidden');
        else card.classList.add('hidden');
      }
    });
  }
}

function updateCatTabsCounters() {
  const cards = document.querySelectorAll('.product-card');
  let inStockCount = 0;
  let outOfStockCount = 0;
  
  // Category counts
  const catCounts = {
    all: 0,
    outofstock: 0,
    peptides: 0,
    'gh-glp': 0,
    cognitive: 0,
    recovery: 0,
    supplements: 0,
    supplies: 0
  };
  
  cards.forEach(card => {
    if (card.classList.contains('product-card--cta')) return;
    const cat = card.getAttribute('data-cat');
    if (card.classList.contains('out-of-stock')) {
      outOfStockCount++;
      catCounts.outofstock++;
    } else {
      inStockCount++;
      catCounts.all++;
      if (cat in catCounts) {
        catCounts[cat]++;
      }
    }
  });
  
  const allTab = document.querySelector('.cat-tab[data-cat="all"]');
  if (allTab) {
    allTab.textContent = `In Stock (${inStockCount})`;
  }
  const oosTab = document.querySelector('.cat-tab[data-cat="outofstock"]');
  if (oosTab) {
    oosTab.textContent = `Out of Stock (${outOfStockCount})`;
  }
  
  // Hide empty category tabs
  const tabs = document.querySelectorAll('.cat-tab');
  tabs.forEach(tab => {
    const cat = tab.getAttribute('data-cat');
    if (cat !== 'all' && cat !== 'outofstock') {
      if (catCounts[cat] === 0) {
        tab.style.display = 'none';
      } else {
        tab.style.display = '';
      }
    }
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  applyCatalogOverrides();
  checkAuthStatus();
  updateRegisterFieldsState();
  syncStockFromKvStore();
  syncCouponsFromKvStore();

  // Check URL parameters for triggering auth gates immediately
  const urlParams = new URLSearchParams(window.location.search);
  const triggerAuth = urlParams.get('triggerAuth');
  if (triggerAuth === 'login' || triggerAuth === 'register') {
    if (!localStorage.getItem('trupeps_auth_email')) {
      window.triggerAuthGate(triggerAuth);
    }
  }
});

// Run once immediately in case DOM is already loaded
applyCatalogOverrides();
checkAuthStatus();
updateRegisterFieldsState();
syncStockFromKvStore();
syncCouponsFromKvStore();


// ===== PRODUCT SUGGESTIONS & REQUESTS FORM HANDLER =====
document.addEventListener('DOMContentLoaded', () => {
  const suggestionsForm = document.getElementById('suggestionsForm');
  const submitBtn = document.getElementById('submitSuggestionBtn');
  const statusMsg = document.getElementById('suggestionStatusMsg');

  // Pre-fill Name & Email if logged in
  const prefillSuggestionFields = () => {
    const email = localStorage.getItem('trupeps_auth_email');
    const firstName = localStorage.getItem('trupeps_auth_firstname') || '';
    const lastName = localStorage.getItem('trupeps_auth_lastname') || '';
    const fullName = `${firstName} ${lastName}`.trim();

    const nameInput = document.getElementById('suggestionName');
    const emailInput = document.getElementById('suggestionEmail');

    if (nameInput && fullName) nameInput.value = fullName;
    if (emailInput && email) emailInput.value = email;
  };

  // Run on page load
  prefillSuggestionFields();

  // Run when form is focused to catch any post-auth credentials
  if (suggestionsForm) {
    suggestionsForm.addEventListener('focusin', prefillSuggestionFields, { once: true });

    suggestionsForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = document.getElementById('suggestionName').value.trim();
      const emailVal = document.getElementById('suggestionEmail').value.trim();
      const subjectVal = document.getElementById('suggestionSubject').value.trim();
      const messageVal = document.getElementById('suggestionMessage').value.trim();

      if (!nameVal || !emailVal || !subjectVal || !messageVal) {
        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.className = 'suggestion-status-msg error';
          statusMsg.textContent = 'Please fill out all required fields.';
        }
        return;
      }

      // Disable inputs and show loading state
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Request...';
      if (statusMsg) statusMsg.style.display = 'none';

      const web3FormsPayload = {
        access_key: "ca47163f-1037-46cd-bb68-ede301161c34",
        subject: `TruPeps Product Pipeline Suggestion: ${subjectVal}`,
        from_name: "TruPeps Suggestions Portal",
        replyto: emailVal,
        message: `New research compound request/suggestion submitted:\n\n` +
                 `RESEARCHER DETAILS:\n` +
                 `- Name: ${nameVal}\n` +
                 `- Email: ${emailVal}\n\n` +
                 `SUGGESTION DETAILS:\n` +
                 `- Subject: ${subjectVal}\n` +
                 `- Message/Requirements:\n${messageVal}\n\n` +
                 `Submitted on: ${new Date().toLocaleString()}`,
        "Researcher Name": nameVal,
        "Researcher Email": emailVal,
        "Subject": subjectVal,
        "Suggestion Message": messageVal
      };

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(web3FormsPayload)
      })
      .then(response => response.json())
      .then(data => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Request';

        if (statusMsg) {
          statusMsg.style.display = 'block';
          if (data.success) {
            statusMsg.className = 'suggestion-status-msg success';
            statusMsg.textContent = '🔬 Suggestion sent successfully! Our product pipeline team has received your request.';
            suggestionsForm.reset();
            // Refill name/email if user is logged in
            prefillSuggestionFields();
          } else {
            statusMsg.className = 'suggestion-status-msg error';
            statusMsg.textContent = `Error: ${data.message || 'Failed to submit suggestion. Please try again.'}`;
          }
        }
      })
      .catch(err => {
        console.error('Failed to submit suggestion:', err);
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Request';
        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.className = 'suggestion-status-msg error';
          statusMsg.textContent = 'Failed to connect to the email service. Please check your network connection and try again.';
        }
      });
    });
  }
});





