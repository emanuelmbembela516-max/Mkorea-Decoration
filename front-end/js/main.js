// main.js — shared front-end behaviour for MD Decoration & Event Planner

const BUSINESS = {
  phone: '+255 761 892 677',
  phoneHref: 'tel:+255761892677',
  whatsapp: '+255 658 452 677',
  whatsappHref: 'https://wa.me/255658452677',
  email: 'F60group@gmail.com',
  location: 'Mkwajuni, Songwe, Tanzania'
};

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initYear();
  initGalleryHome();
  initServicesHome();
  initPricingHome();
  initGalleryPage();
  initServicesPage();
  initPricingPage();
  initBookingForm();
  initContactForm();
  initWhatsappLinks();
});

function initNav() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav.main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

function initYear() {
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

function initWhatsappLinks() {
  document.querySelectorAll('[data-whatsapp]').forEach(el => {
    el.href = BUSINESS.whatsappHref;
  });
  document.querySelectorAll('[data-phone]').forEach(el => {
    el.href = BUSINESS.phoneHref;
    if (el.dataset.phone === 'text') el.textContent = BUSINESS.phone;
  });
  document.querySelectorAll('[data-email]').forEach(el => {
    el.href = `mailto:${BUSINESS.email}`;
    if (el.dataset.email === 'text') el.textContent = BUSINESS.email;
  });
}

/* ---------- Icons for services ---------- */
const ICONS = {
  flower: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="2.6"/><path d="M12 2c1.8 0 3 1.6 3 3.4S13.2 9.4 12 9.4s-3-1.2-3-4S10.2 2 12 2z"/><path d="M12 22c1.8 0 3-1.6 3-3.4s-1.8-4-3-4-3 1.2-3 4S10.2 22 12 22z"/><path d="M2 12c0-1.8 1.6-3 3.4-3S9.4 10.8 9.4 12s-1.2 3-4 3S2 13.8 2 12z"/><path d="M22 12c0-1.8-1.6-3-3.4-3S14.6 10.8 14.6 12s1.2 3 4 3S22 13.8 22 12z"/></svg>',
  ring: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="9" cy="15" r="5"/><circle cx="17" cy="9" r="4"/></svg>',
  building: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="3" width="10" height="18"/><rect x="14" y="9" width="6" height="12"/><path d="M7 7h1M7 11h1M7 15h1"/></svg>',
  balloon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 2C8 2 6 5.5 6 9a6 6 0 0 0 5 5.9V17l-1.5 1.5"/><path d="M11 16.5h2"/><path d="M12 14.9A6 6 0 0 0 17 9c0-3.5-2-7-5-7"/></svg>',
  light: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3z"/></svg>',
  calendar: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
};

/* ================= Home page: featured services ================= */
function initServicesHome() {
  const el = document.getElementById('home-services');
  if (!el) return;
  fetch('/api/services')
    .then(r => r.json())
    .then(res => {
      if (!res.success) return;
      const items = res.data.slice(0, 6);
      el.innerHTML = items.map(s => `
        <div class="service-card">
          <div class="icon-badge">${ICONS[s.icon] || ICONS.flower}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.description)}</p>
        </div>
      `).join('');
    })
    .catch(() => { el.innerHTML = '<p>Services will appear here shortly.</p>'; });
}

/* ================= Services page: full list ================= */
function initServicesPage() {
  const el = document.getElementById('services-full');
  if (!el) return;
  fetch('/api/services')
    .then(r => r.json())
    .then(res => {
      if (!res.success) return;
      el.innerHTML = res.data.map(s => `
        <div class="service-card">
          <div class="icon-badge">${ICONS[s.icon] || ICONS.flower}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.description)}</p>
        </div>
      `).join('');
    })
    .catch(() => { el.innerHTML = '<p>Unable to load services right now — please contact us directly.</p>'; });
}

/* ================= Home page: gallery preview ================= */
function initGalleryHome() {
  const el = document.getElementById('home-gallery');
  if (!el) return;
  fetch('/api/gallery')
    .then(r => r.json())
    .then(res => {
      if (!res.success) return;
      el.innerHTML = res.data.map(g => `
        <a class="gallery-item" href="gallery.html">
          <img src="images/${g.image}" alt="${escapeHtml(g.title)}" loading="lazy">
          <div class="cap"><span>${escapeHtml(g.category)}</span><strong>${escapeHtml(g.title)}</strong></div>
        </a>
      `).join('');
    })
    .catch(() => { el.innerHTML = '<p>Gallery images will appear here shortly.</p>'; });
}

/* ================= Gallery page: full grid + filters ================= */
function initGalleryPage() {
  const el = document.getElementById('gallery-full');
  const filterWrap = document.getElementById('gallery-filters');
  if (!el) return;

  fetch('/api/gallery')
    .then(r => r.json())
    .then(res => {
      if (!res.success) return;
      const items = res.data;
      const categories = ['All', ...new Set(items.map(i => i.category))];

      if (filterWrap) {
        filterWrap.innerHTML = categories.map((c, i) =>
          `<button data-cat="${escapeHtml(c)}" class="${i === 0 ? 'active' : ''}">${escapeHtml(c)}</button>`
        ).join('');
        filterWrap.addEventListener('click', (e) => {
          const btn = e.target.closest('button');
          if (!btn) return;
          filterWrap.querySelectorAll('button').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          render(btn.dataset.cat);
        });
      }

      function render(cat) {
        const filtered = (!cat || cat === 'All') ? items : items.filter(i => i.category === cat);
        el.innerHTML = filtered.map(g => `
          <div class="gallery-item">
            <img src="images/${g.image}" alt="${escapeHtml(g.title)}" loading="lazy">
            <div class="cap"><span>${escapeHtml(g.category)}</span><strong>${escapeHtml(g.title)}</strong></div>
          </div>
        `).join('') || '<p>No items in this category yet.</p>';
      }
      render('All');
    })
    .catch(() => { el.innerHTML = '<p>Unable to load the gallery right now — please try again shortly.</p>'; });
}

/* ================= Pricing (home teaser + full page) ================= */
function renderPricingCard(p) {
  const featureItems = p.features.map(f => `<li>${escapeHtml(f)}</li>`).join('');
  return `
    <div class="pricing-card ${p.highlighted ? 'highlight' : ''}">
      ${p.highlighted ? '<span class="badge">Most booked</span>' : ''}
      <h3>${escapeHtml(p.name)}</h3>
      <p>${escapeHtml(p.tagline)}</p>
      <div class="price">${escapeHtml(p.price_from)} <small>starting</small></div>
      <ul>${featureItems}</ul>
      <a class="btn ${p.highlighted ? 'btn-gold' : 'btn-ghost'}" href="contact.html#booking">Enquire for this package</a>
    </div>
  `;
}

function initPricingHome() {
  const el = document.getElementById('home-pricing');
  if (!el) return;
  fetch('/api/pricing')
    .then(r => r.json())
    .then(res => { if (res.success) el.innerHTML = res.data.map(renderPricingCard).join(''); })
    .catch(() => { el.innerHTML = '<p>Pricing will appear here shortly.</p>'; });
}

function initPricingPage() {
  const el = document.getElementById('pricing-full');
  if (!el) return;
  fetch('/api/pricing')
    .then(r => r.json())
    .then(res => { if (res.success) el.innerHTML = res.data.map(renderPricingCard).join(''); })
    .catch(() => { el.innerHTML = '<p>Unable to load pricing right now — please contact us directly.</p>'; });
}

/* ================= Booking form ================= */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;
  const msgBox = document.getElementById('booking-msg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const payload = Object.fromEntries(new FormData(form).entries());

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        showMsg(msgBox, 'success', 'Thank you! Your booking request has been received. We will contact you shortly to confirm the details.');
        form.reset();
      } else {
        showMsg(msgBox, 'error', data.error || 'Something went wrong. Please try again or WhatsApp us directly.');
      }
    } catch (err) {
      showMsg(msgBox, 'error', 'We could not reach the server. Please check your connection or WhatsApp us directly.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Request booking';
    }
  });
}

/* ================= Contact form ================= */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const msgBox = document.getElementById('contact-msg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const payload = Object.fromEntries(new FormData(form).entries());

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        showMsg(msgBox, 'success', 'Thanks for reaching out! We usually reply within a few hours.');
        form.reset();
      } else {
        showMsg(msgBox, 'error', data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      showMsg(msgBox, 'error', 'We could not reach the server. Please try again shortly.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send message';
    }
  });
}

function showMsg(box, type, text) {
  if (!box) return;
  box.textContent = text;
  box.className = `form-msg show ${type}`;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
