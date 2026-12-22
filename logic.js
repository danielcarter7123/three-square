/* Planning and shopping maths. No page code in here, so it can be tested alone.
   A week is { start, days: {0..6: {b, l, d, s}}, eaten, got, own }.
   A slot holds a meal id, '=' (lunch is last night's dinner) or 'out'. */
const Logic = ((MEALS, PRODUCTS, HOUSE, CONTAINS, DISHES) => {
  const DAYS = 7, SLOTS = ['b', 'l', 's', 'd'];
  const MENU = 4; /* raise when the menu changes enough that a drafted week should be planned afresh */
  /* which nights get a real recipe. The others are heat and eat, or one quick pan */
  const COOK = { 1: [2], 2: [0, 4], 3: [0, 2, 4], 4: [0, 1, 3, 5], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
  const BACKUP = ['skewers', 'shumai', 'burrito', 'edamame'];
  const DEFAULTS = { target: 140, hh: 1, cook: 3, gym: [1, 2, 4, 5], avoid: HOUSE.avoid, taste: HOUSE.taste, fav: [], hide: {}, order: ['produce', 'meat', 'dairy', 'bread', 'freezer', 'pantry'], out: 18, stock: {} };

  /* dates are local yyyy-mm-dd strings */
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const date = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const add = (s, n) => { const d = date(s); d.setDate(d.getDate() + n); return iso(d); };
  const diff = (a, b) => Math.round((date(b) - date(a)) / 864e5);

  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  const allowed = (m, prefs) => !prefs.hide[m.id] && !m.tags.some(t => prefs.avoid.includes(t));
  const pool = (prefs, f) => Object.values(MEALS).filter(m => f(m) && allowed(m, prefs));

  /* how well a meal fits someone's taste, about -3 to 3. never: it has something they said never to */
  const like = (m, prefs) => m.t.reduce((n, t) => n + (prefs.taste[t] || 0), 0) / Math.sqrt(m.t.length || 1);
  const never = (m, prefs) => m.t.some(t => prefs.taste[t] === -2);

  /* a favorite is a dish by name, or a meal here by its id */
  const favorite = k => DISHES[k] || (MEALS[k] && { name: MEALS[k].name, t: MEALS[k].t, near: [k] }) || null;
  /* the meals here that come closest to each favorite, leaving out anything they refuse */
  const closest = prefs => (prefs.fav || []).map(favorite).filter(Boolean).map(f => ({ ...f, near: f.near.filter(id => MEALS[id] && allowed(MEALS[id], prefs)) }));

  /* how many meals are left once refused foods are gone, and which slot is too thin to plan from */
  const FLOOR = { b: 2, l: 2, d: 5 };
  const room = prefs => {
    const n = { b: 0, l: 0, d: 0 }, all = Object.values(MEALS).filter(m => n[m.slot] === 0 && !m.rescue); let fit = 0;
    for (const m of all) if (allowed(m, prefs)) { n[m.slot]++; fit++; }
    return { ...n, fit, all: all.length, thin: Object.keys(FLOOR).find(k => n[k] < FLOOR[k]) || null };
  };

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
    for (const id of BACKUP) if (!n[id] && !CONTAINS[id].concat(id === 'shumai' ? CONTAINS.edamame : []).some(t => prefs.avoid.includes(t))) n[id] = { units: 0, uses: [], backup: true };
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

  const MAIN = { steak: 'st', tips: 'st', carne: 'st', shawarma: 'c', pollo: 'c', grchicken: 'c', chbreast: 'c', mandarin: 'c', tikka: 'c', rotisserie: 'c', carnitas: 'pk', cod: 'fi', salmon: 'fi', kettle: 'c', bbqch: 'bbq', nuggets: 'n', meatballs: 'mb', grbeef: 'b', bulgogi: 'b', pizza: 'pz' };
  const STEAK = ['steak', 'tips', 'carne'];
  const kind = m => { const k = Object.keys(m.ing).find(x => MAIN[x]); return k ? MAIN[k] : ['sausage', 'tofu', 'shrimp'].find(x => m.ing[x]) || m.id; };

  /* Build a week. Some nights get a recipe, the rest are easy, and most dinners feed the next day's lunch.
     Tries many random weeks and keeps the one that wastes least, lands near the protein target
     and looks least like the last two weeks. opt.prev is one earlier week or a list, newest first. */
  const plan = (start, prefs, opt = {}) => {
    const r = rng(opt.seed ?? hash(start)), pick = a => a[Math.floor(r() * a.length)];
    const past = [].concat(opt.prev || []).filter(Boolean).slice(0, 2).map(w => new Set(Object.values(w.days).flatMap(d => [d.b, d.l, d.d, d.s])));
    const again = (id, w) => (past[0]?.has(id) ? w : 0) + (past[1]?.has(id) ? w * .45 : 0);
    /* a small whim per meal, different every week, so equal choices take turns. Favorites start ahead */
    const favs = closest(prefs).filter(f => f.near.length), faved = new Set(favs.flatMap(f => f.near));
    const whim = Object.fromEntries(Object.values(MEALS).map(m => [m.id, r() * 9 - like(m, prefs) * (like(m, prefs) < 0 && !faved.has(m.id) ? 7 : 4) - (faved.has(m.id) ? 9 : 0)]));
    const get = f => { const all = pool(prefs, m => !m.rescue && f(m)), usual = all.filter(m => !never(m, prefs) || faved.has(m.id)), want = f({ slot: 'd' }) || f({ slot: 'd', easy: 1 }) ? 4 : 2; return usual.length >= want ? usual : all; };
    const B = get(m => m.slot === 'b'), Bq = B.filter(m => !m.wk), Bz = Bq.filter(m => m.min <= 4), Bw = B.filter(m => m.min >= 6);
    const L = get(m => m.slot === 'l'), S = get(m => m.slot === 's'), D = get(m => m.slot === 'd' && !m.easy), Q = get(m => m.slot === 'd' && m.easy);
    const any = (...a) => a.find(x => x.length) || null;
    const bs = any(Bq, B), bz = any(Bz.length > 2 ? Bz : [], Bq, B), bw = any(Bw, B), ls = any(L), ds = any(D, Q), qs = any(Q, D);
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
    const steaky = m => STEAK.some(x => m.ing[x]), canSteak = prefs.taste.beef === 2 && [...ds, ...qs, ...bw].some(steaky);
    /* anything you love turns up at least once a week, soup twice */
    const loves = Object.keys(prefs.taste).filter(t => t !== 'beef' && t !== 'hearty' && prefs.taste[t] === 2).map(t => [t, t === 'soup' ? 2 : 1]).filter(([t]) => [...ds, ...qs, ...ls, ...bs, ...bw].some(m => m.t.includes(t)));
    const score = c => {
      const wk = build(c), n = need(wk, prefs), rows = Object.keys(n);
      let food = 0; for (const id of rows) if (!PRODUCTS[id].st) food += PRODUCTS[id].price * packs(id, n[id].units);
      const ids = c.d.map(m => m.id), kinds = {}; let bad = (7 - new Set(ids).size) * 30;
      c.d.forEach((m, i) => { const k = kind(m); kinds[k] = (kinds[k] || 0) + 1; bad += again(m.id, 22) + whim[m.id]; if (m.early && i > 1) bad += 60; if (i && kind(c.d[i - 1]) === k) bad += 7; });
      for (const x of Object.values(kinds)) bad += Math.max(0, x - 2) * 9;
      const twice = id => Math.max(0, c.d.filter(m => m.ing[id]).length - 1);
      bad += (twice('macbox') + twice('marinara') + twice('fries')) * 9;
      if (canSteak && ![...c.d, ...c.w].some(steaky)) bad += 45;
      for (const [t, n] of loves) bad += Math.max(0, n - [...c.d, ...c.l, ...c.b, ...c.w].filter(m => m.t.includes(t)).length) * 30;
      if (favs.length) { const on = new Set([...c.d, ...c.l, ...c.b, ...c.w].map(m => m.id)); bad += Math.max(0, Math.min(4, favs.length) - favs.filter(f => f.near.some(id => on.has(id))).length) * 26; }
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
    const every = pool(prefs, m => m.slot === 'l'), usual = every.filter(m => !never(m, prefs)), opts = usual.length ? usual : every;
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
    const rank = m => never(m, prefs) ? 2 : like(m, prefs) < -.4 ? 1 : 0;
    const now = toBuy(wk, prefs), cur = wk.days[i]?.[slot], out = [];
    const planned = new Set(Object.values(wk.days).map(d => d[slot]));
    for (const m of pool(prefs, m => m.slot === slot)) {
      if (m.id === cur) continue;
      const w = withDays(wk, change(wk, prefs, i, slot, m.id));
      out.push({ m, extra: Math.round((toBuy(w, prefs) - now) * 100) / 100, planned: planned.has(m.id) });
    }
    return out.sort((a, b) => (a.planned - b.planned) || (rank(a.m) - rank(b.m)) || a.extra - b.extra || a.m.min - b.m.min);
  };
  const canLeft = (wk, i) => i > 0 && !!MEALS[wk.days[i - 1]?.d]?.left && wk.days[i].l !== '=';

  /* ---------- the taste test ----------
     Two plates at a time, like an eye exam. Every answer updates a guess at what the person likes, and
     the next pair is the one whose answer would teach the most. Foods they avoid never come up. */
  const ASK = 12, asks = fav => ASK - Math.min(4, (fav || []).length), KEYS = Object.keys(HOUSE.taste);
  const PLATES = ('b_cotf b_bec b_yog b_taco b_omel b_joes b_cot b_avo b_eggs b_panc b_stk b_oats b_lox l_ham l_capr l_nug l_plat l_tuna l_sw l_orzo l_tsou l_wrap l_soy ' +
    'd_stk d_lsou d_capr d_mac d_shr d_carn d_cotp d_salm d_pizz d_ques d_tgc d_wont d_meat d_tofu d_pollo d_grch d_tsou d_shrp d_smsh d_grek d_bbow d_peps d_shaw d_lent d_tips d_ckns ' +
    'd_curc d_tikk d_pane d_cod d_ctac d_cbow d_frit d_pad d_vgno d_vtor d_spro d_cavo l_ctav l_tava l_tbow l_bque b_aveg b_hash b_pbt').split(' ');
  const sig = x => 1 / (1 + Math.exp(-x)), vec = id => KEYS.map(t => MEALS[id].t.includes(t) ? 1 : 0), dot = (x, y) => x.reduce((n, v, i) => n + v * y[i], 0), minus = (x, y) => x.map((v, i) => v - y[i]);
  /* each answer as one or two statements "this pull is positive" */
  const says = ({ a, b, pick }) => { const x = vec(a), y = vec(b), neg = v => v.map(n => -n); return pick === 'a' ? [[minus(x, y), 1]] : pick === 'b' ? [[minus(y, x), 1]] : pick === 'both' ? [[x, .8], [y, .8]] : [[neg(x), .8], [neg(y), .8]]; };
  /* every favorite they named counts as an answer too: "yes to this" */
  const told = (answers, fav) => [...answers.flatMap(says), ...(fav || []).map(favorite).filter(Boolean).map(f => [KEYS.map(t => f.t.includes(t) ? 1 : 0), 1])];
  /* the weights that best explain every answer at once, so disliking one part of a plate does not count against the rest */
  const weigh = S => {
    const w = KEYS.map(() => 0);
    for (let k = 0; k < 400; k++) { const g = w.map(v => -.22 * v); for (const [d, c] of S) { const e = c * (1 - sig(dot(w, d))); d.forEach((v, i) => { g[i] += e * v; }); } g.forEach((v, i) => { w[i] += .12 * v; }); }
    return w;
  };
  /* how unsure we still are, as a matrix, then turned inside out */
  const spread = (S, w) => {
    const n = KEYS.length, M = KEYS.map((_, i) => [...KEYS.map((_, j) => i === j ? .22 : 0), ...KEYS.map((_, j) => i === j ? 1 : 0)]);
    for (const [d, c] of S) { const p = sig(dot(w, d)), q = c * p * (1 - p); for (let i = 0; i < n; i++) if (d[i]) for (let j = 0; j < n; j++) M[i][j] += q * d[i] * d[j]; }
    for (let i = 0; i < n; i++) { const v = M[i][i]; for (let j = 0; j < 2 * n; j++) M[i][j] /= v; for (let k = 0; k < n; k++) if (k !== i && M[k][i]) { const m = M[k][i]; for (let j = 0; j < 2 * n; j++) M[k][j] -= m * M[i][j]; } }
    return M.map(r => r.slice(n));
  };
  const nextPair = (answers, avoid, fav) => {
    if (answers.length >= asks(fav)) return null;
    const used = new Set(answers.flatMap(q => [q.a, q.b])), ids = PLATES.filter(id => !used.has(id) && !MEALS[id].tags.some(t => avoid.includes(t)));
    if (!answers.length && !fav?.length && ids.includes('d_stk') && ids.includes('d_lsou')) return { a: 'd_stk', b: 'd_lsou' };
    const S = told(answers, fav), w = weigh(S), V = spread(S, w), last = answers[answers.length - 1]; let best = null, top = 0;
    ids.forEach((a, i) => { for (const b of ids.slice(i + 1)) {
      if (MEALS[a].slot !== MEALS[b].slot) continue;
      const d = minus(vec(a), vec(b)), p = sig(dot(w, d)), v = dot(d, V.map(r => dot(r, d))) * p * (1 - p) * (last && MEALS[last.a].slot === MEALS[a].slot ? .85 : 1);
      if (v > top + 1e-9) { top = v; best = answers.length % 2 ? { a: b, b: a } : { a, b }; }
    } });
    return best;
  };
  const readTaste = (answers, fav) => {
    const w = weigh(told(answers, fav)), no = {}, ok = {};
    for (const f of (fav || []).map(favorite)) for (const t of f?.t || []) ok[t] = 1;
    for (const { a, b, pick } of answers) for (const id of [a, b]) for (const t of MEALS[id].t) { const m = pick === 'both' || pick === (id === a ? 'a' : 'b') ? ok : no; m[t] = (m[t] || 0) + 1; }
    /* never needs three refusals and not one yes */
    return Object.fromEntries(KEYS.map((t, i) => [t, w[i] > .95 ? 2 : w[i] > .32 ? 1 : w[i] < -.8 && no[t] >= 3 && !ok[t] ? -2 : w[i] < -.32 ? -1 : 0]));
  };

  return { asks, favorite, closest, room, allowed, like, never, nextPair, readTaste, DAYS, SLOTS, MENU, BACKUP, DEFAULTS, iso, date, add, diff, hash, at, servings, dayProtein, avgProtein, need, list, thaw, toBuy, foodCost, waste, cost, plan, change, exchange, options, canLeft, withDays, packs, slack };
})(MEALS, PRODUCTS, HOUSE, CONTAINS, DISHES);
