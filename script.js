/* ═══════════════════════════════════════════════
   DigiVault — script.js
   Requires: firebase.js loaded first (sets window.DVAuth, window.DVDB)
═══════════════════════════════════════════════ */

/* ─── STATE ────────────────────────────────── */
const state = {
  coins:           0,
  currentUser:     null,
  currentScreen:   'screen-intro',
  obSlide:         0,
  bannerSlide:     0,
  bannerTimer:     null,
  currentCategory: null,
  currentSubcat:   null,
  currentProduct:  null,
  pendingCoinPkg:  null,
};

/* ─── STATIC DATA ───────────────────────────── */
const CATEGORIES = [
  { id: 'game',  name: 'Game Accounts',     emoji: '🎮', count: '248 Products', color: '#0f3460' },
  { id: 'web',   name: 'Website Templates', emoji: '🌐', count: '186 Products', color: '#1a2a4a' },
  { id: 'canva', name: 'Canva Templates',   emoji: '🎨', count: '312 Products', color: '#2d0a3e' },
  { id: 'ai',    name: 'AI Tools',          emoji: '🤖', count: '94 Products',  color: '#0a1a0a' },
];

const SUBCATEGORIES = {
  'Game Accounts':     [
    { name: 'PUBG', emoji: '🎯', count: '82 Products' },
    { name: 'Fortnite', emoji: '🏗️', count: '64 Products' },
    { name: 'EA FC', emoji: '⚽', count: '57 Products' },
    { name: 'Clash Royale', emoji: '⚔️', count: '45 Products' },
  ],
  'Website Templates': [
    { name: 'Ecommerce', emoji: '🛒', count: '55 Products' },
    { name: 'Portfolio', emoji: '💼', count: '48 Products' },
    { name: 'Agency', emoji: '🏢', count: '39 Products' },
    { name: 'Restaurant', emoji: '🍽️', count: '44 Products' },
  ],
  'Canva Templates':   [
    { name: 'Instagram', emoji: '📸', count: '98 Products' },
    { name: 'Business', emoji: '📊', count: '72 Products' },
    { name: 'Resume', emoji: '📄', count: '61 Products' },
    { name: 'Menu', emoji: '🍴', count: '81 Products' },
  ],
  'AI Tools':          [
    { name: 'Prompts', emoji: '💬', count: '30 Products' },
    { name: 'Automation', emoji: '⚡', count: '22 Products' },
    { name: 'Chatbots', emoji: '🤖', count: '18 Products' },
    { name: 'Video AI', emoji: '🎬', count: '24 Products' },
  ],
};

const PRODUCTS = [
  { id: 1,  title: 'PUBG Diamond Account',    sub: 'Game Accounts',     price: '$45.00',  emoji: '🎯', seller: 'ProGamer99',  reviews: 220, location: 'Erbil, Iraq',     contact: { platform: 'telegram',  value: '@ProGamer99'   }, desc: 'High-level PUBG account with Diamond rank, rare skins and battle pass. Fully verified.' },
  { id: 2,  title: 'Fortnite OG Account',     sub: 'Game Accounts',     price: '$120.00', emoji: '🏗️', seller: 'VaultDeals',  reviews: 180, location: 'Dubai, UAE',      contact: { platform: 'telegram',  value: '@VaultDeals'   }, desc: 'Original Fortnite account from Season 1 with exclusive OG skins. Very rare.' },
  { id: 3,  title: 'EA FC 25 Ultimate Team',  sub: 'Game Accounts',     price: '$35.00',  emoji: '⚽', seller: 'FCSeller',    reviews: 95,  location: 'Cairo, Egypt',    contact: { platform: 'discord',   value: 'FCSeller#4521' }, desc: 'EA FC 25 account with 500k coins, multiple Icons, and active Ultimate Team squad.' },
  { id: 4,  title: 'Shopify Ecom Template',   sub: 'Website Templates', price: '$29.00',  emoji: '🛒', seller: 'WebCraft',    reviews: 310, location: 'London, UK',      contact: { platform: 'instagram', value: '@webcraft.store' }, desc: 'Professional Shopify-ready ecommerce template. Fully responsive, dark mode.' },
  { id: 5,  title: 'Portfolio Pro Template',  sub: 'Website Templates', price: '$19.00',  emoji: '💼', seller: 'DesignLab',   reviews: 148, location: 'Berlin, Germany', contact: { platform: 'telegram',  value: '@designlab_pro' }, desc: 'Clean, modern portfolio site template for freelancers and creatives.' },
  { id: 6,  title: 'Instagram Pack 2024',     sub: 'Canva Templates',   price: '$9.00',   emoji: '📸', seller: 'CanvaQueen',  reviews: 506, location: 'Riyadh, KSA',    contact: { platform: 'instagram', value: '@canvaqueen.co' }, desc: '50 fully editable Instagram post & story templates. Modern minimal style.' },
  { id: 7,  title: 'Business Branding Kit',   sub: 'Canva Templates',   price: '$15.00',  emoji: '📊', seller: 'BrandMaker',  reviews: 230, location: 'Amman, Jordan',   contact: { platform: 'whatsapp',  value: '+962790001234' }, desc: 'Complete business branding kit in Canva.' },
  { id: 8,  title: '1000 ChatGPT Prompts',    sub: 'AI Tools',          price: '$12.00',  emoji: '💬', seller: 'AIVault',     reviews: 412, location: 'Remote',          contact: { platform: 'other',     value: 'https://aivault.gumroad.com' }, desc: '1000 categorized ChatGPT prompts for marketing, writing, coding, SEO.' },
  { id: 9,  title: 'N8N Automation Bundle',   sub: 'AI Tools',          price: '$49.00',  emoji: '⚡', seller: 'AutoBot',     reviews: 88,  location: 'Amsterdam, NL',   contact: { platform: 'discord',   value: 'AutoBot#7890' }, desc: 'Complete N8N automation workflow bundle for lead gen and email campaigns.' },
  { id: 10, title: 'Clash Royale Max',        sub: 'Game Accounts',     price: '$55.00',  emoji: '⚔️', seller: 'ClashKing',   reviews: 160, location: 'Baghdad, Iraq',   contact: { platform: 'telegram',  value: '@clashking_iq' }, desc: 'Level 14 Clash Royale account with all cards maxed. Legendary arena.' },
  { id: 11, title: 'Agency Website Template', sub: 'Website Templates', price: '$39.00',  emoji: '🏢', seller: 'AgencyHub',   reviews: 200, location: 'Toronto, CA',     contact: { platform: 'facebook',  value: 'facebook.com/agencyhub' }, desc: 'Premium agency website template with animated hero and service pages.' },
  { id: 12, title: 'Resume Canva Pack',       sub: 'Canva Templates',   price: '$7.00',   emoji: '📄', seller: 'ResumeAce',   reviews: 340, location: 'Beirut, Lebanon', contact: { platform: 'phone',     value: '+961 3 123 456' }, desc: '10 modern Canva resume templates. ATS-friendly, easy to edit.' },
];

const COIN_PACKAGES = [
  { id: 'c100',  coins: 100,  price: '$1.99',  label: 'Starter Pack', bonus: ''           },
  { id: 'c500',  coins: 500,  price: '$8.99',  label: 'Basic Pack',   bonus: '+50 Bonus'  },
  { id: 'c1500', coins: 1500, price: '$24.99', label: 'Pro Pack',     bonus: '+200 Bonus' },
  { id: 'c5000', coins: 5000, price: '$74.99', label: 'Elite Pack',   bonus: '+800 Bonus' },
];

const NOTIFICATIONS = [
  { title: 'Welcome to DigiVault!',   msg: 'Your account is ready. Start exploring premium digital assets.',        time: 'Just now',    read: false },
  { title: 'New products added',      msg: '15 new game accounts just listed. Check them out now.',                 time: '2 min ago',   read: false },
  { title: '🎉 Special Offer',        msg: 'Buy any coin pack this week and get 10% bonus coins free.',             time: '1 hour ago',  read: true  },
  { title: 'Verified sellers update', msg: '4 new verified sellers have joined DigiVault marketplace.',             time: '3 hours ago', read: true  },
];

/* ═══════════════════════════════════════════
   SCREEN MANAGEMENT
═══════════════════════════════════════════ */
const APP_SCREENS = [
  'screen-home', 'screen-categories', 'screen-subcategories',
  'screen-products', 'screen-detail', 'screen-coins',
  'screen-notifications', 'screen-profile',
];

function showScreen(id) {
  const allScreens   = document.querySelectorAll('.screen');
  const nav          = document.getElementById('bottom-nav');
  const detailFooter = document.getElementById('detail-footer');

  allScreens.forEach(s => {
    if (s.id === id) { s.classList.add('active'); s.classList.remove('slide-out'); }
    else             { s.classList.remove('active'); }
  });

  if (APP_SCREENS.includes(id)) nav.classList.add('visible');
  else                          nav.classList.remove('visible');

  if (detailFooter) detailFooter.style.display = (id === 'screen-detail') ? 'flex' : 'none';
  state.currentScreen = id;
}

function navTo(screenId, btn) {
  showScreen(screenId);
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const target = btn || document.querySelector(`.nav-btn[data-screen="${screenId}"]`);
  if (target) target.classList.add('active');
}

/* ═══════════════════════════════════════════
   FIREBASE AUTH BOOT
═══════════════════════════════════════════ */
let _initialAuthResolved = false;

async function loadUserToState(firebaseUser) {
  try {
    const snap = await window.DVDB.doc(`users/${firebaseUser.uid}`).get();
    if (snap.exists) {
      const data   = snap.data();
      state.currentUser = data;
      state.coins       = data.coins || 0;
      updateCoinDisplay();
      applyUserUI(data);
    }
  } catch (e) { /* offline or permission-denied — silently ignore */ }
}

function applyUserUI(data) {
  const name   = data.name  || 'DigiVault User';
  const email  = data.email || '';
  const letter = data.avatarLetter || name[0].toUpperCase();

  /* Sidebar */
  const sideAvatar = document.querySelector('.side-avatar');
  const sideName   = document.querySelector('.side-name');
  const sideEmail  = document.querySelector('.side-email');
  if (sideAvatar) sideAvatar.textContent = letter;
  if (sideName)   sideName.textContent   = name;
  if (sideEmail)  sideEmail.textContent  = email;

  /* Inline profile screen */
  const profAvatar = document.querySelector('#screen-profile .profile-avatar');
  const profName   = document.querySelector('#screen-profile .profile-name');
  const profEmail  = document.querySelector('#screen-profile .profile-email');
  const profCoins  = document.getElementById('profile-coins');
  if (profAvatar) profAvatar.textContent = letter;
  if (profName)   profName.textContent   = name;
  if (profEmail)  profEmail.textContent  = email;
  if (profCoins)  profCoins.textContent  = `${(data.coins || 0).toLocaleString()} Coins`;
}

/* ── Hash-based deep-link router (reused in two places below) ── */
function _resolveHashScreen() {
  const hash = window.location.hash;
  if      (hash === '#coins')         showScreen('screen-coins');
  else if (hash === '#notifications') showScreen('screen-notifications');
  else if (hash === '#profile')       showScreen('screen-profile');
  else                               showScreen('screen-home');
  // Strip the hash so back-navigation feels clean
  history.replaceState(null, '', window.location.pathname);
}

window.addEventListener('DOMContentLoaded', () => {
  buildHomeSections();
  buildCategoryGrid();
  buildCoinsPage();
  buildNotifications();
  startBannerAuto();

  // If the user was already authenticated in this browser session, jump
  // directly to the target screen *before* Firebase responds.  This
  // eliminates the intro/splash flash when navigating back from any
  // external page (profile.html, our-store.html, buy-coins, etc.).
  if (sessionStorage.getItem('dv_authed') === '1') {
    _resolveHashScreen();
  }

  window.DVAuth.onAuthStateChanged(async user => {
    if (!_initialAuthResolved) {
      _initialAuthResolved = true;
      if (user) {
        sessionStorage.setItem('dv_authed', '1');
        await loadUserToState(user);
        // Handle deep-link hashes from external pages (e.g. index.html#coins).
        // Only call if we haven't already jumped there via the fast-path above.
        _resolveHashScreen();
      } else {
        sessionStorage.removeItem('dv_authed');
        setTimeout(() => showScreen('screen-auth'), 2200);
      }
      return;
    }
    /* Handle sign-out triggered from another tab */
    if (!user) {
      sessionStorage.removeItem('dv_authed');
      const authScreens = ['screen-intro','screen-auth','screen-login','screen-signup','screen-success','screen-onboarding'];
      if (!authScreens.includes(state.currentScreen)) showScreen('screen-auth');
    } else {
      loadUserToState(user);
    }
  });
});

/* ═══════════════════════════════════════════
   ONBOARDING
═══════════════════════════════════════════ */
function initOnboarding() { state.obSlide = 0; updateOnboarding(); }

function obNext() {
  if (state.obSlide < 2) { state.obSlide++; updateOnboarding(); }
  else                   { showScreen('screen-home'); }
}

function updateOnboarding() {
  const track = document.getElementById('onboarding-slides');
  const dots  = document.querySelectorAll('#ob-dots .dot');
  const btn   = document.getElementById('ob-next-btn');
  track.style.transform = `translateX(-${state.obSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === state.obSlide));
  btn.textContent = state.obSlide === 2 ? 'Enter Marketplace' : 'Next';
}

/* ═══════════════════════════════════════════
   BANNER SLIDER
═══════════════════════════════════════════ */
function startBannerAuto() {
  if (state.bannerTimer) clearInterval(state.bannerTimer);
  state.bannerTimer = setInterval(() => advanceBanner(), 3500);
}
function advanceBanner() { state.bannerSlide = (state.bannerSlide + 1) % 3; updateBanner(); }
function updateBanner() {
  const track = document.getElementById('banner-track');
  const dots  = document.querySelectorAll('#banner-dots .b-dot');
  if (track) track.style.transform = `translateX(-${state.bannerSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === state.bannerSlide));
}

/* ═══════════════════════════════════════════
   HOME SECTIONS — static demo + Firestore products
═══════════════════════════════════════════ */
async function buildHomeSections() {
  const pop = document.getElementById('popular-products');
  const lat = document.getElementById('latest-products');

  /* Paint demo products immediately */
  if (pop) PRODUCTS.slice(0, 6).forEach(p => pop.appendChild(makeProductCard(p)));
  if (lat) [...PRODUCTS].reverse().slice(0, 6).forEach(p => lat.appendChild(makeProductCard(p)));

  /* Prepend real user listings */
  try {
    const qs = await window.DVDB.collection('products')
      .where('source', '==', 'user')
      .where('status', '==', 'live')
      .orderBy('createdAt', 'desc')
      .limit(6)
      .get();
    if (!qs.empty && pop) {
      const frag = document.createDocumentFragment();
      qs.docs.reverse().forEach(doc => {
        const p = { ...doc.data(), firestoreId: doc.id, id: doc.id, source: 'user' };
        frag.appendChild(makeProductCard(p));
      });
      pop.prepend(frag);
    }
  } catch (e) { /* Firestore index pending or offline — static fallback shown */ }
}

/* ─── Product Card ────────────────────────── */
function makeProductCard(p) {
  const card   = document.createElement('div');
  card.className = 'product-card';
  const imgHtml = (p.images && p.images[0])
    ? `<img src="${p.images[0]}" style="width:100%;height:100%;object-fit:cover;" alt="">`
    : `<span>${p.emoji || '📦'}</span>`;
  card.innerHTML = `
    <div class="product-card-img" style="background:${cardBg(p.sub || p.category)}">${imgHtml}</div>
    <div class="product-card-body">
      <div class="product-card-title">${p.title}</div>
      <div class="product-card-sub">${p.seller || p.ownerName || ''}</div>
      <div class="product-card-price">${p.priceDisplay || p.price || ''}</div>
    </div>
  `;
  card.addEventListener('click', () => openProduct(p, state.currentScreen));
  return card;
}

function cardBg(sub) {
  const map = {
    'Game Accounts':     '#eef2ff',
    'Website Templates': '#eff6ff',
    'Canva Templates':   '#fdf4ff',
    'AI Tools':          '#f0fdf4',
    'Social Media Accts':'#fff1f2',
    'Other Digital':     '#f0f9ff',
  };
  return map[sub] || '#f5f5f7';
}

function filterChip(chip, cat) {
  document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  showCategoryProducts(cat);
}

/* ═══════════════════════════════════════════
   CATEGORIES
═══════════════════════════════════════════ */
function buildCategoryGrid() {
  const grid = document.getElementById('cat-grid');
  if (!grid) return;
  CATEGORIES.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'cat-grid-card';
    card.innerHTML = `
      <div class="cat-grid-img" style="background:${cat.color}">${cat.emoji}</div>
      <div class="cat-grid-label"><h4>${cat.name}</h4><span>${cat.count}</span></div>
    `;
    card.addEventListener('click', () => openCategory(cat.name));
    grid.appendChild(card);
  });
}

function openCategory(name) {
  state.currentCategory = name;
  document.getElementById('subcat-title').textContent = name;
  const list = document.getElementById('subcat-list');
  list.innerHTML = '';
  (SUBCATEGORIES[name] || []).forEach(sub => {
    const item = document.createElement('div');
    item.className = 'subcat-item';
    item.innerHTML = `
      <div class="subcat-emoji">${sub.emoji}</div>
      <div class="subcat-info"><div class="subcat-name">${sub.name}</div><div class="subcat-count">${sub.count}</div></div>
      <svg class="subcat-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    `;
    item.addEventListener('click', () => openSubcat(name, sub.name));
    list.appendChild(item);
  });
  showScreen('screen-subcategories');
}

function openSubcat(cat, subcat) { state.currentSubcat = subcat; showCategoryProducts(cat, subcat); }

/* ═══════════════════════════════════════════
   PRODUCT LIST
═══════════════════════════════════════════ */
function showCategoryProducts(cat, subcat) {
  let filtered;
  let title = subcat || cat;

  if (cat === 'popular')     { filtered = PRODUCTS.slice(0, 8); title = 'Popular Now'; }
  else if (cat === 'latest') { filtered = [...PRODUCTS].reverse().slice(0, 8); title = 'Latest Products'; }
  else if (subcat) {
    filtered = PRODUCTS.filter(p => p.sub === cat);
    const kw = subcat.toLowerCase();
    const refined = filtered.filter(p => p.title.toLowerCase().includes(kw));
    filtered = refined.length ? refined : filtered;
  } else {
    filtered = PRODUCTS.filter(p => p.sub === cat);
  }

  document.getElementById('prod-list-title').textContent = title;
  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';
  filtered.forEach(p => { const c = makeProductCard(p); c.style.minWidth = 'unset'; grid.appendChild(c); });

  const backBtn = document.getElementById('prod-back-btn');
  backBtn.onclick = () => {
    if (subcat) showScreen('screen-subcategories');
    else if (cat === 'popular' || cat === 'latest') showScreen('screen-home');
    else showScreen(state.currentScreen === 'screen-home' ? 'screen-home' : 'screen-categories');
  };
  showScreen('screen-products');
}

/* ═══════════════════════════════════════════
   PRODUCT DETAIL
═══════════════════════════════════════════ */
function openProduct(p, fromScreen) {
  const origin = fromScreen || state.currentScreen;
  state.currentProduct = p;
  try { localStorage.setItem('dv_product', JSON.stringify(p)); } catch (e) {}

  document.getElementById('detail-title').textContent          = p.title;
  document.getElementById('detail-subtitle').textContent       = p.sub || p.category || '';
  document.getElementById('detail-price').textContent          = p.priceDisplay || p.price || '';
  document.getElementById('detail-desc').textContent           = p.desc || p.description || '';
  document.getElementById('detail-seller-name').textContent    = p.seller || p.ownerName || '';
  document.getElementById('detail-reviews').textContent        = p.reviews ? `(${p.reviews} Reviews)` : '';
  document.getElementById('detail-img-placeholder').textContent = p.emoji || '📦';

  const av = document.getElementById('detail-seller-avatar');
  av.textContent = (p.seller || p.ownerName || 'S')[0].toUpperCase();

  document.getElementById('detail-back-btn').onclick = () => showScreen(origin);
  showScreen('screen-detail');
}

/* ═══════════════════════════════════════════
   COINS — writes increment to Firestore
═══════════════════════════════════════════ */
function buildCoinsPage() {
  const container = document.getElementById('coins-packages');
  if (!container) return;
  COIN_PACKAGES.forEach(pkg => {
    const el = document.createElement('div');
    el.className = 'coin-pkg';
    el.innerHTML = `
      <div class="coin-pkg-icon">🪙</div>
      <div class="coin-pkg-info">
        <div class="coin-pkg-name">${pkg.coins.toLocaleString()} Coins ${pkg.bonus ? `<span style="color:var(--gold);font-size:11px;">${pkg.bonus}</span>` : ''}</div>
        <div class="coin-pkg-desc">${pkg.label}</div>
      </div>
      <div class="coin-pkg-price">${pkg.price}</div>
    `;
    el.addEventListener('click', () => openCoinModal(pkg));
    container.appendChild(el);
  });
}

function openCoinModal(pkg) {
  state.pendingCoinPkg = pkg;
  document.getElementById('coin-modal-title').textContent  = `Buy ${pkg.coins.toLocaleString()} Coins`;
  document.getElementById('coin-modal-desc').textContent   = `${pkg.label} — ${pkg.price}`;
  document.getElementById('coin-modal-amount').textContent = pkg.coins.toLocaleString();
  document.getElementById('coin-modal').classList.add('active');
}

async function buyCoinPackage() {
  if (!state.pendingCoinPkg) return;
  const pkg  = state.pendingCoinPkg;
  const user = window.DVAuth.currentUser;

  if (user) {
    try {
      await window.DVDB.doc(`users/${user.uid}`).update({
        coins: firebase.firestore.FieldValue.increment(pkg.coins),
      });
    } catch (e) { /* silent */ }
  }

  state.coins += pkg.coins;
  updateCoinDisplay();
  if (state.currentUser) state.currentUser.coins = state.coins;
  document.getElementById('coin-modal').classList.remove('active');
  showToast(`🪙 ${pkg.coins.toLocaleString()} Coins added to your wallet!`);
  state.pendingCoinPkg = null;
}

function updateCoinDisplay() {
  const c    = state.coins;
  const els  = ['coin-count', 'coins-balance-display', 'profile-coins'];
  const vals = [c, `${c.toLocaleString()} Coins`, `${c.toLocaleString()} Coins`];
  els.forEach((id, i) => { const el = document.getElementById(id); if (el) el.textContent = vals[i]; });
}

/* ═══════════════════════════════════════════
   NOTIFICATIONS
═══════════════════════════════════════════ */
function buildNotifications() {
  const list = document.getElementById('notif-list');
  if (!list) return;
  NOTIFICATIONS.forEach(n => {
    const el = document.createElement('div');
    el.className = 'notif-item';
    el.innerHTML = `
      <div class="notif-dot ${n.read ? 'read' : 'unread'}"></div>
      <div class="notif-text">
        <div class="notif-title">${n.title}</div>
        <div class="notif-msg">${n.msg}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    `;
    list.appendChild(el);
  });
}

/* ═══════════════════════════════════════════
   SIDE MENU / MODALS / UTILS
═══════════════════════════════════════════ */
function toggleMenu() {
  document.getElementById('side-menu').classList.toggle('open');
  document.getElementById('side-overlay').classList.toggle('open');
}

function showContactModal() { document.getElementById('contact-modal').classList.add('active'); }
function closeModal(e) { if (e.target === e.currentTarget) e.currentTarget.classList.remove('active'); }

function togglePass(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.style.color = inp.type === 'text' ? 'var(--text-primary)' : 'var(--text-muted)';
}

function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className  = 'toast';
  t.textContent = msg;
  t.style.cssText = `
    position:fixed;bottom:90px;left:50%;transform:translateX(-50%);
    background:#0f0f0f;color:#fff;padding:12px 22px;
    border-radius:50px;font-size:13px;font-weight:500;
    z-index:9999;white-space:nowrap;
    box-shadow:0 8px 24px rgba(0,0,0,.3);
    animation:toast-in .3s ease;font-family:var(--font-body);
  `;
  if (!document.getElementById('toast-style')) {
    const s = document.createElement('style');
    s.id = 'toast-style';
    s.textContent = '@keyframes toast-in{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}';
    document.head.appendChild(s);
  }
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 300); }, 3000);
}

/* ─── Banner touch swipe ──────────────────── */
(function () {
  let startX = 0;
  document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('banner-track');
    if (!track) return;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) {
        state.bannerSlide = dx < 0 ? Math.min(state.bannerSlide + 1, 2) : Math.max(state.bannerSlide - 1, 0);
        updateBanner(); startBannerAuto();
      }
    }, { passive: true });
  });
})();