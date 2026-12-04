import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { api } from '../shared/api.js';
import { STRINGS, LANGS, DISTRICT_KEYS, CATEGORY_KEYS, CATEGORIES, districtName } from './i18n.js';
import { drawCard, certNumber, cardDate, safeName } from './card.js';
import * as I from '../shared/icons.jsx';

const reduceMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ---------- rotating hero headline ---------- */
// [dark part, accent part, number of accent words shown in gold]
const EXTRA_LINES = [
  { en: ['A\u00A0Little Help Today.', 'A\u00A0Brighter Tomorrow.', 1], si: ['අද කුඩා උපකාරයක්.', 'හෙට දීප්තිමත් දවසක්.', 2], ta: ['இன்று சிறு உதவி.', 'நாளை ஒளிமயமான வாழ்வு.', 2] },
];
const HERO_COUNT = 1 + EXTRA_LINES.length;
const heroLine = (i, l) => (i === 0 ? [STRINGS[l].heroTitle1, STRINGS[l].heroTitle2, 1] : EXTRA_LINES[i - 1][l]);
const HERO_COMBOS = ['en', 'si', 'ta'].flatMap((l) => Array.from({ length: HERO_COUNT }, (_, i) => ({ l, i })));

/* ---------- small pieces ---------- */
function CountUp({ to }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduceMotion || to === 0) { setN(to); return undefined; }
    let raf; const t0 = performance.now() + 1300;
    const tick = (t) => { const p = Math.min(Math.max((t - t0) / 1200, 0), 1); setN(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{n}</>;
}

function Words({ text, start = 0, className = '' }) {
  const words = text.split(' ');
  return words.map((w, i) => (
    <span key={i}>
      <span className="m"><span className={`w ${className}`} style={{ '--i': start + i }}>{w}</span></span>{i < words.length - 1 ? ' ' : ''}
    </span>
  ));
}

function ScrollWords({ text, id, style }) {
  const ref = useRef(null);
  const [go, setGo] = useState(!!reduceMotion);
  useEffect(() => {
    if (go || !ref.current) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [go]);
  return <h3 ref={ref} id={id} style={style} className={`sw ${go ? 'go' : ''}`}><Words key={text} text={text} /></h3>;
}

// Shows one language and reserves the height of the tallest, so labels never change the layout.
function Tri({ k, lang }) {
  return (
    <span className="trip">
      {['en', 'si', 'ta'].map((l) => (
        <span key={l} lang={l} className={`tri tri-${l} ${l === lang ? '' : 'off'}`} aria-hidden={l === lang ? undefined : 'true'}>{STRINGS[l][k]}</span>
      ))}
    </span>
  );
}

function Modal({ children, onClose, wide, label }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', k);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="back" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className={`modal ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-label={label}>
        <button className="x" onClick={onClose} aria-label="Close"><I.X size={20} /></button>
        {children}
      </div>
    </div>
  );
}

const SPARKS = [[208, 46], [634, 78], [122, 350], [236, 424], [412, 413], [671, 470], [520, 210]];

function HeroArt() {
  return (
    <div className="art">
      <img src="/hero.webp" alt="" width="736" height="618" fetchPriority="high" />
      <svg viewBox="0 0 736 618" aria-hidden="true">
        {SPARKS.map(([x, y], i) => (
          <path key={i} className="twinkle" style={{ animationDelay: `${i * 0.45}s` }} fill="#D9A21F"
            d={`M${x} ${y - 11} Q${x + 1.5} ${y - 1.5} ${x + 11} ${y} Q${x + 1.5} ${y + 1.5} ${x} ${y + 11} Q${x - 1.5} ${y + 1.5} ${x - 11} ${y} Q${x - 1.5} ${y - 1.5} ${x} ${y - 11}z`} />
        ))}
      </svg>
    </div>
  );
}

/* ---------- case card ---------- */
function CaseCard({ c, lang, t, onHelp }) {
  const Icon = I.CATEGORY_ICON[c.category] || I.Lotus;
  const urgLabel = { critical: t.critical, high: t.high, moderate: t.moderate }[c.urgency];
  return (
    <article className="pc" data-u={c.urgency} data-cat={c.category}>
      <div className="pc-top">
        <span className="pc-ic"><Icon size={30} /></span>
        <span className="pc-cat">{CATEGORIES[c.category]?.[lang]}</span>
        <span className="pc-urg"><I.Lantern size={16} />{urgLabel}</span>
      </div>
      <div className="pc-body">
        <h4>{c.title[lang]}</h4>
        <p>{c.summary[lang]}</p>
        {c.needed[lang] && <div className="pc-need"><small>{t.neededSupport}</small>{c.needed[lang]}</div>}
      </div>
      <div className="pc-foot">
        <span className="where"><I.Pin size={18} />{districtName(c.district, lang)} · {c.code}</span>
        {c.status === 'open' && <button className="btn" onClick={() => onHelp(c)}><I.HandHeart size={20} />{t.helpThisCase}</button>}
        {c.status === 'claimed' && <span className="status claimed">{t.claimedStatus}</span>}
        {c.status === 'fulfilled' && <span className="status fulfilled">{t.fulfilledStatus}</span>}
      </div>
      <div className="privacy"><I.Shield size={15} />{t.privacyBadge}</div>
    </article>
  );
}

/* ---------- modals ---------- */
function SignIn({ t, lang, onDone, onClose }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', district: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { onDone(await api('/api/donor/session', { method: 'POST', body: { ...f, lang } })); } catch (x) { setErr(x.message); setBusy(false); }
  };
  return (
    <Modal onClose={onClose} label={t.signInTitle}>
      <h3>{t.signInTitle}</h3><p className="sub">{t.signInDesc}</p>
      <form onSubmit={submit}>
        <label htmlFor="n">{t.fullName}</label><input id="n" value={f.name} onChange={set('name')} required autoComplete="name" maxLength={80} />
        <div className="row2">
          <div><label htmlFor="p">{t.phone}</label><input id="p" value={f.phone} onChange={set('phone')} required inputMode="tel" autoComplete="tel" maxLength={20} /></div>
          <div><label htmlFor="d">{t.district}</label>
            <select id="d" value={f.district} onChange={set('district')}><option value="">—</option>{DISTRICT_KEYS.map((d) => <option key={d} value={d}>{districtName(d, lang)}</option>)}</select></div>
        </div>
        <label htmlFor="e">{t.optionalEmail}</label><input id="e" type="email" value={f.email} onChange={set('email')} autoComplete="email" maxLength={120} />
        {err && <div className="err" role="alert">{err}</div>}
        <div className="actions"><button className="btn" disabled={busy}>{busy ? t.wait : t.continueAsDonor}</button></div>
      </form>
    </Modal>
  );
}

function Pledge({ t, lang, c, onDone, onClose }) {
  const [note, setNote] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true); setErr('');
    try { onDone(await api('/api/donor/pledge', { method: 'POST', body: { caseId: c.id, note } })); } catch (x) { setErr(x.message); setBusy(false); }
  };
  return (
    <Modal onClose={onClose} label={t.claimModalTitle}>
      <h3>{t.claimModalTitle}</h3>
      <div className="quote"><b>{c.title[lang]}</b><span>{c.needed[lang]} · {districtName(c.district, lang)}</span></div>
      <p className="sub" style={{ marginTop: 14 }}>{t.claimPrivacyNote}</p>
      <label htmlFor="note">{t.pledgeMessageLabel}</label>
      <textarea id="note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.pledgeMessagePlaceholder} maxLength={600} />
      {err && <div className="err" role="alert">{err}</div>}
      <div className="actions"><button className="btn alt" onClick={go} disabled={busy}><I.HandHeart size={20} />{busy ? t.wait : t.confirmPledge}</button><button className="btn ghost" onClick={onClose}>{t.cancel}</button></div>
    </Modal>
  );
}

const PETALS = Array.from({ length: 22 }, (_, i) => ({ left: `${(i * 4.7 + 3) % 100}%`, d: `${5 + (i % 5)}s`, dl: `${(i % 7) * 0.5}s`, x: `${(i % 2 ? 1 : -1) * (20 + (i % 4) * 14)}px`, c: ['#7C1D2E', '#D9A21F', '#0F6E6A', '#D9731A'][i % 4] }));

function Thanks({ t, lang: uiLang, p, celebrate, onClose }) {
  const [lang, setLang] = useState(uiLang);
  const [url, setUrl] = useState('');
  useEffect(() => {
    let live = true;
    drawCard({ lang, donorName: p.donorName, donorDistrict: p.donorDistrict, caseCode: p.code, district: p.district,
      title: p.caseTitle[lang] || p.caseTitle.en, needed: p.needed[lang] || p.needed.en, note: p.note,
      date: cardDate(p.createdAt, lang), certNo: certNumber(p.id) }).then((c) => live && setUrl(c.toDataURL('image/png')));
    return () => { live = false; };
  }, [lang, p]);
  const tt = STRINGS[lang];
  return (
    <Modal onClose={onClose} wide label={tt.thankYouTitle}>
      {celebrate && !reduceMotion && <div className="petals" aria-hidden="true">{PETALS.map((x, i) => <i key={i} style={{ left: x.left, '--d': x.d, '--dl': x.dl, '--x': x.x, '--c': x.c }} />)}</div>}
      <div className="thanks">
        <h3>{tt.thanksPersonal}, {p.donorName}.<br />{tt.thankYouTitle}</h3>
        <p className="sub">{tt.thankYouSubtitle}</p>
        <div className="langs" style={{ justifyContent: 'center' }}>{LANGS.map((l) => <button key={l.code} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>{l.short}</button>)}</div>
        {url ? <img className="card-prev" src={url} alt={tt.cardReady} /> : <div className="card-prev" />}
        <div className="actions" style={{ justifyContent: 'center' }}>
          <a className="btn" href={url || undefined} download={`Hope-Lanka-ThankYou-${safeName(p.donorName)}-${p.code}-${lang}.png`} aria-disabled={!url}><I.Download size={20} />{tt.downloadCard}</a>
          <button className="btn ghost" onClick={onClose}>{tt.close}</button>
        </div>
      </div>
    </Modal>
  );
}

function Mine({ t, lang, onClose, onCard }) {
  const [rows, setRows] = useState(null);
  useEffect(() => { api('/api/donor/pledges').then(setRows).catch(() => setRows([])); }, []);
  return (
    <Modal onClose={onClose} label={t.myPledgesTitle}>
      <h3>{t.myPledgesTitle}</h3>
      {rows === null ? <p className="sub">{t.wait}</p> : rows.length === 0 ? <p className="sub">{t.noPledges}</p> : (
        <div className="pl">{rows.map((p) => (
          <div className="plrow" key={p.id}>
            <div><b>{p.caseTitle[lang] || p.caseTitle.en}</b><small>{p.code} · {districtName(p.district, lang)} · {t['p_' + p.status]}</small></div>
            <button className="btn ghost" onClick={() => onCard(p)}><I.Scroll size={18} />{t.viewCard}</button>
          </div>))}</div>)}
    </Modal>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [lang, setLangState] = useState(() => localStorage.getItem('hl_lang') || '');
  const [donor, setDonor] = useState(null);
  const [cases, setCases] = useState(null);
  const [stats, setStats] = useState({ stories: 0, families: 0, districts: 0 });
  const [q, setQ] = useState(''); const [dist, setDist] = useState(''); const [cat, setCat] = useState(''); const [urg, setUrg] = useState('');
  const [modal, setModal] = useState(null); // {type, ...}
  const [toast, setToast] = useState('');
  const pending = useRef(null);
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  useEffect(() => {
    if (reduceMotion || heroPaused || HERO_COUNT < 2) return undefined;
    const id = setTimeout(() => setHeroIdx((i) => (i + 1) % HERO_COUNT), 6500);
    return () => clearTimeout(id);
  }, [heroIdx, heroPaused]);

  const t = STRINGS[lang || 'en'];
  useEffect(() => { document.documentElement.lang = lang || 'en'; }, [lang]);
  const setLang = (l) => { localStorage.setItem('hl_lang', l); setLangState(l); };

  const load = useCallback(() => {
    api('/api/public/cases').then(setCases).catch(() => setCases([]));
    api('/api/public/stats').then(setStats).catch(() => {});
  }, []);
  useEffect(() => { load(); api('/api/donor/me').then(setDonor).catch(() => {}); }, [load]);
  useEffect(() => { if (toast) { const id = setTimeout(() => setToast(''), 3500); return () => clearTimeout(id); } return undefined; }, [toast]);

  const filtered = useMemo(() => (cases || []).filter((c) => {
    if (dist && c.district !== dist) return false;
    if (cat && c.category !== cat) return false;
    if (urg && c.urgency !== urg) return false;
    if (q.trim()) {
      const s = q.toLowerCase();
      if (![c.title[lang], c.summary[lang], c.needed[lang], c.code, districtName(c.district, lang)].some((x) => (x || '').toLowerCase().includes(s))) return false;
    }
    return true;
  }), [cases, q, dist, cat, urg, lang]);

  const help = (c) => { if (!donor) { pending.current = c; setModal({ type: 'signin' }); } else setModal({ type: 'pledge', c }); };
  const signedIn = (d) => { setDonor(d); const c = pending.current; pending.current = null; setModal(c ? { type: 'pledge', c } : null); };
  const pledged = (p) => { setModal({ type: 'thanks', p, celebrate: true }); load(); };
  const logout = async () => { await api('/api/donor/logout', { method: 'POST' }).catch(() => {}); setDonor(null); };

  const title2 = t.heroTitle2.split(' ');
  const n1 = t.heroTitle1.split(' ').length;

  return (
    <>
      <div className="flagbar live" />
      <header className="top">
          <div className="brand">
            <img className="brand-mark" src="/logo-mark.png" alt="" width="44" height="66" />
            <div><h1><span className="hn1">Hope</span> <span className="hn2">Lanka</span></h1><p>{t.tagline}</p></div>
          </div>
          <div className="top-r">
            <nav className="langs" aria-label="Language">{LANGS.map((l) => <button key={l.code} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>{l.short}</button>)}</nav>
            {donor ? (
              <button className="pill" onClick={() => setModal({ type: 'mine' })}><I.Lotus size={22} /><span>{donor.name.split(' ')[0]}</span></button>
            ) : (
              <button className="pill" onClick={() => setModal({ type: 'signin' })}><I.Users size={22} /><span>{t.signInShort}</span></button>
            )}
          </div>
      </header>
      <div className="wrap">
        <main>
          <div className="hero">
            <div>
              <div onMouseEnter={() => setHeroPaused(true)} onMouseLeave={() => setHeroPaused(false)} onFocus={() => setHeroPaused(true)} onBlur={() => setHeroPaused(false)}>
                <h2 className="hero-h" aria-label={heroLine(heroIdx, lang || 'en').slice(0, 2).join(' ')}>
                  {HERO_COMBOS.map(({ l, i }) => {
                    const [a, b, g] = heroLine(i, l);
                    if (l === (lang || 'en') && i === heroIdx) {
                      const words = b.split(' ');
                      return (
                        <span key={`${l}-${i}`} lang={l} className={`hh hh-${l}`} aria-hidden="true">
                          <Words text={a} />{' '}
                          <Words text={words.slice(0, g).join(' ')} start={a.split(' ').length} className="g-gold" />{' '}
                          <Words text={words.slice(g).join(' ')} start={a.split(' ').length + g} className="g-maroon" />
                        </span>
                      );
                    }
                    return <span key={`${l}-${i}`} lang={l} className={`hh hh-${l} off`} aria-hidden="true">{a} {b}</span>;
                  })}
                </h2>
                <div className="hero-dots" role="group" aria-label="Headline">
                  {Array.from({ length: HERO_COUNT }, (_, i) => <button key={i} aria-label={`${i + 1}`} aria-pressed={heroIdx === i} onClick={() => setHeroIdx(i)} />)}
                </div>
              </div>
              <p className="hero-p">
                {['en', 'si', 'ta'].map((l) => (
                  <span key={l} lang={l} className={`hp hp-${l} ${l === (lang || 'en') ? '' : 'off'}`} aria-hidden={l === (lang || 'en') ? undefined : 'true'}>{STRINGS[l].heroSubtitle}</span>
                ))}
              </p>
              <div className="stats">
                <div className="stat"><b><CountUp to={stats.stories} /></b><Tri k="statsCases" lang={lang || 'en'} /></div>
                <div className="stat"><b><CountUp to={stats.families} /></b><Tri k="statsHelped" lang={lang || 'en'} /></div>
                <div className="stat"><b><CountUp to={stats.districts} /></b><Tri k="statsDistricts" lang={lang || 'en'} /></div>
              </div>
            </div>
            <HeroArt />
          </div>

          <section className="eyebrow-free how" id="how" aria-labelledby="howh">
            <ScrollWords id="howh" text={t.howTitle} />
            <div className="steps">
              {[[I.Walk, 'how1t', 'how1'], [I.Shield, 'how2t', 'how2'], [I.Handshake, 'how3t', 'how3']].map(([Ic, a, b], i) => (
                <div className="step" key={i}><div className="dot"><Ic size={30} /></div><h4>{t[a]}</h4><p>{t[b]}</p></div>
              ))}
            </div>
          </section>

          <section className="eyebrow-free" id="stories" aria-labelledby="needs">
            <div className="board-head"><ScrollWords id="needs" style={{ marginBottom: 0 }} text={t.needsTitle} />
              {donor && <button className="btn ghost" onClick={() => setModal({ type: 'mine' })}><I.Scroll size={18} />{t.myPledgesTitle}</button>}</div>
            <div className="filters" style={{ marginTop: 22 }}>
              <div className="field"><I.Search size={20} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchPlaceholder} aria-label={t.searchPlaceholder} /></div>
              <div className="field"><select value={dist} onChange={(e) => setDist(e.target.value)} aria-label={t.filterDistrict}><option value="">{t.allDistricts}</option>{DISTRICT_KEYS.map((d) => <option key={d} value={d}>{districtName(d, lang)}</option>)}</select></div>
              <div className="field"><select value={cat} onChange={(e) => setCat(e.target.value)} aria-label={t.filterCategory}><option value="">{t.allCategories}</option>{CATEGORY_KEYS.map((k) => <option key={k} value={k}>{CATEGORIES[k][lang || 'en']}</option>)}</select></div>
            </div>
            <div className="chips" role="group" aria-label={t.filterUrgency}>
              {[['', t.allUrgencies], ['critical', t.critical], ['high', t.high], ['moderate', t.moderate]].map(([k, label]) => (
                <button key={k} className="chip" aria-pressed={urg === k} onClick={() => setUrg(k)}>{k && <I.Lantern size={17} />}{label}</button>
              ))}
            </div>
            {cases === null ? <p className="empty">{t.wait}</p> : filtered.length === 0 ? <p className="empty">{t.noResults}</p> : (
              <div className="cards">{filtered.map((c) => <CaseCard key={c.id} c={c} lang={lang || 'en'} t={t} onHelp={help} />)}</div>
            )}
          </section>
        </main>
      </div>

      <section className="cta-wrap">
        <div className="wrap"><div className="cta">
          <div><ScrollWords text={t.ctaTitle} /><p>{t.ctaSub}</p></div>
          <a className="btn gold" href="#stories"><I.HandHeart size={20} />{t.exploreNeeds}</a>
        </div></div>
      </section>
      <footer className="foot4">
        <div className="wrap">
          <div className="f4-grid">
            <div className="f4-about">
              <img src="/logo.png" alt="Hope Lanka" />
              <p>{t.footerMission}</p>
            </div>
            <nav className="f4-col" aria-label={t.footExplore}>
              <h6>{t.footExplore}</h6>
              <a href="#how">{t.footHow}</a>
              <a href="#stories">{t.footStories}</a>
              {donor
                ? <button onClick={() => setModal({ type: 'mine' })}>{t.myPledgesTitle}</button>
                : <button onClick={() => setModal({ type: 'signin' })}>{t.signIn}</button>}
              {donor && <button onClick={logout}>{t.signOut}</button>}
            </nav>
            <div className="f4-col">
              <h6>{t.footTrust}</h6>
              <ul>{[t.footTrust1, t.footTrust2, t.footTrust3].map((x, i) => <li key={x}><span className="f4-ic" style={{ '--d': `${i * 0.6}s` }}><I.Shield size={20} /></span><span>{x}</span></li>)}</ul>
            </div>
            <div className="f4-col">
              <h6>{t.footLang}</h6>
              <div className="f4-langs" role="group" aria-label={t.footLang}>{LANGS.map((l) => <button key={l.code} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>{l.short}</button>)}</div>
            </div>
          </div>
          <div className="f4-bar">
            <span>© {new Date().getFullYear()} Hope Lanka. {t.footRights}</span>
            <span>{t.cardMotto}</span>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{t.footBack}<I.ArrowUp size={16} /></button>
          </div>
        </div>
      </footer>

      {!lang && (
        <div className="gate" role="dialog" aria-modal="true" aria-label="Language">
          <div className="gate-in">
            <img className="gate-logo" src="/logo.png" alt="Hope Lanka" />
            <p>{STRINGS.en.pickLangTitle} · {STRINGS.si.pickLangTitle} · {STRINGS.ta.pickLangTitle}</p>
            <div className="tiles">{LANGS.map((l, i) => (
              <button key={l.code} className="tile" style={{ '--i': i }} onClick={() => setLang(l.code)}><b>{l.label}</b><span>{l.greeting}</span></button>
            ))}</div>
          </div>
        </div>
      )}

      {modal?.type === 'signin' && <SignIn t={t} lang={lang || 'en'} onDone={signedIn} onClose={() => { pending.current = null; setModal(null); }} />}
      {modal?.type === 'pledge' && <Pledge t={t} lang={lang || 'en'} c={modal.c} onDone={pledged} onClose={() => setModal(null)} />}
      {modal?.type === 'thanks' && <Thanks t={t} lang={lang || 'en'} p={modal.p} celebrate={modal.celebrate} onClose={() => setModal(null)} />}
      {modal?.type === 'mine' && <Mine t={t} lang={lang || 'en'} onClose={() => setModal(null)} onCard={(p) => setModal({ type: 'thanks', p })} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
