import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { api } from '../shared/api.js';
import * as I from '../shared/icons.jsx';
import { DISTRICT_KEYS, CATEGORIES, CATEGORY_KEYS } from '../site/i18n.js';

const LN = { en: 'English', si: 'සිංහල', ta: 'தமிழ்' };
const URG = ['critical', 'high', 'moderate'];
const fmt = (s) => (s ? new Date(String(s).replace(' ', 'T') + 'Z').toLocaleString('en-LK', { dateStyle: 'medium', timeStyle: 'short' }) : '—');
const wa = (phone) => { const d = String(phone || '').replace(/\D/g, ''); return `https://wa.me/${d.startsWith('0') ? '94' + d.slice(1) : d}`; };
const Chip = ({ s, label }) => <span className={`chip s-${s}`}>{label || s}</span>;

function Modal({ children, onClose }) {
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [onClose]);
  return <div className="back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><div className="modal" role="dialog" aria-modal="true">{children}</div></div>;
}

/* ---------------- login ---------------- */
function Login({ onIn }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const go = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { onIn(await api('/api/staff/login', { method: 'POST', body: { email, password } })); } catch (x) { setErr(x.message); setBusy(false); }
  };
  return (
    <div className="login">
      <form onSubmit={go}>
        <img src="/logo-mark.png" alt="" width="46" height="69" />
        <h1>Hope Lanka Control Panel</h1>
        <p>Authorised coordinators only.</p>
        <label htmlFor="e">Email</label><input id="e" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label htmlFor="p">Password</label><input id="p" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <div className="err" role="alert">{err}</div>}
        <button className="btn pri" style={{ width: '100%', justifyContent: 'center', marginTop: 20 }} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}

/* ---------------- overview ---------------- */
function Overview({ go }) {
  const [d, setD] = useState(null);
  useEffect(() => { api('/api/staff/dashboard').then(setD); }, []);
  if (!d) return <p className="muted">Loading…</p>;
  const max = Math.max(1, ...d.byDistrict.map((x) => x.n));
  return (
    <>
      <div className="grid4">
        <div className="kpi b"><b>{d.pledges.pending}</b><span>New pledges to review</span></div>
        <div className="kpi c"><b>{d.pledges.inProgress}</b><span>Pledges in progress</span></div>
        <div className="kpi a"><b>{d.cases.open}</b><span>Stories still open</span></div>
        <div className="kpi a"><b>{d.pledges.completed}</b><span>Help delivered</span></div>
        <div className="kpi"><b>{d.cases.drafts}</b><span>Drafts (not published)</span></div>
        <div className="kpi"><b>{d.donors}</b><span>Donors registered</span></div>
      </div>
      <div className="two">
        <div className="panel"><h3>Stories by district</h3>
          {d.byDistrict.length === 0 ? <p className="muted">No stories yet.</p> : <div className="bars">{d.byDistrict.map((x) => <div key={x.district}><span>{x.district}</span><i style={{ width: `${(x.n / max) * 100}%` }} /><b>{x.n}</b></div>)}</div>}
          <div className="row" style={{ marginTop: 14 }}><button className="btn pri" onClick={() => go('cases', { newCase: true })}><I.Plus size={18} />New case</button><button className="btn" onClick={() => go('pledges')}>Review pledges</button></div>
        </div>
        <div className="panel"><h3>Recent activity</h3>
          {d.recentActivity.map((a) => <div className="list-item" key={a.id}><div><b>{a.action.replace(/_/g, ' ')}</b><div className="small muted">{a.admin_email} {a.detail && `· ${a.detail}`} · {fmt(a.created_at)}</div></div></div>)}
        </div>
      </div>
    </>
  );
}

/* ---------------- notifications ---------------- */
function Notifications({ refresh, go }) {
  const [d, setD] = useState(null);
  const load = useCallback(() => api('/api/staff/notifications').then(setD), []);
  useEffect(() => { load(); }, [load]);
  const mark = async (body) => { await api('/api/staff/notifications/read', { method: 'POST', body }); load(); refresh(); };
  if (!d) return <p className="muted">Loading…</p>;
  return (
    <div className="panel">
      <div className="row between" style={{ marginBottom: 6 }}><h3 style={{ margin: 0 }}>Donor alerts</h3>{d.unread > 0 && <button className="btn sm" onClick={() => mark({ all: true })}>Mark all read</button>}</div>
      {d.items.length === 0 && <p className="muted">No alerts yet. When a donor steps forward, it appears here.</p>}
      {d.items.map((n) => (
        <div key={n.id} className={`list-item ${n.is_read ? '' : 'unread'}`}>
          <I.Bell size={22} />
          <div style={{ flex: 1 }}><b>{n.title}</b><div>{n.body}</div><div className="small muted">{fmt(n.created_at)}</div></div>
          <div className="row"><button className="btn sm pri" onClick={() => { mark({ id: n.id }); go('pledges'); }}>Open pledges</button>{!n.is_read && <button className="btn sm" onClick={() => mark({ id: n.id })}>Read</button>}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- cases ---------------- */
const EMPTY = { sourceLang: 'en', title: { en: '', si: '', ta: '' }, summary: { en: '', si: '', ta: '' }, needed: { en: '', si: '', ta: '' }, district: 'Kandy', category: 'medical', urgency: 'high',
  published: false, beneficiaryName: '', beneficiaryPhone: '', address: '', fieldNotes: '', dateCollected: new Date().toISOString().slice(0, 10) };

function CaseEditor({ initial, onClose, onSaved, toast }) {
  const [f, setF] = useState(initial ? { ...EMPTY, ...initial } : EMPTY);
  const [tab, setTab] = useState(f.sourceLang);
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [tr, setTr] = useState(false);
  const setTxt = (k, l, v) => setF({ ...f, [k]: { ...f[k], [l]: v } });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const src = f.sourceLang;

  const translate = async () => {
    if (!f.title[src] && !f.summary[src]) { setErr('Write the title and story in the source language first.'); return; }
    setTr(true); setErr('');
    try {
      const r = await api('/api/staff/translate', { method: 'POST', body: { from: src, fields: { title: f.title[src], summary: f.summary[src], needed: f.needed[src] } } });
      const n = { ...f, title: { ...f.title }, summary: { ...f.summary }, needed: { ...f.needed } };
      ['en', 'si', 'ta'].filter((l) => l !== src).forEach((l) => { if (!r.failed.includes(l)) { n.title[l] = r[l].title; n.summary[l] = r[l].summary; n.needed[l] = r[l].needed; } });
      setF(n);
      toast(r.failed.length ? `Could not translate to: ${r.failed.map((l) => LN[l]).join(', ')}. Type those manually.` : 'Translated. Please read each language tab before publishing.', r.failed.length > 0);
    } catch (x) { setErr(x.message); }
    setTr(false);
  };
  const save = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const r = initial?.id ? await api(`/api/staff/cases/${initial.id}`, { method: 'PUT', body: f }) : await api('/api/staff/cases', { method: 'POST', body: f });
      if (r.translationFailed?.length) toast(`Saved, but translation failed for: ${r.translationFailed.map((l) => LN[l]).join(', ')}. Edit the case and type them in.`, true);
      onSaved();
    } catch (x) { setErr(x.message); setBusy(false); }
  };
  return (
    <Modal onClose={onClose}>
      <h3>{initial?.id ? `Edit ${initial.code}` : 'New case'}</h3>
      <form onSubmit={save}>
        <div className="g3">
          <div><label>Written in</label><select value={f.sourceLang} onChange={(e) => { setF({ ...f, sourceLang: e.target.value }); setTab(e.target.value); }}>{Object.entries(LN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <div><label>District</label><select value={f.district} onChange={set('district')}>{DISTRICT_KEYS.map((d) => <option key={d}>{d}</option>)}</select></div>
          <div><label>Category</label><select value={f.category} onChange={set('category')}>{CATEGORY_KEYS.map((k) => <option key={k} value={k}>{CATEGORIES[k].en}</option>)}</select></div>
        </div>
        <div className="g3">
          <div><label>Urgency</label><select value={f.urgency} onChange={set('urgency')}>{URG.map((u) => <option key={u}>{u}</option>)}</select></div>
          <div><label>Date collected</label><input type="date" value={f.dateCollected} onChange={set('dateCollected')} /></div>
          <div><label>Website</label><select value={f.published ? '1' : '0'} onChange={(e) => setF({ ...f, published: e.target.value === '1' })}><option value="0">Draft (hidden)</option><option value="1">Published</option></select></div>
        </div>

        <div className="sec"><h4><I.Lotus size={18} />Public story <span className="muted small">(shown on the website — no personal details!)</span></h4>
          <div className="row between" style={{ margin: '10px 0 4px' }}>
            <div className="tabs" style={{ margin: 0 }}>{Object.entries(LN).map(([k, v]) => <button type="button" key={k} className="tab" aria-pressed={tab === k} onClick={() => setTab(k)}>{v}{k === src ? ' ✎' : ''}</button>)}</div>
            <button type="button" className="btn sm" onClick={translate} disabled={tr}><I.Walk size={16} />{tr ? 'Translating…' : `Auto-translate from ${LN[src]}`}</button>
          </div>
          <label>Title ({LN[tab]})</label><input value={f.title[tab]} onChange={(e) => setTxt('title', tab, e.target.value)} maxLength={200} />
          <label>Story ({LN[tab]})</label><textarea rows={4} value={f.summary[tab]} onChange={(e) => setTxt('summary', tab, e.target.value)} maxLength={1500} />
          <label>Support needed ({LN[tab]})</label><input value={f.needed[tab]} onChange={(e) => setTxt('needed', tab, e.target.value)} maxLength={400} />
          <div className="note">Fill the {LN[src]} tab, press auto-translate, then check the other tabs. Anything left empty is translated automatically on save.</div>
        </div>

        <div className="sec"><h4><I.Shield size={18} />Private details <span className="muted small">(only admins see this)</span></h4>
          <div className="g2"><div><label>Beneficiary name</label><input value={f.beneficiaryName} onChange={set('beneficiaryName')} /></div><div><label>Phone</label><input value={f.beneficiaryPhone} onChange={set('beneficiaryPhone')} inputMode="tel" /></div></div>
          <label>Address</label><input value={f.address} onChange={set('address')} />
          <label>Field notes</label><textarea rows={2} value={f.fieldNotes} onChange={set('fieldNotes')} />
        </div>
        {err && <div className="err" role="alert">{err}</div>}
        <div className="row" style={{ marginTop: 20 }}><button className="btn pri" disabled={busy}>{busy ? 'Saving…' : 'Save case'}</button><button type="button" className="btn" onClick={onClose}>Cancel</button></div>
      </form>
    </Modal>
  );
}

function Cases({ toast, start }) {
  const [rows, setRows] = useState(null); const [q, setQ] = useState(''); const [st, setSt] = useState(''); const [edit, setEdit] = useState(start?.newCase ? {} : null);
  const load = useCallback(() => api('/api/staff/cases').then(setRows), []);
  useEffect(() => { load(); }, [load]);
  const list = useMemo(() => (rows || []).filter((c) => (!st || (st === 'draft' ? !c.published : c.published && c.status === st)) &&
    (!q || `${c.code} ${c.title.en} ${c.title.si} ${c.title.ta} ${c.district} ${c.beneficiaryName}`.toLowerCase().includes(q.toLowerCase()))), [rows, q, st]);
  const toggle = async (c) => { await api(`/api/staff/cases/${c.id}/publish`, { method: 'POST', body: { published: !c.published } }); load(); };
  const del = async (c) => {
    if (!confirm(`Delete ${c.code}? This cannot be undone.`)) return;
    try { await api(`/api/staff/cases/${c.id}`, { method: 'DELETE' }); load(); } catch (x) { toast(x.message, true); }
  };
  if (!rows) return <p className="muted">Loading…</p>;
  return (
    <>
      <div className="toolbar">
        <input className="grow" placeholder="Search code, title, district, name…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select style={{ width: 170 }} value={st} onChange={(e) => setSt(e.target.value)}><option value="">All</option><option value="draft">Drafts</option><option value="open">Open</option><option value="claimed">Pledged</option><option value="fulfilled">Fulfilled</option></select>
        <button className="btn pri" onClick={() => setEdit({})}><I.Plus size={18} />New case</button>
      </div>
      <div className="tw"><table>
        <thead><tr><th>Case</th><th>Story (English)</th><th>District</th><th>Urgency</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map((c) => (
            <tr key={c.id}>
              <td><b>{c.code}</b>{c.isDemo && <div className="small muted">demo</div>}</td>
              <td style={{ minWidth: 240 }}>{c.title.en || c.title[c.sourceLang]}<div className="small muted">{c.beneficiaryName && `Private: ${c.beneficiaryName}`}</div></td>
              <td>{c.district}</td><td><span className={`u-${c.urgency}`}>{c.urgency}</span></td>
              <td>{c.published ? <Chip s={c.status} label={c.status === 'claimed' ? 'pledged' : c.status} /> : <Chip s="draft" label="draft" />}</td>
              <td><div className="row"><button className="btn sm" onClick={() => setEdit(c)}>Edit</button><button className="btn sm" onClick={() => toggle(c)}>{c.published ? 'Unpublish' : 'Publish'}</button><button className="btn sm danger" onClick={() => del(c)}>Delete</button></div></td>
            </tr>))}
          {list.length === 0 && <tr><td colSpan="6" className="muted">No cases found.</td></tr>}
        </tbody></table></div>
      {edit && <CaseEditor initial={edit.id ? edit : null} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); load(); }} toast={toast} />}
    </>
  );
}

/* ---------------- pledges ---------------- */
function Pledges({ toast }) {
  const [rows, setRows] = useState(null); const [tab, setTab] = useState('pending'); const [notes, setNotes] = useState({});
  const load = useCallback(() => api('/api/staff/pledges').then(setRows), []);
  useEffect(() => { load(); }, [load]);
  const act = async (p, status) => {
    if (status === 'rejected' && !confirm('Reject this pledge and put the story back on the website?')) return;
    try { await api(`/api/staff/pledges/${p.id}/status`, { method: 'POST', body: { status, adminNote: notes[p.id] ?? p.adminNote } }); toast('Updated.'); load(); } catch (x) { toast(x.message, true); }
  };
  if (!rows) return <p className="muted">Loading…</p>;
  const groups = { pending: ['pending'], progress: ['contacted', 'verified'], completed: ['completed'], rejected: ['rejected'] };
  const list = tab === 'all' ? rows : rows.filter((p) => groups[tab].includes(p.status));
  const cnt = (k) => rows.filter((p) => groups[k].includes(p.status)).length;
  return (
    <>
      <div className="tabs">{[['pending', `New (${cnt('pending')})`], ['progress', `In progress (${cnt('progress')})`], ['completed', 'Delivered'], ['rejected', 'Rejected'], ['all', 'All']].map(([k, l]) => <button key={k} className="tab" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}</div>
      {list.length === 0 && <div className="panel muted">Nothing here.</div>}
      {list.map((p) => (
        <div className="pcard" key={p.id}>
          <div className="row between"><div><b style={{ fontSize: 17 }}>{p.case.code} · {p.case.title}</b><div className="small muted">{p.case.district} · pledged {fmt(p.createdAt)}{p.handledBy && ` · last by ${p.handledBy}`}</div></div><Chip s={p.status} /></div>
          <div className="pcols">
            <div className="box"><h4>DONOR</h4><b>{p.donor.name}</b> <span className="muted small">({p.donor.district || 'n/a'}, prefers {LN[p.donor.lang]})</span>
              <div className="row" style={{ marginTop: 6 }}><a href={`tel:${p.donor.phone}`}>{p.donor.phone}</a>·<a href={wa(p.donor.phone)} target="_blank" rel="noreferrer noopener">WhatsApp</a>{p.donor.email && <>·<a href={`mailto:${p.donor.email}`}>{p.donor.email}</a></>}</div>
              {p.note && <div style={{ marginTop: 8 }}>“{p.note}”</div>}</div>
            <div className="box private"><h4>PERSON IN NEED — PRIVATE</h4><b>{p.case.beneficiaryName || '—'}</b>
              <div className="row" style={{ marginTop: 6 }}>{p.case.beneficiaryPhone ? <a href={`tel:${p.case.beneficiaryPhone}`}>{p.case.beneficiaryPhone}</a> : '—'}</div>
              <div>{p.case.address}</div>{p.case.fieldNotes && <div className="small muted">{p.case.fieldNotes}</div>}</div>
          </div>
          <div><label style={{ marginTop: 0 }}>Admin note</label><input value={notes[p.id] ?? p.adminNote} onChange={(e) => setNotes({ ...notes, [p.id]: e.target.value })} placeholder="e.g. Called donor, will deliver on Saturday" maxLength={800} /></div>
          <div className="row">
            {p.status === 'pending' && <button className="btn pri" onClick={() => act(p, 'contacted')}>Mark donor contacted</button>}
            {['pending', 'contacted'].includes(p.status) && <button className="btn" onClick={() => act(p, 'verified')}>Verify donor</button>}
            {['pending', 'contacted', 'verified'].includes(p.status) && <button className="btn pri" onClick={() => act(p, 'completed')}><I.Check size={18} />Help delivered</button>}
            {['pending', 'contacted', 'verified'].includes(p.status) && <button className="btn danger" onClick={() => act(p, 'rejected')}>Reject & release story</button>}
            {['rejected', 'completed'].includes(p.status) && <button className="btn sm" onClick={() => act(p, 'pending')}>Reopen</button>}
            <button className="btn sm" onClick={() => act(p, p.status)}>Save note</button>
          </div>
        </div>))}
    </>
  );
}

/* ---------------- donors / activity ---------------- */
function Donors() {
  const [rows, setRows] = useState(null); const [q, setQ] = useState('');
  useEffect(() => { api('/api/staff/donors').then(setRows); }, []);
  if (!rows) return <p className="muted">Loading…</p>;
  const list = rows.filter((d) => !q || `${d.name} ${d.phone} ${d.email} ${d.district}`.toLowerCase().includes(q.toLowerCase()));
  return (<><div className="toolbar"><input className="grow" placeholder="Search donors…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
    <div className="tw"><table><thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>District</th><th>Language</th><th>Pledges</th><th>Joined</th></tr></thead>
      <tbody>{list.map((d) => <tr key={d.id}><td><b>{d.name}</b></td><td><a href={`tel:${d.phone}`}>{d.phone}</a></td><td>{d.email || '—'}</td><td>{d.district || '—'}</td><td>{LN[d.lang]}</td><td>{d.pledges} ({d.completed} delivered)</td><td>{fmt(d.createdAt)}</td></tr>)}
        {list.length === 0 && <tr><td colSpan="7" className="muted">No donors yet.</td></tr>}</tbody></table></div></>);
}
function Activity() {
  const [rows, setRows] = useState(null);
  useEffect(() => { api('/api/staff/activity').then(setRows); }, []);
  if (!rows) return <p className="muted">Loading…</p>;
  return <div className="tw"><table><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Detail</th></tr></thead><tbody>{rows.map((a) => <tr key={a.id}><td>{fmt(a.created_at)}</td><td>{a.admin_email}</td><td>{a.action.replace(/_/g, ' ')}</td><td>{a.detail}</td></tr>)}</tbody></table></div>;
}

/* ---------------- admins (super only) ---------------- */
function Admins({ me, toast }) {
  const [rows, setRows] = useState(null); const [f, setF] = useState({ name: '', email: '', password: '' }); const [err, setErr] = useState('');
  const load = useCallback(() => api('/api/staff/admins').then(setRows), []);
  useEffect(() => { load(); }, [load]);
  const add = async (e) => { e.preventDefault(); setErr(''); try { await api('/api/staff/admins', { method: 'POST', body: f }); setF({ name: '', email: '', password: '' }); toast('Admin created. Share the login with them privately.'); load(); } catch (x) { setErr(x.message); } };
  const patch = async (a, body, msg) => { try { await api(`/api/staff/admins/${a.id}`, { method: 'PATCH', body }); toast(msg); load(); } catch (x) { toast(x.message, true); } };
  const del = async (a) => { if (!confirm(`Delete admin ${a.email}?`)) return; try { await api(`/api/staff/admins/${a.id}`, { method: 'DELETE' }); load(); } catch (x) { toast(x.message, true); } };
  const gen = () => { const c = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const a = crypto.getRandomValues(new Uint32Array(14)); setF({ ...f, password: [...a].map((n) => c[n % c.length]).join('') }); };
  if (!rows) return <p className="muted">Loading…</p>;
  return (
    <div className="two">
      <div className="panel"><h3>Admins</h3>
        {rows.map((a) => (
          <div className="list-item" key={a.id}>
            <I.Users size={22} />
            <div style={{ flex: 1 }}><b>{a.name}</b> <Chip s={a.role === 'super' ? 'fulfilled' : a.active ? 'verified' : 'draft'} label={a.role === 'super' ? 'super admin' : a.active ? 'active' : 'disabled'} />
              <div className="small muted">{a.email} · last login {fmt(a.lastLogin)}</div></div>
            {a.role !== 'super' && <div className="row">
              <button className="btn sm" onClick={() => patch(a, { active: !a.active }, a.active ? 'Admin disabled.' : 'Admin enabled.')}>{a.active ? 'Disable' : 'Enable'}</button>
              <button className="btn sm" onClick={() => { const p = prompt('New password for ' + a.email + ' (10+ characters):'); if (p) patch(a, { password: p }, 'Password reset.'); }}>Reset password</button>
              <button className="btn sm danger" onClick={() => del(a)}>Delete</button></div>}
          </div>))}
      </div>
      <div className="panel"><h3>Create admin login</h3>
        <form onSubmit={add}>
          <label style={{ marginTop: 0 }}>Name</label><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
          <label>Gmail / email</label><input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
          <label>Password (10+ characters)</label>
          <div className="row" style={{ flexWrap: 'nowrap' }}><input value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required minLength={10} /><button type="button" className="btn" onClick={gen}>Generate</button></div>
          {err && <div className="err">{err}</div>}
          <button className="btn pri" style={{ marginTop: 16 }}>Create admin</button>
          <div className="note">Send the login and the secret panel URL to the admin privately.</div>
        </form>
      </div>
    </div>
  );
}

/* ---------------- settings ---------------- */
function Settings({ me, toast }) {
  const [f, setF] = useState({ current: '', next: '' }); const [err, setErr] = useState('');
  const pw = async (e) => { e.preventDefault(); setErr(''); try { await api('/api/staff/password', { method: 'POST', body: f }); setF({ current: '', next: '' }); toast('Password changed.'); } catch (x) { setErr(x.message); } };
  const demo = async () => { if (!confirm('Delete all demo cases (and pledges on them)?')) return; const r = await api('/api/staff/demo/remove', { method: 'POST' }); toast(`Removed ${r.removed} demo cases.`); };
  return (
    <div className="two">
      <div className="panel"><h3>Change my password</h3>
        <form onSubmit={pw}><label style={{ marginTop: 0 }}>Current password</label><input type="password" value={f.current} onChange={(e) => setF({ ...f, current: e.target.value })} required autoComplete="current-password" />
          <label>New password (10+ characters)</label><input type="password" value={f.next} onChange={(e) => setF({ ...f, next: e.target.value })} required minLength={10} autoComplete="new-password" />
          {err && <div className="err">{err}</div>}<button className="btn pri" style={{ marginTop: 16 }}>Update password</button></form></div>
      {me.role === 'super' && <div className="panel"><h3>Before going live</h3><p className="muted">If you started with demo cases, remove them here. Real stories you added are not touched.</p><button className="btn danger" onClick={demo}>Remove demo cases</button></div>}
    </div>
  );
}

/* ---------------- shell ---------------- */
const NAV = [['overview', 'Overview', I.Grid], ['notifications', 'Donor alerts', I.Bell], ['pledges', 'Pledges', I.Handshake], ['cases', 'Cases', I.Folder], ['donors', 'Donors', I.Users], ['admins', 'Admins', I.Shield, true], ['activity', 'Activity log', I.Scroll], ['settings', 'Settings', I.Cog]];

export default function Admin() {
  const [me, setMe] = useState(undefined);
  const [page, setPage] = useState('overview'); const [arg, setArg] = useState(null);
  const [menu, setMenu] = useState(false); const [unread, setUnread] = useState(0); const [open, setOpen] = useState(false); const [toastMsg, setToastMsg] = useState(null);
  const last = useRef(0);

  useEffect(() => { api('/api/staff/me').then(setMe).catch(() => setMe(null)); }, []);
  const toast = useCallback((m, warn) => { setToastMsg({ m, warn }); setTimeout(() => setToastMsg(null), 5000); }, []);
  const poll = useCallback(() => api('/api/staff/notifications/count').then((r) => {
    if (r.unread > last.current && last.current !== -1 && document.visibilityState === 'visible' && last.current >= 0 && r.unread > 0 && started.current) toast('🔔 A donor just stepped forward — check Pledges.', true);
    last.current = r.unread; setUnread(r.unread); document.title = r.unread ? `(${r.unread}) Control Panel` : 'Control Panel'; started.current = true;
  }).catch((e) => { if (e.status === 401) setMe(null); }), [toast]);
  const started = useRef(false);
  useEffect(() => { if (!me) return undefined; poll(); const id = setInterval(poll, 15000); return () => clearInterval(id); }, [me, poll]);

  const go = (p, a) => { setPage(p); setArg(a || null); setOpen(false); window.scrollTo(0, 0); };
  const logout = async () => { await api('/api/staff/logout', { method: 'POST' }); setMe(null); };

  if (me === undefined) return null;
  if (!me) return <Login onIn={(m) => { setMe(m); setPage('overview'); }} />;

  const title = NAV.find((n) => n[0] === page)?.[1];
  return (
    <div className="app">
      <div className={`scrim ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`side ${open ? 'open' : ''}`}>
        <div className="logo"><img src="/logo-mark.png" alt="" width="32" height="48" /><div><b>Hope Lanka</b><small>Control panel</small></div></div>
        {NAV.filter((n) => !n[3] || me.role === 'super').map(([k, label, Ic]) => (
          <button key={k} className="nav" aria-current={page === k ? 'page' : undefined} onClick={() => go(k)}><Ic size={22} />{label}{k === 'notifications' && unread > 0 && <span className="count">{unread}</span>}</button>))}
        <div className="sp" />
        <div className="me"><b>{me.name}</b><span>{me.email}</span><div style={{ marginTop: 10 }}><button className="btn sm" onClick={logout}><I.Out size={16} />Sign out</button></div></div>
      </aside>
      <div className="main">
        <div className="bar">
          <button className="iconbtn menu-btn" onClick={() => setOpen(true)} aria-label="Menu"><I.Menu size={22} /></button>
          <h2>{title}</h2>
          <button className="iconbtn" onClick={() => go('notifications')} aria-label="Alerts"><I.Bell size={22} />{unread > 0 && <span className="dotc">{unread}</span>}</button>
          <div className="prof">
            <button className="profbtn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-haspopup="menu">
              <span className="av">{me.name.trim().charAt(0).toUpperCase()}</span>
              <span className="pn"><b>{me.name}</b><small>{me.role === 'super' ? 'Super admin' : 'Admin'}</small></span>
            </button>
            {menu && <div className="pm" role="menu"><div className="pe">{me.email}</div><button role="menuitem" onClick={() => { setMenu(false); go('settings'); }}>Settings</button><button role="menuitem" onClick={logout}>Sign out</button></div>}
          </div>
        </div>
        <div className="content">
          {page === 'overview' && <Overview go={go} />}
          {page === 'notifications' && <Notifications refresh={poll} go={go} />}
          {page === 'pledges' && <Pledges toast={toast} />}
          {page === 'cases' && <Cases toast={toast} start={arg} key={arg ? 'n' : 'c'} />}
          {page === 'donors' && <Donors />}
          {page === 'admins' && me.role === 'super' && <Admins me={me} toast={toast} />}
          {page === 'activity' && <Activity />}
          {page === 'settings' && <Settings me={me} toast={toast} />}
        </div>
      </div>
      {toastMsg && <div className={`toast ${toastMsg.warn ? 'warn' : ''}`} role="status">{toastMsg.m}</div>}
    </div>
  );
}
