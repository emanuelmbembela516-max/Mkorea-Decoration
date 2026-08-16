// server.js
const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'mdadmin2026';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

function ok(res, data) {
  res.json({ success: true, data });
}
function fail(res, code, error) {
  res.status(code).json({ success: false, error });
}

// ---------- Public read APIs (database-driven content) ----------
app.get('/api/services', (req, res) => {
  const rows = db.prepare('SELECT * FROM services ORDER BY sort_order ASC').all();
  ok(res, rows);
});

app.get('/api/gallery', (req, res) => {
  const rows = db.prepare('SELECT * FROM gallery ORDER BY sort_order ASC').all();
  ok(res, rows);
});

app.get('/api/pricing', (req, res) => {
  const rows = db.prepare('SELECT * FROM pricing_packages ORDER BY sort_order ASC').all()
    .map(r => ({ ...r, features: JSON.parse(r.features) }));
  ok(res, rows);
});

// ---------- Booking form ----------
app.post('/api/booking', (req, res) => {
  const { full_name, phone, email, event_type, event_date, guests, location, message } = req.body;

  if (!full_name || !phone || !event_type) {
    return fail(res, 400, 'Please provide your name, phone number and event type.');
  }

  const stmt = db.prepare(`
    INSERT INTO bookings (full_name, phone, email, event_type, event_date, guests, location, message)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    full_name.trim(),
    phone.trim(),
    (email || '').trim(),
    event_type.trim(),
    (event_date || '').trim(),
    (guests || '').trim(),
    (location || '').trim(),
    (message || '').trim()
  );

  ok(res, { id: Number(result.lastInsertRowid) });
});

// ---------- Contact form ----------
app.post('/api/contact', (req, res) => {
  const { full_name, email, phone, subject, message } = req.body;

  if (!full_name || !message) {
    return fail(res, 400, 'Please provide your name and a message.');
  }

  const stmt = db.prepare(`
    INSERT INTO messages (full_name, email, phone, subject, message)
    VALUES (?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    full_name.trim(),
    (email || '').trim(),
    (phone || '').trim(),
    (subject || '').trim(),
    message.trim()
  );

  ok(res, { id: Number(result.lastInsertRowid) });
});

// ---------- Simple admin API (protected by a key) ----------
// Visit /admin.html and enter the key set in ADMIN_KEY (see README) to view
// bookings and messages stored in the database.
function checkAdmin(req, res, next) {
  const key = req.query.key || req.headers['x-admin-key'];
  if (key !== ADMIN_KEY) return fail(res, 401, 'Invalid admin key.');
  next();
}

app.get('/api/admin/bookings', checkAdmin, (req, res) => {
  const rows = db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all();
  ok(res, rows);
});

app.get('/api/admin/messages', checkAdmin, (req, res) => {
  const rows = db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all();
  ok(res, rows);
});

app.listen(PORT, () => {
  console.log(`MD Decoration website running at http://localhost:${PORT}`);
});
