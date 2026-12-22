/* Planning and shopping maths. No page code in here, so it can be tested alone.
   A week is { start, days: {0..6: {b, l, d, s}}, eaten, got, own }.
   A slot holds a meal id, '=' (lunch is last night's dinner) or 'out'. */
const Logic = ((MEALS, PRODUCTS) => {
  const DAYS = 7, SLOTS = ['b', 'l', 's', 'd'];
  const MENU = 2; /* raise when the menu changes enough that a drafted week should be planned afresh */
  /* which nights get a real recipe. The others are heat and eat, or one quick pan */
  const COOK = { 1: [2], 2: [0, 4], 3: [0, 2, 4], 4: [0, 1, 3, 5], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
  const BACKUP = ['skewers', 'shumai', 'burrito', 'edamame'];
  const DEFAULTS = { target: 140, hh: 1, cook: 3, gym: [1, 2, 4, 5], avoid: [], hide: {}, order: ['produce', 'meat', 'dairy', 'bread', 'freezer', 'pantry'], out: 18, stock: {} };

  /* dates are local yyyy-mm-dd strings */
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const date = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const add = (s, n) => { const d = date(s); d.setDate(d.getDate() + n); return iso(d); };
  const diff = (a, b) => Math.round((date(b) - date(a)) / 864e5);

  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  const allowed = (m, prefs) => !prefs.hide[m.id] && !m.tags.some(t => prefs.avoid.includes(t));
  const pool = (prefs, f) => Object.values(MEALS).filter(m => f(m) && allowed(m, prefs));

  /* what is really eaten in a slot */
  const at = (wk, i, slot) => {
    const v = wk.days[i]?.[slot];
    if (!v) return null;
    if (v === 'out') return { out: true, i, slot };
    if (v === '=') { const m = MEALS[wk.days[i - 1]?.d]; return m && m.left ? { m, left: true, i, slot } : null; }
    return MEALS[v] ? { m: MEALS[v], i, slot } : null;
  };
  const servings = (wk, i, slot, hh) => hh * (slot === 'd' && wk.days[i + 1]?.l === '=' ? 2 : 1);

  const dayProtein = (wk, i) => SLOTS.reduce((t, s) => { const x = at(wk, i, s); return t + (x?.m ? x.m.pro : 0); }, 0);
  const avgProtein = wk => Math.round([...Array(DAYS)].reduce((t, _, i) => t + dayProtein(wk, i), 0) / DAYS);

  /* total units of every product, and which meals want it */
  const need = (wk, prefs) => {
    const n = {};
    for (let i = 0; i < DAYS; i++) for (const s of SLOTS) {
      const x = at(wk, i, s);
      if (!x || x.out || x.left) continue;
      const k = servings(wk, i, s, prefs.hh);
      for (const [id, q] of Object.entries(x.m.ing)) { (n[id] ??= { units: 0, uses: [] }).units += q * k; n[id].uses.push({ i, slot: s, id: x.m.id }); }
    }
    return n;
  };
  /* running a little short on salad leaves is fine, a second bag is not */
  const slack = id => PRODUCTS[id].unit === 'handful' ? .3 : .08;
  const packs = (id, units) => Math.max(1, Math.ceil(units / PRODUCTS[id].per - slack(id)));

  /* shopping list rows. home = lasts for weeks and you ticked it on an earlier shop */
  const list = (wk, prefs) => {
    const n = need(wk, prefs);
    for (const id of BACKUP) if (!n[id] && !prefs.avoid.some(t => (id === 'burrito' && t === 'eggs') || (id === 'shumai' && (t === 'soy' || t === 'shellfish')) || (id === 'edamame' && t === 'soy'))) n[id] = { units: 0, uses: [], backup: true };
    return Object.entries(n).map(([id, x]) => {
      const p = PRODUCTS[id], count = packs(id, x.units), got = wk.got?.[id] || 0;
      const home = !got && !!prefs.stock[id] && (p.st || x.backup);
      return { p, id, count, got, home, done: got >= count, left: home ? 0 : Math.max(0, count - got), units: x.units, uses: x.uses, backup: !!x.backup, note: storage(p, x.uses) };
    });
  };
  /* fresh meat for day four onwards goes in the freezer until the night before */
  const storage = (p, uses) => {
    if (!p.fr) return null;
    const d = uses.filter(u => u.slot === 'd').map(u => u.i);
    if (!d.length || Math.max(...d) < 3) return null;
    return { all: Math.min(...d) >= 3, thaw: Math.max(...d) - 1 };
  };
  const thaw = (wk, i) => {
    const x = at(wk, i + 1, 'd');
    if (!x?.m || i + 1 < 3) return [];
    return Object.keys(x.m.ing).filter(id => PRODUCTS[id].fr).map(id => PRODUCTS[id]);
  };

  const cost = rows => rows.reduce((t, r) => t + r.p.price * r.count, 0);
  const toBuy = (wk, prefs) => list(wk, prefs).reduce((t, r) => t + r.p.price * r.left, 0);
  const foodCost = (wk, prefs) => cost(list(wk, prefs).filter(r => !r.p.st && !r.backup));

  /* fresh food bought but not planned into a meal, in dollars */
  const waste = (wk, prefs, n = need(wk, prefs)) => {
    let w = 0;
    for (const [id, x] of Object.entries(n)) { const p = PRODUCTS[id]; if (p.st || p.sec === 'freezer' || p.sec === 'pantry') continue; w += p.price * Math.max(0, packs(id, x.units) - x.units / p.per) * (p.lo ? .35 : 1); }
    return w;
  };

  const MAIN = { steak: 'st', tips: 'st', carne: 'st', shawarma: 'c', pollo: 'c', grchicken: 'c', chbreast: 'c', mandarin: 'c', rotisserie: 'c', bbqch: 'bbq', nuggets: 'n', meatballs: 'mb', grbeef: 'b', bulgogi: 'b', pizza: 'pz' };
  const STEAK = ['steak', 'tips', 'carne'];
  const kind = m => { const k = Object.keys(m.ing).find(x => MAIN[x]); return k ? MAIN[k] : ['salmon', 'sausage', 'tofu', 'shrimp'].find(x => m.ing[x]) || m.id; };

  /* Build a week. Some nights get a recipe, the rest are easy, and most dinners feed the next day's lunch.
     Tries many random weeks and keeps the one that wastes least, lands near the protein target
     and looks least like the last two weeks. opt.prev is one earlier week or a list, newest first. */
  const plan = (start, prefs, opt = {}) => {
    const r = rng(opt.seed ?? hash(start)), pick = a => a[Math.floor(r() * a.length)];
    const past = [].concat(opt.prev || []).filter(Boolean).slice(0, 2).map(w => new Set(Object.values(w.days).flatMap(d => [d.b, d.l, d.d, d.s])));
    const again = (id, w) => (past[0]?.has(id) ? w : 0) + (past[1]?.has(id) ? w * .45 : 0);
    /* a small whim per meal, different every week, so equal choices take turns */
    const whim = Object.fromEntries(Object.values(MEALS).map(m => [m.id, r() * 9 - (m.h || 0) * 4]));
    const get = f => { const all = pool(prefs, m => !m.rescue && f(m)), usual = all.filter(m => !m.rare); return usual.length ? usual : all; };
    const B = get(m => m.slot === 'b'), Bq = B.filter(m => !m.wk), Bz = Bq.filter(m => m.min <= 4), Bw = B.filter(m => m.min >= 6);
    const L = get(m => m.slot === 'l'), S = get(m => m.slot === 's'), D = get(m => m.slot === 'd' && !m.easy), Q = get(m => m.slot === 'd' && m.easy);
    const any = (...a) => a.find(x => x.length) || null;
    const bs = any(Bq, B), bz = any(Bz, Bq, B), bw = any(Bw, B), ls = any(L), ds = any(D, Q), qs = any(Q, D);
    if (!bs || !ls || !ds || !qs) return null;
    const sat = i => { const w = date(add(start, i)).getDay(); return w === 0 || w === 6; };
    const nights = COOK[Math.max(1, Math.min(6, prefs.cook || 3))], quick = i => !nights.includes(i);
    /* a week is described by a few choices, so nearby weeks are easy to try */
    const build = c => {
      const days = {}; let wd = 0, we = 0, ln = 0;
      for (let i = 0; i < DAYS; i++) {
        const dow = date(add(start, i)).getDay(), fresh = i === 0 || i === 4 || !c.d[i - 1].left;
        const day = { b: (sat(i) ? c.w[we++ % 2] : c.b[wd++ % 2]).id, l: fresh ? c.l[ln++ % 3].id : '=', d: c.d[i].id };
        if (c.s && (prefs.gym.includes(dow) || prefs.target >= 155)) day.s = c.s.id;
        days[i] = Object.assign(day, opt.keep?.[i]);
      }
      for (let i = 1; i < DAYS; i++) if (days[i].l === '=' && !MEALS[days[i - 1].d]?.left) days[i].l = c.l[1].id;
      return { start, days };
    };
    const steaky = m => STEAK.some(x => m.ing[x]), canSteak = [...ds, ...qs, ...bw].some(steaky);
    const score = c => {
      const wk = build(c), n = need(wk, prefs), rows = Object.keys(n);
      let food = 0; for (const id of rows) if (!PRODUCTS[id].st) food += PRODUCTS[id].price * packs(id, n[id].units);
      const ids = c.d.map(m => m.id), kinds = {}; let bad = (7 - new Set(ids).size) * 30;
      c.d.forEach((m, i) => { const k = kind(m); kinds[k] = (kinds[k] || 0) + 1; bad += again(m.id, 22) + whim[m.id]; if (m.early && i > 1) bad += 60; if (i && kind(c.d[i - 1]) === k) bad += 7; });
      for (const x of Object.values(kinds)) bad += Math.max(0, x - 2) * 9;
      const twice = id => Math.max(0, c.d.filter(m => m.ing[id]).length - 1);
      bad += (twice('macbox') + twice('marinara') + twice('fries')) * 9;
      if (canSteak && ![...c.d, ...c.w].some(steaky)) bad += 45;
      const small = [...new Set([...c.b, ...c.w, ...c.l])];
      bad += (7 - small.length) * 9; for (const m of small) bad += again(m.id, 9) + whim[m.id];
      if (c.s) bad += again(c.s.id, 5) + whim[c.s.id];
      const pr = [...Array(DAYS)].map((_, i) => dayProtein(wk, i));
      return bad + rows.length * 2.5 + food * .45 + waste(wk, prefs, n) * 1.1 + Math.abs(pr.reduce((x, y) => x + y) / DAYS - prefs.target) * 1.2 + pr.reduce((x, p) => x + Math.max(0, prefs.target - 15 - p), 0) * .35;
    };
    const dish = i => pick(quick(i) ? qs : ds);
    const random = () => ({ b: [pick(bz), pick(bs)], w: [pick(bw), pick(bw)], l: [pick(ls), pick(ls), pick(ls)], s: S.length ? pick(S) : null, d: [...Array(DAYS)].map((_, i) => dish(i)) });
    let best = null, top = Infinity;
    for (let go = 0; go < 4; go++) {
      let c = random(), cs = score(c);
      for (let t = 0; t < 320; t++) {
        const n = { ...c, d: [...c.d], b: [...c.b], w: [...c.w], l: [...c.l] }, k = Math.floor(r() * 14);
        if (k < 6) { const i = Math.floor(r() * DAYS); n.d[i] = dish(i); }
        else if (k === 6) { const i = Math.floor(r() * DAYS), j = Math.floor(r() * DAYS); if (quick(i) === quick(j)) [n.d[i], n.d[j]] = [n.d[j], n.d[i]]; }
        else if (k === 7) n.b[0] = pick(bz); else if (k === 8) n.b[1] = pick(bs); else if (k < 11) n.w[k - 9] = pick(bw);
        else if (k < 13) n.l[Math.floor(r() * 3)] = pick(ls); else if (S.length) n.s = pick(S);
        const ns = score(n); if (ns <= cs) { c = n; cs = ns; }
      }
      if (cs < top) { top = cs; best = c; }
    }
    return { ...build(best), menu: MENU, eaten: {}, got: {}, own: {} };
  };

  /* after any dinner change, make sure the next lunch still exists */
  const mend = (days, i, prefs, wk) => {
    const next = days[i + 1];
    if (!next || next.l !== '=') return {};
    if (MEALS[days[i].d]?.left) return {};
    const every = pool(prefs, m => m.slot === 'l'), usual = every.filter(m => !m.rare), opts = usual.length ? usual : every;
    if (!opts.length) return { [i + 1]: { l: 'out' } };
    let best = opts[0], c = Infinity;
    for (const o of opts) { const w = { ...wk, days: { ...days, [i + 1]: { ...next, l: o.id } } }; const x = toBuy(w, prefs); if (x < c) { c = x; best = o; } }
    return { [i + 1]: { l: best.id } };
  };
  const withDays = (wk, patch) => { const days = {}; for (let i = 0; i < DAYS; i++) days[i] = { ...wk.days[i], ...patch[i] }; return { ...wk, days }; };
  const change = (wk, prefs, i, slot, id) => {
    const patch = { [i]: { [slot]: id } };
    if (slot === 'd') { const w = withDays(wk, patch); for (const [k, v] of Object.entries(mend(w.days, i, prefs, w))) patch[k] = { ...patch[k], ...v }; }
    return patch;
  };
  const exchange = (wk, prefs, slot, i, j) => {
    const patch = { [i]: { [slot]: wk.days[j][slot] }, [j]: { [slot]: wk.days[i][slot] } };
    if (slot === 'd') for (const k of [i, j]) { const w = withDays(wk, patch); for (const [q, v] of Object.entries(mend(w.days, k, prefs, w))) patch[q] = { ...patch[q], ...v }; }
    return patch;
  };
  /* what else could go here, cheapest extra shopping first */
  const options = (wk, prefs, i, slot) => {
    const now = toBuy(wk, prefs), cur = wk.days[i]?.[slot], out = [];
    const planned = new Set(Object.values(wk.days).map(d => d[slot]));
    for (const m of pool(prefs, m => m.slot === slot)) {
      if (m.id === cur) continue;
      const w = withDays(wk, change(wk, prefs, i, slot, m.id));
      out.push({ m, extra: Math.round((toBuy(w, prefs) - now) * 100) / 100, planned: planned.has(m.id) });
    }
    return out.sort((a, b) => (a.planned - b.planned) || (!!a.m.rare - !!b.m.rare) || a.extra - b.extra || a.m.min - b.m.min);
  };
  const canLeft = (wk, i) => i > 0 && !!MEALS[wk.days[i - 1]?.d]?.left && wk.days[i].l !== '=';

  return { DAYS, SLOTS, MENU, BACKUP, DEFAULTS, iso, date, add, diff, hash, at, servings, dayProtein, avgProtein, need, list, thaw, toBuy, foodCost, waste, cost, plan, change, exchange, options, canLeft, withDays, packs, slack };
})(MEALS, PRODUCTS);
