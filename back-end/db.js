// db.js
// Uses Node's built-in SQLite module (node:sqlite) - no external dependency needed.
// Node.js v22.5+ ships this as an experimental (but functional) core module.
const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(path.join(DATA_DIR, 'mddecoration.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    image TEXT NOT NULL,
    category TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS pricing_packages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price_from TEXT NOT NULL,
    tagline TEXT NOT NULL,
    features TEXT NOT NULL,
    highlighted INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    event_type TEXT NOT NULL,
    event_date TEXT,
    guests TEXT,
    location TEXT,
    message TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'new'
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// ---- Seed data (only runs if tables are empty) ----
function seed() {
  const count = (table) => db.prepare(`SELECT COUNT(*) AS c FROM ${table}`).get().c;

  if (count('services') === 0) {
    const services = [
      ['Wedding & White Wedding Decoration', 'Full ceremony and reception styling - floral arches, aisle design, bridal stage, table settings and lighting built around your colour story.', 'flower', 1],
      ['Introduction & Send-off (Posho) Decor', 'Traditional Send-off, Kitchen Party and Introduction ceremony setups, including sofa seating, backdrops and name displays.', 'ring', 2],
      ['Corporate & Community Events', 'Staging, branding backdrops and seating layouts for conferences, church events, graduations and community celebrations.', 'building', 3],
      ['Birthdays & Private Parties', 'Themed backdrops, balloon and floral styling, table arrangements for birthdays, baby showers and anniversaries.', 'balloon', 4],
      ['Tent, Chairs & Lighting Hire', 'Tents, Chiavari and lounge seating, drapery, fairy-light and chandelier installations for indoor or outdoor venues.', 'light', 5],
      ['Full Event Planning', 'End-to-end planning: vendor coordination, day-of-event management and timeline oversight alongside your decor.', 'calendar', 6]
    ];
    const stmt = db.prepare('INSERT INTO services (title, description, icon, sort_order) VALUES (?, ?, ?, ?)');
    services.forEach(s => stmt.run(...s));
  }

  if (count('gallery') === 0) {
    const gallery = [
      ['Garden Wedding Arch & Long Table', 'hero-floral-arch-table.jpg', 'Weddings', 1],
      ['Emerald & Gold Reception Stage', 'stage-orange-fans.jpg', 'Weddings', 2],
      ['White & Gold Floral Arch Walk', 'white-gold-arches.jpg', 'Introductions', 3],
      ['Blush Introduction Backdrop', 'pink-introduction-backdrop.jpg', 'Introductions', 4]
    ];
    const stmt = db.prepare('INSERT INTO gallery (title, image, category, sort_order) VALUES (?, ?, ?, ?)');
    gallery.forEach(g => stmt.run(...g));
  }

  if (count('pricing_packages') === 0) {
    const packages = [
      ['Essential', 'TSh 800,000', 'For intimate gatherings and small parties', JSON.stringify([
        'Backdrop or arch decoration',
        'Table & chair styling for up to 30 guests',
        'Basic lighting',
        'Setup & pack-down included'
      ]), 0, 1],
      ['Signature', 'TSh 1,800,000', 'Our most-booked package for weddings & introductions', JSON.stringify([
        'Full floral arch or stage backdrop',
        'Aisle & entrance styling',
        'Table settings for up to 100 guests',
        'Ambient lighting & drapery',
        'On-site coordinator on the day'
      ]), 1, 2],
      ['Grand', 'TSh 3,500,000', 'For large weddings, corporate galas & community events', JSON.stringify([
        'Custom-designed stage & multiple backdrops',
        'Premium floral, drapery & chandelier lighting',
        'Table settings for 100+ guests',
        'Tents, seating & venue transformation',
        'Dedicated planning team for the full event'
      ]), 0, 3]
    ];
    const stmt = db.prepare('INSERT INTO pricing_packages (name, price_from, tagline, features, highlighted, sort_order) VALUES (?, ?, ?, ?, ?, ?)');
    packages.forEach(p => stmt.run(...p));
  }
}

seed();

module.exports = db;
