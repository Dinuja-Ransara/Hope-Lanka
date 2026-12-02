// Translation helper. Uses Google Cloud Translation if GOOGLE_TRANSLATE_API_KEY is set,
// otherwise falls back to the free MyMemory service (limited daily quota).
// Admins can always review and edit every translation before publishing.
const LANGS = ['en', 'si', 'ta'];

function chunk(text, max = 450) {
  const parts = text.split(/(?<=[.!?।])\s+/);
  const out = [];
  let cur = '';
  for (const p of parts) {
    if ((cur + ' ' + p).trim().length > max && cur) { out.push(cur.trim()); cur = p; }
    else cur = (cur + ' ' + p).trim();
  }
  if (cur) out.push(cur.trim());
  return out.flatMap((c) => (c.length > max ? c.match(new RegExp(`.{1,${max}}`, 'g')) : [c]));
}

async function viaGoogle(text, from, to) {
  const res = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_TRANSLATE_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ q: text, source: from, target: to, format: 'text' }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`google ${res.status}`);
  const j = await res.json();
  return j.data.translations[0].translatedText;
}

async function viaMyMemory(text, from, to) {
  const out = [];
  for (const part of chunk(text)) {
    const u = new URL('https://api.mymemory.translated.net/get');
    u.searchParams.set('q', part);
    u.searchParams.set('langpair', `${from}|${to}`);
    if (process.env.MYMEMORY_EMAIL) u.searchParams.set('de', process.env.MYMEMORY_EMAIL);
    const res = await fetch(u, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`mymemory ${res.status}`);
    const j = await res.json();
    if (j.responseStatus !== 200 || !j.responseData?.translatedText) throw new Error('mymemory failed');
    out.push(j.responseData.translatedText);
  }
  return out.join(' ');
}

export async function translateText(text, from, to) {
  if (!text || !text.trim() || from === to) return text || '';
  return process.env.GOOGLE_TRANSLATE_API_KEY ? viaGoogle(text, from, to) : viaMyMemory(text, from, to);
}

/** fields: { title, summary, needed } in `from` language -> { en:{...}, si:{...}, ta:{...}, failed:[langs] } */
export async function translateFields(fields, from) {
  const result = { [from]: { ...fields }, failed: [] };
  for (const to of LANGS.filter((l) => l !== from)) {
    try {
      const entries = await Promise.all(Object.entries(fields).map(async ([k, v]) => [k, await translateText(v, from, to)]));
      result[to] = Object.fromEntries(entries);
    } catch (e) {
      result[to] = { title: '', summary: '', needed: '' };
      result.failed.push(to);
    }
  }
  return result;
}
export { LANGS };
