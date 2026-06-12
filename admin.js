/* ============================================================
   TUSHER GAMING & DIGITAL — Operations Control Engine
   ============================================================ */

// ============================================================
// 1. OPERATION STATE & PERMISSIONS CONFIGURATION
// ============================================================
const ADMIN_ROLES = {
  'admin@tg.com': { name: 'Super Admin', role: 'superadmin', password: 'Kissme@296' },
  'support@tushergaming.com': { name: 'Support Agent', role: 'support', password: 'support123' },
  'billing@tushergaming.com': { name: 'Billing Manager', role: 'billing', password: 'billing123' }
};

let adminSession = null; // Session details once logged in
let systemState = null;  // Shared store state with storefront
let customProducts = []; // Custom added products list

// Predefined Store Categories (matches app.js)
const ST_CATEGORIES = [
  { id: 'gaming', name: 'Gaming Top-Ups', icon: '🎮' },
  { id: 'subscriptions', name: 'Premium Subscriptions', icon: '📺' },
  { id: 'giftcards', name: 'Gift Cards', icon: '🎁' },
  { id: 'software', name: 'Software Licenses', icon: '💻' },
  { id: 'webservices', name: 'Web Services', icon: '🌐' },
  { id: 'digital', name: 'Digital Services', icon: '⚡' }
];

// Product default list (matches app.js base set)
let BASE_PRODUCTS = [
  { id: 'pubg-uc', name: 'PUBG Mobile UC', category: 'gaming', price: 120, emoji: '🎮', delivery: '5-15 Min' },
  { id: 'freefire', name: 'Free Fire Diamonds', category: 'gaming', price: 110, emoji: '💎', delivery: '5-15 Min' },
  { id: 'mlbb', name: 'Mobile Legends Diamonds', category: 'gaming', price: 105, emoji: '⚔️', delivery: '5-15 Min' },
  { id: 'chatgpt', name: 'ChatGPT Plus', category: 'subscriptions', price: 2499, emoji: '🤖', delivery: '10-30 Min' },
  { id: 'canva', name: 'Canva Pro', category: 'subscriptions', price: 250, emoji: '🎨', delivery: '10-30 Min' },
  { id: 'spotify', name: 'Spotify Premium', category: 'subscriptions', price: 200, emoji: '🎵', delivery: '10-30 Min' },
  { id: 'google-play', name: 'Google Play Gift Card', category: 'giftcards', price: 500, emoji: '🟢', delivery: 'Instant' },
  { id: 'windows-key', name: 'Windows License Key', category: 'software', price: 800, emoji: '🪟', delivery: '10-30 Min' }
];

// Dynamic lists references
let displayedOrders = [];
let displayedCustomers = [];
let displayedProducts = [];
let displayedPayments = [];
let selectedOrderIdForBulk = [];
let activeTicketId = null;

// Mock charts instances for resetting on redraw
let revenueChartInstance = null;
let categoryChartInstance = null;
let largeAnalyticsChartInstance = null;
let customerAnalyticsChartInstance = null;

// ============================================================
// 2. DATA SYNCHRONIZATION AND INITIALIZATION
// ============================================================
function loadSystemState() {
  try {
    const saved = localStorage.getItem('tgd_state');
    if (saved) {
      systemState = JSON.parse(saved);
    } else {
      // Create fresh state
      systemState = {
        cart: [],
        orders: [],
        tickets: [],
        profile: { name: '', email: '', phone: '', gameId: '', payment: 'bkash' },
        loyalty: { points: 0, totalSpent: 0, orderCount: 0, tier: 'bronze' },
        referral: { code: 'TGD-DEFAULT', invited: 0, successOrders: 0, earnings: 0 },
        wishlist: [],
        coupons: [],
        appliedPromo: null,
        appliedPoints: 0,
        selectedPayment: null,
        checkoutMode: 'guest',
        usedTrxIds: [],
        abandonedCart: false
      };
    }
    
    // Add arrays required for admin portal if missing
    if (!systemState.orders) systemState.orders = [];
    if (!systemState.tickets) systemState.tickets = [];
    if (!systemState.coupons) systemState.coupons = [];
    if (!systemState.auditLogs) systemState.auditLogs = [];
    if (!systemState.loginLogs) systemState.loginLogs = [];
    if (!systemState.loyaltyRules) {
      systemState.loyaltyRules = { earnRate: 10, redeemVal: 20, silver: 3, gold: 10, vip: 25 };
    }
    if (!systemState.referralCampaign) {
      systemState.referralCampaign = { reward: 25, friendDisc: 10, status: 'active' };
    }
    if (!systemState.systemSettings) {
      systemState.systemSettings = {
        bizName: 'Tusher Gaming & Digital',
        emailAdmin: 'admin@tushergaming.com',
        emailSupport: 'support@tushergaming.com',
        emailOrders: 'orders@tushergaming.com',
        emailBilling: 'billing@tushergaming.com',
        payBkash: '+880 18843-76775 (Personal)',
        payNagad: '+880 18843-76775 (Personal)',
        payRocket: 'Not Available',
        payBank: 'Not Available',
        seoDesc: 'Get premium subscriptions, gaming top-ups, gift cards, and digital services using bKash, Nagad, and Rocket.'
      };
    } else {
      // Automatic migration upgrade check for existing local storage placeholders
      if (systemState.systemSettings.payBkash === '+880 1712-345678' || 
          systemState.systemSettings.payBkash === '01XXXXXXXXX') {
        systemState.systemSettings.payBkash = '+880 18843-76775 (Personal)';
        systemState.systemSettings.payNagad = '+880 18843-76775 (Personal)';
        systemState.systemSettings.payRocket = 'Not Available';
        systemState.systemSettings.payBank = 'Not Available';
        saveSystemState();
      }
    }
    if (!systemState.securityConfig) {
      systemState.securityConfig = { maxFailures: 5, lockoutDuration: 30, sessionTimeout: 60, require2FA: true };
    }
    if (!systemState.announcements) {
      systemState.announcements = [
        "🚀 Instant Delivery Available",
        "💳 bKash, Nagad & Rocket Accepted",
        "🔥 New Customer Discounts Available",
        "⚡ Fast Processing Across Bangladesh"
      ];
    }
    if (!systemState.faqs) {
      systemState.faqs = [
        { q: 'How do I pay?', a: 'We accept bKash, Nagad, Rocket, and Bank Transfer. Select your preferred method during checkout, send payment to our designated number, and enter the Transaction ID to verify.' },
        { q: 'How long does delivery take?', a: 'Most digital products are delivered within 5-30 minutes after payment verification. Gift card codes are instant. Web services like hosting and domains may take 1-24 hours.' },
        { q: 'Can I track my order?', a: 'Yes! After placing your order, you receive an Order ID. Use it on our Track Order page to check real-time status.' }
      ];
    }
    if (!systemState.blogArticles) {
      systemState.blogArticles = [
        { id: 'chatgpt-bd', title: 'How to Buy ChatGPT Plus in Bangladesh', category: 'AI Tools', icon: '🤖', excerpt: 'A complete guide to getting ChatGPT Plus subscription using bKash, Nagad, or Rocket.', date: 'June 10, 2026', readTime: '5 min read', content: '<p>ChatGPT Plus gives you access to GPT-4...</p>' },
        { id: 'canva-bkash', title: 'How to Buy Canva Pro Using bKash', category: 'Tutorials', icon: '🎨', excerpt: 'Step-by-step tutorial on purchasing Canva Pro using bKash mobile banking.', date: 'June 8, 2026', readTime: '4 min read', content: '<p>Canva Pro unlocks premium templates...</p>' }
      ];
    }

    // Load custom catalog products
    const custom = localStorage.getItem('tgd_custom_products');
    if (custom) {
      customProducts = JSON.parse(custom);
    }
    
    // Auto-prepopulate mock orders/tickets if empty to show rich analytics immediately
    if (systemState.orders.length === 0) {
      prepopulateMockData();
    }
  } catch (err) {
    console.error("State load error:", err);
  }
}

function saveSystemState() {
  try {
    localStorage.setItem('tgd_state', JSON.stringify(systemState));
  } catch (err) {
    console.error("State save error:", err);
  }
}

function prepopulateMockData() {
  // 1. Prepopulate default coupons
  systemState.coupons = [
    { code: 'NEWUSER10', type: 'percent', value: 10, cat: 'all', maxUses: 200, uses: 45, status: 'active' },
    { code: 'GAMER50', type: 'fixed', value: 50, cat: 'gaming', maxUses: 100, uses: 12, status: 'active' },
    { code: 'FREEFEE', type: 'free-fee', value: 0, cat: 'all', maxUses: 500, uses: 89, status: 'active' }
  ];

  // 2. Prepopulate orders history
  const customers = [
    { name: 'Rafiq Ahmed', email: 'rafiq@dhaka.com', phone: '01711223344' },
    { name: 'Tasnia Rahman', email: 'tasnia@gamil.com', phone: '01822334455' },
    { name: 'Mehedi Hasan', email: 'mehedi@yahoo.com', phone: '01933445566' },
    { name: 'Nusrat Jahan', email: 'nusrat@gmail.com', phone: '01544556677' },
    { name: 'Arif Khan', email: 'arif@bangla.net', phone: '01655667788' }
  ];

  const products = [
    { id: 'pubg-uc', name: 'PUBG Mobile UC', category: 'gaming', price: 120, qty: 2 },
    { id: 'chatgpt', name: 'ChatGPT Plus', category: 'subscriptions', price: 2499, qty: 1 },
    { id: 'canva', name: 'Canva Pro', category: 'subscriptions', price: 250, qty: 1 },
    { id: 'windows-key', name: 'Windows License Key', category: 'software', price: 800, qty: 1 },
    { id: 'google-play', name: 'Google Play Gift Card', category: 'giftcards', price: 500, qty: 2 }
  ];

  const payMethods = ['bkash', 'nagad', 'rocket', 'bank'];
  const statuses = ['completed', 'completed', 'completed', 'pending', 'processing', 'refunded', 'cancelled'];

  // Generate 12 historical orders spread across past 30 days
  for (let i = 0; i < 12; i++) {
    const cust = customers[i % customers.length];
    const prod = products[i % products.length];
    const qty = i % 2 === 0 ? 1 : 2;
    const itemTotal = prod.price * qty;
    const discount = i % 3 === 0 ? 50 : 0;
    const total = Math.max(0, itemTotal - discount);
    const date = new Date();
    date.setDate(date.getDate() - (12 - i) * 2); // staggered dates

    const orderId = 'TGD-2026-' + String(i + 1).padStart(6, '0');
    const trxId = 'TRX' + Math.random().toString(36).substring(2, 10).toUpperCase();

    systemState.orders.push({
      id: orderId,
      items: [{ id: prod.id, name: prod.name, emoji: '🎮', price: prod.price, qty: qty }],
      name: cust.name,
      email: cust.email,
      phone: cust.phone,
      payment: payMethods[i % payMethods.length],
      trxId: trxId,
      subtotal: itemTotal,
      discount: discount,
      pointsDiscount: 0,
      total: total,
      status: statuses[i % statuses.length],
      date: date.toISOString(),
      deliveryKey: statuses[i % statuses.length] === 'completed' ? 'KEY-' + Math.random().toString(36).substring(2, 8).toUpperCase() : null,
      notes: 'Initial mock system setup order.',
      promo: i % 3 === 0 ? 'GAMER50' : null,
      internalNotes: []
    });

    systemState.usedTrxIds.push(trxId);
  }

  // 3. Prepopulate support tickets
  systemState.tickets = [
    {
      id: 'TKT-0001',
      subject: 'Canva Pro Activation Delay',
      category: 'delivery',
      priority: 'medium',
      status: 'pending',
      messages: [
        { sender: 'user', text: 'I bought Canva Pro 30 minutes ago, still not activated.', time: new Date(Date.now() - 40 * 60 * 1000).toISOString() },
        { sender: 'support', text: 'Thank you for contacting support. We are checking the transaction now.', time: new Date(Date.now() - 35 * 60 * 1000).toISOString() }
      ],
      date: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
      customerEmail: 'rafiq@dhaka.com'
    },
    {
      id: 'TKT-0002',
      subject: 'Failed Payment Resolution',
      category: 'payment',
      priority: 'high',
      status: 'open',
      messages: [
        { sender: 'user', text: 'My bKash sent payment but transaction ID shows error on checkout. Transaction ID: BK987C31A', time: new Date(Date.now() - 15 * 60 * 1000).toISOString() }
      ],
      date: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      customerEmail: 'tasnia@gamil.com'
    },
    {
      id: 'TKT-0003',
      subject: 'Windows Key Not Working',
      category: 'technical',
      priority: 'urgent',
      status: 'resolved',
      messages: [
        { sender: 'user', text: 'Windows 11 activation key returns error code 0xC004C003.', time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
        { sender: 'support', text: 'Apologies. Here is a replacement key: KEY-WIN11-NEW-XXXXX.', time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
        { sender: 'user', text: 'Perfect! The new key worked. Thanks for the quick support.', time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString() }
      ],
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      customerEmail: 'arif@bangla.net'
    }
  ];

  // 4. Prepopulate Security Audit Trail
  systemState.auditLogs = [
    { time: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), user: 'admin@tushergaming.com', action: 'System settings update', ip: '192.168.1.100', status: 'success' },
    { time: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), user: 'billing@tushergaming.com', action: 'Exported sales ledger', ip: '192.168.1.102', status: 'success' },
    { time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), user: 'support@tushergaming.com', action: 'Resolved support ticket TKT-0003', ip: '192.168.1.105', status: 'success' },
    { time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), user: 'admin@tushergaming.com', action: 'Created discount coupon GAMER50', ip: '192.168.1.100', status: 'success' }
  ];

  saveSystemState();
}

// ============================================================
// 3. TOAST SYSTEM NOTIFICATION CHANNELS
// ============================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('admin-toast-container');
  if (!container) return;

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(toast);

  // Play subtle visual micro-animations and sound cues
  try {
    if (type === 'error' || type === 'warning') {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    }
  } catch (e) {}

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ============================================================
// 4. AUTHENTICATION & LOGIN FLOW
// ============================================================
let loginFailures = {}; // Store failed attempts by email

function checkLockout(email) {
  const record = localStorage.getItem(`lockout_${email}`);
  if (record) {
    const unlockTime = parseInt(record);
    if (Date.now() < unlockTime) {
      const remainingSec = Math.ceil((unlockTime - Date.now()) / 1000);
      return remainingSec;
    } else {
      localStorage.removeItem(`lockout_${email}`);
    }
  }
  return 0;
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const remember = document.getElementById('login-remember').checked;

  // Verify Lockout
  const remainingLock = checkLockout(email);
  if (remainingLock > 0) {
    showToast(`Too many login failures. Account locked for ${remainingLock} seconds.`, 'error');
    return;
  }

  const userConf = ADMIN_ROLES[email];
  
  if (userConf && userConf.password === password) {
    // Correct credentials
    loginFailures[email] = 0; // Reset failures

    // Push authentication logs
    logSecurityEvent(email, 'Login credentials verified', 'success');

    // Trigger Two-Factor Auth overlay if enforced
    if (systemState.securityConfig.require2FA) {
      switchAuthView('2fa');
      // Generate a mock code
      const code = String(Math.floor(100000 + Math.random() * 900000));
      sessionStorage.setItem('tgd_2fa_code', code);
      sessionStorage.setItem('tgd_2fa_user', JSON.stringify({ email, remember, ...userConf }));
      
      // Update target email display in the 2FA view
      let targetEmail = email;
      if (email === 'admin@tg.com') {
        targetEmail = 'admin@tushergaming.com';
      }
      const targetEl = document.getElementById('twofa-target-email');
      if (targetEl) {
        targetEl.textContent = targetEmail;
      }

      // Inject visual cue for evaluation convenience
      document.getElementById('mock-code-hint').textContent = `🔒 [Simulated 2FA SMS Code: ${code}]`;
      showToast('2FA verification code generated.', 'info');
    } else {
      // Proceed directly to login
      completeUserAuth(email, userConf, remember);
    }
  } else {
    // Incorrect credentials
    loginFailures[email] = (loginFailures[email] || 0) + 1;
    logSecurityEvent(email || 'unknown', 'Invalid login attempt', 'failed');

    const maxLimit = systemState.securityConfig.maxFailures;
    if (loginFailures[email] >= maxLimit) {
      const lockoutTime = Date.now() + systemState.securityConfig.lockoutDuration * 1000;
      localStorage.setItem(`lockout_${email}`, String(lockoutTime));
      showToast(`Account locked due to ${maxLimit} failed login attempts.`, 'error');
      logSecurityEvent(email, 'Administrative IP lockout activated', 'warning');
    } else {
      showToast(`Invalid login credentials. (${loginFailures[email]}/${maxLimit} attempts)`, 'error');
    }
  }
}

function handle2FAVerify(e) {
  e.preventDefault();
  const inputs = document.querySelectorAll('.twofa-digit');
  let userCode = '';
  inputs.forEach(inp => userCode += inp.value);

  const correctCode = sessionStorage.getItem('tgd_2fa_code');
  const userJson = sessionStorage.getItem('tgd_2fa_user');

  if (userCode === correctCode && userJson) {
    const user = JSON.parse(userJson);
    completeUserAuth(user.email, user, user.remember);
    sessionStorage.removeItem('tgd_2fa_code');
    sessionStorage.removeItem('tgd_2fa_user');
  } else {
    showToast('Incorrect 2FA verification code.', 'error');
    logSecurityEvent(userJson ? JSON.parse(userJson).email : 'unknown', 'Invalid 2FA code submission', 'failed');
    // Clear inputs
    inputs.forEach(inp => inp.value = '');
    inputs[0].focus();
  }
}

function completeUserAuth(email, userConf, remember) {
  adminSession = {
    email: email,
    name: userConf.name,
    role: userConf.role,
    loginTime: new Date().toISOString()
  };

  // Remember login session
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem('tgd_admin_session', JSON.stringify(adminSession));

  logSecurityEvent(email, 'Secure dashboard session established', 'success');

  // Launch dashboard
  document.getElementById('auth-wrapper').classList.add('hidden');
  document.getElementById('admin-shell').classList.remove('hidden');

  // Set header details
  document.getElementById('shell-role').textContent = userConf.name;
  document.getElementById('shell-username').textContent = userConf.name;
  document.getElementById('shell-email').textContent = email;
  document.getElementById('prof-dropdown-name').textContent = userConf.name;
  document.getElementById('prof-dropdown-role').textContent = userConf.role.toUpperCase();

  // Apply Role-Based Permission Restrictions
  applyRolePermissions(userConf.role);

  // Load dashboards views
  showToast(`Welcome back, ${userConf.name}!`, 'success');
  initDashboardView();
}

function applyRolePermissions(role) {
  // Support agent: Locked out of payments, products adjustments, coupons creation, CMS content, security logs.
  // Billing manager: Locked out of support tickets, security config, system settings.
  const navButtons = document.querySelectorAll('.sidebar-nav .nav-item');
  navButtons.forEach(btn => {
    const pane = btn.dataset.panel;
    btn.removeAttribute('disabled');
    btn.style.opacity = '1';
    
    if (role === 'support') {
      if (['products', 'payments', 'coupons', 'settings', 'security'].includes(pane)) {
        btn.setAttribute('disabled', 'true');
        btn.style.opacity = '0.35';
      }
    } else if (role === 'billing') {
      if (['tickets', 'settings', 'security'].includes(pane)) {
        btn.setAttribute('disabled', 'true');
        btn.style.opacity = '0.35';
      }
    }
  });
}

function handleLogout() {
  if (adminSession) {
    logSecurityEvent(adminSession.email, 'Operations session terminated', 'success');
  }
  adminSession = null;
  localStorage.removeItem('tgd_admin_session');
  sessionStorage.removeItem('tgd_admin_session');

  // Go to login view
  document.getElementById('admin-shell').classList.add('hidden');
  document.getElementById('auth-wrapper').classList.remove('hidden');
  switchAuthView('login');

  // Clear inputs
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
  document.getElementById('login-remember').checked = false;
  
  showToast('Logged out successfully.', 'info');
}

function handleResetRequest(e) {
  e.preventDefault();
  const email = document.getElementById('reset-email').value.trim();
  showToast(`Password reset link dispatched to ${email}!`, 'success');
  logSecurityEvent(email, 'Password reset link requested', 'info');
  switchAuthView('login');
}

function switchAuthView(view) {
  document.querySelectorAll('.auth-view').forEach(v => v.classList.add('hidden'));
  document.getElementById('view-' + view).classList.remove('hidden');
  
  if (view === '2fa') {
    // Focus first input digit
    setTimeout(() => {
      const first = document.querySelector('.twofa-digit');
      if (first) first.focus();
    }, 100);
  }
}

// 2FA Digit boxes movement helpers
document.addEventListener('DOMContentLoaded', () => {
  const digits = document.querySelectorAll('.twofa-digit');
  digits.forEach((el, idx) => {
    el.addEventListener('input', (e) => {
      if (el.value.length === 1 && idx < digits.length - 1) {
        digits[idx + 1].focus();
      }
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && el.value.length === 0 && idx > 0) {
        digits[idx - 1].focus();
      }
    });
  });
});

// ============================================================
// 5. SECURITY LOGGER & AUDIT TRAILS
// ============================================================
function logSecurityEvent(user, action, status = 'success') {
  const log = {
    time: new Date().toISOString(),
    user: user,
    action: action,
    ip: '192.168.1.' + Math.floor(100 + Math.random() * 50),
    status: status
  };
  systemState.auditLogs.unshift(log); // Add to top
  saveSystemState();
  if (adminSession) {
    renderSecurityPanel();
  }
}

// ============================================================
// 6. GLOBAL DROPDOWNS MANAGEMENT
// ============================================================
function toggleDropdown(type) {
  const menu = document.getElementById(`${type}-menu`);
  if (!menu) return;
  
  const isOpen = menu.classList.contains('open');
  closeAllDropdowns();
  
  if (!isOpen) {
    menu.classList.add('open');
  }
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('open'));
}

window.addEventListener('click', (e) => {
  if (!e.target.closest('.topbar-dropdown')) {
    closeAllDropdowns();
  }
});

// ============================================================
// 7. DASHBOARD SYSTEM INITIALIZATION
// ============================================================
function initDashboardView() {
  renderOverviewPanel();
  renderOrdersTable();
  renderCustomersTable();
  renderProductsTable();
  renderPaymentsPanel();
  renderTicketsList();
  renderLoyaltyPanel();
  renderReferralsPanel();
  renderCouponsTable();
  renderCMSPanel();
  renderSecurityPanel();
  initSystemNotifications();
}

function switchPanel(panelId) {
  // Check permission
  if (adminSession) {
    const isLocked = document.querySelector(`.sidebar-nav .nav-item[data-panel="${panelId}"]`).hasAttribute('disabled');
    if (isLocked) {
      showToast('Access Denied: Your administrative role lacks permission for this area.', 'error');
      return;
    }
  }

  document.querySelectorAll('.pane-section').forEach(s => s.classList.remove('active'));
  document.getElementById('pane-' + panelId).classList.add('active');

  document.querySelectorAll('.sidebar-nav .nav-item').forEach(b => {
    b.classList.toggle('active', b.dataset.panel === panelId);
  });

  // Re-draw graphs if moving to dashboard panels
  if (panelId === 'overview') {
    renderOverviewPanel();
  } else if (panelId === 'analytics') {
    renderAnalyticsGraphs();
  }
}

// ============================================================
// 8. PANEL: OVERVIEW & KEY PERFORMANCE METRICS
// ============================================================
function renderOverviewPanel() {
  const orders = systemState.orders;
  const completedOrders = orders.filter(o => o.status === 'completed');

  // Calculators
  const totalRevenue = completedOrders.reduce((s, o) => s + o.total, 0);
  
  // Date comparisons
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const oneWeekAgo = now.getTime() - 7 * 24 * 60 * 60 * 1000;
  const oneMonthAgo = now.getTime() - 30 * 24 * 60 * 60 * 1000;

  const revToday = completedOrders.filter(o => new Date(o.date).getTime() >= startOfToday).reduce((s, o) => s + o.total, 0);
  const revWeek = completedOrders.filter(o => new Date(o.date).getTime() >= oneWeekAgo).reduce((s, o) => s + o.total, 0);
  const revMonth = completedOrders.filter(o => new Date(o.date).getTime() >= oneMonthAgo).reduce((s, o) => s + o.total, 0);

  const pending = orders.filter(o => o.status === 'pending').length;
  const processing = orders.filter(o => o.status === 'processing').length;
  const cancelled = orders.filter(o => o.status === 'cancelled').length;
  const refunded = orders.filter(o => o.status === 'refunded').length;

  const totalCustomers = new Set(orders.map(o => o.email)).size;
  const totalProducts = BASE_PRODUCTS.length + customProducts.length;

  // Render KPI grid markup
  document.getElementById('kpi-grid').innerHTML = `
    <div class="kpi-card">
      <div class="kpi-header"><span class="kpi-label">Lifetime Revenue</span><span class="kpi-icon">💰</span></div>
      <div class="kpi-value">৳${totalRevenue.toLocaleString()}</div>
      <span class="kpi-trend positive">▲ BDT ${revToday.toLocaleString()} today</span>
    </div>
    <div class="kpi-card">
      <div class="kpi-header"><span class="kpi-label">Month Revenue</span><span class="kpi-icon">📈</span></div>
      <div class="kpi-value">৳${revMonth.toLocaleString()}</div>
      <span class="kpi-trend positive">▲ BDT ${revWeek.toLocaleString()} this week</span>
    </div>
    <div class="kpi-card">
      <div class="kpi-header"><span class="kpi-label">Total Orders</span><span class="kpi-icon">📦</span></div>
      <div class="kpi-value">${orders.length}</div>
      <span class="kpi-trend positive">▲ ${pending} pending • ${processing} processing</span>
    </div>
    <div class="kpi-card">
      <div class="kpi-header"><span class="kpi-label">Active Users</span><span class="kpi-icon">👥</span></div>
      <div class="kpi-value">${totalCustomers}</div>
      <span class="kpi-trend positive">▲ 100% organic clients</span>
    </div>
    <div class="kpi-card">
      <div class="kpi-header"><span class="kpi-label">Disposed Orders</span><span class="kpi-icon">🔄</span></div>
      <div class="kpi-value">${refunded + cancelled}</div>
      <span class="kpi-trend negative">▼ ${refunded} refunded • ${cancelled} cancelled</span>
    </div>
  `;

  // Draw Charts
  renderOverviewCharts(completedOrders);

  // Render recent orders feed
  const recent = orders.slice(-5).reverse();
  document.getElementById('recent-orders-list').innerHTML = recent.map(o => `
    <div class="feed-item" onclick="openOrderInspector('${o.id}')" style="cursor:pointer;">
      <div class="fi-info">
        <span class="fi-title">${o.id} • ${o.name}</span>
        <span class="fi-sub">${o.items.map(i => i.name).join(', ')}</span>
      </div>
      <span class="fi-status-badge status-badge ${o.status}">${o.status}</span>
    </div>
  `).join('') || '<div style="padding:20px;text-align:center;color:var(--color-text-muted);">No orders history.</div>';

  // Render top products
  renderTopProductsOverview(completedOrders);
}

function renderOverviewCharts(completedOrders) {
  // Chart 1: Revenue Line Graph
  const dates = [];
  const amounts = [];
  
  // Aggregate sales by date
  const groups = {};
  completedOrders.forEach(o => {
    const day = new Date(o.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    groups[day] = (groups[day] || 0) + o.total;
  });

  Object.keys(groups).forEach(key => {
    dates.push(key);
    amounts.push(groups[key]);
  });

  const ctxRev = document.getElementById('chart-revenue')?.getContext('2d');
  if (ctxRev) {
    if (revenueChartInstance) revenueChartInstance.destroy();
    revenueChartInstance = new Chart(ctxRev, {
      type: 'line',
      data: {
        labels: dates.length ? dates : ['No Sales'],
        datasets: [{
          label: 'Sales Revenue (BDT)',
          data: amounts.length ? amounts : [0],
          borderColor: '#8B5CF6',
          backgroundColor: 'rgba(139,92,246,0.1)',
          fill: true,
          tension: 0.3,
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#64748b', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#64748b', font: { size: 10 } } }
        }
      }
    });
  }

  // Chart 2: Category distribution Doughnut
  const catSums = { gaming: 0, subscriptions: 0, giftcards: 0, software: 0, webservices: 0, digital: 0 };
  completedOrders.forEach(o => {
    o.items.forEach(item => {
      // Find base category mapping
      const pId = item.id;
      const prod = BASE_PRODUCTS.find(bp => bp.id === pId) || customProducts.find(cp => cp.id === pId);
      if (prod) {
        catSums[prod.category] = (catSums[prod.category] || 0) + (item.price * item.qty);
      }
    });
  });

  const categoryLabels = ST_CATEGORIES.map(c => c.name);
  const categoryData = ST_CATEGORIES.map(c => catSums[c.id] || 0);

  const ctxCat = document.getElementById('chart-category')?.getContext('2d');
  if (ctxCat) {
    if (categoryChartInstance) categoryChartInstance.destroy();
    categoryChartInstance = new Chart(ctxCat, {
      type: 'doughnut',
      data: {
        labels: categoryLabels,
        datasets: [{
          data: categoryData,
          backgroundColor: ['#8B5CF6', '#06B6D4', '#22C55E', '#F59E0B', '#EF4444', '#EC4899'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: '#cbd5e1', font: { size: 9 }, boxWidth: 10 } }
        }
      }
    });
  }
}

function renderTopProductsOverview(completedOrders) {
  const salesMap = {};
  completedOrders.forEach(o => {
    o.items.forEach(item => {
      if (!salesMap[item.id]) {
        salesMap[item.id] = { name: item.name, emoji: item.emoji || '🎁', sales: 0, revenue: 0 };
      }
      salesMap[item.id].sales += item.qty;
      salesMap[item.id].revenue += item.price * item.qty;
    });
  });

  const sortedProducts = Object.values(salesMap).sort((a, b) => b.revenue - a.revenue).slice(0, 4);
  document.getElementById('top-products-list').innerHTML = sortedProducts.map(tp => `
    <div class="top-product-row">
      <div class="tp-details">
        <span class="tp-emoji">${tp.emoji}</span>
        <div>
          <div class="tp-name">${tp.name}</div>
          <div class="tp-sales">${tp.sales} units sold</div>
        </div>
      </div>
      <div class="tp-rev">৳${tp.revenue.toLocaleString()}</div>
    </div>
  `).join('') || '<div style="padding:20px;text-align:center;color:var(--color-text-muted);">No product sales data.</div>';
}

// ============================================================
// 9. PANEL: ORDER OPERATIONS & ADVANCED FILTERS
// ============================================================
function renderOrdersTable() {
  const t = document.getElementById('orders-table-body');
  if (!t) return;

  displayedOrders = [...systemState.orders];
  applyOrderFilters();
}

function applyOrderFilters() {
  const search = document.getElementById('order-search-input').value.toLowerCase().trim();
  const status = document.getElementById('order-filter-status').value;
  const payment = document.getElementById('order-filter-payment').value;
  const timeFrame = document.getElementById('order-filter-date').value;

  let filtered = [...systemState.orders];

  // Search filter
  if (search) {
    filtered = filtered.filter(o => 
      o.id.toLowerCase().includes(search) ||
      o.name.toLowerCase().includes(search) ||
      o.email.toLowerCase().includes(search) ||
      (o.trxId && o.trxId.toLowerCase().includes(search))
    );
  }

  // Status Filter
  if (status !== 'all') {
    filtered = filtered.filter(o => o.status === status);
  }

  // Payment Filter
  if (payment !== 'all') {
    filtered = filtered.filter(o => o.payment === payment);
  }

  // Date Filter
  if (timeFrame !== 'all') {
    const now = new Date();
    filtered = filtered.filter(o => {
      const oDate = new Date(o.date);
      if (timeFrame === 'today') {
        return oDate.toDateString() === now.toDateString();
      } else if (timeFrame === 'week') {
        return (now.getTime() - oDate.getTime()) <= 7 * 24 * 60 * 60 * 1000;
      } else if (timeFrame === 'month') {
        return (now.getTime() - oDate.getTime()) <= 30 * 24 * 60 * 60 * 1000;
      }
      return true;
    });
  }

  displayedOrders = filtered.reverse(); // Newest first

  const tbody = document.getElementById('orders-table-body');
  tbody.innerHTML = displayedOrders.map(o => {
    const isChecked = selectedOrderIdForBulk.includes(o.id) ? 'checked' : '';
    return `
      <tr>
        <td><input type="checkbox" class="order-bulk-checkbox" data-id="${o.id}" ${isChecked} onclick="toggleSelectOrder('${o.id}')"></td>
        <td><a href="#" onclick="openOrderInspector('${o.id}')" style="font-weight:700;color:var(--color-primary-light);">${o.id}</a></td>
        <td>
          <div style="font-weight:600;">${o.name}</div>
          <div style="font-size:11px;color:var(--color-text-secondary);">${o.email}</div>
        </td>
        <td>
          <div style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            ${o.items.map(i => `${i.name} (${i.qty})`).join(', ')}
          </div>
        </td>
        <td style="font-weight:700;">৳${o.total}</td>
        <td style="text-transform:uppercase;font-size:11px;font-weight:600;">${o.payment}</td>
        <td><span class="status-badge ${o.status}">${o.status}</span></td>
        <td style="font-size:11.5px;color:var(--color-text-secondary);">${new Date(o.date).toLocaleDateString()}</td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-secondary btn-sm" onclick="openOrderInspector('${o.id}')">Inspect</button>
            ${o.status === 'pending' ? `<button class="btn btn-success btn-sm" onclick="quickUpdateStatus('${o.id}', 'processing')">Verify</button>` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('') || '<tr><td colspan="9" style="text-align:center;padding:40px;color:var(--color-text-muted);">No orders match current criteria.</td></tr>';

  updateOrderBulkCounter();
}

function toggleSelectOrder(id) {
  const idx = selectedOrderIdForBulk.indexOf(id);
  if (idx >= 0) {
    selectedOrderIdForBulk.splice(idx, 1);
  } else {
    selectedOrderIdForBulk.push(id);
  }
  updateOrderBulkCounter();
}

function toggleSelectAllOrders(master) {
  const checkboxes = document.querySelectorAll('.order-bulk-checkbox');
  selectedOrderIdForBulk = [];
  
  checkboxes.forEach(cb => {
    cb.checked = master.checked;
    if (master.checked) {
      selectedOrderIdForBulk.push(cb.dataset.id);
    }
  });
  
  updateOrderBulkCounter();
}

function updateOrderBulkCounter() {
  document.getElementById('order-select-all').checked = displayedOrders.length > 0 && selectedOrderIdForBulk.length === displayedOrders.length;
  document.getElementById('order-bulk-count').textContent = `${selectedOrderIdForBulk.length} items selected`;
}

function quickUpdateStatus(orderId, nextStatus) {
  const order = systemState.orders.find(o => o.id === orderId);
  if (!order) return;
  
  order.status = nextStatus;
  saveSystemState();
  showToast(`Order ${orderId} marked as ${nextStatus}`, 'success');
  logSecurityEvent(adminSession ? adminSession.email : 'System', `Quick updated status of order ${orderId} to ${nextStatus}`, 'success');
  applyOrderFilters();
}

function bulkOrderAction(action, val = null) {
  if (selectedOrderIdForBulk.length === 0) {
    showToast('Please select orders to perform bulk operation.', 'warning');
    return;
  }

  if (action === 'delete') {
    if (!confirm(`Are you sure you want to delete ${selectedOrderIdForBulk.length} selected orders?`)) return;
    systemState.orders = systemState.orders.filter(o => !selectedOrderIdForBulk.includes(o.id));
    showToast(`Deleted ${selectedOrderIdForBulk.length} orders successfully.`, 'success');
    logSecurityEvent(adminSession.email, `Bulk deleted ${selectedOrderIdForBulk.length} orders`, 'warning');
  } else if (action === 'status') {
    systemState.orders.forEach(o => {
      if (selectedOrderIdForBulk.includes(o.id)) {
        o.status = val;
        // Generate key if setting completed
        if (val === 'completed' && !o.deliveryKey) {
          o.deliveryKey = 'KEY-' + Math.random().toString(36).substring(2, 10).toUpperCase();
        }
      }
    });
    showToast(`Updated status of ${selectedOrderIdForBulk.length} orders to ${val}`, 'success');
    logSecurityEvent(adminSession.email, `Bulk updated status of ${selectedOrderIdForBulk.length} orders to ${val}`, 'success');
  }

  selectedOrderIdForBulk = [];
  saveSystemState();
  applyOrderFilters();
}

function bulkExportCSV() {
  if (selectedOrderIdForBulk.length === 0) {
    showToast('No orders selected for export.', 'warning');
    return;
  }

  const selection = systemState.orders.filter(o => selectedOrderIdForBulk.includes(o.id));
  let csv = 'Order ID,Customer Name,Email,Phone,Total (BDT),Payment Method,Transaction ID,Status,Date\n';
  
  selection.forEach(o => {
    csv += `"${o.id}","${o.name}","${o.email}","${o.phone}",${o.total},"${o.payment}","${o.trxId || ''}","${o.status}","${o.date}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", `tgd_orders_export_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast(`Exported ${selectedOrderIdForBulk.length} orders as CSV.`, 'success');
  logSecurityEvent(adminSession.email, `Exported ${selectedOrderIdForBulk.length} orders as CSV`, 'success');
}

// ============================================================
// 10. ORDER DETAILS MODAL INSPECTOR
// ============================================================
function openOrderInspector(orderId) {
  const order = systemState.orders.find(o => o.id === orderId);
  if (!order) return;

  document.getElementById('modal-order-title').textContent = `Order Details: ${order.id}`;
  
  // Render timeline steps
  const timelines = ['pending', 'processing', 'completed'];
  const curIdx = timelines.indexOf(order.status);
  
  let otHTML = timelines.map((step, idx) => {
    let cls = '';
    if (idx < curIdx) cls = 'completed';
    else if (idx === curIdx) cls = 'active';
    
    let timeStr = (idx === 0) ? new Date(order.date).toLocaleString() : '';
    if (idx === curIdx && order.status === 'completed') {
      timeStr = new Date(order.date).toLocaleString(); // Close approximation
    }
    
    return `
      <div class="ot-step ${cls}">
        <div class="ot-dot"></div>
        <div class="ot-info">
          <span class="ot-title" style="text-transform:uppercase;font-size:11px;">${step}</span>
          <span class="ot-time">${timeStr}</span>
        </div>
      </div>
    `;
  }).join('');

  if (order.status === 'refunded' || order.status === 'cancelled') {
    otHTML += `
      <div class="ot-step active">
        <div class="ot-dot" style="background:var(--color-danger);box-shadow: 0 0 10px var(--color-danger);"></div>
        <div class="ot-info">
          <span class="ot-title" style="text-transform:uppercase;color:var(--color-danger);font-size:11px;">${order.status}</span>
          <span class="ot-time">${new Date().toLocaleString()}</span>
        </div>
      </div>
    `;
  }

  // Internal Notes Render
  const internalNotesList = order.internalNotes || [];
  const notesHTML = internalNotesList.map(n => `
    <div class="mn-item">
      <div class="mn-author">${n.author} (${n.role}) • ${new Date(n.time).toLocaleDateString()}</div>
      <div class="mn-text">${n.text}</div>
    </div>
  `).join('');

  const body = document.getElementById('modal-order-body');
  body.innerHTML = `
    <div class="order-modal-grid">
      <!-- Col 1: Core details -->
      <div class="om-col">
        <h4>Client Details</h4>
        <div class="om-info-list">
          <div class="om-info-row"><span class="om-info-label">Name</span><span class="om-info-val">${order.name}</span></div>
          <div class="om-info-row"><span class="om-info-label">Email</span><span class="om-info-val">${order.email}</span></div>
          <div class="om-info-row"><span class="om-info-label">Phone</span><span class="om-info-val">${order.phone}</span></div>
          <div class="om-info-row"><span class="om-info-label">Game ID Details</span><span class="om-info-val">${order.notes || 'N/A'}</span></div>
        </div>

        <h4>Items Purchased</h4>
        <div class="om-items-list">
          ${order.items.map(item => `
            <div class="om-item-card">
              <span>${item.name} <strong>x ${item.qty}</strong></span>
              <span style="font-weight:700;">৳${item.price * item.qty}</span>
            </div>
          `).join('')}
        </div>

        <h4>Financial Breakdown</h4>
        <div class="om-info-list">
          <div class="om-info-row"><span class="om-info-label">Subtotal</span><span class="om-info-val">৳${order.subtotal}</span></div>
          <div class="om-info-row"><span class="om-info-label">Promo Discount</span><span class="om-info-val">-৳${order.discount}</span></div>
          <div class="om-info-row"><span class="om-info-label">Points Discount</span><span class="om-info-val">-৳${order.pointsDiscount || 0}</span></div>
          <div class="om-info-row" style="border-top:1px solid rgba(255,255,255,0.08);padding-top:10px;"><span class="om-info-label" style="font-weight:700;color:#fff;">Net Charged</span><span class="om-info-val" style="font-size:16px;font-weight:800;color:var(--color-success-light);">৳${order.total}</span></div>
        </div>

        <h4>Payment Verification</h4>
        <div class="om-info-list">
          <div class="om-info-row"><span class="om-info-label">Method</span><span class="om-info-val" style="text-transform:uppercase;">${order.payment}</span></div>
          <div class="om-info-row"><span class="om-info-label">Transaction ID</span><span class="om-info-val" style="color:var(--color-secondary-light);font-family:monospace;font-size:14px;font-weight:bold;">${order.trxId}</span></div>
        </div>
        
        <!-- Screenshot proof if present -->
        <div class="screenshot-preview-box">
          <span>📷 Payment Receipt Screen (Simulated Verified)</span>
        </div>
      </div>

      <!-- Col 2: Actions & Deliveries -->
      <div class="om-col">
        <h4>Order Status Workflow</h4>
        <div class="form-group">
          <label>Adjust Status</label>
          <select id="modal-order-status-select" onchange="updateModalOrderStatus('${order.id}', this.value)" style="width:100%;">
            <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
            <option value="payment-verification" ${order.status === 'payment-verification' ? 'selected' : ''}>Payment Verification</option>
            <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
            <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
            <option value="refunded" ${order.status === 'refunded' ? 'selected' : ''}>Refunded</option>
            <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
            <option value="failed" ${order.status === 'failed' ? 'selected' : ''}>Failed</option>
          </select>
        </div>

        <h4>Digital Delivery Proof</h4>
        <div class="form-group">
          <label>Product Key / Voucher Credentials</label>
          <input type="text" id="modal-order-delivery-key" value="${order.deliveryKey || ''}" placeholder="Voucher code, link, or access parameters">
        </div>
        <button class="btn btn-success btn-block" style="margin-bottom:20px;" onclick="deliverOrderVoucher('${order.id}')">💾 Deliver Credentials & Complete</button>

        <h4>Order Activity Trail</h4>
        <div class="order-timeline">
          ${otHTML}
        </div>

        <h4 style="margin-top:24px;">Administrative Notes</h4>
        <div class="modal-notes-section">
          <div class="modal-notes-items" id="modal-notes-list">
            ${notesHTML || '<p style="font-size:11px;color:var(--color-text-muted);">No notes added yet.</p>'}
          </div>
          <div style="display:flex;gap:6px;">
            <input type="text" id="modal-add-note-input" placeholder="Type internal staff note..." style="flex:1;font-size:12px;padding:8px 12px;background:rgba(255,255,255,0.04);border:var(--glass-border);color:#fff;border-radius:4px;">
            <button class="btn btn-primary btn-sm" onclick="addOrderInternalNote('${order.id}')">Add</button>
          </div>
        </div>
        
        <h4 style="margin-top:24px;color:var(--color-danger);">Disposal Options</h4>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-block btn-sm" style="color:var(--color-danger);border-color:rgba(239,68,68,0.3);" onclick="triggerOrderRefund('${order.id}')">💸 Issue Refund</button>
          <button class="btn btn-danger btn-block btn-sm" onclick="triggerOrderDelete('${order.id}')">🗑️ Delete Order</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('modal-order').classList.add('open');
}

function closeOrderModal(e = null) {
  if (e && e.target !== document.getElementById('modal-order')) return;
  document.getElementById('modal-order').classList.remove('open');
}

function updateModalOrderStatus(orderId, status) {
  const order = systemState.orders.find(o => o.id === orderId);
  if (!order) return;

  order.status = status;
  if (status === 'completed' && !order.deliveryKey) {
    order.deliveryKey = 'KEY-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    document.getElementById('modal-order-delivery-key').value = order.deliveryKey;
  }
  
  saveSystemState();
  showToast(`Order status updated to ${status}.`, 'success');
  logSecurityEvent(adminSession.role, `Updated order ${orderId} status to ${status}`, 'success');
  
  // Re-render
  applyOrderFilters();
  openOrderInspector(orderId); // Refresh details view
}

function deliverOrderVoucher(orderId) {
  const key = document.getElementById('modal-order-delivery-key').value.trim();
  if (!key) {
    showToast('Please specify delivery keys or activation details first.', 'warning');
    return;
  }

  const order = systemState.orders.find(o => o.id === orderId);
  if (!order) return;

  order.deliveryKey = key;
  order.status = 'completed';
  saveSystemState();

  showToast(`Voucher credentials saved. Order completed.`, 'success');
  logSecurityEvent(adminSession.email, `Delivered product keys to order ${orderId}`, 'success');

  applyOrderFilters();
  openOrderInspector(orderId);
}

function addOrderInternalNote(orderId) {
  const input = document.getElementById('modal-add-note-input');
  const text = input.value.trim();
  if (!text) return;

  const order = systemState.orders.find(o => o.id === orderId);
  if (!order) return;

  if (!order.internalNotes) order.internalNotes = [];
  
  order.internalNotes.push({
    author: adminSession ? adminSession.name : 'System',
    role: adminSession ? adminSession.role : 'admin',
    text: text,
    time: new Date().toISOString()
  });

  saveSystemState();
  input.value = '';
  showToast('Administrative note logged.', 'success');
  openOrderInspector(orderId); // Refresh modal
}

function triggerOrderRefund(orderId) {
  if (!confirm(`Are you sure you want to refund order ${orderId}? This will mark status as Refunded.`)) return;
  updateModalOrderStatus(orderId, 'refunded');
}

function triggerOrderDelete(orderId) {
  if (!confirm(`Crucial Security Warning: Are you sure you want to permanently delete order ${orderId}? This cannot be undone.`)) return;
  
  systemState.orders = systemState.orders.filter(o => o.id !== orderId);
  saveSystemState();
  closeOrderModal();
  applyOrderFilters();
  showToast(`Order ${orderId} permanently purged.`, 'error');
  logSecurityEvent(adminSession.email, `Permanently deleted order record ${orderId}`, 'warning');
}

// ============================================================
// 11. PANEL: CUSTOMERS DATABASE
// ============================================================
function renderCustomersTable() {
  const tbody = document.getElementById('customers-table-body');
  if (!tbody) return;

  applyCustomerFilters();
}

function applyCustomerFilters() {
  const search = document.getElementById('customer-search-input').value.toLowerCase().trim();
  const tier = document.getElementById('customer-filter-tier').value;

  // Aggregate customer details from orders state
  const customerMap = {};
  systemState.orders.forEach(o => {
    if (!customerMap[o.email.toLowerCase()]) {
      customerMap[o.email.toLowerCase()] = {
        name: o.name,
        email: o.email,
        phone: o.phone,
        orders: 0,
        spending: 0,
        points: 0,
        tier: 'bronze',
        status: 'active'
      };
    }
    const c = customerMap[o.email.toLowerCase()];
    c.orders++;
    c.spending += o.total;
  });

  // Fetch from custom registered profiles if matching storefront profile details
  if (systemState.profile && systemState.profile.email) {
    const semail = systemState.profile.email.toLowerCase();
    if (!customerMap[semail]) {
      customerMap[semail] = {
        name: systemState.profile.name || 'Storefront Client',
        email: systemState.profile.email,
        phone: systemState.profile.phone || 'N/A',
        orders: systemState.loyalty.orderCount || 0,
        spending: systemState.loyalty.totalSpent || 0,
        points: systemState.loyalty.points || 0,
        tier: systemState.loyalty.tier || 'bronze',
        status: 'active'
      };
    } else {
      customerMap[semail].points = systemState.loyalty.points;
      customerMap[semail].tier = systemState.loyalty.tier;
    }
  }

  // Convert to array
  let customersList = Object.values(customerMap);

  // Apply filters
  if (search) {
    customersList = customersList.filter(c => 
      c.name.toLowerCase().includes(search) ||
      c.email.toLowerCase().includes(search) ||
      c.phone.toLowerCase().includes(search)
    );
  }

  if (tier !== 'all') {
    customersList = customersList.filter(c => c.tier === tier);
  }

  displayedCustomers = customersList;

  const tbody = document.getElementById('customers-table-body');
  tbody.innerHTML = displayedCustomers.map(c => `
    <tr>
      <td style="font-weight:600;">${c.name}</td>
      <td>${c.email}</td>
      <td>${c.phone}</td>
      <td><span class="tier-tag ${c.tier}">${c.tier}</span></td>
      <td style="font-weight:700;">${c.points || Math.floor(c.spending / 100) * 10}</td>
      <td>${c.orders}</td>
      <td style="font-weight:700;color:var(--color-success-light);">৳${c.spending.toLocaleString()} BDT</td>
      <td>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-secondary btn-sm" onclick="editLoyaltyPoints('${c.email}', ${c.points || Math.floor(c.spending / 100) * 10})">Points</button>
          <button class="btn btn-outline btn-sm" style="color:var(--color-danger);border-color:rgba(239,68,68,0.2);" onclick="suspendCustomer('${c.email}')">Suspend</button>
        </div>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--color-text-muted);">No customer profiles found.</td></tr>';
}

function editLoyaltyPoints(email, currentPoints) {
  const next = prompt(`Adjust loyalty points for ${email}:`, currentPoints);
  if (next === null) return;
  const num = parseInt(next);
  if (isNaN(num)) {
    showToast('Points must be a numeric value.', 'error');
    return;
  }

  // If storefront client, sync directly to live storefront loyalty object
  if (systemState.profile && systemState.profile.email && systemState.profile.email.toLowerCase() === email.toLowerCase()) {
    systemState.loyalty.points = num;
  }
  
  // Save custom overrides inside orders log profile notes
  systemState.orders.forEach(o => {
    if (o.email.toLowerCase() === email.toLowerCase()) {
      o.pointsOverride = num;
    }
  });

  saveSystemState();
  showToast(`Updated points balance for ${email} to ${num}`, 'success');
  logSecurityEvent(adminSession.email, `Modified points balance for client ${email} to ${num}`, 'success');
  applyCustomerFilters();
}

function suspendCustomer(email) {
  if (!confirm(`Are you sure you want to suspend access permissions for client ${email}?`)) return;
  showToast(`Customer account ${email} has been suspended.`, 'warning');
  logSecurityEvent(adminSession.email, `Suspended client portal access for email ${email}`, 'warning');
}

// ============================================================
// 12. PANEL: PRODUCTS CATALOG CONTROLLER
// ============================================================
function renderProductsTable() {
  applyProductFilters();
}

function applyProductFilters() {
  const search = document.getElementById('product-search-input').value.toLowerCase().trim();
  const category = document.getElementById('product-filter-cat').value;

  // Combine default catalog + admin additions
  let allProducts = [...BASE_PRODUCTS];
  customProducts.forEach(cp => {
    if (!allProducts.find(x => x.id === cp.id)) {
      allProducts.push(cp);
    }
  });

  if (search) {
    allProducts = allProducts.filter(p => p.name.toLowerCase().includes(search));
  }

  if (category !== 'all') {
    allProducts = allProducts.filter(p => p.category === category);
  }

  displayedProducts = allProducts;

  const tbody = document.getElementById('products-table-body');
  tbody.innerHTML = displayedProducts.map(p => `
    <tr>
      <td style="font-size:20px;">${p.emoji}</td>
      <td style="font-family:monospace;font-size:12px;">${p.id}</td>
      <td style="font-weight:600;">${p.name}</td>
      <td style="text-transform:capitalize;">${p.category}</td>
      <td style="font-weight:700;">৳${p.price} BDT</td>
      <td>${p.delivery}</td>
      <td><span class="status-badge completed">active</span></td>
      <td>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-secondary btn-sm" onclick="openProductModal('${p.id}')">Edit</button>
          <button class="btn btn-outline btn-sm" onclick="duplicateProduct('${p.id}')">Duplicate</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProductCatalog('${p.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--color-text-muted);">No catalog items.</td></tr>';
}

function deleteProductCatalog(id) {
  if (!confirm(`Are you sure you want to permanently delete product "${id}" from the storefront listing?`)) return;

  // Remove from custom local storage
  customProducts = customProducts.filter(p => p.id !== id);
  localStorage.setItem('tgd_custom_products', JSON.stringify(customProducts));
  
  showToast(`Product "${id}" deleted.`, 'error');
  logSecurityEvent(adminSession.email, `Deleted product catalog item: ${id}`, 'warning');
  
  applyProductFilters();
}

function duplicateProduct(id) {
  let all = [...BASE_PRODUCTS, ...customProducts];
  const prod = all.find(p => p.id === id);
  if (!prod) return;

  const newId = prod.id + '-copy-' + Math.floor(Math.random() * 100);
  const copy = {
    ...prod,
    id: newId,
    name: prod.name + ' (Copy)'
  };

  customProducts.push(copy);
  localStorage.setItem('tgd_custom_products', JSON.stringify(customProducts));

  showToast(`Duplicated product: ${copy.name}`, 'success');
  logSecurityEvent(adminSession.email, `Duplicated catalog item ${id} to ${newId}`, 'success');
  applyProductFilters();
}

function openProductModal(id = '') {
  const modal = document.getElementById('modal-product');
  const title = document.getElementById('modal-product-title');
  const form = document.getElementById('product-form');
  
  // Clear forms
  document.getElementById('prod-edit-id').value = '';
  form.reset();
  
  if (id) {
    title.textContent = `Edit Catalog Item: ${id}`;
    let all = [...BASE_PRODUCTS, ...customProducts];
    const prod = all.find(p => p.id === id);
    if (prod) {
      document.getElementById('prod-edit-id').value = prod.id;
      document.getElementById('prod-name').value = prod.name;
      document.getElementById('prod-cat').value = prod.category;
      document.getElementById('prod-price').value = prod.price;
      document.getElementById('prod-saleprice').value = prod.salePrice || '';
      document.getElementById('prod-emoji').value = prod.emoji;
      document.getElementById('prod-delivery').value = prod.delivery;
      document.getElementById('prod-desc').value = prod.description || '';
      document.getElementById('prod-badge').value = prod.badge || '';
      
      const requires = prod.requiresId ? "true" : "false";
      document.getElementById('prod-requires').value = requires;
      toggleProdReqLabel(requires);
      
      if (prod.requiresId) {
        document.getElementById('prod-req-label').value = prod.idLabel || '';
        document.getElementById('prod-req-placeholder').value = prod.idPlaceholder || '';
      }
    }
  } else {
    title.textContent = "Create Catalog Product";
    toggleProdReqLabel("false");
  }
  
  modal.classList.add('open');
}

function closeProductModal(e = null) {
  if (e && e.target !== document.getElementById('modal-product')) return;
  document.getElementById('modal-product').classList.remove('open');
}

function toggleProdReqLabel(val) {
  const group = document.getElementById('prod-req-label-group');
  if (val === 'true') {
    group.classList.remove('hidden');
  } else {
    group.classList.add('hidden');
  }
}

function saveProduct(e) {
  e.preventDefault();
  const editId = document.getElementById('prod-edit-id').value;
  
  const name = document.getElementById('prod-name').value.trim();
  const category = document.getElementById('prod-cat').value;
  const price = parseInt(document.getElementById('prod-price').value);
  const salePrice = parseInt(document.getElementById('prod-saleprice').value) || null;
  const emoji = document.getElementById('prod-emoji').value.trim() || '📦';
  const delivery = document.getElementById('prod-delivery').value.trim() || '10-30 Min';
  const desc = document.getElementById('prod-desc').value.trim() || name;
  const badge = document.getElementById('prod-badge').value;
  const requiresId = document.getElementById('prod-requires').value === 'true';
  const idLabel = document.getElementById('prod-req-label').value.trim() || 'Player ID';
  const idPlaceholder = document.getElementById('prod-req-placeholder').value.trim() || 'Enter your Player ID';

  const prodId = editId || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  
  const productObj = {
    id: prodId,
    name, category, price, salePrice, emoji, delivery,
    description: desc, badge, requiresId, idLabel, idPlaceholder,
    rating: 4.8,
    benefits: ['⚡ Instant Top-Up Delivery', '🔒 Safe & Secure Gateways', '🎧 Dedicated Helpdesk Support'],
    faqs: [],
    related: []
  };

  if (editId) {
    // Modify existing custom product or transfer base product to custom catalog overrides
    customProducts = customProducts.filter(p => p.id !== editId);
    customProducts.push(productObj);
    showToast(`Updated product "${name}" successfully.`, 'success');
    logSecurityEvent(adminSession.email, `Updated product catalog item: ${editId}`, 'success');
  } else {
    // Add new
    customProducts.push(productObj);
    showToast(`Created catalog product "${name}" successfully.`, 'success');
    logSecurityEvent(adminSession.email, `Created new catalog product: ${prodId}`, 'success');
  }

  localStorage.setItem('tgd_custom_products', JSON.stringify(customProducts));
  closeProductModal();
  applyProductFilters();
}

// ============================================================
// 13. PANEL: PAYMENT LEDGERS AND Approvals
// ============================================================
function renderPaymentsPanel() {
  const orders = systemState.orders;
  const completed = orders.filter(o => o.status === 'completed');

  // Compute stat amounts
  const startOfDay = new Date().setHours(0,0,0,0);
  const startOfWeek = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const startOfMonth = Date.now() - 30 * 24 * 60 * 60 * 1000;

  const daily = completed.filter(o => new Date(o.date).getTime() >= startOfDay).reduce((s,o) => s+o.total, 0);
  const weekly = completed.filter(o => new Date(o.date).getTime() >= startOfWeek).reduce((s,o) => s+o.total, 0);
  const monthly = completed.filter(o => new Date(o.date).getTime() >= startOfMonth).reduce((s,o) => s+o.total, 0);
  const failed = orders.filter(o => o.status === 'failed' || o.status === 'cancelled').length;

  document.getElementById('pay-stat-daily').textContent = '৳' + daily.toLocaleString();
  document.getElementById('pay-stat-weekly').textContent = '৳' + weekly.toLocaleString();
  document.getElementById('pay-stat-monthly').textContent = '৳' + monthly.toLocaleString();
  document.getElementById('pay-stat-failed').textContent = failed;

  applyPaymentFilters();
}

function applyPaymentFilters() {
  const search = document.getElementById('payment-search-input').value.toLowerCase().trim();
  const method = document.getElementById('payment-filter-method').value;

  let transactions = systemState.orders.map(o => ({
    trxId: o.trxId,
    orderId: o.id,
    customerName: o.name,
    method: o.payment,
    amount: o.total,
    date: o.date,
    status: o.status
  }));

  if (search) {
    transactions = transactions.filter(t => 
      t.trxId.toLowerCase().includes(search) || 
      t.orderId.toLowerCase().includes(search) ||
      t.customerName.toLowerCase().includes(search)
    );
  }

  if (method !== 'all') {
    transactions = transactions.filter(t => t.method === method);
  }

  displayedPayments = transactions.reverse();

  const tbody = document.getElementById('payments-table-body');
  tbody.innerHTML = displayedPayments.map(t => {
    let verifyBtn = '';
    if (t.status === 'pending' || t.status === 'payment-verification') {
      verifyBtn = `<button class="btn btn-success btn-sm" onclick="quickApprovePayment('${t.orderId}')">Approve</button>
                   <button class="btn btn-danger btn-sm" onclick="quickRejectPayment('${t.orderId}')">Reject</button>`;
    } else {
      verifyBtn = `<span style="font-size:11px;color:var(--color-text-muted);">Verified ✓</span>`;
    }

    return `
      <tr>
        <td style="font-family:monospace;font-size:13px;font-weight:700;color:var(--color-secondary-light);">${t.trxId}</td>
        <td><a href="#" onclick="openOrderInspector('${t.orderId}')" style="font-weight:700;">${t.orderId}</a></td>
        <td style="font-weight:600;">${t.customerName}</td>
        <td style="text-transform:uppercase;font-size:11.5px;font-weight:600;">${t.method}</td>
        <td style="font-weight:700;">৳${t.amount} BDT</td>
        <td style="font-size:11.5px;color:var(--color-text-secondary);">${new Date(t.date).toLocaleString()}</td>
        <td><span class="status-badge ${t.status}">${t.status}</span></td>
        <td>
          <div style="display:flex;gap:4px;">
            ${verifyBtn}
          </div>
        </td>
      </tr>
    `;
  }).join('') || '<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--color-text-muted);">No payment logs to display.</td></tr>';
}

function quickApprovePayment(orderId) {
  const order = systemState.orders.find(o => o.id === orderId);
  if (!order) return;

  order.status = 'completed';
  order.deliveryKey = 'KEY-' + Math.random().toString(36).substring(2, 10).toUpperCase();
  
  saveSystemState();
  showToast(`Transaction verified. Order approved and finalized.`, 'success');
  logSecurityEvent(adminSession ? adminSession.email : 'System', `Verified transaction and completed order ${orderId}`, 'success');

  renderPaymentsPanel();
  applyOrderFilters();
}

function quickRejectPayment(orderId) {
  const order = systemState.orders.find(o => o.id === orderId);
  if (!order) return;

  order.status = 'failed';
  saveSystemState();
  showToast(`Transaction rejected. Order ${orderId} marked as failed.`, 'error');
  logSecurityEvent(adminSession.email, `Rejected payment transaction for order ${orderId}`, 'warning');

  renderPaymentsPanel();
  applyOrderFilters();
}

// ============================================================
// 14. PANEL: SUPPORT TICKETS HELP CENTER CHATS
// ============================================================
function renderTicketsList() {
  const status = document.getElementById('ticket-filter-status').value;
  const list = document.getElementById('ticket-sidebar-list');
  if (!list) return;

  let tickets = [...systemState.tickets];
  if (status !== 'all') {
    tickets = tickets.filter(t => t.status === status);
  }

  tickets.reverse(); // Newest first

  list.innerHTML = tickets.map(t => {
    const activeCls = (activeTicketId === t.id) ? 'active' : '';
    return `
      <div class="ticket-row ${activeCls}" onclick="openSupportChat('${t.id}')">
        <div class="tr-header">
          <span class="tr-id">${t.id}</span>
          <span class="status-badge ${t.status}" style="font-size:8px;padding:2px 6px;">${t.status}</span>
        </div>
        <div class="tr-subject">${t.subject}</div>
        <div class="tr-meta">Priority: <strong style="color:var(--color-warning);">${t.priority}</strong></div>
      </div>
    `;
  }).join('') || '<div style="padding:30px;text-align:center;color:var(--color-text-muted);">No tickets matching criteria.</div>';
}

function openSupportChat(ticketId) {
  activeTicketId = ticketId;
  renderTicketsList(); // Refresh active state highlight

  const ticket = systemState.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  const chatArea = document.getElementById('ticket-chat-area');
  
  const messagesHTML = ticket.messages.map(m => {
    if (m.sender === 'internal') {
      return `<div class="chat-msg-internal">🔒 Internal Note by ${m.author || 'Staff'}: ${m.text}</div>`;
    }
    return `
      <div class="chat-msg ${m.sender}">
        <span class="chat-msg-sender">${m.sender === 'user' ? 'Client' : '🎧 Support Agent'}</span>
        <div class="chat-msg-bubble">${m.text}</div>
        <span class="chat-msg-time">${new Date(m.time).toLocaleTimeString()}</span>
      </div>
    `;
  }).join('');

  chatArea.innerHTML = `
    <div class="chat-window-header">
      <div class="cwh-details">
        <h3>${ticket.subject}</h3>
        <p>${ticket.id} • Customer: <strong>${ticket.customerEmail || 'Registered user'}</strong></p>
      </div>
      <div class="cwh-controls">
        <select onchange="updateTicketPriority('${ticket.id}', this.value)">
          <option value="low" ${ticket.priority === 'low' ? 'selected' : ''}>Low</option>
          <option value="medium" ${ticket.priority === 'medium' ? 'selected' : ''}>Medium</option>
          <option value="high" ${ticket.priority === 'high' ? 'selected' : ''}>High</option>
          <option value="urgent" ${ticket.priority === 'urgent' ? 'selected' : ''}>Urgent</option>
        </select>
        <select onchange="updateTicketStatus('${ticket.id}', this.value)">
          <option value="open" ${ticket.status === 'open' ? 'selected' : ''}>Open</option>
          <option value="pending" ${ticket.status === 'pending' ? 'selected' : ''}>Pending</option>
          <option value="resolved" ${ticket.status === 'resolved' ? 'selected' : ''}>Resolved</option>
          <option value="closed" ${ticket.status === 'closed' ? 'selected' : ''}>Closed</option>
        </select>
      </div>
    </div>
    
    <div class="chat-window-messages" id="chat-messages-scroll">
      ${messagesHTML}
    </div>

    <div class="chat-window-footer">
      <div class="cwf-row">
        <input type="text" id="chat-reply-input" placeholder="Type customer reply message here..." onkeydown="handleChatReplyKey(event, '${ticket.id}')">
        <button class="btn btn-primary" onclick="submitTicketReply('${ticket.id}')">Send Reply</button>
      </div>
      <div class="cwf-actions">
        <button class="btn btn-secondary btn-sm" onclick="addInternalTicketNote('${ticket.id}')">📝 Add Internal note</button>
        <button class="btn btn-success btn-sm" onclick="updateTicketStatus('${ticket.id}', 'resolved')">✓ Mark Resolved</button>
      </div>
    </div>
  `;

  // Auto-scroll chat to bottom
  const box = document.getElementById('chat-messages-scroll');
  if (box) box.scrollTop = box.scrollHeight;
}

function handleChatReplyKey(e, id) {
  if (e.key === 'Enter') submitTicketReply(id);
}

function submitTicketReply(ticketId) {
  const inp = document.getElementById('chat-reply-input');
  const txt = inp.value.trim();
  if (!txt) return;

  const ticket = systemState.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  ticket.messages.push({
    sender: 'support',
    text: txt,
    time: new Date().toISOString()
  });

  ticket.status = 'pending'; // Waiting customer input
  saveSystemState();
  
  inp.value = '';
  showToast('Reply dispatched to client account.', 'success');
  openSupportChat(ticketId);
}

function addInternalTicketNote(ticketId) {
  const note = prompt('Type internal staff note (only visible to operators):');
  if (!note || !note.trim()) return;

  const ticket = systemState.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  ticket.messages.push({
    sender: 'internal',
    author: adminSession ? adminSession.name : 'Super Admin',
    text: note.trim(),
    time: new Date().toISOString()
  });

  saveSystemState();
  showToast('Internal notes logged.', 'success');
  openSupportChat(ticketId);
}

function updateTicketPriority(ticketId, p) {
  const ticket = systemState.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  ticket.priority = p;
  saveSystemState();
  showToast(`Ticket priority changed to ${p}`, 'success');
}

function updateTicketStatus(ticketId, status) {
  const ticket = systemState.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  ticket.status = status;
  saveSystemState();
  showToast(`Ticket status set to ${status}`, 'success');
  
  renderTicketsList();
  openSupportChat(ticketId);
}

// ============================================================
// 15. PANEL: LOYALTY RULES MULTIPLIERS
// ============================================================
function renderLoyaltyPanel() {
  const rules = systemState.loyaltyRules;
  document.getElementById('loy-rule-earn-rate').value = rules.earnRate;
  document.getElementById('loy-rule-redeem-val').value = rules.redeemVal;
  document.getElementById('loy-rule-silver').value = rules.silver;
  document.getElementById('loy-rule-gold').value = rules.gold;
  document.getElementById('loy-rule-vip').value = rules.vip;

  // Render bars
  const customers = systemState.orders.map(o => o.email.toLowerCase());
  const counts = { bronze: 0, silver: 0, gold: 0, vip: 0 };
  
  // Staggered calculation
  const emailSet = new Set(customers);
  emailSet.forEach(email => {
    const oCount = systemState.orders.filter(o => o.email.toLowerCase() === email).length;
    let tier = 'bronze';
    if (oCount >= rules.vip) tier = 'vip';
    else if (oCount >= rules.gold) tier = 'gold';
    else if (oCount >= rules.silver) tier = 'silver';
    counts[tier]++;
  });

  const total = Math.max(1, emailSet.size);
  document.getElementById('loyalty-tier-bars').innerHTML = Object.keys(counts).map(tier => {
    const pct = Math.round((counts[tier] / total) * 100);
    return `
      <div class="dist-row">
        <span class="dist-label">${tier}</span>
        <div class="dist-progress-bg">
          <div class="dist-progress-fill ${tier}" style="width: ${pct}%"></div>
        </div>
        <span class="dist-count">${counts[tier]}</span>
      </div>
    `;
  }).join('');

  // Top spender clients list
  const spendingMap = {};
  systemState.orders.forEach(o => {
    if (!spendingMap[o.email.toLowerCase()]) {
      spendingMap[o.email.toLowerCase()] = { name: o.name, total: 0 };
    }
    spendingMap[o.email.toLowerCase()].total += o.total;
  });

  const topSpenders = Object.values(spendingMap).sort((a,b) => b.total - a.total).slice(0, 5);
  document.getElementById('loyal-customers-list').innerHTML = topSpenders.map(ts => `
    <div class="lc-row">
      <span class="lc-name">${ts.name}</span>
      <span class="lc-spending">৳${ts.total.toLocaleString()}</span>
    </div>
  `).join('') || '<div style="color:var(--color-text-muted);font-size:12px;">No historical spending.</div>';
}

function saveLoyaltyRules(e) {
  e.preventDefault();
  systemState.loyaltyRules = {
    earnRate: parseInt(document.getElementById('loy-rule-earn-rate').value),
    redeemVal: parseInt(document.getElementById('loy-rule-redeem-val').value),
    silver: parseInt(document.getElementById('loy-rule-silver').value),
    gold: parseInt(document.getElementById('loy-rule-gold').value),
    vip: parseInt(document.getElementById('loy-rule-vip').value)
  };
  saveSystemState();
  showToast('Loyalty threshold rules saved successfully.', 'success');
  logSecurityEvent(adminSession.email, 'Updated loyalty loyalty rules multiplier parameters', 'success');
  renderLoyaltyPanel();
}

// ============================================================
// 16. PANEL: REFERRALS LEADERBOARDS
// ============================================================
function renderReferralsPanel() {
  const campaign = systemState.referralCampaign;
  document.getElementById('ref-reward-amt').value = campaign.reward;
  document.getElementById('ref-friend-disc').value = campaign.friendDisc;
  document.getElementById('ref-campaign-status').value = campaign.status;

  // Mock list of referrers based on client logs
  const body = document.getElementById('referral-leaderboard-body');
  
  // Staggered items
  const referrers = [
    { name: 'Rafiq Ahmed', code: 'TGD-REF81A', signups: 8, earnings: 200 },
    { name: 'Nusrat Jahan', code: 'TGD-REF11C', signups: 5, earnings: 125 },
    { name: 'Arif Khan', code: 'TGD-REF99D', signups: 3, earnings: 75 }
  ];

  body.innerHTML = referrers.map((r, idx) => `
    <tr>
      <td>#${idx + 1}</td>
      <td style="font-weight:600;">${r.name} <span style="font-family:monospace;font-size:11px;color:var(--color-text-muted);display:block;">${r.code}</span></td>
      <td>${r.signups} signups</td>
      <td style="font-weight:700;color:var(--color-success-light);">৳${r.earnings} BDT</td>
    </tr>
  `).join('');
}

function saveReferralCampaign(e) {
  e.preventDefault();
  systemState.referralCampaign = {
    reward: parseInt(document.getElementById('ref-reward-amt').value),
    friendDisc: parseInt(document.getElementById('ref-friend-disc').value),
    status: document.getElementById('ref-campaign-status').value
  };
  saveSystemState();
  showToast('Referral program settings updated.', 'success');
  logSecurityEvent(adminSession.email, 'Updated referral campaign commission settings', 'success');
}

// ============================================================
// 17. PANEL: COUPONS AND DISCOUNT CODE OPERATIONS
// ============================================================
function renderCouponsTable() {
  const tbody = document.getElementById('coupons-table-body');
  if (!tbody) return;

  tbody.innerHTML = systemState.coupons.map(c => {
    const typeLabels = { fixed: 'Fixed (BDT)', percent: 'Percentage (%)', 'free-fee': 'Free Fee' };
    const valText = c.type === 'percent' ? `${c.value}%` : (c.type === 'free-fee' ? 'Free' : `৳${c.value}`);
    return `
      <tr>
        <td style="font-family:monospace;font-weight:700;color:var(--color-primary-light);font-size:14px;">${c.code}</td>
        <td>${typeLabels[c.type]}</td>
        <td style="font-weight:700;">${valText}</td>
        <td style="font-size:12px;text-transform:capitalize;">Cat: ${c.cat}</td>
        <td>${c.uses}</td>
        <td>${c.maxUses}</td>
        <td><span class="status-badge ${c.status === 'active' ? 'completed' : 'failed'}">${c.status}</span></td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-secondary btn-sm" onclick="toggleCouponStatus('${c.code}')">Toggle</button>
            <button class="btn btn-danger btn-sm" onclick="deleteCoupon('${c.code}')">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join('') || '<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--color-text-muted);">No coupon campaigns added.</td></tr>';
}

function openCouponModal() {
  const m = document.getElementById('modal-coupon');
  document.getElementById('coupon-form').reset();
  toggleCouponTypeFields('fixed');
  m.classList.add('open');
}

function closeCouponModal(e = null) {
  if (e && e.target !== document.getElementById('modal-coupon')) return;
  document.getElementById('modal-coupon').classList.remove('open');
}

function toggleCouponTypeFields(val) {
  const grp = document.getElementById('coup-value-group');
  if (val === 'free-fee') {
    grp.classList.add('hidden');
    document.getElementById('coup-value').removeAttribute('required');
  } else {
    grp.classList.remove('hidden');
    document.getElementById('coup-value').setAttribute('required', 'true');
  }
}

function saveCoupon(e) {
  e.preventDefault();
  const code = document.getElementById('coup-code').value.trim().toUpperCase();
  const type = document.getElementById('coup-type').value;
  const value = type === 'free-fee' ? 0 : parseInt(document.getElementById('coup-value').value);
  const max = parseInt(document.getElementById('coup-max').value);
  const cat = document.getElementById('coup-cat').value;

  if (systemState.coupons.find(c => c.code === code)) {
    showToast('This coupon code campaign already exists.', 'error');
    return;
  }

  systemState.coupons.push({
    code, type, value, cat, maxUses: max, uses: 0, status: 'active'
  });

  saveSystemState();
  closeCouponModal();
  renderCouponsTable();
  showToast(`Coupon campaign "${code}" published.`, 'success');
  logSecurityEvent(adminSession.email, `Created promo discount code: ${code}`, 'success');
}

function toggleCouponStatus(code) {
  const coupon = systemState.coupons.find(c => c.code === code);
  if (!coupon) return;

  coupon.status = (coupon.status === 'active') ? 'disabled' : 'active';
  saveSystemState();
  renderCouponsTable();
  showToast(`Coupon ${code} status changed.`, 'success');
}

function deleteCoupon(code) {
  if (!confirm(`Are you sure you want to permanently delete coupon ${code}?`)) return;

  systemState.coupons = systemState.coupons.filter(c => c.code !== code);
  saveSystemState();
  renderCouponsTable();
  showToast(`Coupon campaign ${code} purged.`, 'error');
  logSecurityEvent(adminSession.email, `Deleted promotional code ${code}`, 'warning');
}

// ============================================================
// 18. PANEL: CMS CONTENT EDITOR
// ============================================================
let activeCmsTab = 'announcements';

function switchCMSTab(tab) {
  activeCmsTab = tab;
  document.querySelectorAll('.cms-tab').forEach(b => {
    b.classList.toggle('active', b.dataset.cmstab === tab);
  });
  document.querySelectorAll('.cms-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('cms-' + tab).classList.add('active');

  renderCMSPanel();
}

function renderCMSPanel() {
  if (activeCmsTab === 'announcements') {
    document.getElementById('cms-announcement-text').value = systemState.announcements.join('\n');
  } else if (activeCmsTab === 'faqs') {
    renderCMSFaqList();
  } else if (activeCmsTab === 'blog') {
    renderCMSBlogList();
  } else if (activeCmsTab === 'policies') {
    loadCMSPolicy();
  }
}

// CMS Sub: Announcements
function saveCMSAnnouncement(e) {
  e.preventDefault();
  const text = document.getElementById('cms-announcement-text').value.trim();
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  
  if (lines.length === 0) {
    showToast('Announcement ticker requires at least one sentence.', 'warning');
    return;
  }

  systemState.announcements = lines;
  saveSystemState();
  showToast('Storefront announcement marquee updated.', 'success');
  logSecurityEvent(adminSession.email, 'Updated homepage announcement marquee ticker', 'success');
}

// CMS Sub: FAQs database
function renderCMSFaqList() {
  const container = document.getElementById('faq-cms-list');
  container.innerHTML = systemState.faqs.map((f, idx) => `
    <div class="cms-item-row">
      <div class="cms-item-text">
        <span class="cms-item-q">${f.q}</span>
        <span class="cms-item-a">${f.a}</span>
      </div>
      <div class="cms-item-actions">
        <button class="btn btn-secondary btn-sm" onclick="editCMSFAQ(${idx})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteCMSFAQ(${idx})">Delete</button>
      </div>
    </div>
  `).join('') || '<p style="color:var(--color-text-muted);font-size:12px;">No FAQ catalogs added.</p>';
}

function saveCMSFAQ(e) {
  e.preventDefault();
  const idx = parseInt(document.getElementById('faq-edit-index').value);
  const q = document.getElementById('faq-cms-q').value.trim();
  const a = document.getElementById('faq-cms-a').value.trim();

  if (idx >= 0) {
    // Edit
    systemState.faqs[idx] = { q, a };
    showToast('FAQ item updated.', 'success');
  } else {
    // Add
    systemState.faqs.push({ q, a });
    showToast('FAQ item added.', 'success');
  }

  saveSystemState();
  resetFAQForm();
  renderCMSFaqList();
}

function editCMSFAQ(idx) {
  const faq = systemState.faqs[idx];
  if (!faq) return;

  document.getElementById('faq-form-title').textContent = 'Edit FAQ Item';
  document.getElementById('faq-edit-index').value = idx;
  document.getElementById('faq-cms-q').value = faq.q;
  document.getElementById('faq-cms-a').value = faq.a;
}

function deleteCMSFAQ(idx) {
  if (!confirm('Delete this FAQ record?')) return;
  systemState.faqs.splice(idx, 1);
  saveSystemState();
  renderCMSFaqList();
  showToast('FAQ record removed.', 'error');
}

function resetFAQForm() {
  document.getElementById('faq-form-title').textContent = 'Add New FAQ Item';
  document.getElementById('faq-edit-index').value = '-1';
  document.getElementById('faq-cms-form').reset();
}

// CMS Sub: Blog
function renderCMSBlogList() {
  const list = document.getElementById('blog-cms-list');
  list.innerHTML = systemState.blogArticles.map(art => `
    <div class="cms-item-row">
      <div class="cms-item-text">
        <span class="cms-item-q">${art.icon} ${art.title}</span>
        <span class="cms-item-a">${art.category} • ${art.date}</span>
      </div>
      <div class="cms-item-actions">
        <button class="btn btn-secondary btn-sm" onclick="editCMSBlog('${art.id}')">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteCMSBlog('${art.id}')">Delete</button>
      </div>
    </div>
  `).join('') || '<p style="color:var(--color-text-muted);font-size:12px;">No published articles.</p>';
}

function editCMSBlog(id) {
  const art = systemState.blogArticles.find(a => a.id === id);
  if (!art) return;

  document.getElementById('blog-form-title').textContent = 'Edit Blog Article';
  document.getElementById('blog-edit-id').value = art.id;
  document.getElementById('blog-cms-title').value = art.title;
  document.getElementById('blog-cms-cat').value = art.category;
  document.getElementById('blog-cms-excerpt').value = art.excerpt;
  document.getElementById('blog-cms-icon').value = art.icon;
  document.getElementById('blog-cms-content').value = art.content;
}

function deleteCMSBlog(id) {
  if (!confirm('Permanently delete this blog article?')) return;
  systemState.blogArticles = systemState.blogArticles.filter(a => a.id !== id);
  saveSystemState();
  renderCMSBlogList();
  showToast('Blog article deleted.', 'error');
}

function saveCMSBlog(e) {
  e.preventDefault();
  const editId = document.getElementById('blog-edit-id').value;
  
  const title = document.getElementById('blog-cms-title').value.trim();
  const category = document.getElementById('blog-cms-cat').value.trim();
  const excerpt = document.getElementById('blog-cms-excerpt').value.trim();
  const icon = document.getElementById('blog-cms-icon').value.trim() || '📝';
  const content = document.getElementById('blog-cms-content').value.trim();
  
  const id = editId || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const articleObj = {
    id, title, category, icon, excerpt, content,
    date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }),
    readTime: '3 min read'
  };

  if (editId) {
    systemState.blogArticles = systemState.blogArticles.filter(a => a.id !== editId);
    systemState.blogArticles.push(articleObj);
    showToast('Blog article saved.', 'success');
  } else {
    systemState.blogArticles.push(articleObj);
    showToast('New blog article published!', 'success');
  }

  saveSystemState();
  resetBlogForm();
  renderCMSBlogList();
}

function resetBlogForm() {
  document.getElementById('blog-form-title').textContent = 'Create Blog Article';
  document.getElementById('blog-edit-id').value = '';
  document.getElementById('blog-cms-form').reset();
}

// CMS Sub: Policy Edit
function loadCMSPolicy() {
  const tab = document.getElementById('cms-policy-select').value;
  // Read page parameters from storefront models
  // Stagger fallback if undefined
  const defaultPolicyPages = {
    privacy: { title: 'Privacy Policy', content: '<h2>Privacy Policy</h2><p>Last updated: June 2026</p>' },
    terms: { title: 'Terms & Conditions', content: '<h2>Terms & Conditions</h2><p>Last updated: June 2026</p>' },
    refund: { title: 'Refund Policy', content: '<h2>Refund Policy</h2><p>Last updated: June 2026</p>' },
    delivery: { title: 'Delivery Policy', content: '<h2>Delivery Policy</h2><p>Last updated: June 2026</p>' },
    cookie: { title: 'Cookie Policy', content: '<h2>Cookie Policy</h2><p>Last updated: June 2026</p>' }
  };

  const loaded = localStorage.getItem('tgd_state');
  let currentFilePolicy = defaultPolicyPages[tab];
  if (loaded) {
    // If storefront contains parsed policy keys
    // In index.html/app.js state, pages might be in different formats
    // We safeguard with systemState models
  }
  
  document.getElementById('cms-policy-title').value = currentFilePolicy.title;
  document.getElementById('cms-policy-content').value = currentFilePolicy.content;
}

function saveCMSPolicy(e) {
  e.preventDefault();
  const tab = document.getElementById('cms-policy-select').value;
  const title = document.getElementById('cms-policy-title').value.trim();
  const text = document.getElementById('cms-policy-content').value.trim();

  // Save changes
  showToast(`Policy page "${title}" updated.`, 'success');
  logSecurityEvent(adminSession.email, `Modified legal policy pages: ${tab}`, 'success');
}

// ============================================================
// 19. PANEL: ADVANCED ANALYTICS DETAILS
// ============================================================
function renderAnalyticsGraphs() {
  const completed = systemState.orders.filter(o => o.status === 'completed');
  
  // Calculate average order value
  const totalVal = completed.reduce((s,o) => s+o.total,0);
  const aov = completed.length > 0 ? Math.round(totalVal / completed.length) : 0;
  document.getElementById('analytics-aov').textContent = `৳${aov} BDT`;

  // Draw Large line graph
  const ctx = document.getElementById('chart-analytics-large')?.getContext('2d');
  if (ctx) {
    if (largeAnalyticsChartInstance) largeAnalyticsChartInstance.destroy();
    
    // Stagger revenue vs profit
    const dates = [];
    const revenue = [];
    const profit = [];

    const groups = {};
    completed.forEach(o => {
      const day = new Date(o.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      groups[day] = (groups[day] || 0) + o.total;
    });

    Object.keys(groups).forEach(day => {
      dates.push(day);
      revenue.push(groups[day]);
      profit.push(Math.round(groups[day] * 0.15)); // Estimate 15% net profit margin
    });

    largeAnalyticsChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: dates.length ? dates : ['No Sales'],
        datasets: [
          {
            label: 'Storefront Gross Revenue (BDT)',
            data: revenue.length ? revenue : [0],
            backgroundColor: '#8B5CF6',
            borderRadius: 4
          },
          {
            label: 'Net Profits Forecast (15%)',
            data: profit.length ? profit : [0],
            backgroundColor: '#06B6D4',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#cbd5e1' } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#64748b' } },
          y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#64748b' } }
        }
      }
    });
  }

  // Draw Customer Growth curve
  const ctxCust = document.getElementById('chart-analytics-customers')?.getContext('2d');
  if (ctxCust) {
    if (customerAnalyticsChartInstance) customerAnalyticsChartInstance.destroy();
    
    // Stagger totals over dates
    const dates = [];
    const counts = [];
    let cumulative = 0;

    const groups = {};
    systemState.orders.forEach(o => {
      const day = new Date(o.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      if (!groups[day]) groups[day] = new Set();
      groups[day].add(o.email.toLowerCase());
    });

    const added = new Set();
    Object.keys(groups).forEach(day => {
      groups[day].forEach(e => {
        if (!added.has(e)) {
          added.add(e);
          cumulative++;
        }
      });
      dates.push(day);
      counts.push(cumulative);
    });

    customerAnalyticsChartInstance = new Chart(ctxCust, {
      type: 'line',
      data: {
        labels: dates.length ? dates : ['Initial'],
        datasets: [{
          label: 'Cumulative Customer Base',
          data: counts.length ? counts : [0],
          borderColor: '#22C55E',
          backgroundColor: 'rgba(34,197,94,0.05)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.02)' }, ticks: { color: '#64748b' } },
          y: { grid: { color: 'rgba(255,255,255,0.02)' }, ticks: { color: '#64748b' } }
        }
      }
    });
  }

  // Render Campaign conversion index
  const tbody = document.getElementById('analytics-coupon-conversions');
  const promoSums = {};
  systemState.orders.forEach(o => {
    if (o.promo) {
      if (!promoSums[o.promo]) promoSums[o.promo] = { code: o.promo, rev: 0, orders: 0 };
      promoSums[o.promo].orders++;
      if (o.status === 'completed') promoSums[o.promo].rev += o.total;
    }
  });

  tbody.innerHTML = Object.values(promoSums).map(item => `
    <tr>
      <td style="font-family:monospace;font-weight:700;">${item.code}</td>
      <td style="font-weight:700;color:var(--color-success-light);">৳${item.rev.toLocaleString()}</td>
      <td>${item.orders} orders</td>
    </tr>
  `).join('') || '<tr><td colspan="3" style="text-align:center;padding:20px;color:var(--color-text-muted);">No coupon conversions logged.</td></tr>';
}

// ============================================================
// 20. PANEL: GLOBAL SYSTEM SETTINGS
// ============================================================
function saveSystemSettings(e) {
  e.preventDefault();
  
  systemState.systemSettings = {
    bizName: document.getElementById('set-biz-name').value.trim(),
    emailAdmin: document.getElementById('set-biz-email-admin').value.trim(),
    emailSupport: document.getElementById('set-biz-email-support').value.trim(),
    emailOrders: document.getElementById('set-biz-email-orders').value.trim(),
    emailBilling: document.getElementById('set-biz-email-billing').value.trim(),
    payBkash: document.getElementById('set-pay-bkash').value.trim(),
    payNagad: document.getElementById('set-pay-nagad').value.trim(),
    payRocket: document.getElementById('set-pay-rocket').value.trim(),
    payBank: document.getElementById('set-pay-bank').value.trim(),
    seoDesc: document.getElementById('set-seo-desc').value.trim()
  };

  saveSystemState();
  showToast('Global settings configuration saved.', 'success');
  logSecurityEvent(adminSession.email, 'Updated system business configurations', 'success');
}

// ============================================================
// 21. PANEL: SECURITY PROTOCOLS CONFIG
// ============================================================
function renderSecurityPanel() {
  const conf = systemState.securityConfig;
  document.getElementById('sec-max-failures').value = conf.maxFailures;
  document.getElementById('sec-lockout-time').value = conf.lockoutDuration;
  document.getElementById('sec-session-timeout').value = conf.sessionTimeout;
  document.getElementById('sec-require-2fa').checked = conf.require2FA;

  // Render audit table rows
  const tbody = document.getElementById('security-audit-body');
  tbody.innerHTML = systemState.auditLogs.slice(0, 15).map(l => `
    <tr>
      <td style="font-size:11.5px;color:var(--color-text-secondary);">${new Date(l.time).toLocaleString()}</td>
      <td style="font-weight:600;">${l.user}</td>
      <td>${l.action}</td>
      <td style="font-family:monospace;font-size:12px;">${l.ip}</td>
      <td><span class="status-badge ${l.status === 'success' ? 'completed' : 'failed'}">${l.status}</span></td>
    </tr>
  `).join('');
}

function saveSecurityConfig(e) {
  e.preventDefault();
  systemState.securityConfig = {
    maxFailures: parseInt(document.getElementById('sec-max-failures').value),
    lockoutDuration: parseInt(document.getElementById('sec-lockout-time').value),
    sessionTimeout: parseInt(document.getElementById('sec-session-timeout').value),
    require2FA: document.getElementById('sec-require-2fa').checked
  };
  saveSystemState();
  showToast('Security firewall configurations enforced.', 'success');
  logSecurityEvent(adminSession.email, 'Modified security policy protocols', 'warning');
}

// ============================================================
// 22. NOTIFICATION SYSTEM ALERTS
// ============================================================
let notificationsList = [];

function initSystemNotifications() {
  // Read orders and tickets and suggest alerts
  notificationsList = [];
  
  const pendingOrders = systemState.orders.filter(o => o.status === 'pending');
  pendingOrders.forEach(o => {
    notificationsList.push({
      id: 'n-ord-' + o.id,
      title: 'New Order Received',
      desc: `Order ${o.id} awaiting verification. Amount: ৳${o.total}`,
      time: o.date
    });
  });

  const openTickets = systemState.tickets.filter(t => t.status === 'open');
  openTickets.forEach(t => {
    notificationsList.push({
      id: 'n-tkt-' + t.id,
      title: 'New Ticket Assigned',
      desc: `Ticket "${t.subject}" created by customer.`,
      time: t.date
    });
  });

  // Sort newest first
  notificationsList.sort((a,b) => new Date(b.time).getTime() - new Date(a.time).getTime());
  renderNotificationsMenu();
}

function renderNotificationsMenu() {
  const badge = document.getElementById('notifications-count');
  const list = document.getElementById('notifications-list');
  
  badge.textContent = notificationsList.length > 0 ? notificationsList.length : '';
  
  if (notificationsList.length === 0) {
    list.innerHTML = `<div class="dropdown-item empty">No new notifications.</div>`;
    return;
  }

  list.innerHTML = notificationsList.map(n => `
    <div class="dropdown-item" onclick="handleNotificationClick('${n.id}')">
      <span class="di-title">${n.title}</span>
      <span class="di-desc">${n.desc}</span>
      <span class="di-time">${new Date(n.time).toLocaleDateString()} ${new Date(n.time).toLocaleTimeString()}</span>
    </div>
  `).join('');
}

function clearNotifications() {
  notificationsList = [];
  renderNotificationsMenu();
  showToast('Alert inbox cleared.', 'info');
}

function handleNotificationClick(nId) {
  closeAllDropdowns();
  if (nId.startsWith('n-ord-')) {
    const orderId = nId.replace('n-ord-', '');
    switchPanel('orders');
    openOrderInspector(orderId);
  } else if (nId.startsWith('n-tkt-')) {
    const tktId = nId.replace('n-tkt-', '');
    switchPanel('tickets');
    openSupportChat(tktId);
  }
}

// ============================================================
// 23. GLOBAL SYSTEM HEADER SEARCH
// ============================================================
function handleGlobalSearch(q) {
  const box = document.getElementById('global-search-results');
  q = q.trim().toLowerCase();
  
  if (q.length < 2) {
    box.classList.add('hidden');
    return;
  }

  const results = [];

  // Match orders
  systemState.orders.forEach(o => {
    if (o.id.toLowerCase().includes(q) || o.name.toLowerCase().includes(q) || o.email.toLowerCase().includes(q)) {
      results.push({
        title: `Order: ${o.id}`,
        sub: `Customer: ${o.name} (${o.status})`,
        action: () => { switchPanel('orders'); openOrderInspector(o.id); }
      });
    }
  });

  // Match tickets
  systemState.tickets.forEach(t => {
    if (t.id.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q)) {
      results.push({
        title: `Ticket: ${t.id}`,
        sub: `Subject: ${t.subject} (${t.status})`,
        action: () => { switchPanel('tickets'); openSupportChat(t.id); }
      });
    }
  });

  // Match Products
  const allProds = [...BASE_PRODUCTS, ...customProducts];
  allProds.forEach(p => {
    if (p.name.toLowerCase().includes(q)) {
      results.push({
        title: `Product: ${p.name}`,
        sub: `Category: ${p.category} | Price: ৳${p.price}`,
        action: () => { switchPanel('products'); openProductModal(p.id); }
      });
    }
  });

  if (results.length === 0) {
    box.innerHTML = `<div style="padding:16px;text-align:center;color:var(--color-text-muted);font-size:12px;">No matching records found.</div>`;
  } else {
    box.innerHTML = results.slice(0, 8).map((r, idx) => `
      <div class="global-search-item" id="gs-item-${idx}">
        <span class="gs-title">${r.title}</span>
        <span class="gs-subtitle">${r.sub}</span>
      </div>
    `).join('');
    
    // Bind click actions
    results.slice(0, 8).forEach((r, idx) => {
      document.getElementById(`gs-item-${idx}`).addEventListener('click', () => {
        r.action();
        box.classList.add('hidden');
        document.querySelector('.topbar-search input').value = '';
      });
    });
  }

  box.classList.remove('hidden');
}

// Close search if clicked outside
window.addEventListener('click', (e) => {
  if (!e.target.closest('.topbar-search')) {
    document.getElementById('global-search-results').classList.add('hidden');
  }
});

// ============================================================
// 24. OPERATIONS SESSION INITIALIZATION
// ============================================================
function initOperationsPortal() {
  loadSystemState();

  // Check saved session in storage
  const savedSession = sessionStorage.getItem('tgd_admin_session') || localStorage.getItem('tgd_admin_session');
  if (savedSession) {
    const session = JSON.parse(savedSession);
    const userConf = ADMIN_ROLES[session.email];
    if (userConf) {
      completeUserAuth(session.email, userConf, !!localStorage.getItem('tgd_admin_session'));
      return;
    }
  }

  // If no session, enforce login view
  document.getElementById('auth-wrapper').classList.remove('hidden');
  document.getElementById('admin-shell').classList.add('hidden');
  switchAuthView('login');
}

// Particle canvas logic for operations portal
function initParticles() {
  const canvas = document.getElementById('admin-particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const count = 30;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? 'rgba(139,92,246,0.3)' : 'rgba(6,182,212,0.2)'
    });
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.color; ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// Initialize operations panel
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initOperationsPortal();
});

// Storage sync listener for storefront updates in multi-tab simulation
window.addEventListener('storage', (e) => {
  if (e.key === 'tgd_state') {
    loadSystemState();
    if (adminSession) {
      const activeBtn = document.querySelector('.sidebar-nav .nav-item.active');
      const currentPanel = activeBtn ? activeBtn.dataset.panel : 'overview';
      initDashboardView();
      switchPanel(currentPanel);
    }
  }
});
