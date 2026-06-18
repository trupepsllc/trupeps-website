// ===== AUTHORIZATION PROTECTION GATE =====
const checkAuthOnOrdersPage = () => {
  const email = localStorage.getItem('trupeps_auth_email');
  if (!email) {
    // If not authenticated, redirect back to index.html and signal it to trigger the login gate
    window.location.replace('index.html?triggerAuth=login');
  }
};

// Check immediately on script load to prevent content flashing
checkAuthOnOrdersPage();

document.addEventListener('DOMContentLoaded', () => {
  // Double check auth
  const email = localStorage.getItem('trupeps_auth_email');
  if (!email) return;

  // ===== AUTO-UPDATE TRACKING FROM MAGIC LINK =====
  applyTrackingFromUrl();

  // Initialize UI components
  updateNavbarHeader(email);
  renderOrdersLedger();
  setupHamburgerMenu();
});

// Read ?ref=TP-XXXX&tracking=YYYY from URL and auto-save
function applyTrackingFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get('ref');
  const tracking = params.get('tracking');

  if (!ref || !tracking) return;

  const orders = JSON.parse(localStorage.getItem('trupeps_placed_orders') || '[]');
  let matched = false;

  for (let i = 0; i < orders.length; i++) {
    // Match by ref (handle with or without # prefix)
    const cleanOrderRef = orders[i].ref.replace('#', '').toUpperCase();
    const cleanParamRef = ref.replace('#', '').toUpperCase();

    if (cleanOrderRef === cleanParamRef) {
      orders[i].tracking = tracking;
      matched = true;
      break;
    }
  }

  if (matched) {
    localStorage.setItem('trupeps_placed_orders', JSON.stringify(orders));
    // Clean URL without reloading
    const cleanUrl = window.location.pathname;
    window.history.replaceState({}, '', cleanUrl);
    // Show success toast
    showTrackingToast(`Tracking updated for order #${ref}!`);
  }
}

function showTrackingToast(message) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed; top: 90px; left: 50%; transform: translateX(-50%);
    background: #00D632; color: #fff; padding: 14px 28px; border-radius: 12px;
    font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700;
    box-shadow: 0 8px 28px rgba(0, 214, 50, 0.3); z-index: 99999;
    animation: fadeInDown 0.4s ease;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ===== DYNAMIC NAVBAR HEADER USER ACC BADGE =====
const updateNavbarHeader = (email) => {
  const authHeaderWrapper = document.getElementById('authHeaderWrapper');
  if (!authHeaderWrapper) return;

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
        <a href="index.html#products" class="dropdown-item" style="text-decoration: none;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
          Shop Catalog
        </a>
        <hr class="dropdown-divider">
        <button class="dropdown-item dropdown-item--signout" id="btnSignOut">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          Sign Out
        </button>
      </div>
    </div>
  `;

  // Dropdown interactivity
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

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!containerEl.contains(e.target)) {
        containerEl.classList.remove('open');
        menuEl.classList.add('hidden');
      }
    });
  }

  // Bind Sign Out action
  const btnSignOut = document.getElementById('btnSignOut');
  if (btnSignOut) {
    btnSignOut.addEventListener('click', () => {
      // Clear auth credentials
      localStorage.removeItem('trupeps_auth_email');
      localStorage.removeItem('trupeps_auth_firstname');
      localStorage.removeItem('trupeps_auth_lastname');
      localStorage.removeItem('trupeps_auth_address');
      
      // Redirect to main catalog page
      window.location.replace('index.html');
    });
  }
};

// ===== DYNAMIC PLACED ORDERS LEDGER RENDER ENGINE =====
const renderOrdersLedger = () => {
  const ordersListContainer = document.getElementById('ordersListContainer');
  const statsTotalOrders = document.getElementById('statsTotalOrders');
  const statsTotalSpent = document.getElementById('statsTotalSpent');

  if (!ordersListContainer) return;

  // Retrieve stored orders
  const placedOrders = JSON.parse(localStorage.getItem('trupeps_placed_orders') || '[]');

  // Update Statistics Dashboard
  if (statsTotalOrders) {
    statsTotalOrders.textContent = placedOrders.length;
  }
  if (statsTotalSpent) {
    const totalSpent = placedOrders.reduce((sum, order) => sum + order.total, 0);
    statsTotalSpent.innerHTML = `$${totalSpent.toFixed(2)} <span style="font-size: 13px; font-weight: 500; color: var(--text-muted);">USD</span>`;
  }

  // Clear ledger container
  ordersListContainer.innerHTML = '';

  // Fallback if no orders exist
  if (placedOrders.length === 0) {
    ordersListContainer.innerHTML = `
      <div class="empty-orders-view" style="margin-top: 24px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <h3>No research orders found</h3>
        <p>You have not placed any secure laboratory compound orders yet.</p>
        <a href="index.html#products" class="btn btn-primary" style="margin-top: 8px; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight:600; display:inline-flex; align-items:center;">Explore Peptide Catalog &rarr;</a>
      </div>
    `;
    return;
  }

  // Render order cards
  placedOrders.forEach((order, index) => {
    const card = document.createElement('div');
    card.className = 'order-ledger-card';

    const itemsHtml = order.items.map(item => `
      <div class="order-ledger-item">
        <div class="order-ledger-item-left">
          <span class="order-ledger-item-qty">${item.qty} &times;</span>
          <span class="order-ledger-item-name">${item.name}</span>
        </div>
        <span class="order-ledger-item-total">$${(item.price * item.qty).toFixed(2)}</span>
      </div>
    `).join('');

    const payMethod = order.payMethod || 'Cash App';
    const trackingNum = order.tracking || '';
    const isPickup = order.shippingMethod === 'pickup';

    // Build tracking section
    let trackingHtml = '';
    if (isPickup) {
      trackingHtml = `
        <div class="order-tracking-section" style="margin-top: 12px; padding: 14px 16px; background: rgba(56, 189, 248, 0.06); border: 1px solid rgba(56, 189, 248, 0.18); border-radius: 10px; display: flex; align-items: center; gap: 12px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" style="width: 18px; height: 18px; flex-shrink: 0;"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px;">Local Pick Up</div>
            <div style="font-size: 13px; font-weight: 600; color: var(--white);">Awaiting pick up instructions. Check your email inbox.</div>
          </div>
        </div>
      `;
    } else if (trackingNum) {
      const trackUrl = getTrackingUrl(trackingNum);
      trackingHtml = `
        <div class="order-tracking-section" style="margin-top: 12px; padding: 14px 16px; background: rgba(0, 214, 50, 0.06); border: 1px solid rgba(0, 214, 50, 0.18); border-radius: 10px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
            <svg viewBox="0 0 24 24" fill="none" stroke="#00D632" stroke-width="2" style="width: 18px; height: 18px; flex-shrink: 0;"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
            <div style="min-width: 0;">
              <div style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px;">Tracking Number</div>
              <div style="font-family: 'Space Grotesk', monospace; font-size: 14px; font-weight: 700; color: var(--white); word-break: break-all;">${trackingNum}</div>
            </div>
          </div>
          <a href="${trackUrl}" target="_blank" rel="noopener" class="btn btn-primary" style="padding: 8px 18px; font-size: 12px; font-weight: 700; border-radius: 8px; text-decoration: none; white-space: nowrap; background: #00D632; border-color: #00D632;">Track Package</a>
        </div>
      `;
    } else {
      trackingHtml = `
        <div class="order-tracking-section" style="margin-top: 12px; padding: 14px 16px; background: rgba(255, 255, 255, 0.02); border: 1px dashed var(--border); border-radius: 10px;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" style="width: 16px; height: 16px; flex-shrink: 0;"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
            <span style="font-size: 12px; color: var(--text-muted); font-weight: 500;">Awaiting shipment &mdash; enter tracking number from your email</span>
          </div>
          <div style="display: flex; gap: 8px;">
            <input type="text" id="trackingInput-${index}" placeholder="Enter tracking number..." style="flex: 1; font-family: 'Space Grotesk', monospace; font-size: 13px; background: var(--dark-1); color: var(--white); padding: 10px 14px; border: 1.5px solid var(--border); border-radius: 8px;" />
            <button type="button" class="btn btn-ghost" onclick="saveTracking(${index})" style="padding: 0 16px; font-size: 12px; font-weight: 700; border-radius: 8px; white-space: nowrap;">Save</button>
          </div>
        </div>
      `;
    }

    let statusBadge1 = trackingNum ? '📦 Shipped' : '🟢 Paid & Verified';
    let statusBadge2 = trackingNum ? '🚚 In Transit' : '🧪 Processing';
    if (isPickup) {
      statusBadge1 = '📍 Local Pick Up';
      statusBadge2 = trackingNum ? '📦 Picked Up' : '🧪 Preparing';
    }

    card.innerHTML = `
      <div class="order-ledger-header">
        <div>
          <div class="order-ledger-id">Order Ref: ${order.ref}</div>
          <div class="order-ledger-meta">Placed on ${order.date}</div>
        </div>
        <div class="order-ledger-status-badges">
          <span class="order-ledger-badge order-ledger-badge--verified">${statusBadge1}</span>
          <span class="order-ledger-badge order-ledger-badge--shipping">${statusBadge2}</span>
        </div>
      </div>
      <div class="order-ledger-items-list">
        ${itemsHtml}
      </div>
      ${trackingHtml}
      <div class="order-ledger-footer">
        <span style="color: var(--text-muted); font-weight: 500;">Method: ${payMethod}</span>
        <span class="order-ledger-grand-total">Total: $${order.total.toFixed(2)} USD</span>
      </div>
    `;
    ordersListContainer.appendChild(card);
  });
};

// Save tracking number for an order
window.saveTracking = function(orderIndex) {
  const input = document.getElementById(`trackingInput-${orderIndex}`);
  if (!input || !input.value.trim()) return;

  const orders = JSON.parse(localStorage.getItem('trupeps_placed_orders') || '[]');
  if (orders[orderIndex]) {
    orders[orderIndex].tracking = input.value.trim();
    localStorage.setItem('trupeps_placed_orders', JSON.stringify(orders));
    renderOrdersLedger(); // Re-render to show the saved tracking
  }
};

// Auto-detect carrier and return tracking URL
function getTrackingUrl(trackingNum) {
  const num = trackingNum.replace(/\s/g, '');
  // UPS: starts with 1Z
  if (/^1Z/i.test(num)) {
    return `https://www.ups.com/track?tracknum=${num}`;
  }
  // FedEx: 12, 15, 20, or 22 digits
  if (/^\d{12,22}$/.test(num) && (num.length === 12 || num.length === 15 || num.length === 20 || num.length === 22)) {
    return `https://www.fedex.com/fedextrack/?trknbr=${num}`;
  }
  // Default to USPS (handles most other formats)
  return `https://tools.usps.com/go/TrackConfirmAction?tLabels=${num}`;
}

// ===== HAMBURGER NAVIGATION DRAWER FOR MOBILE DEVICES =====
const setupHamburgerMenu = () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
};

// ===== CROSS-PAGE SEARCH REDIRECTION LOGIC =====
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('navSearchInput');
  const mobileSearchInput = document.getElementById('mobileSearchInput');

  const redirectToSearch = (query) => {
    if (query.trim().length > 0) {
      window.location.href = `index.html?q=${encodeURIComponent(query.trim())}#products`;
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      redirectToSearch(searchInput.value);
    });
  }

  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', () => {
      redirectToSearch(mobileSearchInput.value);
    });
  }
});
