/* What you save. Kept on this device first so the list works with no signal in the
   store, then copied to the artifact's database so your phone and laptop match.
   Documents: "prefs" and one "w-<start date>" per week, private to each person. */
const Store = (() => {
  const LS = 'three-square-v1';
  const S = { prefs: null, weeks: {}, draft: null, dirty: {} };
  try { Object.assign(S, JSON.parse(localStorage.getItem(LS) || '{}')); } catch { }
  const hadLocal = !!(S.prefs || S.draft || Object.keys(S.weeks).length);
  const keep = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch { } };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v);
  const merge = (a, b) => { const o = { ...a }; for (const k in b) o[k] = obj(b[k]) ? merge(obj(a?.[k]) ? a[k] : {}, b[k]) : b[k]; return o; };

  let col = null, live = false, onchange = () => { }, chain = Promise.resolve(), pending = 0, settled = false, last = null;
  const waiting = {};
  const remote = {};
  const local = key => key === 'prefs' ? S.prefs : S.weeks[key.slice(2)];

  const prefs = () => merge(Logic.DEFAULTS, S.prefs || {});

  const send = (key, patch) => {
    S.dirty[key] = 1; keep();
    if (!live) return;
    pending++; waiting[key] = (waiting[key] || 0) + 1;
    chain = chain.then(async () => {
      const doc = col.doc(key), whole = () => JSON.parse(JSON.stringify(local(key)));
      const go = () => remote[key] && patch ? doc.update(patch) : doc.set(whole());
      try { await go().catch(async e => { if (e?.code === 'invalid_argument') return doc.set(whole()); await new Promise(r => setTimeout(r, 900 + Math.random() * 900)); return doc.set(whole()); }); remote[key] = 1; if (waiting[key] === 1) { delete S.dirty[key]; keep(); } }
      catch { /* stays marked dirty, sent again when back online */ }
      finally { pending--; waiting[key]--; if (!pending && last) adopt(last); }
    });
  };
  const flush = () => { for (const k of Object.keys(S.dirty)) if (local(k)) send(k); };
  addEventListener('online', flush);

  const savePrefs = patch => { S.prefs = merge(S.prefs || {}, patch); send('prefs', patch); };
  /* a drafted week becomes a saved one the first time you change anything in it */
  const saveWeek = (wk, patch = null) => {
    const k = wk.start;
    if (!S.weeks[k]) { S.weeks[k] = merge(wk, patch || {}); if (S.draft?.start === k) S.draft = null; send('w-' + k); }
    else if (patch) { S.weeks[k] = merge(S.weeks[k], patch); send('w-' + k, patch); }
    return S.weeks[k];
  };
  const setWeek = wk => { S.weeks[wk.start] = wk; if (S.draft?.start === wk.start) S.draft = null; send('w-' + wk.start); };
  const setDraft = wk => { S.draft = wk; keep(); };

  const adopt = snap => {
    if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
    last = pending ? snap : null; if (pending) return;
    let changed = !settled; const seen = {};
    for (const d of snap.docs) {
      const body = JSON.parse(JSON.stringify(d.data())); seen[d.id] = remote[d.id] = 1;
      if (S.dirty[d.id]) continue;
      if (d.id === 'prefs') { if (JSON.stringify(S.prefs) !== JSON.stringify(body)) { S.prefs = body; changed = true; } }
      else if (d.id.startsWith('w-') && body.days) { if (JSON.stringify(S.weeks[body.start]) !== JSON.stringify(body)) { S.weeks[body.start] = body; changed = true; } }
    }
    for (const k of Object.keys(S.weeks)) if (!seen['w-' + k] && !S.dirty['w-' + k]) S.dirty['w-' + k] = 1;
    settled = true; keep(); flush();
    if (changed) onchange();
  };

  const connect = async cb => {
    onchange = cb;
    if (!window.claude?.use) return cb();
    if (hadLocal) cb(); else setTimeout(() => { if (!settled) cb(); }, 4500);
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      const id = db && user && await user.id();
      if (!id) { settled = true; return cb(); }
      col = db.collection('data/users/' + id); live = true;
      col.onSnapshot(adopt, () => { live = false; });
    } catch { settled = true; cb(); }
  };
  return { S, prefs, savePrefs, saveWeek, setWeek, setDraft, connect, merge, get synced() { return live && settled; } };
})();
