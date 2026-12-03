import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEMO_CASES } from './demo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const raw = new DatabaseSync(path.join(dataDir, 'hopelanka.db'));
raw.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
raw.setAllowUnknownNamedParameters?.(true);
// Small wrapper so the rest of the code can use db.prepare / db.exec / db.transaction.
export const db = {
  exec: (sql) => raw.exec(sql),
  prepare: (sql) => raw.prepare(sql),
  transaction: (fn) => (...args) => {
    raw.exec('BEGIN');
    try { const r = fn(...args); raw.exec('COMMIT'); return r; } catch (e) { raw.exec('ROLLBACK'); throw e; }
  },
};

db.exec(`
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',          -- 'super' | 'admin'
  password_hash TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  last_login TEXT
);
CREATE TABLE IF NOT EXISTS donors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  email TEXT,
  district TEXT,
  lang TEXT NOT NULL DEFAULT 'en',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS cases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  district TEXT NOT NULL,
  category TEXT NOT NULL,
  urgency TEXT NOT NULL DEFAULT 'high',          -- critical | high | moderate
  status TEXT NOT NULL DEFAULT 'open',           -- open | claimed | fulfilled
  published INTEGER NOT NULL DEFAULT 0,
  is_demo INTEGER NOT NULL DEFAULT 0,
  source_lang TEXT NOT NULL DEFAULT 'en',
  title_en TEXT, title_si TEXT, title_ta TEXT,
  summary_en TEXT, summary_si TEXT, summary_ta TEXT,
  needed_en TEXT, needed_si TEXT, needed_ta TEXT,
  beneficiary_name TEXT, beneficiary_phone TEXT, address TEXT, field_notes TEXT,
  date_collected TEXT NOT NULL DEFAULT (date('now')),
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS pledges (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  case_id INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  donor_id INTEGER NOT NULL REFERENCES donors(id) ON DELETE CASCADE,
  note TEXT,
  status TEXT NOT NULL DEFAULT 'pending',        -- pending | contacted | verified | completed | rejected
  admin_note TEXT,
  handled_by TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  pledge_id INTEGER,
  case_id INTEGER,
  is_read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS activity (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  admin_email TEXT,
  action TEXT NOT NULL,
  detail TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_pledges_case ON pledges(case_id);
CREATE INDEX IF NOT EXISTS idx_pledges_status ON pledges(status);
`);

export function log(adminEmail, action, detail = '') {
  db.prepare('INSERT INTO activity (admin_email, action, detail) VALUES (?,?,?)').run(adminEmail, action, detail);
}

export function nextCaseCode() {
  const row = db.prepare("SELECT MAX(CAST(SUBSTR(code, 4) AS INTEGER)) AS n FROM cases WHERE code LIKE 'HL-%'").get();
  return `HL-${(row.n || 1000) + 1}`;
}

export function seed() {
  const email = (process.env.SUPER_ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.SUPER_ADMIN_PASSWORD || '';
  if (email && password) {
    const existing = db.prepare('SELECT id FROM admins WHERE email = ?').get(email);
    if (!existing) {
      db.prepare('INSERT INTO admins (email, name, role, password_hash, created_by) VALUES (?,?,?,?,?)')
        .run(email, 'Super Admin', 'super', bcrypt.hashSync(password, 12), 'system');
      log('system', 'super_admin_created', email);
      console.log(`✔ Super admin created: ${email}`);
    }
  } else if (!db.prepare('SELECT 1 FROM admins').get()) {
    console.warn('⚠ No admins exist. Run "npm run setup" to create the super admin.');
  }
}

db.exec('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)');

export function seedDemo() {
  if (String(process.env.SEED_DEMO).toLowerCase() !== 'true') return;
  if (db.prepare("SELECT 1 FROM meta WHERE key='demo_seeded'").get()) return;
  const ins = db.prepare(`INSERT INTO cases
    (code, district, category, urgency, status, published, is_demo, source_lang,
     title_en,title_si,title_ta, summary_en,summary_si,summary_ta, needed_en,needed_si,needed_ta,
     beneficiary_name, beneficiary_phone, address, field_notes, date_collected, created_by)
    VALUES (@code,@district,@category,@urgency,'open',1,1,'en',
     @title_en,@title_si,@title_ta,@summary_en,@summary_si,@summary_ta,@needed_en,@needed_si,@needed_ta,
     @beneficiary_name,@beneficiary_phone,@address,@field_notes,@date_collected,'demo')`);
  db.transaction(() => {
    for (const c of DEMO_CASES) ins.run(c);
    db.prepare("INSERT INTO meta (key,value) VALUES ('demo_seeded','1')").run();
  })();
  console.log('✔ Demo cases added (SEED_DEMO=true). Remove them from Admin → Settings before going live.');
}
