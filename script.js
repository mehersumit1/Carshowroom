/* ============================================================
   GadiBazaar — India's Used Car Marketplace
   script.js
   ============================================================ */

/* ============================================================
   CAR DATA
   ============================================================ */
const carData = [
  {
    id: 1, name: 'Maruti Swift VXI', brand: 'Maruti Suzuki',
    year: 2021, price: 595000, km: 28000, fuel: 'Petrol', trans: 'Manual',
    city: 'Mumbai', type: 'hatchback', certified: true, featured: true,
    color: 'Pearl White', owner: '1st Owner', seats: 5, emoji: '🚗',
    desc: 'Well maintained Swift in excellent condition. Single owner, all service records available. Scratch-free body, new tyres.'
  },
  {
    id: 2, name: 'Hyundai Creta SX', brand: 'Hyundai',
    year: 2022, price: 1250000, km: 18000, fuel: 'Petrol', trans: 'Automatic',
    city: 'Delhi', type: 'suv', certified: true, featured: true,
    color: 'Typhoon Silver', owner: '1st Owner', seats: 5, emoji: '🚙',
    desc: 'Top-spec Creta with sunroof, connected car tech, wireless charging. Under warranty, perfect family SUV.'
  },
  {
    id: 3, name: 'Tata Nexon EV Prime', brand: 'Tata',
    year: 2023, price: 1650000, km: 12000, fuel: 'Electric', trans: 'Automatic',
    city: 'Bangalore', type: 'suv', certified: true, featured: true,
    color: 'Calgary White', owner: '1st Owner', seats: 5, emoji: '⚡',
    desc: 'Zero emission SUV. Full charge range 300+ km. Home charger included, all accessories.'
  },
  {
    id: 4, name: 'Honda City ZX', brand: 'Honda',
    year: 2020, price: 895000, km: 42000, fuel: 'Petrol', trans: 'CVT',
    city: 'Pune', type: 'sedan', certified: false, featured: false,
    color: 'Radiant Red Metallic', owner: '2nd Owner', seats: 5, emoji: '🚘',
    desc: 'Premium Honda City with ADAS, sunroof, and lane-keep assist. Fuel-efficient CVT automatic.'
  },
  {
    id: 5, name: 'Maruti Alto K10 LXI', brand: 'Maruti Suzuki',
    year: 2019, price: 285000, km: 55000, fuel: 'Petrol', trans: 'Manual',
    city: 'Jaipur', type: 'hatchback', certified: false, featured: false,
    color: 'Silky Silver', owner: '2nd Owner', seats: 5, emoji: '🚗',
    desc: 'Budget-friendly Alto, ideal for city driving. CNG kit can be added. Economical and reliable.'
  },
  {
    id: 6, name: 'Kia Seltos HTX+', brand: 'Kia',
    year: 2022, price: 1395000, km: 22000, fuel: 'Diesel', trans: 'Automatic',
    city: 'Hyderabad', type: 'suv', certified: true, featured: true,
    color: 'Glacier White Pearl', owner: '1st Owner', seats: 5, emoji: '🛻',
    desc: 'Feature-loaded Seltos diesel with panoramic sunroof, bose sound system, and ventilated seats.'
  },
  {
    id: 7, name: 'Toyota Innova Crysta GX', brand: 'Toyota',
    year: 2020, price: 1750000, km: 62000, fuel: 'Diesel', trans: 'Manual',
    city: 'Chennai', type: 'mpv', certified: true, featured: false,
    color: 'Super White', owner: '1st Owner', seats: 7, emoji: '🚕',
    desc: 'Premium 7-seater MPV, perfect for family. Toyota reliability, excellent condition.'
  },
  {
    id: 8, name: 'MG Hector Sharp', brand: 'MG',
    year: 2021, price: 1450000, km: 35000, fuel: 'Petrol', trans: 'CVT',
    city: 'Kolkata', type: 'suv', certified: false, featured: false,
    color: 'Starry Black', owner: '1st Owner', seats: 5, emoji: '🚙',
    desc: '14-inch infotainment, i-SMART connected car, panoramic sunroof. Best-in-class features.'
  },
  {
    id: 9, name: 'Hyundai i20 Asta', brand: 'Hyundai',
    year: 2023, price: 875000, km: 8000, fuel: 'Petrol', trans: 'DCT',
    city: 'Ahmedabad', type: 'hatchback', certified: true, featured: true,
    color: 'Fiery Red', owner: '1st Owner', seats: 5, emoji: '🚘',
    desc: 'Nearly new i20 with sunroof, wireless CarPlay, and IVT dual-clutch. Low driven.'
  },
  {
    id: 10, name: 'Tata Harrier XZ+', brand: 'Tata',
    year: 2022, price: 1875000, km: 28000, fuel: 'Diesel', trans: 'Automatic',
    city: 'Nagpur', type: 'suv', certified: true, featured: true,
    color: 'Calypso Red', owner: '1st Owner', seats: 5, emoji: '🛻',
    desc: 'Flagship Harrier with JBL sound, panoramic sunroof, electric tailgate. Top-of-the-line variant.'
  },
  {
    id: 11, name: 'Renault Kwid RXT', brand: 'Renault',
    year: 2018, price: 210000, km: 72000, fuel: 'Petrol', trans: 'Manual',
    city: 'Lucknow', type: 'hatchback', certified: false, featured: false,
    color: 'Electric Blue', owner: '3rd Owner', seats: 5, emoji: '🚗',
    desc: 'Budget hatchback in good condition. Great for learners and city commuting.'
  },
  {
    id: 12, name: 'Mahindra Thar LX Hard-Top', brand: 'Mahindra',
    year: 2023, price: 1595000, km: 15000, fuel: 'Diesel', trans: 'Automatic',
    city: 'Pune', type: 'suv', certified: true, featured: true,
    color: 'Galaxy Grey', owner: '1st Owner', seats: 4, emoji: '🏎️',
    desc: 'Iconic 4x4 off-roader with cruise control, 8.9" touchscreen. Perfect weekend adventurer.'
  }
];

/* ============================================================
   STATE
   ============================================================ */
let wishlist = new Set();
let currentStep = 0;

/* ============================================================
   HELPERS
   ============================================================ */

/**
 * Format a numeric price into Indian locale string.
 * e.g. 1250000 → "₹12.5 Lakh"
 */
function formatPrice(p) {
  if (p >= 100000) return '₹' + (p / 100000).toFixed(1) + ' Lakh';
  return '₹' + p.toLocaleString('en-IN');
}

/**
 * Format kilometres driven.
 * e.g. 28000 → "28,000 km"
 */
function formatKm(k) {
  return k.toLocaleString('en-IN') + ' km';
}

/* ============================================================
   SVG CAR ILLUSTRATION
   Returns an inline SVG for a given car object.
   ============================================================ */
function getCarColor(car) {
  const palette = {
    'Maruti Suzuki': ['#2D5A8E', '#3A7BC8'],
    'Hyundai':       ['#1B4B8A', '#2E6FBF'],
    'Tata':          ['#8B1A1A', '#C0392B'],
    'Honda':         ['#8B1A1A', '#E74C3C'],
    'Toyota':        ['#2C3E50', '#34495E'],
    'Kia':           ['#1A5276', '#2471A3'],
    'MG':            ['#1F3A5F', '#2980B9'],
    'Mahindra':      ['#27AE60', '#2ECC71'],
    'Volkswagen':    ['#2C3E50', '#5D6D7E'],
    'Renault':       ['#8E44AD', '#9B59B6']
  };
  return palette[car.brand] || ['#2C3E50', '#34495E'];
}

function carSVG(car) {
  const [c1, c2] = getCarColor(car);
  const isEV  = car.fuel === 'Electric';
  const isSUV = car.type === 'suv' || car.type === 'mpv';

  return `
    <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg${car.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        <radialGradient id="glow${car.id}" cx="50%" cy="70%" r="60%">
          <stop offset="0%"   stop-color="${isEV ? '#00D2FF' : '#FF6B00'}" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="transparent" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Background -->
      <rect width="400" height="200" fill="url(#bg${car.id})"/>
      <rect width="400" height="200" fill="url(#glow${car.id})"/>

      <!-- Road -->
      <rect y="155" width="400" height="45" fill="rgba(0,0,0,0.3)" rx="0"/>
      <rect y="175" x="50"  width="60" height="4" fill="rgba(255,255,255,0.2)" rx="2"/>
      <rect y="175" x="170" width="60" height="4" fill="rgba(255,255,255,0.2)" rx="2"/>
      <rect y="175" x="290" width="60" height="4" fill="rgba(255,255,255,0.2)" rx="2"/>

      <!-- Car Body -->
      ${isSUV ? `
        <rect x="70"  y="90" width="260" height="65" fill="rgba(255,255,255,0.12)" rx="10"/>
        <path d="M110,90 L140,50 L260,50 L290,90 Z" fill="rgba(255,255,255,0.15)"/>
        <rect x="145" y="55" width="45" height="32" fill="rgba(150,220,255,0.4)" rx="3"/>
        <rect x="210" y="55" width="45" height="32" fill="rgba(150,220,255,0.4)" rx="3"/>
      ` : `
        <rect x="60"  y="100" width="280" height="55" fill="rgba(255,255,255,0.12)" rx="8"/>
        <path d="M105,100 L130,65 L270,65 L295,100 Z" fill="rgba(255,255,255,0.15)"/>
        <rect x="135" y="70" width="50" height="28" fill="rgba(150,220,255,0.4)" rx="3"/>
        <rect x="215" y="70" width="50" height="28" fill="rgba(150,220,255,0.4)" rx="3"/>
      `}

      <!-- Wheels -->
      <circle cx="130" cy="155" r="26" fill="rgba(0,0,0,0.7)"/>
      <circle cx="130" cy="155" r="18" fill="rgba(70,70,70,0.8)"/>
      <circle cx="130" cy="155" r="8"  fill="rgba(200,200,200,0.6)"/>
      <circle cx="270" cy="155" r="26" fill="rgba(0,0,0,0.7)"/>
      <circle cx="270" cy="155" r="18" fill="rgba(70,70,70,0.8)"/>
      <circle cx="270" cy="155" r="8"  fill="rgba(200,200,200,0.6)"/>

      <!-- Lights -->
      <ellipse cx="68"  cy="120" rx="10" ry="6" fill="rgba(255,240,150,0.8)"/>
      <ellipse cx="332" cy="120" rx="10" ry="6" fill="rgba(255,120,120,0.6)"/>

      ${isEV ? '<text x="188" y="42" font-size="22" text-anchor="middle">⚡</text>' : ''}

      <!-- Brand label -->
      <text x="200" y="195" font-size="11" fill="rgba(255,255,255,0.4)"
            text-anchor="middle" font-family="sans-serif">
        ${car.brand} • ${car.city}
      </text>
    </svg>
  `;
}

/* ============================================================
   RENDER CARDS
   ============================================================ */
function renderCards(cars) {
  const grid   = document.getElementById('carGrid');
  const noRes  = document.getElementById('noResults');

  if (!cars.length) {
    grid.innerHTML = '';
    noRes.style.display = 'block';
    return;
  }

  noRes.style.display = 'none';
  grid.innerHTML = cars.map(car => `
    <div class="car-card" id="card${car.id}">

      <!-- Car Illustration -->
      <div class="car-img car-svg">
        ${carSVG(car)}
        ${car.featured ? '<div class="badge-featured">⭐ Featured</div>' : ''}
        <button class="wishlist-btn ${wishlist.has(car.id) ? 'active' : ''}"
                onclick="toggleWish(${car.id}, event)"
                title="Add to Wishlist">
          ${wishlist.has(car.id) ? '❤️' : '🤍'}
        </button>
      </div>

      <!-- Card Body -->
      <div class="car-body">
        <div class="car-name">${car.name}</div>
        <div class="car-meta">${car.year} • ${car.owner} • ${car.city}</div>

        <div class="car-specs">
          <span class="spec"><span class="spec-icon">⛽</span>${car.fuel}</span>
          <span class="spec"><span class="spec-icon">⚙️</span>${car.trans}</span>
          <span class="spec"><span class="spec-icon">📍</span>${formatKm(car.km)}</span>
          ${car.certified ? '<span class="spec"><span class="spec-icon">✅</span>Certified</span>' : ''}
        </div>

        <div class="car-footer">
          <div class="car-price">
            ${formatPrice(car.price)}
            <small>+ Insurance & RC Transfer</small>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn-contact" onclick="openCarModal(${car.id})">View</button>
            <button class="btn-contact" onclick="showToast('📞 Seller contacted for ${car.name}!')">📞</button>
          </div>
        </div>
      </div>

    </div>
  `).join('');
}

/* ============================================================
   FILTER FUNCTIONS
   ============================================================ */

/** Quick-tab filter */
function filterCars(type, btn) {
  if (btn) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  }

  let filtered = [...carData];
  if      (type === 'under5')   filtered = filtered.filter(c => c.price < 500000);
  else if (type === 'suv')      filtered = filtered.filter(c => c.type === 'suv');
  else if (type === 'sedan')    filtered = filtered.filter(c => c.type === 'sedan');
  else if (type === 'electric') filtered = filtered.filter(c => c.fuel === 'Electric');
  else if (type === 'certified')filtered = filtered.filter(c => c.certified);

  renderCards(filtered);
}

/** Advanced search-bar filter */
function applyFilters() {
  const brand  = document.getElementById('brandFilter').value;
  const budget = document.getElementById('budgetFilter').value;
  const city   = document.getElementById('cityFilter').value;
  const fuel   = document.getElementById('fuelFilter').value;

  let filtered = [...carData];
  if (brand)  filtered = filtered.filter(c => c.brand === brand);
  if (city)   filtered = filtered.filter(c => c.city  === city);
  if (fuel)   filtered = filtered.filter(c => c.fuel  === fuel);
  if (budget) {
    const [min, max] = budget.split('-').map(Number);
    filtered = filtered.filter(c => c.price >= min && c.price <= max);
  }

  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  renderCards(filtered);
  document.getElementById('carGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(`🔍 Found ${filtered.length} cars`);
}

/** Set brand dropdown and search */
function setBrandFilter(brand) {
  document.getElementById('brandFilter').value = brand;
  applyFilters();
}

/* ============================================================
   WISHLIST
   ============================================================ */
function toggleWish(id, e) {
  e.stopPropagation();

  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast('💔 Removed from wishlist');
  } else {
    wishlist.add(id);
    showToast('❤️ Added to wishlist!');
  }

  const btn = document.querySelector(`#card${id} .wishlist-btn`);
  if (btn) {
    btn.textContent = wishlist.has(id) ? '❤️' : '🤍';
    btn.classList.toggle('active', wishlist.has(id));
  }
}

/* ============================================================
   CAR DETAIL MODAL
   ============================================================ */
function openCarModal(id) {
  const car = carData.find(c => c.id === id);
  document.getElementById('modalTitle').textContent = car.name;

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-img car-svg">${carSVG(car)}</div>

    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
      <div>
        <div style="color:var(--muted);font-size:0.85rem;">${car.year} • ${car.owner} • ${car.city}</div>
        <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;">
          ${car.certified
            ? '<span style="background:rgba(19,136,8,0.2);color:#4CAF50;padding:3px 10px;border-radius:50px;font-size:0.75rem;font-weight:700;">✅ Certified</span>'
            : ''}
          ${car.featured
            ? '<span style="background:rgba(255,107,0,0.2);color:var(--saffron);padding:3px 10px;border-radius:50px;font-size:0.75rem;font-weight:700;">⭐ Featured</span>'
            : ''}
        </div>
      </div>
      <div class="modal-price">${formatPrice(car.price)}</div>
    </div>

    <div class="modal-specs-grid">
      <div class="modal-spec-item"><div class="value">${formatKm(car.km)}</div><div class="key">KMs Driven</div></div>
      <div class="modal-spec-item"><div class="value">${car.fuel}</div><div class="key">Fuel Type</div></div>
      <div class="modal-spec-item"><div class="value">${car.trans}</div><div class="key">Transmission</div></div>
      <div class="modal-spec-item"><div class="value">${car.owner}</div><div class="key">Ownership</div></div>
      <div class="modal-spec-item"><div class="value">${car.color}</div><div class="key">Colour</div></div>
      <div class="modal-spec-item"><div class="value">${car.seats} Seats</div><div class="key">Seating</div></div>
    </div>

    <div style="background:var(--card);border-radius:10px;padding:14px;margin:12px 0;">
      <div style="font-weight:700;margin-bottom:6px;">About This Car</div>
      <div style="color:var(--muted);font-size:0.9rem;line-height:1.7;">${car.desc}</div>
    </div>

    <div class="modal-actions">
      <button class="btn btn-primary btn-lg"
              onclick="showToast('📞 Connecting you with seller...')">📞 Call Seller</button>
      <button class="btn btn-outline btn-lg"
              onclick="showToast('💬 Chat opening soon!')">💬 Chat</button>
      <button class="btn btn-outline btn-lg"
              onclick="toggleWish(${car.id},{stopPropagation:()=>{}});
                       this.textContent = wishlist.has(${car.id}) ? '❤️ Saved' : '🤍 Save';">
        ${wishlist.has(car.id) ? '❤️ Saved' : '🤍 Save'}
      </button>
    </div>
  `;

  document.getElementById('carModal').classList.add('open');
}

/* ============================================================
   SELL / MULTI-STEP FORM
   ============================================================ */
function openSellModal() {
  currentStep = 0;
  showStep(0);
  document.getElementById('sellModal').classList.add('open');
  updateStepDots(0);
}

function showStep(n) {
  document.querySelectorAll('.form-page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('formStep' + (n === 3 ? 'Success' : n));
  if (el) el.classList.add('active');
}

function nextStep(n) {
  showStep(n);
  currentStep = n;
  updateStepDots(n);
  if (n === 2) updateSummary();
}

function updateStepDots(n) {
  for (let i = 0; i < 3; i++) {
    const dot = document.getElementById('dot' + i);
    if (dot) dot.classList.toggle('done', i <= n);
  }
}

function updateSummary() {
  const brand = document.getElementById('sellBrand').value;
  const model = document.getElementById('sellModel').value || 'N/A';
  const year  = document.getElementById('sellYear').value;
  const fuel  = document.getElementById('sellFuel').value;
  const km    = document.getElementById('sellKm').value    || 'N/A';
  const price = document.getElementById('sellPrice').value;
  const city  = document.getElementById('sellCity').value;

  document.getElementById('sellSummary').innerHTML =
    `🚗 <b>${brand} ${model}</b> (${year}) | ${fuel}<br>
     📍 ${city} | 🛣️ ${km} km<br>
     💰 ${price ? formatPrice(parseInt(price)) : 'Price not set'}`;
}

function simulateUpload() {
  document.getElementById('uploadStatus').style.display = 'block';
  showToast('📸 4 photos uploaded successfully!');
}

function submitListing() {
  const name  = document.getElementById('sellName').value;
  const phone = document.getElementById('sellPhone').value;
  const model = document.getElementById('sellModel').value;

  if (!model || !name || !phone) {
    showToast('⚠️ Please fill all required fields');
    return;
  }

  const id = Math.floor(100000 + Math.random() * 900000);
  document.getElementById('listingId').textContent = id;
  showStep(3);
  showToast('🎉 Your car is now listed!');
}

/* ============================================================
   MODAL CLOSE
   ============================================================ */
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close modal when clicking the backdrop
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ============================================================
   INITIALISE
   ============================================================ */
renderCards(carData);
