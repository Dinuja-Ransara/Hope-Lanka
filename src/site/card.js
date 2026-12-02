import { STRINGS, districtName } from './i18n.js';

const FONT = {
  en: { serif: '"Noto Sans", system-ui, sans-serif', sans: '"Noto Sans", system-ui, sans-serif', load: ['800 40px "Noto Sans"', '700 40px "Noto Sans"', '500 24px "Noto Sans"', '600 24px "Noto Sans"'] },
  si: { serif: '"Noto Sans Sinhala", "Noto Sans", sans-serif', sans: '"Noto Sans Sinhala", "Noto Sans", sans-serif', load: ['700 40px "Noto Sans Sinhala"', '500 24px "Noto Sans Sinhala"', '600 24px "Noto Sans Sinhala"'] },
  ta: { serif: '"Noto Sans Tamil", "Noto Sans", sans-serif', sans: '"Noto Sans Tamil", "Noto Sans", sans-serif', load: ['700 40px "Noto Sans Tamil"', '500 24px "Noto Sans Tamil"', '600 24px "Noto Sans Tamil"'] },
};

const W = 1600, H = 1000;
const MAROON = '#7C1D2E', GOLD = '#D9A21F', TEAL = '#0F6E6A', SAFFRON = '#D9731A', INK = '#2B1D20', MUTED = '#6B5A5C';

function wrap(ctx, text, maxW) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = []; let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
function fitText(ctx, text, maxW, startPx, family, weight = 700, minPx = 40) {
  let px = startPx;
  while (px > minPx) { ctx.font = `${weight} ${px}px ${family}`; if (ctx.measureText(text).width <= maxW) break; px -= 2; }
  ctx.font = `${weight} ${px}px ${family}`;
  return px;
}
function foot(ctx, x, y, rot, scale, c1, c2, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale); ctx.globalAlpha = a;
  ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(0, 0, 11, 19, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = c2; [[-8, -24], [-2, -27], [5, -26], [11, -22]].forEach(([dx, dy], i) => { ctx.beginPath(); ctx.ellipse(dx, dy, 3.4 - i * 0.2, 4.2 - i * 0.2, 0, 0, Math.PI * 2); ctx.fill(); });
  ctx.restore();
}
function lotus(ctx, cx, cy, r, color, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
  for (let i = -3; i <= 3; i++) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((i * Math.PI) / 9);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(r * 0.38, -r * 0.35, r * 0.28, -r * 0.85, 0, -r); ctx.bezierCurveTo(-r * 0.28, -r * 0.85, -r * 0.38, -r * 0.35, 0, 0); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}

export async function drawCard({ lang = 'en', donorName, donorDistrict, caseCode, district, title, needed, note, date, certNo }) {
  const f = FONT[lang] || FONT.en;
  const t = STRINGS[lang] || STRINGS.en;
  try { await Promise.all([...f.load, ...FONT.en.load].map((x) => document.fonts.load(x, 'AஅඅA'))); } catch { /* fall back to system fonts */ }

  const markImg = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = '/logo-mark.png'; });
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';

  // paper
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#FFFBF1'); g.addColorStop(1, '#F6EBD3');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // flag-colour ribbons sweeping through the bottom-left (echoing the website hero)
  [[MAROON, 0], [GOLD, 13], [TEAL, 26]].forEach(([col, off]) => {
    ctx.beginPath(); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.strokeStyle = col;
    ctx.moveTo(-40, 972 + off); ctx.bezierCurveTo(400, 990 + off, 700, 950 + off, 1000, 972 + off); ctx.bezierCurveTo(1250, 992 + off, 1450, 960 + off, 1660, 978 + off); ctx.stroke();
  });
  ctx.globalAlpha = 1;
  lotus(ctx, 800, 560, 420, GOLD, 0.07);
  lotus(ctx, 800, 560, 300, MAROON, 0.05);

  // frame
  ctx.lineWidth = 3; ctx.strokeStyle = GOLD; ctx.strokeRect(46, 46, W - 92, H - 92);
  ctx.lineWidth = 1.5; ctx.strokeStyle = MAROON; ctx.strokeRect(60, 60, W - 120, H - 120);
  [[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]].forEach(([x, y], i) => {
    ctx.fillStyle = [MAROON, GOLD, TEAL, SAFFRON][i]; ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
  });

  // header: footprints + name
  if (markImg) ctx.drawImage(markImg, 766, 70, 68, 103);
  ctx.font = `700 64px ${FONT.en.serif}`; ctx.textAlign = 'left';
  const wH = ctx.measureText('Hope ').width, wL = ctx.measureText('Lanka').width, x0 = 800 - (wH + wL) / 2;
  ctx.fillStyle = '#3A6577'; ctx.fillText('Hope ', x0, 255); ctx.fillStyle = MAROON; ctx.fillText('Lanka', x0 + wH, 255);
  ctx.textAlign = 'center';
  ctx.fillStyle = MAROON; ctx.font = `600 22px ${f.sans}`; ctx.fillText(t.cardKicker, 800, 300);

  // thanks + name
  ctx.fillStyle = MUTED; ctx.font = `500 26px ${f.sans}`; ctx.fillText(t.cardPresented, 800, 372);
  ctx.fillStyle = MAROON; fitText(ctx, donorName || '—', 1100, 80, f.serif, 700, 40);
  ctx.fillText(donorName || '—', 800, 468);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(560, 494); ctx.lineTo(1040, 494); ctx.stroke();
  ctx.fillStyle = MUTED; ctx.font = `500 24px ${f.sans}`;
  const from = donorDistrict ? t.cardFrom.replace('{district}', districtName(donorDistrict, lang)) : '';
  if (from) ctx.fillText(from, 800, 530);

  ctx.fillStyle = INK; ctx.font = `500 28px ${f.sans}`;
  const forLines = wrap(ctx, t.cardFor.replace('{district}', districtName(district, lang)), 1150);
  forLines.forEach((l, i) => ctx.fillText(l, 800, 590 + i * 38));

  // the help they pledged
  const bx = 250, bw = 1100, by = 650 + (forLines.length - 1) * 38;
  const helpLines = (() => { ctx.font = `700 31px ${f.serif}`; return wrap(ctx, title, bw - 80).slice(0, 2); })();
  const neededLines = (() => { ctx.font = `500 24px ${f.sans}`; return wrap(ctx, needed, bw - 80).slice(0, 2); })();
  const noteLines = note ? (() => { ctx.font = `500 22px ${f.sans}`; return wrap(ctx, `“${note}”`, bw - 80).slice(0, 2); })() : [];
  const bh = 62 + helpLines.length * 40 + neededLines.length * 32 + (noteLines.length ? noteLines.length * 30 + 10 : 0);
  ctx.fillStyle = 'rgba(124,29,46,0.06)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 22); ctx.fill();
  ctx.strokeStyle = 'rgba(124,29,46,0.28)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = TEAL; ctx.font = `700 19px ${f.sans}`; ctx.fillText(`${t.cardHelp}  ·  ${caseCode}`, 800, by + 36);
  let y = by + 36 + 14;
  ctx.fillStyle = MAROON; ctx.font = `700 31px ${f.serif}`; helpLines.forEach((l) => { y += 40; ctx.fillText(l, 800, y); });
  ctx.fillStyle = INK; ctx.font = `500 24px ${f.sans}`; neededLines.forEach((l) => { y += 32; ctx.fillText(l, 800, y); });
  ctx.fillStyle = MUTED; ctx.font = `500 22px ${f.sans}`; noteLines.forEach((l, i) => { y += i === 0 ? 40 : 30; ctx.fillText(l, 800, y); });

  // footer
  ctx.textAlign = 'left'; ctx.fillStyle = INK; ctx.font = `600 20px ${f.sans}`;
  ctx.fillText(`${t.cardDate}: ${date}`, 120, 868);
  ctx.fillStyle = MUTED; ctx.font = `500 18px ${f.sans}`; ctx.fillText(`${t.cardNo}: ${certNo}`, 120, 898);
  ctx.textAlign = 'right'; ctx.fillStyle = MAROON; ctx.font = `700 24px ${f.serif}`; ctx.fillText(t.cardSign, W - 120, 868);
  ctx.fillStyle = MUTED; ctx.font = `500 18px ${f.sans}`; ctx.fillText(t.cardSignSub, W - 120, 898);
  ctx.textAlign = 'center'; ctx.fillStyle = TEAL; ctx.font = `600 20px ${f.sans}`; ctx.fillText(t.cardMotto, 800, 940);

  return c;
}

export const certNumber = (id) => `HL-C-${String(id).padStart(5, '0')}`;
export const cardDate = (iso, lang) => {
  const d = iso ? new Date(String(iso).replace(' ', 'T') + 'Z') : new Date();
  return d.toLocaleDateString(lang === 'si' ? 'si-LK' : lang === 'ta' ? 'ta-LK' : 'en-LK', { year: 'numeric', month: 'long', day: 'numeric' });
};
export const safeName = (s) => String(s || 'donor').replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'donor';
