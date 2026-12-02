import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db, log, nextCaseCode, seed, seedDemo } from './db.js';
import { translateFields } from './translate.js';
import { sendMail } from './mail.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET || '';
const SECURE = String(process.env.COOKIE_SECURE).toLowerCase() === 'true';
const RESERVED = ['/', '/admin', '/login', '/dashboard', '/api', '/assets', '/wp-admin', '/administrator', '/panel', '/control'];
let ADMIN_PATH = (process.env.ADMIN_PATH || '').trim();
if (ADMIN_PATH && !ADMIN_PATH.startsWith('/')) ADMIN_PATH = '/' + ADMIN_PATH;
ADMIN_PATH = ADMIN_PATH.replace(/\/+$/, '');

if (JWT_SECRET.length < 32) { console.error('✖ JWT_SECRET missing/too short. Run "npm run setup" first.'); process.exit(1); }
if (!ADMIN_PATH || ADMIN_PATH.length < 8 || RESERVED.includes(ADMIN_PATH.toLowerCase())) {
  console.error('✖ ADMIN_PATH must be a secret path of 8+ characters (not /admin). Run "npm run setup".'); process.exit(1);
}

seed();
seedDemo();

const app = express();
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || 1);
app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      'script-src': ["'self'"],
      'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      'font-src': ["'self'", 'https://fonts.gstatic.com'],
      'img-src': ["'self'", 'data:', 'blob:'],
      'connect-src': ["'self'"],
      'frame-ancestors': ["'none'"],
      'upgrade-insecure-requests': null,
    },
  },
  crossOriginEmbedderPolicy: false,
}));
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

/* ---------- helpers ---------- */
const s = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const LANGS = ['en', 'si', 'ta'];
const CATS = ['medical', 'education', 'shelter', 'livelihood', 'elderly', 'water'];
const URG = ['critical', 'high', 'moderate'];
const DISTRICTS = ['Ampara','Anuradhapura','Badulla','Batticaloa','Colombo','Galle','Gampaha','Hambantota','Jaffna','Kalutara','Kandy','Kegalle','Kilinochchi','Kurunegala','Mannar','Matale','Matara','Monaragala','Mullaitivu','Nuwara Eliya','Polonnaruwa','Puttalam','Ratnapura','Trincomalee','Vavuniya'];
const bad = (res, msg, code = 400) => res.status(code).json({ error: msg });

const cookieOpts = (maxAge, strict) => ({ httpOnly: true, secure: SECURE, sameSite: strict ? 'strict' : 'lax', maxAge, path: '/' });
const sign = (payload, expiresIn) => jwt.sign(payload, JWT_SECRET, { expiresIn });

function publicCase(r) {
  const pick = (f) => Object.fromEntries(LANGS.map((l) => [l, r[`${f}_${l}`] || r[`${f}_${r.source_lang}`] || r[`${f}_en`] || '']));
  return { id: r.id, code: r.code, district: r.district, category: r.category, urgency: r.urgency, status: r.status,
    dateCollected: r.date_collected, title: pick('title'), summary: pick('summary'), needed: pick('needed') };
}

function pledgeCard(r) {
  const pick = (f) => Object.fromEntries(LANGS.map((l) => [l, r[`${f}_${l}`] || r[`${f}_${r.source_lang}`] || '']));
  return { id: r.id, status: r.status, note: r.note, createdAt: r.created_at, code: r.code, district: r.district,
    caseTitle: pick('title'), needed: pick('needed'), donorName: r.donor_name, donorDistrict: r.donor_district, lang: r.donor_lang };
}

const PLEDGE_SQL = `SELECT p.*, c.code, c.district, c.source_lang, c.title_en,c.title_si,c.title_ta, c.needed_en,c.needed_si,c.needed_ta,
  d.name AS donor_name, d.district AS donor_district, d.lang AS donor_lang
  FROM pledges p JOIN cases c ON c.id=p.case_id JOIN donors d ON d.id=p.donor_id`;

/* ---------- limiters ---------- */
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many attempts. Try again in 15 minutes.' } });
const donorLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 40, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many requests. Please slow down.' } });
const pledgeLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many pledges from this device. Please try later.' } });

/* =====================  PUBLIC API  ===================== */
const api = express.Router();

api.get('/public/cases', (req, res) => {
  const rows = db.prepare("SELECT * FROM cases WHERE published=1 ORDER BY CASE status WHEN 'open' THEN 0 WHEN 'claimed' THEN 1 ELSE 2 END, CASE urgency WHEN 'critical' THEN 0 WHEN 'high' THEN 1 ELSE 2 END, id DESC").all();
  res.json(rows.map(publicCase));
});

api.get('/public/stats', (req, res) => {
  const q = (sql) => db.prepare(sql).get().n;
  res.json({
    stories: q('SELECT COUNT(*) n FROM cases WHERE published=1'),
    families: q("SELECT COUNT(*) n FROM cases WHERE published=1 AND status IN ('claimed','fulfilled')"),
    districts: q('SELECT COUNT(DISTINCT district) n FROM cases WHERE published=1'),
  });
});

function donorAuth(req, res, next) {
  try {
    const p = jwt.verify(req.cookies.hl_donor || '', JWT_SECRET);
    const d = db.prepare('SELECT * FROM donors WHERE id=?').get(p.id);
    if (!d) throw new Error('x');
    req.donor = d; next();
  } catch { bad(res, 'Please sign in first.', 401); }
}
const donorOut = (d) => ({ id: d.id, name: d.name, phone: d.phone, email: d.email, district: d.district, lang: d.lang });

api.post('/donor/session', donorLimiter, (req, res) => {
  const name = s(req.body.name, 80);
  const phone = s(req.body.phone, 20).replace(/[^\d+]/g, '');
  const email = s(req.body.email, 120).toLowerCase();
  const district = DISTRICTS.includes(req.body.district) ? req.body.district : null;
  const lang = LANGS.includes(req.body.lang) ? req.body.lang : 'en';
  if (name.length < 2) return bad(res, 'Please enter your name.');
  if (phone.replace(/\D/g, '').length < 9) return bad(res, 'Please enter a valid phone number.');
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad(res, 'Please enter a valid email.');
  let d = db.prepare('SELECT * FROM donors WHERE phone=?').get(phone);
  if (d) db.prepare('UPDATE donors SET name=?, email=?, district=?, lang=? WHERE id=?').run(name, email || d.email, district, lang, d.id);
  else db.prepare('INSERT INTO donors (name, phone, email, district, lang) VALUES (?,?,?,?,?)').run(name, phone, email || null, district, lang);
  d = db.prepare('SELECT * FROM donors WHERE phone=?').get(phone);
  res.cookie('hl_donor', sign({ id: d.id }, '60d'), cookieOpts(60 * 24 * 3600 * 1000, false));
  res.json(donorOut(d));
});

api.get('/donor/me', (req, res) => {
  try {
    const p = jwt.verify(req.cookies.hl_donor || '', JWT_SECRET);
    const d = db.prepare('SELECT * FROM donors WHERE id=?').get(p.id);
    return res.json(d ? donorOut(d) : null);
  } catch { return res.json(null); }
});
api.post('/donor/logout', (req, res) => { res.clearCookie('hl_donor', { path: '/' }); res.json({ ok: true }); });

api.get('/donor/pledges', donorAuth, (req, res) => {
  res.json(db.prepare(`${PLEDGE_SQL} WHERE p.donor_id=? ORDER BY p.id DESC`).all(req.donor.id).map(pledgeCard));
});

api.post('/donor/pledge', pledgeLimiter, donorAuth, (req, res) => {
  const caseId = Number(req.body.caseId);
  const note = s(req.body.note, 600);
  const result = db.transaction(() => {
    const c = db.prepare('SELECT * FROM cases WHERE id=? AND published=1').get(caseId);
    if (!c) return { err: 'This case is no longer available.' };
    if (c.status !== 'open') return { err: 'Another donor has already stepped forward for this case.' };
    const info = db.prepare('INSERT INTO pledges (case_id, donor_id, note) VALUES (?,?,?)').run(c.id, req.donor.id, note);
    db.prepare("UPDATE cases SET status='claimed', updated_at=datetime('now') WHERE id=?").run(c.id);
    db.prepare('INSERT INTO notifications (type,title,body,pledge_id,case_id) VALUES (?,?,?,?,?)').run(
      'pledge', `New pledge on ${c.code}`, `${req.donor.name} (${req.donor.phone}) wants to help with ${c.code} in ${c.district}.`, info.lastInsertRowid, c.id);
    return { id: info.lastInsertRowid, c };
  })();
  if (result.err) return bad(res, result.err, 409);

  // Optional emails (only if SMTP is configured)
  const admins = db.prepare('SELECT email FROM admins WHERE active=1').all().map((a) => a.email);
  sendMail(admins, `Hope Lanka: new pledge on ${result.c.code}`, `${req.donor.name} (${req.donor.phone}) pledged to help ${result.c.code} (${result.c.district}). Open the control panel to verify and contact them.`);
  if (req.donor.email) sendMail([req.donor.email], 'Thank you for standing with Sri Lanka — Hope Lanka',
    `Dear ${req.donor.name},\n\nThank you for stepping forward to help (${result.c.code}). Our coordination team will contact you soon to verify and connect you with the family.\nYour appreciation card is available any time under "My pledges" on the Hope Lanka website.\n\nWith gratitude,\nHope Lanka`);

  const row = db.prepare(`${PLEDGE_SQL} WHERE p.id=?`).get(result.id);
  res.json(pledgeCard(row));
});

/* =====================  STAFF API (admin panel)  ===================== */
const staff = express.Router();

function adminAuth(req, res, next) {
  try {
    const p = jwt.verify(req.cookies.hl_staff || '', JWT_SECRET);
    const a = db.prepare('SELECT * FROM admins WHERE id=? AND active=1').get(p.id);
    if (!a) throw new Error('x');
    req.admin = a; next();
  } catch { bad(res, 'Not signed in.', 401); }
}
const superOnly = (req, res, next) => (req.admin.role === 'super' ? next() : bad(res, 'Super admin only.', 403));
const adminOut = (a) => ({ id: a.id, email: a.email, name: a.name, role: a.role, active: !!a.active, createdAt: a.created_at, lastLogin: a.last_login });
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

staff.post('/login', loginLimiter, (req, res) => {
  const email = s(req.body.email, 120).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password.slice(0, 200) : '';
  const a = db.prepare('SELECT * FROM admins WHERE email=? AND active=1').get(email);
  const ok = bcrypt.compareSync(password, a ? a.password_hash : DUMMY_HASH);
  if (!a || !ok) { log(email || 'unknown', 'login_failed'); return bad(res, 'Incorrect email or password.', 401); }
  db.prepare("UPDATE admins SET last_login=datetime('now') WHERE id=?").run(a.id);
  log(a.email, 'login');
  res.cookie('hl_staff', sign({ id: a.id }, '12h'), cookieOpts(12 * 3600 * 1000, true));
  res.json(adminOut(a));
});
staff.post('/logout', (req, res) => { res.clearCookie('hl_staff', { path: '/' }); res.json({ ok: true }); });
staff.get('/me', adminAuth, (req, res) => res.json(adminOut(req.admin)));

staff.post('/password', adminAuth, (req, res) => {
  const cur = String(req.body.current || ''), next = String(req.body.next || '');
  if (!bcrypt.compareSync(cur, req.admin.password_hash)) return bad(res, 'Current password is incorrect.');
  if (next.length < 10) return bad(res, 'New password must be at least 10 characters.');
  db.prepare('UPDATE admins SET password_hash=? WHERE id=?').run(bcrypt.hashSync(next, 12), req.admin.id);
  log(req.admin.email, 'password_changed');
  res.json({ ok: true });
});

staff.use(adminAuth);

staff.get('/dashboard', (req, res) => {
  const n = (sql) => db.prepare(sql).get().n;
  res.json({
    cases: { total: n('SELECT COUNT(*) n FROM cases'), open: n("SELECT COUNT(*) n FROM cases WHERE status='open' AND published=1"),
      claimed: n("SELECT COUNT(*) n FROM cases WHERE status='claimed'"), fulfilled: n("SELECT COUNT(*) n FROM cases WHERE status='fulfilled'"),
      drafts: n('SELECT COUNT(*) n FROM cases WHERE published=0') },
    pledges: { pending: n("SELECT COUNT(*) n FROM pledges WHERE status='pending'"),
      inProgress: n("SELECT COUNT(*) n FROM pledges WHERE status IN ('contacted','verified')"), completed: n("SELECT COUNT(*) n FROM pledges WHERE status='completed'") },
    donors: n('SELECT COUNT(*) n FROM donors'),
    unread: n('SELECT COUNT(*) n FROM notifications WHERE is_read=0'),
    byDistrict: db.prepare('SELECT district, COUNT(*) n FROM cases GROUP BY district ORDER BY n DESC LIMIT 8').all(),
    recentActivity: db.prepare('SELECT * FROM activity ORDER BY id DESC LIMIT 8').all(),
  });
});

staff.get('/notifications', (req, res) => {
  res.json({ unread: db.prepare('SELECT COUNT(*) n FROM notifications WHERE is_read=0').get().n,
    items: db.prepare('SELECT * FROM notifications ORDER BY id DESC LIMIT 150').all() });
});
staff.get('/notifications/count', (req, res) => res.json({ unread: db.prepare('SELECT COUNT(*) n FROM notifications WHERE is_read=0').get().n }));
staff.post('/notifications/read', (req, res) => {
  if (req.body.all) db.prepare('UPDATE notifications SET is_read=1').run();
  else db.prepare('UPDATE notifications SET is_read=1 WHERE id=?').run(Number(req.body.id));
  res.json({ ok: true });
});

/* ----- cases ----- */
const caseRow = (r) => ({
  id: r.id, code: r.code, district: r.district, category: r.category, urgency: r.urgency, status: r.status, published: !!r.published,
  isDemo: !!r.is_demo, sourceLang: r.source_lang, dateCollected: r.date_collected,
  title: { en: r.title_en || '', si: r.title_si || '', ta: r.title_ta || '' },
  summary: { en: r.summary_en || '', si: r.summary_si || '', ta: r.summary_ta || '' },
  needed: { en: r.needed_en || '', si: r.needed_si || '', ta: r.needed_ta || '' },
  beneficiaryName: r.beneficiary_name || '', beneficiaryPhone: r.beneficiary_phone || '', address: r.address || '', fieldNotes: r.field_notes || '',
  pledges: r.pledge_count ?? 0, createdAt: r.created_at,
});

staff.get('/cases', (req, res) => {
  res.json(db.prepare('SELECT c.*, (SELECT COUNT(*) FROM pledges p WHERE p.case_id=c.id) AS pledge_count FROM cases c ORDER BY c.id DESC').all().map(caseRow));
});

function readCaseBody(b) {
  const sourceLang = LANGS.includes(b.sourceLang) ? b.sourceLang : 'en';
  const tr = {};
  for (const l of LANGS) tr[l] = { title: s(b.title?.[l], 200), summary: s(b.summary?.[l], 1500), needed: s(b.needed?.[l], 400) };
  const data = {
    district: DISTRICTS.includes(b.district) ? b.district : null,
    category: CATS.includes(b.category) ? b.category : null,
    urgency: URG.includes(b.urgency) ? b.urgency : 'high',
    published: b.published ? 1 : 0, sourceLang,
    beneficiary_name: s(b.beneficiaryName, 150), beneficiary_phone: s(b.beneficiaryPhone, 30), address: s(b.address, 300), field_notes: s(b.fieldNotes, 1500),
    date_collected: /^\d{4}-\d{2}-\d{2}$/.test(b.dateCollected || '') ? b.dateCollected : new Date().toISOString().slice(0, 10),
  };
  return { data, tr, sourceLang };
}
async function ensureTranslations({ tr, sourceLang }, auto) {
  const src = tr[sourceLang];
  if (!src.title || !src.summary) return { error: 'Title and story are required in the source language.' };
  const missing = LANGS.some((l) => l !== sourceLang && (!tr[l].title || !tr[l].summary));
  let failed = [];
  if (missing && auto) {
    const t = await translateFields(src, sourceLang);
    failed = t.failed;
    for (const l of LANGS) if (l !== sourceLang) for (const k of ['title', 'summary', 'needed']) if (!tr[l][k]) tr[l][k] = t[l][k] || '';
  }
  return { failed };
}
const trCols = (tr) => ({ title_en: tr.en.title, title_si: tr.si.title, title_ta: tr.ta.title, summary_en: tr.en.summary, summary_si: tr.si.summary, summary_ta: tr.ta.summary, needed_en: tr.en.needed, needed_si: tr.si.needed, needed_ta: tr.ta.needed });

staff.post('/translate', async (req, res) => {
  const from = LANGS.includes(req.body.from) ? req.body.from : 'en';
  const f = { title: s(req.body.fields?.title, 200), summary: s(req.body.fields?.summary, 1500), needed: s(req.body.fields?.needed, 400) };
  if (!f.title && !f.summary) return bad(res, 'Nothing to translate.');
  res.json(await translateFields(f, from));
});

staff.post('/cases', async (req, res) => {
  const parsed = readCaseBody(req.body);
  if (!parsed.data.district || !parsed.data.category) return bad(res, 'Choose a district and a category.');
  const t = await ensureTranslations(parsed, req.body.autoTranslate !== false);
  if (t.error) return bad(res, t.error);
  const code = nextCaseCode();
  const row = { code, ...parsed.data, ...trCols(parsed.tr), created_by: req.admin.email };
  db.prepare(`INSERT INTO cases (code,district,category,urgency,published,source_lang,beneficiary_name,beneficiary_phone,address,field_notes,date_collected,created_by,
    title_en,title_si,title_ta,summary_en,summary_si,summary_ta,needed_en,needed_si,needed_ta)
    VALUES (@code,@district,@category,@urgency,@published,@sourceLang,@beneficiary_name,@beneficiary_phone,@address,@field_notes,@date_collected,@created_by,
    @title_en,@title_si,@title_ta,@summary_en,@summary_si,@summary_ta,@needed_en,@needed_si,@needed_ta)`).run(row);
  log(req.admin.email, 'case_created', code);
  const r = db.prepare('SELECT *, 0 AS pledge_count FROM cases WHERE code=?').get(code);
  res.json({ case: caseRow(r), translationFailed: t.failed });
});

staff.put('/cases/:id', async (req, res) => {
  const id = Number(req.params.id);
  const cur = db.prepare('SELECT * FROM cases WHERE id=?').get(id);
  if (!cur) return bad(res, 'Case not found.', 404);
  const parsed = readCaseBody(req.body);
  if (!parsed.data.district || !parsed.data.category) return bad(res, 'Choose a district and a category.');
  const t = await ensureTranslations(parsed, req.body.autoTranslate !== false);
  if (t.error) return bad(res, t.error);
  db.prepare(`UPDATE cases SET district=@district,category=@category,urgency=@urgency,published=@published,source_lang=@sourceLang,
    beneficiary_name=@beneficiary_name,beneficiary_phone=@beneficiary_phone,address=@address,field_notes=@field_notes,date_collected=@date_collected,
    title_en=@title_en,title_si=@title_si,title_ta=@title_ta,summary_en=@summary_en,summary_si=@summary_si,summary_ta=@summary_ta,
    needed_en=@needed_en,needed_si=@needed_si,needed_ta=@needed_ta, updated_at=datetime('now') WHERE id=@id`).run({ id, ...parsed.data, ...trCols(parsed.tr) });
  log(req.admin.email, 'case_updated', cur.code);
  const r = db.prepare('SELECT c.*, (SELECT COUNT(*) FROM pledges p WHERE p.case_id=c.id) AS pledge_count FROM cases c WHERE id=?').get(id);
  res.json({ case: caseRow(r), translationFailed: t.failed });
});

staff.post('/cases/:id/publish', (req, res) => {
  const id = Number(req.params.id);
  const c = db.prepare('SELECT * FROM cases WHERE id=?').get(id);
  if (!c) return bad(res, 'Case not found.', 404);
  const pub = req.body.published ? 1 : 0;
  db.prepare("UPDATE cases SET published=?, updated_at=datetime('now') WHERE id=?").run(pub, id);
  log(req.admin.email, pub ? 'case_published' : 'case_unpublished', c.code);
  res.json({ ok: true });
});

staff.delete('/cases/:id', (req, res) => {
  const id = Number(req.params.id);
  const c = db.prepare('SELECT * FROM cases WHERE id=?').get(id);
  if (!c) return bad(res, 'Case not found.', 404);
  const active = db.prepare("SELECT COUNT(*) n FROM pledges WHERE case_id=? AND status IN ('pending','contacted','verified')").get(id).n;
  if (active && req.query.force !== '1') return bad(res, 'This case has an active pledge. Reject or complete it first.', 409);
  db.prepare('DELETE FROM cases WHERE id=?').run(id);
  log(req.admin.email, 'case_deleted', c.code);
  res.json({ ok: true });
});

/* ----- pledges ----- */
staff.get('/pledges', (req, res) => {
  const rows = db.prepare(`SELECT p.*, c.code, c.district AS case_district, c.title_en, c.needed_en, c.source_lang, c.title_si, c.title_ta,
      c.beneficiary_name, c.beneficiary_phone, c.address, c.field_notes,
      d.name AS donor_name, d.phone AS donor_phone, d.email AS donor_email, d.district AS donor_district, d.lang AS donor_lang
    FROM pledges p JOIN cases c ON c.id=p.case_id JOIN donors d ON d.id=p.donor_id ORDER BY p.id DESC`).all();
  res.json(rows.map((r) => ({
    id: r.id, status: r.status, note: r.note || '', adminNote: r.admin_note || '', handledBy: r.handled_by, createdAt: r.created_at, updatedAt: r.updated_at,
    case: { id: r.case_id, code: r.code, district: r.case_district, title: r.title_en || r.title_si || r.title_ta, needed: r.needed_en || '',
      beneficiaryName: r.beneficiary_name, beneficiaryPhone: r.beneficiary_phone, address: r.address, fieldNotes: r.field_notes },
    donor: { id: r.donor_id, name: r.donor_name, phone: r.donor_phone, email: r.donor_email, district: r.donor_district, lang: r.donor_lang },
  })));
});

staff.post('/pledges/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const status = req.body.status;
  if (!['pending', 'contacted', 'verified', 'completed', 'rejected'].includes(status)) return bad(res, 'Invalid status.');
  const p = db.prepare('SELECT * FROM pledges WHERE id=?').get(id);
  if (!p) return bad(res, 'Pledge not found.', 404);
  db.transaction(() => {
    db.prepare("UPDATE pledges SET status=?, admin_note=COALESCE(?, admin_note), handled_by=?, updated_at=datetime('now') WHERE id=?")
      .run(status, req.body.adminNote === undefined ? null : s(req.body.adminNote, 800), req.admin.email, id);
    if (status === 'completed') db.prepare("UPDATE cases SET status='fulfilled', updated_at=datetime('now') WHERE id=?").run(p.case_id);
    else if (status === 'rejected') db.prepare("UPDATE cases SET status='open', updated_at=datetime('now') WHERE id=? AND NOT EXISTS (SELECT 1 FROM pledges WHERE case_id=? AND id<>? AND status IN ('pending','contacted','verified','completed'))").run(p.case_id, p.case_id, id);
    else db.prepare("UPDATE cases SET status='claimed', updated_at=datetime('now') WHERE id=? AND status<>'claimed'").run(p.case_id);
  })();
  log(req.admin.email, `pledge_${status}`, `pledge #${id}`);
  res.json({ ok: true });
});

staff.get('/donors', (req, res) => {
  res.json(db.prepare(`SELECT d.*, (SELECT COUNT(*) FROM pledges p WHERE p.donor_id=d.id) AS pledges,
    (SELECT COUNT(*) FROM pledges p WHERE p.donor_id=d.id AND p.status='completed') AS completed FROM donors d ORDER BY d.id DESC`).all()
    .map((d) => ({ id: d.id, name: d.name, phone: d.phone, email: d.email, district: d.district, lang: d.lang, pledges: d.pledges, completed: d.completed, createdAt: d.created_at })));
});

staff.get('/activity', (req, res) => res.json(db.prepare('SELECT * FROM activity ORDER BY id DESC LIMIT 300').all()));

/* ----- admin management (super admin only) ----- */
staff.get('/admins', superOnly, (req, res) => res.json(db.prepare('SELECT * FROM admins ORDER BY id').all().map(adminOut)));

staff.post('/admins', superOnly, (req, res) => {
  const email = s(req.body.email, 120).toLowerCase(), name = s(req.body.name, 80), password = String(req.body.password || '');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad(res, 'Enter a valid email address.');
  if (name.length < 2) return bad(res, 'Enter the admin’s name.');
  if (password.length < 10) return bad(res, 'Password must be at least 10 characters.');
  if (db.prepare('SELECT 1 FROM admins WHERE email=?').get(email)) return bad(res, 'An admin with this email already exists.', 409);
  db.prepare('INSERT INTO admins (email,name,role,password_hash,created_by) VALUES (?,?,?,?,?)').run(email, name, 'admin', bcrypt.hashSync(password, 12), req.admin.email);
  log(req.admin.email, 'admin_created', email);
  res.json({ ok: true });
});

staff.patch('/admins/:id', superOnly, (req, res) => {
  const a = db.prepare('SELECT * FROM admins WHERE id=?').get(Number(req.params.id));
  if (!a) return bad(res, 'Admin not found.', 404);
  if (a.role === 'super') return bad(res, 'The super admin cannot be changed here.', 403);
  if (typeof req.body.active === 'boolean') { db.prepare('UPDATE admins SET active=? WHERE id=?').run(req.body.active ? 1 : 0, a.id); log(req.admin.email, req.body.active ? 'admin_enabled' : 'admin_disabled', a.email); }
  if (req.body.password) {
    if (String(req.body.password).length < 10) return bad(res, 'Password must be at least 10 characters.');
    db.prepare('UPDATE admins SET password_hash=? WHERE id=?').run(bcrypt.hashSync(String(req.body.password), 12), a.id); log(req.admin.email, 'admin_password_reset', a.email);
  }
  res.json({ ok: true });
});

staff.delete('/admins/:id', superOnly, (req, res) => {
  const a = db.prepare('SELECT * FROM admins WHERE id=?').get(Number(req.params.id));
  if (!a) return bad(res, 'Admin not found.', 404);
  if (a.role === 'super') return bad(res, 'The super admin cannot be deleted.', 403);
  db.prepare('DELETE FROM admins WHERE id=?').run(a.id);
  log(req.admin.email, 'admin_deleted', a.email);
  res.json({ ok: true });
});

staff.post('/demo/remove', superOnly, (req, res) => {
  const r = db.prepare('DELETE FROM cases WHERE is_demo=1').run();
  log(req.admin.email, 'demo_removed', `${r.changes} cases`);
  res.json({ removed: r.changes });
});

app.use('/api/staff', (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); }, staff);
app.use('/api', api);
app.use('/api', (req, res) => bad(res, 'Not found', 404));

/* =====================  STATIC / HIDDEN ADMIN URL  ===================== */
app.use((req, res, next) => (req.path === '/admin.html' || req.path.startsWith('/admin/') || req.path === '/admin' ? res.status(404).send('Not found') : next()));

app.use(ADMIN_PATH, (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).end();
  res.set({ 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'no-store' });
  res.sendFile(path.join(dist, 'admin.html'));
});

if (fs.existsSync(dist)) {
  app.use(express.static(dist, { index: 'index.html', maxAge: '1h', setHeaders: (r, p) => { if (p.endsWith('.html')) r.setHeader('Cache-Control', 'no-cache'); } }));
} else {
  console.warn('⚠ No build found. Run "npm run build" (or use "npm run dev").');
}
app.use((req, res) => res.status(404).send('Not found'));
app.use((err, req, res, next) => { console.error(err); res.status(500).json({ error: 'Something went wrong.' }); });

app.listen(PORT, () => {
  console.log(`\n  Hope Lanka running →  http://localhost:${PORT}`);
  console.log(`  Admin control panel →  http://localhost:${PORT}${ADMIN_PATH}\n`);
});
