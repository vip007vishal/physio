/**
 * ==========================================================================
 * SETHU RESIDENCY, MADURAI — MAIN INTERACTIVE SCRIPT
 * Pure Vanilla JavaScript (ES6+), Web Audio API, IntersectionObserver, Leaflet
 * ==========================================================================
 */

const RESIDENCY_CONFIG = {
  name: 'Sethu Residency',
  tagline: 'COMFORT • STAY • RELAX',
  address: '25A, West Tower Street, Madurai 625001, Tamil Nadu, India',
  landline: '0452 333 100',
  mobile: '97906 33 100',
  whatsappNumber: '919790633100',
  email: 'sethuresidency2026@gmail.com',
  // Verified geocoded coordinates for West Tower Street, Madurai 625001 (OpenStreetMap Nominatim)
  coords: {
    lat: 9.9192592,
    lng: 78.1175438
  },
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=25A,+West+Tower+Street,+Madurai+625001,+Tamil+Nadu,+India',
  // Optional: set a real backend endpoint URL to submit enquiries via Fetch
  bookingEndpoint: null,
  // Optional: set a local MP4/WebM aerial video path (e.g. 'assets/videos/new.mp4')
  heroVideo: 'assets/videos/new.mp4',
  accommodationTabs: [
    {
      image: 'rooms/Minimalist Bedroom with Temple View.png',
      alt: 'Minimalist Sethu Residency bedroom overlooking Meenakshi Amman Temple gopuram',
      category: 'TEMPLE VIEW AC ROOM · 01',
      title: 'Temple View AC Room',
      description: 'Wake up to the sacred skyline of Madurai. Direct, unobstructed window views of the Meenakshi Amman Temple gopuram, split AC comfort, and pristine linens.',
      occupancy: 'Direct Temple View · 25A West Tower Street, Madurai',
      amenities: 'WhatsApp: 97906 33 100 · Call: 0452 333 100'
    },
    {
      image: 'rooms/WhatsApp Image 2026-11-26 at 14.16.49.jpeg',
      alt: 'Temple view through the window of Sethu Residency AC room',
      category: 'TEMPLE VIEW AC ROOM · 02',
      title: 'Panoramic Temple Window',
      description: 'Crisp natural light and continuous views of the historic temple towers right from the comfort of your air-conditioned room.',
      occupancy: 'Direct Temple View · 25A West Tower Street, Madurai',
      amenities: 'WhatsApp: 97906 33 100 · Call: 0452 333 100'
    },
    {
      image: 'rooms/WhatsApp Image 2026-11-26 at 14.16.41.jpeg',
      alt: 'Sethu Residency Normal AC room with wooden bed, wardrobe and mirror',
      category: 'NORMAL AC ROOM (STANDARD) · 03',
      title: 'Normal AC Room (Standard)',
      description: 'Peaceful, sound-sheltered interior room featuring solid wood beds, mirrored wardrobe, split AC, and clean attached bathroom—ideal for sound rest and families.',
      occupancy: 'Quiet Interior Comfort · 25A West Tower Street, Madurai',
      amenities: 'WhatsApp: 97906 33 100 · Call: 0452 333 100'
    },
    {
      image: 'rooms/WhatsApp Image 2026-11-26 at 14.18.23.jpeg',
      alt: 'Sethu Residency normal room interior with wall-mounted television and side table',
      category: 'NORMAL AC ROOM (STANDARD) · 04',
      title: 'Room Interior & Entertainment',
      description: 'Practical layout with bedside storage, wall-mounted television, clean linens, and 24/7 CCTV security—providing comfort and value.',
      occupancy: 'Quiet Interior Comfort · 25A West Tower Street, Madurai',
      amenities: 'WhatsApp: 97906 33 100 · Call: 0452 333 100'
    }
  ]
};

/**
 * VERIFIED MADURAI LANDMARKS & TRANSIT HUBS
 */
const MADURAI_LOCATIONS = [
  {
    id: 'meenakshi-temple',
    name: 'Arulmigu Meenakshi Sundaraswarar Temple',
    area: 'Madurai Main · Historic Core',
    category: 'heritage',
    lat: 9.9194,
    lng: 78.1194,
    description: 'The iconic twin-sanctum temple complex at the heart of Madurai, surrounded by the traditional concentric Masi streets.'
  },
  {
    id: 'thirumalai-palace',
    name: 'Thirumalai Nayak Palace',
    area: 'Panthadi · 17th Century Mahal',
    category: 'heritage',
    lat: 9.9148,
    lng: 78.1243,
    description: 'Built in 1636 CE, famed for its soaring stuccoed pillars, arched colonnades, and grand royal courtyard.'
  },
  {
    id: 'gandhi-museum',
    name: 'Gandhi Memorial Museum',
    area: 'Tamukkam · Civil Lines',
    category: 'culture',
    lat: 9.9299,
    lng: 78.1386,
    description: 'Set inside the historic Tamukkam Palace, preserving archival records of India’s freedom movement and Madurai history.'
  },
  {
    id: 'teppakulam',
    name: 'Vandiyur Mariamman Teppakulam',
    area: 'Vandiyur · Eastern Madurai',
    category: 'heritage',
    lat: 9.9104,
    lng: 78.1480,
    description: 'A monumental stone-stepped temple water tank with a central island mandapam, fed by the Vaigai River.'
  },
  {
    id: 'madurai-junction',
    name: 'Madurai Junction Railway Station',
    area: 'West Veli Street · Rail Hub',
    category: 'transport',
    lat: 9.9200,
    lng: 78.1103,
    description: 'Madurai’s primary railway terminus connecting the city with Chennai, Rameswaram, Bengaluru, and across India.'
  },
  {
    id: 'madurai-airport',
    name: 'Madurai International Airport',
    area: 'Perungudi · Southern Approach',
    category: 'transport',
    lat: 9.8336,
    lng: 78.0894,
    description: 'Regional and international air gateway serving Madurai and southern Tamil Nadu.'
  },
  {
    id: 'periyar-bus-stand',
    name: 'Periyar Bus Stand',
    area: 'Central City · Transit Hub',
    category: 'transport',
    lat: 9.9159,
    lng: 78.1117,
    description: 'Central city bus terminus located near Madurai Junction for local and regional routes.'
  },
  {
    id: 'mattuthavani-bus-stand',
    name: 'Mattuthavani Bus Stand (MGR Bus Stand)',
    area: 'Mattuthavani · Northern Bypass',
    category: 'transport',
    lat: 9.9439,
    lng: 78.1561,
    description: 'Integrated intercity bus terminus serving long-distance coaches across Tamil Nadu.'
  }
];

/* ==========================================================================
   MAIN INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initWelcomeIntro();
  initHeroMedia();
  initHeaderAndMobileNav();
  initScrollReveals();
  initRoomShowcase();
  initExpandingGallery();
  initMaduraiMap();
  initBookingForm();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

/* Hero Video Background (falls back immediately to aerial temple photo on reduced motion or error) */
function initHeroMedia() {
  const videoEl = document.getElementById('hero-bg-video');
  const imgEl = document.getElementById('hero-bg-img');
  if (!videoEl || !RESIDENCY_CONFIG.heroVideo) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    videoEl.hidden = true;
    return;
  }

  videoEl.hidden = false;
  videoEl.play().catch(() => {
    videoEl.hidden = true;
  });

  videoEl.addEventListener('playing', () => {
    if (imgEl) imgEl.style.opacity = '0';
  }, { once: true });

  videoEl.addEventListener('error', () => {
    videoEl.hidden = true;
    if (imgEl) imgEl.style.opacity = '1';
  }, { once: true });
}

/* ==========================================================================
   01. WHITE WELCOME INTRO & SUBTLE WEB AUDIO CHIME
   ========================================================================== */
let soundEnabled = false;

function playWelcomeChime() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Warm, soft bell-like harmonic chord (D4 + A4 + F#5) lasting ~1.8s
    const freqs = [293.66, 440.0, 739.99];
    const gains = [0.075, 0.045, 0.025];

    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gains[i], now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.75);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.8);
    });
  } catch (_) {
    // Fail silently if audio context is restricted
  }
}

function initWelcomeIntro() {
  const intro = document.getElementById('welcome-intro');
  if (!intro) return;

  const alreadySeen = sessionStorage.getItem('sethu_intro_seen') === '1';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dismissIntro = () => {
    intro.classList.add('is-hidden');
    document.body.classList.remove('intro-locked');
    sessionStorage.setItem('sethu_intro_seen', '1');
  };

  if (alreadySeen) {
    intro.classList.add('is-hidden');
    return;
  }

  document.body.classList.add('intro-locked');

  intro.addEventListener('click', dismissIntro, { once: true });

  const autoDelay = prefersReduced ? 900 : 3200;
  window.setTimeout(() => {
    if (!intro.classList.contains('is-hidden')) {
      dismissIntro();
    }
  }, autoDelay);
}

/* ==========================================================================
   02. HEADER SCROLL STATE & MOBILE NAVIGATION
   ========================================================================== */
function initHeaderAndMobileNav() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-close-btn');
  const drawer = document.getElementById('mobile-drawer');

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 32);
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  const toggleDrawer = (open) => {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeBtn) closeBtn.focus();
  };

  if (menuBtn) menuBtn.addEventListener('click', () => toggleDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));

  if (drawer) {
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      toggleDrawer(false);
      if (menuBtn) menuBtn.focus();
    }
  });
}

/* ==========================================================================
   03. SCROLL REVEALS (IntersectionObserver)
   ========================================================================== */
function initScrollReveals() {
  const items = document.querySelectorAll('.reveal-on-scroll');
  if (!items.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -40px 0px' }
  );

  document.documentElement.classList.add('js-scroll-reveals');
  items.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   04. ACCOMMODATION — INTERACTIVE SHOWCASE
   ========================================================================== */
function initRoomShowcase() {
  const tabs = Array.from(document.querySelectorAll('.room-tab'));
  const imgEl = document.getElementById('room-stage-img');
  const counterEl = document.getElementById('room-counter');
  const prevBtn = document.getElementById('room-prev');
  const nextBtn = document.getElementById('room-next');
  const catEl = document.getElementById('room-category-label');
  const titleEl = document.getElementById('room-title');
  const descEl = document.getElementById('room-desc');
  const occEl = document.getElementById('room-occupancy');
  const amenEl = document.getElementById('room-amenities');

  if (!tabs.length || !imgEl) return;

  let currentIndex = 0;

  const renderTab = (index) => {
    const total = RESIDENCY_CONFIG.accommodationTabs.length;
    currentIndex = (index + total) % total;
    const item = RESIDENCY_CONFIG.accommodationTabs[currentIndex];

    tabs.forEach((tab, i) => {
      const active = i === currentIndex;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    imgEl.style.opacity = '0.25';
    window.setTimeout(() => {
      imgEl.src = item.image;
      imgEl.alt = item.alt;
      imgEl.style.opacity = '1';
    }, 150);

    if (counterEl) counterEl.textContent = `0${currentIndex + 1} / 0${total}`;
    if (catEl) catEl.textContent = item.category;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.description;
    if (occEl) occEl.textContent = item.occupancy;
    if (amenEl) amenEl.textContent = item.amenities;
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      renderTab(Number(tab.dataset.roomIndex || 0));
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderTab(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderTab(currentIndex + 1));

  let touchStartX = 0;
  imgEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  imgEl.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 45) {
      renderTab(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  const showcase = document.getElementById('room-showcase');
  if (showcase) {
    showcase.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        renderTab(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        renderTab(currentIndex - 1);
      }
    });
  }
}

/* ==========================================================================
   05. PHOTO GALLERY & ACCESSIBLE LIGHTBOX
   ========================================================================== */
function initExpandingGallery() {
  const panels = Array.from(document.querySelectorAll('.gallery-panel'));
  const residencyPhotos = Array.from(document.querySelectorAll('.residency-photo'));
  const allPhotos = [...panels, ...residencyPhotos];
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  if (!allPhotos.length || !lightbox) return;

  const items = allPhotos.map((panel) => {
    const image = panel.querySelector('img');
    const caption = panel.querySelector('.gallery-caption, .residency-photo-caption');
    return {
      src: image.getAttribute('src'),
      alt: image.alt,
      caption: `${caption.querySelector('.editorial-label').textContent.trim()} · ${caption.querySelector('strong').textContent.trim()}`
    };
  });

  let activeLightboxIndex = 0;

  const setActivePanel = (idx) => {
    panels.forEach((panel, index) => panel.classList.toggle('is-active', index === idx));
  };

  const openLightbox = (idx) => {
    activeLightboxIndex = (idx + items.length) % items.length;
    const item = items[activeLightboxIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  panels.forEach((panel) => {
    const panelIndex = panels.indexOf(panel);
    const photoIndex = allPhotos.indexOf(panel);
    panel.addEventListener('mouseenter', () => setActivePanel(panelIndex));
    panel.addEventListener('focus', () => setActivePanel(panelIndex));
    panel.addEventListener('click', () => {
      if (!panel.classList.contains('is-active') && window.innerWidth >= 768) {
        setActivePanel(panelIndex);
      } else {
        openLightbox(photoIndex);
      }
    });
  });

  residencyPhotos.forEach((photo) => {
    const photoIndex = allPhotos.indexOf(photo);
    photo.addEventListener('click', () => openLightbox(photoIndex));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(activeLightboxIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => openLightbox(activeLightboxIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target.classList.contains('lightbox-backdrop')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
  });
}

/* ==========================================================================
   06. INTERACTIVE MADURAI LOCATION MAP (Leaflet + OpenStreetMap)
   ========================================================================== */
function initMaduraiMap() {
  const mapEl = document.getElementById('madurai-map');
  const listEl = document.getElementById('map-location-list');
  const filterBtns = Array.from(document.querySelectorAll('.map-filter-btn'));
  const viewAllBtn = document.getElementById('map-view-all');

  const detailCat = document.getElementById('map-detail-cat');
  const detailTitle = document.getElementById('map-detail-title');
  const detailArea = document.getElementById('map-detail-area');
  const detailDesc = document.getElementById('map-detail-desc');
  const detailCoords = document.getElementById('map-detail-coords');
  const directionsLink = document.getElementById('map-directions-link');

  if (!mapEl || !listEl) return;

  let currentCategory = 'all';
  let selectedId = null;
  let map = null;
  const markerMap = new Map();

  const residencyEntry = {
    id: 'sethu-residency',
    name: RESIDENCY_CONFIG.name,
    area: RESIDENCY_CONFIG.address,
    category: 'residency',
    lat: RESIDENCY_CONFIG.coords.lat,
    lng: RESIDENCY_CONFIG.coords.lng,
    description: `${RESIDENCY_CONFIG.tagline} — AC Rooms Available in the historic heart of Madurai, Tamil Nadu.`,
    directionsUrl: RESIDENCY_CONFIG.directionsUrl
  };

  const updateDetailPanel = (loc) => {
    if (detailCat) detailCat.textContent = loc.category.toUpperCase();
    if (detailTitle) detailTitle.textContent = loc.name;
    if (detailArea) detailArea.textContent = loc.area;
    if (detailDesc) detailDesc.textContent = loc.description;
    if (detailCoords) detailCoords.textContent = `${loc.lat.toFixed(4)}° N, ${loc.lng.toFixed(4)}° E`;
    if (directionsLink) {
      directionsLink.href = loc.directionsUrl || `https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`;
    }
  };

  const renderLocationList = () => {
    const filtered = currentCategory === 'all'
      ? MADURAI_LOCATIONS
      : MADURAI_LOCATIONS.filter((l) => l.category === currentCategory);

    listEl.innerHTML = '';
    filtered.forEach((loc) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-location-item' + (loc.id === selectedId ? ' is-selected' : '');
      btn.innerHTML = `<span>${loc.name}</span><span class="map-loc-cat">${loc.category}</span>`;
      btn.addEventListener('click', () => selectLocation(loc.id));
      li.appendChild(btn);
      listEl.appendChild(li);
    });
  };

  const selectLocation = (id) => {
    selectedId = id;
    const loc = id === 'sethu-residency'
      ? residencyEntry
      : MADURAI_LOCATIONS.find((l) => l.id === id);
    if (!loc) return;

    updateDetailPanel(loc);
    renderLocationList();

    if (map && markerMap.has(id)) {
      map.flyTo([loc.lat, loc.lng], 15, { duration: 0.7 });
      markerMap.get(id).openPopup();
    }
  };

  if (typeof L !== 'undefined') {
    map = L.map(mapEl, { scrollWheelZoom: false }).setView(
      [RESIDENCY_CONFIG.coords.lat, RESIDENCY_CONFIG.coords.lng],
      14
    );

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Verified Sethu Residency Marker (25A, West Tower Street)
    const residencyIcon = L.divIcon({
      className: '',
      html: '<div class="mhl-marker mhl-marker--lodge" title="Sethu Residency"></div>',
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });
    const residencyMarker = L.marker(
      [RESIDENCY_CONFIG.coords.lat, RESIDENCY_CONFIG.coords.lng],
      { icon: residencyIcon }
    )
      .addTo(map)
      .bindPopup(`<strong>${RESIDENCY_CONFIG.name}</strong><br><small>${RESIDENCY_CONFIG.address}</small>`);
    residencyMarker.on('click', () => selectLocation('sethu-residency'));
    markerMap.set('sethu-residency', residencyMarker);

    // Verified Madurai Landmarks
    MADURAI_LOCATIONS.forEach((loc) => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="mhl-marker" aria-label="${loc.name}"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      const marker = L.marker([loc.lat, loc.lng], { icon })
        .addTo(map)
        .bindPopup(`<strong>${loc.name}</strong><br><small>${loc.area}</small>`);
      marker.on('click', () => selectLocation(loc.id));
      markerMap.set(loc.id, marker);
    });
  } else {
    mapEl.innerHTML = '<div style="padding:2rem;text-align:center;color:#748395;">Interactive map requires an internet connection for OpenStreetMap tiles.</div>';
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      const filtered = currentCategory === 'all'
        ? MADURAI_LOCATIONS
        : MADURAI_LOCATIONS.filter((l) => l.category === currentCategory);

      if (map) {
        MADURAI_LOCATIONS.forEach((loc) => {
          const m = markerMap.get(loc.id);
          if (!m) return;
          const visible = currentCategory === 'all' || loc.category === currentCategory;
          if (visible && !map.hasLayer(m)) m.addTo(map);
          if (!visible && map.hasLayer(m)) map.removeLayer(m);
        });
      }

      if (filtered.length) {
        selectLocation(filtered[0].id);
      } else {
        renderLocationList();
      }
    });
  });

  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
      currentCategory = 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.category === 'all'));
      renderLocationList();
      if (map) {
        const coords = [
          [RESIDENCY_CONFIG.coords.lat, RESIDENCY_CONFIG.coords.lng],
          ...MADURAI_LOCATIONS.map((l) => [l.lat, l.lng])
        ];
        MADURAI_LOCATIONS.forEach((loc) => {
          const m = markerMap.get(loc.id);
          if (m && !map.hasLayer(m)) m.addTo(map);
        });
        map.fitBounds(coords, { padding: [36, 36] });
      }
      updateDetailPanel(residencyEntry);
    });
  }

  renderLocationList();
  updateDetailPanel(residencyEntry);
}

/* ==========================================================================
   07. STAY ENQUIRY FORM VALIDATION
   ========================================================================== */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const checkinInput = document.getElementById('checkin-date');
  const checkoutInput = document.getElementById('checkout-date');
  const errorBox = document.getElementById('booking-error');
  const submitButton = document.getElementById('booking-submit-btn');

  if (!form || !checkinInput || !checkoutInput) return;

  window.addEventListener('pageshow', () => {
    if (!submitButton) return;
    submitButton.disabled = false;
    submitButton.classList.remove('is-loading');
    submitButton.setAttribute('aria-busy', 'false');
    const label = submitButton.querySelector('.booking-submit-label');
    if (label) label.textContent = 'Check Availability';
  });

  const today = new Date();
  const toISODate = (d) => d.toISOString().split('T')[0];
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  checkinInput.min = toISODate(today);
  checkinInput.value = toISODate(today);
  checkoutInput.min = toISODate(tomorrow);
  checkoutInput.value = toISODate(tomorrow);

  checkinInput.addEventListener('change', () => {
    if (!checkinInput.value) return;
    const nextDay = new Date(checkinInput.value);
    nextDay.setDate(nextDay.getDate() + 1);
    checkoutInput.min = toISODate(nextDay);
    if (checkoutInput.value <= checkinInput.value) {
      checkoutInput.value = toISODate(nextDay);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (errorBox) errorBox.hidden = true;

    const checkin = checkinInput.value;
    const checkout = checkoutInput.value;

    if (!checkin || !checkout) {
      if (errorBox) {
        errorBox.textContent = 'Please select both check-in and check-out dates.';
        errorBox.hidden = false;
      }
      return;
    }

    if (checkout <= checkin) {
      if (errorBox) {
        errorBox.textContent = 'Check-out date must be later than the check-in date.';
        errorBox.hidden = false;
      }
      checkoutInput.focus();
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.classList.add('is-loading');
      submitButton.setAttribute('aria-busy', 'true');
      const label = submitButton.querySelector('.booking-submit-label');
      if (label) label.textContent = 'Connecting to Sky Rooms...';
    }

    window.setTimeout(() => {
      window.location.href = 'https://bookings.skyrooms.in/roombooking?bkgpropid=1245&&bkgrooms=2';
    }, 100);
  });
}
