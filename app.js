{
  const G = Logic, $ = s => document.querySelector(s), view = $('#view'), sheet = $('#sheet'), cook = $('#cook'), exam = $('#exam');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = d => `<svg class="line" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const IC = {
    find: '<svg class="line" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>', l: svg('<path d="M15 5l-7 7 7 7"/>'), r: svg('<path d="M9 5l7 7-7 7"/>'), d: svg('<path d="M5 9l7 7 7-7"/>'), u: svg('<path d="M5 15l7-7 7 7"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>'), ok: svg('<path d="M4.5 12.5l5 5L19.5 7"/>'), set: svg('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>'), dots: svg('<path d="M12 5.5v.01M12 12v.01M12 18.5v.01" stroke-width="3.6"/>'), minus: svg('<path d="M5 12h14"/>'), plus: svg('<path d="M12 5v14M5 12h14"/>'), clock: svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>'), snow: svg('<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>') };
  const SLOT = { b: 'Breakfast', l: 'Lunch', d: 'Dinner', s: 'After the gym' };
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = () => G.iso(new Date()), dow = s => DAY[G.date(s).getDay()];
  const money = n => '$' + (n < 10 ? n.toFixed(2) : Math.round(n));
  const plural = (n, w) => `${n} ${w}${n === 1 || w === 'min' ? '' : 's'}`;
  const P = () => Store.prefs();

  /* view state, not saved between devices */
  const ui = { tab: 'today', start: null, day: null, open: null, fold: null, sheet: null, cook: null };
  try { Object.assign(ui, { cook: JSON.parse(sessionStorage.getItem('ts-cook') || 'null') }); } catch { }

  /* ---------- weeks ---------- */
  /* the last two weeks before a date, newest first, so meals do not come straight back */
  const recent = d => saved().filter(w => w.start < d).reverse().slice(0, 2);
  const covers = (w, d) => { const n = G.diff(w.start, d); return n >= 0 && n < G.DAYS; };
  const saved = () => Object.values(Store.S.weeks).sort((a, b) => a.start < b.start ? -1 : 1);
  const current = () => {
    const t = today(), all = saved();
    const hit = all.filter(w => covers(w, t)).pop() || all.find(w => w.start > t);
    if (hit) return hit;
    const dr = Store.S.draft;
    if (dr && dr.menu === G.MENU && (covers(dr, t) || dr.start > t)) return dr;
    /* first plan of the evening starts tomorrow, since today is nearly over */
    const first = !all.length && new Date().getHours() >= 15, start = first ? G.add(t, 1) : t;
    const wk = G.plan(start, P(), { prev: recent(start) });
    if (wk) Store.setDraft(wk);
    return wk;
  };
  const week = () => (ui.start && Store.S.weeks[ui.start]) || current();
  const nextStart = () => G.add(current().start, G.DAYS);
  const dayIndex = wk => { if (ui.day !== null) return Math.min(ui.day, 6); const n = G.diff(wk.start, today()); return n < 0 ? 0 : Math.min(n, 6); };
  const eaten = (wk, i, s) => !!wk.eaten?.[i + s];
  const nowSlot = (wk, i) => {
    const h = new Date().getHours(), d = G.add(wk.start, i);
    const from = d !== today() ? 0 : h < 11 ? 0 : h < 15 ? 1 : 2, o = ['b', 'l', 'd'];
    return o.slice(from).find(s => !eaten(wk, i, s)) || o.find(s => !eaten(wk, i, s)) || 'd';
  };
  const took = m => m.min ? plural(m.min, 'min') : 'No prep';
  const go = x => x.left ? 'How to reheat' : x.m.min <= 4 ? 'How to make it' : 'Start cooking';
  const label = x => x.out ? 'Eating out' : x.m.name;
  const pic = (x, done) => Art.meal(done ? 'empty' : x.out ? 'out' : x.m.id);

  /* ---------- today ---------- */
  const vToday = () => {
    const wk = week(), i = dayIndex(wk), d = G.add(wk.start, i), t = today(), prefs = P();
    const open = ui.open || nowSlot(wk, i), total = G.dayProtein(wk, i);
    const ate = G.SLOTS.reduce((n, s) => { const x = G.at(wk, i, s); return n + (x?.m && eaten(wk, i, s) ? x.m.pro : 0); }, 0);
    const rows = G.list(wk, prefs), left = rows.filter(r => r.left), fresh = !Object.values(wk.got || {}).some(Boolean);
    const rel = d === t ? 'Today' : d === G.add(t, 1) ? 'Tomorrow' : d === G.add(t, -1) ? 'Yesterday' : '';
    const nice = G.date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    const band = s => {
      const x = G.at(wk, i, s), done = eaten(wk, i, s), on = s === open; if (!x) return '';
      const facts = x.out ? '<span>Nothing to buy or cook</span>' : `<span>${x.left ? 'Already cooked, 2 min to heat' : took(x.m)}</span><span>${x.m.pro} g protein</span><span>${x.m.kcal} cal</span>`;
      const acts = done ? `<button class="btn soft" data-a="eat" data-s="${s}">Not eaten yet</button>`
        : x.out ? `<button class="btn" data-a="swap" data-s="${s}">Cook something instead</button>`
          : `<button class="btn" data-a="cook" data-s="${s}">${go(x)}</button><button class="btn soft" data-a="swap" data-s="${s}">Not feeling it</button>`;
      return `<article class="band ${s} ${on ? 'open' : ''}" data-s="${s}">${on ? '' : `<button class="face" data-a="open" data-s="${s}" aria-label="Show ${SLOT[s].toLowerCase()}: ${esc(label(x))}"></button>`}
        <div class="copy"><p class="when">${done ? `<i class="check">${IC.ok}</i>` : ''}${SLOT[s]}${done ? ', eaten' : x.left ? ', from last night' : ''}</p>${on && !done && !x.out ? `<button class="ate" data-a="eat" data-s="${s}"><i>${IC.ok}</i>Ate it</button>` : ''}<h2>${esc(label(x))}</h2><p class="facts">${facts}</p><div class="acts">${acts}</div></div>
        <div class="dish">${pic(x, done)}</div></article>`;
    };
    const sn = G.at(wk, i, 's'), sd = eaten(wk, i, 's'), th = G.thaw(wk, i);
    const lastDays = covers(wk, t) && G.diff(wk.start, t) >= 5 && !Store.S.weeks[G.add(wk.start, 7)];
    return `<section class="today"><header class="dayhead">
      <button class="round" data-a="day" data-n="-1" aria-label="Previous day" ${i === 0 ? 'disabled' : ''}>${IC.l}</button>
      <div><h1>${dow(d)}</h1><p>${rel ? rel + ', ' : ''}${nice}</p></div>
      <button class="round" data-a="day" data-n="1" aria-label="Next day" ${i === 6 ? 'disabled' : ''}>${IC.r}</button>
      <button class="round" data-a="settings" aria-label="Settings">${IC.set}</button>
      <div class="meter" role="img" aria-label="${ate} of ${total} grams of protein eaten"><i style="transform:scaleX(${total ? ate / total : 0})"></i></div></header>
      ${clash() ? clashStrip() : fresh && wk.menu !== G.MENU ? `<button class="strip" data-a="shuffle"><span><b>The menu changed.</b> New meals are in. Plan this week again</span>${IC.r}</button>` : fresh && left.length ? `<a class="strip" href="#shop"><span><b>Shop first.</b> ${plural(left.length, 'thing')} at Trader Joe's, about ${money(G.toBuy(wk, prefs))}</span>${IC.r}</a>` : lastDays ? `<button class="strip" data-a="nextweek"><span><b>This plan is nearly done.</b> Plan the next seven days</span>${IC.r}</button>` : ''}
      <div class="bands">${band('b')}${band('l')}${band('d')}</div>
      ${sn ? `<button class="strip" data-a="eat" data-s="s" aria-pressed="${sd}"><span><b>After the gym</b> ${esc(label(sn))}, ${sn.m.pro} g</span><i class="box" style="${sd ? 'background:#fff' : 'box-shadow:inset 0 0 0 2.5px #fff'}">${sd ? IC.ok.replace('class="line"', 'class="line" style="stroke:var(--hib);stroke-dashoffset:0"') : ''}</i></button>` : ''}
      ${th.length ? `<p class="strip night">${IC.snow}<span><b>Before bed</b> move the ${esc(th.map(p => short(p).toLowerCase()).join(' and '))} from the freezer to the fridge</span></p>` : ''}</section>`;
  };
  const short = p => ({ chbreast: 'Chicken breasts', grchicken: 'Ground chicken', grbeef: 'Ground beef', shawarma: 'Shawarma chicken', pollo: 'Pollo asado chicken', sausage: 'Chicken sausage', salmon: 'Salmon', meatballs: 'Meatballs', steak: 'Strip steak', tips: 'Steak tips', carne: 'Carne asada' }[p.id] || p.name);

  /* ---------- week ---------- */
  const vWeek = () => {
    const wk = week(), cur = current(), t = today(), prefs = P(), isNext = wk.start !== cur.start;
    const cooks = [...Array(7)].filter((_, i) => { const x = G.at(wk, i, 'd'); return x?.m && !x.m.rescue && !x.m.easy; }).length;
    const home = saved().reduce((n, w) => n + Object.entries(w.eaten || {}).filter(([k, v]) => v && !k.endsWith('s') && w.days[k[0]]?.[k[1]] !== 'out').length, 0);
    const meals = [...Array(7)].reduce((n, _, i) => n + ['b', 'l', 'd'].filter(s => G.at(wk, i, s)?.m).length, 0) * prefs.hh, food = G.foodCost(wk, prefs), each = food / Math.max(1, meals);
    let g = '';
    for (let i = 0; i < 7; i++) {
      const d = G.add(wk.start, i);
      g += `<button class="day ${d === t ? 'now' : ''}" data-a="goday" data-i="${i}" aria-label="Open ${dow(d)}"><b>${dow(d).slice(0, 3)}</b>${G.date(d).getDate()}<span>${G.dayProtein(wk, i)} g</span></button>`;
      for (const s of ['b', 'l', 'd']) { const x = G.at(wk, i, s), done = eaten(wk, i, s); g += `<button class="cell ${s} ${d < t && !done ? 'past' : ''}" data-a="meal" data-i="${i}" data-s="${s}" aria-label="${dow(d)} ${SLOT[s].toLowerCase()}: ${x ? esc(label(x)) : ''}${done ? ', eaten' : ''}">${x ? pic(x, done) : ''}<span>${x?.left ? '<small>Leftovers </small>' : ''}${x ? esc(label(x)) : ''}</span></button>`; }
    }
    return `<section><header class="pagehead"><div class="row"><h1>${isNext ? 'Next week' : 'This week'}</h1><button class="round" data-a="settings" aria-label="Settings">${IC.set}</button></div>
      <div class="seg"><button data-a="thisweek" aria-pressed="${!isNext}">This week</button><button data-a="nextweek" aria-pressed="${isNext}">Next week</button></div>
      <div class="sum"><div><b>${G.avgProtein(wk)} g</b>protein a day</div><div><b>${cooks}</b>${cooks === 1 ? 'night' : 'nights'} cooking</div><div><b>${money(each)}</b>a meal, about</div>${home ? `<div><b>${home}</b>${home === 1 ? 'meal' : 'meals'} eaten at home, about ${money(home * Math.max(0, prefs.out - each))} saved</div>` : ''}</div></header>${clash() ? clashStrip() : ''}
      <div class="grid">${g}</div>
      <div class="foot"><button class="btn hot" data-a="shuffle">Shuffle the ${covers(wk, t) && wk.start < t ? 'days left' : 'whole week'}</button><a class="btn soft" href="#shop" style="text-decoration:none">See the shopping list</a>${isNext && P().cook < 6 && !Object.values(wk.got || {}).some(Boolean) ? `<button class="btn soft" data-a="morecook">Cook one more night</button>` : ''}<p>${cooks ? `${cooks === 1 ? 'One night has' : `${cooks} nights have`} a real recipe. The rest are heat and eat, or one quick pan. ` : ''}Most dinners make a second serving for the next day's lunch. Tap any plate to see it, swap it or move it.</p></div></section>`;
  };

  /* ---------- shop ---------- */
  const bag = rows => {
    const spots = [[52, 58, -14], [100, 44, 6], [146, 60, 16], [76, 70, 8], [124, 72, -8], [34, 78, -26], [166, 80, 24]];
    return `<svg class="bag" id="bag" viewBox="0 0 200 212" aria-hidden="true"><path d="M30 74H170V96H30Z" fill="#8a5f33"/>${rows.slice(-7).map((r, k) => `<g transform="translate(${spots[k][0]} ${spots[k][1]}) rotate(${spots[k][2]}) scale(1.05)"><use href="#i-${r.p.ico}"/></g>`).join('')}
      <path d="M26 92L38 86L50 93L62 86L74 93L86 86L98 93L110 86L122 93L134 86L146 93L158 86L174 92L168 212H32Z" fill="#cf9f66"/><path d="M146 93L158 86L174 92L168 212H140Z" fill="#b98750"/><path d="M26 92L38 86L44 90L46 212H32Z" fill="#e0b57f"/>
      <rect x="82" y="126" width="36" height="13" rx="3" fill="#ffc42e"/><rect x="82" y="142" width="36" height="13" rx="3" fill="#6cc7f0"/><rect x="82" y="158" width="36" height="13" rx="3" fill="#3a1547"/></svg>`;
  };
  const dish = u => MEALS[u.id].name;
  const vShop = () => {
    const wk = week(), prefs = P(), rows = G.list(wk, prefs), own = Object.entries(wk.own || {}).filter(([, o]) => o && o.t);
    const act = rows.filter(r => !r.home), done = act.filter(r => r.done).length + own.filter(([, o]) => o.ok).length, all = act.length + own.length, cost = G.toBuy(wk, prefs), lasts = act.filter(r => r.p.st || r.backup).reduce((t, r) => t + r.p.price * r.left, 0);
    const secs = prefs.order.map(k => ({ k, name: SECTIONS[k], rows: act.filter(r => r.p.sec === k && !r.p.st) }));
    const st = act.filter(r => r.p.st), home = rows.filter(r => r.home), night = i => dow(G.add(wk.start, i));
    if (!ui.fold) ui.fold = Object.fromEntries([...secs, { k: 'st', rows: st }].map(s => [s.k, s.rows.length > 0 && s.rows.every(r => r.done)]));
    const head = (k, name, rs) => { const n = rs.filter(r => !r.done).length; return `<button class="h" data-a="fold" data-k="${k}" aria-expanded="${!ui.fold[k]}"><h2>${name}</h2><span>${n ? n + ' left' : 'Done'}</span>${IC.d}</button>`; };
    const row = r => {
      const uses = [...new Set(r.uses.map(dish))], why = r.backup ? 'Backup for nights you want takeout' : uses.length > 2 ? `${uses.length} meals` : uses.join(', ') === r.p.name ? 'For gym days' : uses.join(', ');
      const note = r.note ? (r.note.all ? `Freeze it, then into the fridge ${night(r.note.thaw)} night` : `Freeze what you need for ${night(r.note.thaw + 1)}`) : '';
      return `<li class="item ${r.done ? 'on' : ''}"><button class="tick" data-a="tick" data-id="${r.id}" role="checkbox" aria-checked="${r.done}"><i class="box">${IC.ok}</i>${Art.ico(r.p.ico)}<span class="n"><b>${esc(r.p.name)}</b><small>${esc(r.p.size)}, ${esc(why)}</small>${note ? `<em>${note}</em>` : ''}</span><span class="c">${r.count > 1 ? `<b>${r.count} ×</b>` : ''}${money2(r.p.price * r.count)}</span></button><button class="dots" data-a="item" data-id="${r.id}" aria-label="About ${esc(r.p.name)}">${IC.dots}</button></li>`;
    };
    const cur = current(), isNext = wk.start !== cur.start;
    return `<section><header class="till"><div><div class="t"><h1>${done === all ? 'All in the bag' : done ? `${all - done} to go` : `${plural(all, 'thing')} to get`}</h1><p>${isNext ? 'For next week, starting' : 'For the week of'} ${G.date(wk.start).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>${!done && lasts > 20 ? `<p class="sub">About ${money(lasts)} of this is staples and freezer backups you won't rebuy each week.</p>` : ''}${done === all ? '<a class="btn" href="#today" style="text-decoration:none">See today</a>' : '<button class="btn" data-a="copy">Copy the list</button>'}</div>${bag(act.filter(r => r.done))}</div></header>
      <div class="stick"><div><span>${done} of ${all} in the bag</span><span>${cost ? `about ${money(cost)} left` : 'nothing left to buy'}</span></div><i style="transform:scaleX(${all ? done / all : 0})"></i></div>
      <div class="list" id="list">
      ${st.length ? `<div class="sec ${ui.fold.st ? 'shut' : ''}">${head('st', 'Check your kitchen first', st)}<p class="hint">These last for weeks. Tick the ones you already have, then buy the rest once.</p><ul class="chips">${st.map(r => `<li><button class="tick ${r.done ? 'on' : ''}" style="width:100%" data-a="tick" data-id="${r.id}" role="checkbox" aria-checked="${r.done}"><i class="box">${IC.ok}</i>${Art.ico(r.p.ico)}<span>${esc(r.p.name)}</span></button></li>`).join('')}</ul></div>` : ''}
      ${secs.filter(s => s.rows.length).map(s => `<div class="sec ${ui.fold[s.k] ? 'shut' : ''}">${head(s.k, s.name, s.rows)}<ul class="rows">${s.rows.map(row).join('')}</ul></div>`).join('')}
      <div class="sec"><button class="h" style="pointer-events:none" tabindex="-1"><h2>Anything else</h2></button><ul>${own.map(([k, o]) => `<li class="item ${o.ok ? 'on' : ''}"><button class="tick" data-a="owntick" data-k="${esc(k)}" role="checkbox" aria-checked="${!!o.ok}"><i class="box">${IC.ok}</i>${Art.ico('own')}<span class="n"><b>${esc(o.t)}</b></span></button><button class="dots" data-a="owndel" data-k="${esc(k)}" aria-label="Remove ${esc(o.t)}">${IC.x}</button></li>`).join('')}</ul>
        <form class="addrow" id="ownform"><input type="text" id="own" maxlength="80" placeholder="Paper towels, coffee" aria-label="Add something else" autocomplete="off" enterkeyhint="done"><button class="btn quiet">Add</button></form></div>
      ${home.length ? `<div class="sec">${`<button class="h" style="pointer-events:none" tabindex="-1"><h2>Still in your kitchen</h2></button>`}<p class="hint">You bought these on an earlier trip. Tap one if it ran out.</p><ul class="toggles">${home.map(r => `<li><button data-a="ranout" data-id="${r.id}">${esc(r.p.name)}</button></li>`).join('')}</ul></div>` : ''}
      <div class="sec"><p class="hint" style="margin-top:22px">Prices were read from traderjoes.com on December 21 and 22, 2026. Your store may differ, and fresh meat is priced by weight.</p></div></div></section>`;
  };
  const money2 = n => '$' + n.toFixed(2);

  /* ---------- render ---------- */
  const render = () => {
    if (!Store.S.prefs?.set) return; /* the taste test comes first */
    const wk = week();
    if (!wk) { view.innerHTML = `<section class="pagehead"><h1>No meals fit</h1><p class="lead" style="margin:12px 0 18px">You have ruled out too many meals to fill a week. Bring some back in settings.</p><button class="btn hot" data-a="settings">Open settings</button></section>`; return; }
    const inp = $('#own'), had = inp && { v: inp.value, f: document.activeElement === inp }, top = view.scrollTop, same = view.dataset.tab === ui.tab;
    view.innerHTML = { today: vToday, week: vWeek, shop: vShop }[ui.tab]();
    view.dataset.tab = ui.tab; view.scrollTop = same ? top : 0;
    const now = $('#own'); if (now && had) { now.value = had.v; if (had.f) now.focus(); }
    document.querySelectorAll('#nav a').forEach(a => a.getAttribute('href') === '#' + ui.tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const n = G.list(wk, P()).filter(r => r.left).length + Object.values(wk.own || {}).filter(o => o?.t && !o.ok).length; $('#badge').textContent = n || '';
    document.title = 'Three Square';
  };
  const route = () => { const h = location.hash.slice(1); ui.tab = ['today', 'week', 'shop'].includes(h) ? h : 'today'; ui.fold = null; render(); };

  /* ---------- toast, sheets ---------- */
  let tt;
  const toast = (msg, act, fn) => { const el = $('#toast'), host = document.querySelector('dialog[open]:not(.bye)') || document.body; host.append(el); el.innerHTML = `<span>${esc(msg)}</span>${act ? `<button>${esc(act)}</button>` : ''}`; if (act) el.querySelector('button').onclick = () => { el.classList.remove('on'); fn(); }; void el.offsetWidth; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), act ? 6500 : 3200); };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = (html, fresh = true) => { sheet.innerHTML = `<button class="round x" data-a="close" aria-label="Close">${IC.x}</button>` + html; if (!sheet.open) { sheet.classList.remove('bye'); sheet.showModal(); } if (fresh) sheet.scrollTop = 0; };
  const shut = (d = sheet) => { if (!d.open) return; for (const id of ['#toast', '#timers']) if (d.contains($(id))) document.body.append($(id)); if (calm()) return d.close(); d.classList.add('bye'); setTimeout(() => { d.classList.remove('bye'); d.close(); }, 200); };
  sheet.addEventListener('cancel', e => { e.preventDefault(); shut(); }); sheet.addEventListener('click', e => { if (e.target === sheet) { const r = sheet.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) shut(); } });

  /* ---------- amounts ---------- */
  const FR = { .13: '⅛', .25: '¼', .33: '⅓', .38: '⅜', .5: '½', .63: '⅝', .67: '⅔', .75: '¾', .88: '⅞' };
  const num = q => { const w = Math.floor(q + .02), f = q - w; if (f < .06) return String(w || Math.round(q * 10) / 10); const k = Object.keys(FR).reduce((a, b) => Math.abs(b - f) < Math.abs(a - f) ? b : a); return (w || '') + FR[k]; };
  const amount = (id, q) => { const u = PRODUCTS[id].unit; if (u === 'cup' && q < .2) return num(q * 16) + ' tbsp'; return num(q) + (u ? ' ' + u + (q > 1 && !['oz', 'tbsp', 'tsp'].includes(u) ? 's' : '') : ''); };
  const ings = (x, k) => `<ul class="ing">${Object.entries(x.m.ing).map(([id, q]) => `<li>${Art.ico(PRODUCTS[id].ico)}<span>${esc(PRODUCTS[id].name)}</span><b>${amount(id, q * k)}</b></li>`).join('')}</ul>`;

  const facts = x => x.left ? `From last night, 2 min to heat, ${x.m.pro} g protein` : `${x.m.min ? plural(x.m.min, 'min') : 'No prep'}${x.m.hands ? ` (${x.m.hands} hands on)` : ''}, ${x.m.pro} g protein, ${x.m.kcal} cal`;
  const mealSheet = (i, s) => {
    const wk = week(), x = G.at(wk, i, s), k = G.servings(wk, i, s, P().hh), done = eaten(wk, i, s), d = G.add(wk.start, i); if (!x) return;
    if (x.out) return swapSheet(i, s);
    show(`<div class="hero ${s}">${Art.meal(x.m.id)}<h2>${esc(x.m.name)}</h2><p>${dow(d)} ${SLOT[s].toLowerCase()}</p></div><div class="pad"><p class="lead" style="margin-bottom:14px">${facts(x)}${k > P().hh ? '. Cooks tomorrow\'s lunch too.' : ''}</p>
      <div class="acts2"><button class="btn hot" data-a="cook" data-i="${i}" data-s="${s}">${go(x)}</button><button class="btn quiet" data-a="swap" data-i="${i}" data-s="${s}">Swap or move</button><button class="btn quiet" data-a="eat" data-i="${i}" data-s="${s}">${done ? 'Not eaten yet' : 'Ate it'}</button></div>
      ${x.left ? `<h3>To reheat</h3><p>${esc(x.m.reheat)}</p>` : `<h3>Ingredients for ${plural(k, 'serving')}</h3>${ings(x, k)}<h3>Steps</h3><ol class="steps">${x.m.steps.map(t => `<li>${esc(t[0])}${t[1] ? ` <b>${t[1]} min</b>` : ''}</li>`).join('')}</ol>`}</div>`);
  };

  const extra = o => o.extra < -1 ? `<em class="good">Saves $${Math.round(-o.extra)}</em>` : o.extra < 1 ? '<em class="good">Same cost</em>' : `<em>$${Math.round(o.extra)} more</em>`;
  const optRow = (o, i, s) => `<button class="opt" data-a="pick" data-i="${i}" data-s="${s}" data-id="${o.m.id}">${Art.meal(o.m.id)}<span><b>${esc(o.m.name)}</b><small>${took(o.m)}, ${o.m.pro} g protein</small></span>${o.tag || extra(o)}</button>`;
  const swapSheet = (i, s, all) => {
    const wk = week(), x = G.at(wk, i, s), prefs = P(), opts = G.options(wk, prefs, i, s), d = G.add(wk.start, i);
    const have = m => Object.keys(m.ing).filter(id => PRODUCTS[id].bk).every(id => prefs.stock[id] || wk.got?.[id]);
    const resc = opts.filter(o => o.m.rescue).map(o => ({ ...o, tag: have(o.m) ? '<em class="good">In your freezer</em>' : '<em>On your list</em>' })), rest = opts.filter(o => !o.m.rescue).sort((a, b) => s === 'd' && x?.m && !all ? 0 : 0), n = all ? rest.length : 6;
    show(`<div class="pad"><h2>What sounds better?</h2><p class="lead">${dow(d)} ${SLOT[s].toLowerCase()}${x ? ` is ${x.out ? 'a meal out' : esc(x.m.name.toLowerCase())}` : ''}. Your shopping list updates when you swap.</p>
      ${resc.length ? `<h3>${s === 'd' ? 'Faster than takeout' : 'Straight from the freezer'}</h3>${resc.map(o => optRow(o, i, s)).join('')}` : ''}
      <h3>Something else</h3>${s === 'l' && G.canLeft(wk, i) ? `<button class="opt" data-a="pick" data-i="${i}" data-s="l" data-id="=">${Art.meal(wk.days[i - 1].d)}<span><b>Leftovers from the night before</b><small>${esc(MEALS[wk.days[i - 1].d].name)}, ${MEALS[wk.days[i - 1].d].pro} g protein</small></span></button>` : ''}${rest.slice(0, n).map(o => optRow(o, i, s)).join('')}
      ${rest.length > n ? `<button class="link" data-a="swapall" data-i="${i}" data-s="${s}">Show ${rest.length - n} more</button>` : ''}
      ${s !== 'l' && s !== 's' ? `<h3>Trade with another day</h3><div class="days">${[...Array(7)].map((_, j) => `<button data-a="trade" data-i="${i}" data-j="${j}" data-s="${s}" aria-pressed="${j === i}" ${j === i || eaten(wk, j, s) ? 'disabled' : ''} aria-label="${dow(G.add(wk.start, j))}">${dow(G.add(wk.start, j)).slice(0, 2)}</button>`).join('')}</div>` : ''}
      <div class="acts2" style="margin-top:24px">${x?.out ? '' : `<button class="btn quiet" data-a="pick" data-i="${i}" data-s="${s}" data-id="out">I'm eating out</button>`}${x?.m && !x.left ? `<button class="btn quiet" data-a="never" data-i="${i}" data-s="${s}" data-id="${x.m.id}">Never plan this again</button>` : ''}</div></div>`);
  };

  const itemSheet = id => {
    const wk = week(), r = G.list(wk, P()).find(r => r.id === id); if (!r) return;
    const uses = r.uses.filter((u, k, a) => a.findIndex(v => v.id === u.id) === k);
    show(`<div class="pad"><h2>${esc(r.p.name)}</h2><p class="lead">${esc(r.p.size)}, ${money2(r.p.price)}. ${r.count > 1 ? `Get ${r.count}.` : 'Get one.'}</p>
      ${uses.length ? `<h3>What it's for</h3>${uses.map(u => `<button class="opt" data-a="swap" data-i="${u.i}" data-s="${u.slot}">${Art.meal(u.id)}<span><b>${esc(dish(u))}</b><small>${dow(G.add(wk.start, u.i))}, needs ${amount(id, MEALS[u.id].ing[id] * G.servings(wk, u.i, u.slot, P().hh))}</small></span><em>Swap</em></button>`).join('')}<p class="lead" style="margin-top:14px">Sold out? Get the closest thing on the shelf, or swap the meal.</p>` : '<p class="lead" style="margin-top:14px">Keep this in the freezer for nights you would order in. It comes back on the list after you eat it.</p>'}</div>`);
  };

  const settings = (fresh = true) => {
    const p = P(), T = (on, a, t) => `<button data-a="${a}" aria-pressed="${on}">${t}</button>`;
    const hidden = Object.keys(p.hide).filter(k => p.hide[k] && MEALS[k]);
    const stepper = (k, v, by, min, max) => `<div class="step"><button class="round" data-a="num" data-k="${k}" data-n="${-by}" aria-label="Less" ${p[k] <= min ? 'disabled' : ''}>${IC.minus}</button><b>${v}</b><button class="round" data-a="num" data-k="${k}" data-n="${by}" aria-label="More" ${p[k] >= max ? 'disabled' : ''}>${IC.plus}</button></div>`;
    show(`<div class="pad"><h2>Your kitchen</h2><p class="lead">Changes shape the next plan you make.</p>
      <div class="set" style="border:0;margin-top:10px"><span>Protein a day<small>Plans aim for this. Yours has ${week() ? G.avgProtein(week()) : 0} g.</small></span>${stepper('target', p.target + ' g', 10, 80, 170)}</div>
      <div class="set"><span>Nights you cook<small>The other nights are heat and eat. Add one when you're ready.</small></span>${stepper('cook', p.cook, 1, 1, 6)}</div>
      <div class="set"><span>Cooking for<small>Changes the list right away</small></span>${stepper('hh', p.hh, 1, 1, 4)}</div>
      <div class="set"><span>A meal out costs you<small>Used for the money saved figure</small></span>${stepper('out', '$' + p.out, 2, 8, 60)}</div>
      <h3>Your taste</h3><p class="lead" style="margin-bottom:10px">${tasteLine(p)}</p><div class="acts2"><button class="btn quiet" data-a="tastes">Fine-tune it</button><button class="btn quiet" data-a="exam">Take the taste test</button></div>
      <h3>Favorite meals</h3><p class="lead" style="margin-bottom:10px">${p.fav.length ? esc(and(p.fav.map(G.favorite).filter(Boolean).map((f, i) => i ? low(f.name) : f.name))) + '.' : 'Name a few and they get planned more often.'}</p><div class="acts2"><button class="btn quiet" data-a="favs">Change favorites</button></div>
      <h3>Foods you never eat</h3><p class="lead" style="margin-bottom:10px">${p.avoid.length ? esc(and(p.avoid.filter(k => AVOID[k]).map((k, i) => i ? low(AVOID[k]) : AVOID[k]))) + '.' : 'None yet.'}</p><div class="acts2"><button class="btn quiet" data-a="foods">Change foods</button></div>
      <h3>Gym days</h3><p class="lead" style="margin-bottom:10px">These days get an extra protein snack.</p><div class="days">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button data-a="gym" data-d="${d}" aria-pressed="${p.gym.includes(d)}" aria-label="${DAY[d]}">${DAY[d].slice(0, 2)}</button>`).join('')}</div>
      ${hidden.length ? `<h3>Meals you ruled out</h3><div class="toggles">${hidden.map(k => `<button data-a="unhide" data-id="${k}">Bring back ${esc(MEALS[k].name.toLowerCase())}</button>`).join('')}</div>` : ''}
      <h3>Aisle order</h3><p class="lead">No two Trader Joe's are laid out the same. Match yours so the list runs top to bottom.</p>${p.order.map((k, n) => `<div class="set"><span>${SECTIONS[k]}</span><div class="step"><button class="round" data-a="sec" data-n="${n}" data-by="-1" aria-label="Move ${SECTIONS[k]} up" ${n ? '' : 'disabled'}>${IC.u}</button><button class="round" data-a="sec" data-n="${n}" data-by="1" aria-label="Move ${SECTIONS[k]} down" ${n < p.order.length - 1 ? '' : 'disabled'}>${IC.d}</button></div></div>`).join('')}
      <div class="acts2" style="margin-top:22px"><button class="btn hot" data-a="replan">Plan the week again</button></div><p class="lead" style="margin-top:14px;font-size:15px">Protein and calories are added up from package labels where Trader Joe's lists them, and standard values where it does not.</p></div>`, fresh);
  };

  /* ---------- taste ---------- */
  /* mid-sentence, names keep their capital */
  const low = t => /^(BBQ|Brussels|Korean|Philly|Caesar|Cobb|French|Greek|Soyaki|Joe's)/.test(t) ? t : t[0].toLowerCase() + t.slice(1);
  const names = (p, f) => Object.keys(TASTES).filter(t => f(p.taste[t])).map(t => TASTES[t].toLowerCase());
  const and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const tasteLine = p => { const up = names(p, v => v === 2), no = names(p, v => v === -2); return `${up.length ? `Lots of ${esc(and(up))}.` : 'A bit of everything.'}${no.length ? ` No ${esc(and(no))}.` : ''}`; };
  const LEVELS = [[-2, 'Never'], [-1, 'Less'], [0, 'Fine'], [1, 'Like'], [2, 'Love']];
  const tasteRows = taste => Object.entries(TASTES).map(([t, name]) => `<div class="tasterow" role="group" aria-label="${name}"><span>${name}</span><div>${LEVELS.map(([v, l]) => `<button data-a="level" data-t="${t}" data-v="${v}" aria-pressed="${taste[t] === v}">${l}</button>`).join('')}</div></div>`).join('');
  const tasteSheet = (fresh = true) => show(`<div class="pad"><h2>Your taste</h2><p class="lead">Never keeps a meal off your plan. You can still swap it in yourself.</p>${tasteRows(P().taste)}<div class="acts2" style="margin-top:22px"><button class="btn hot" data-a="replan">Plan the week again</button></div></div>`, fresh);

  /* ---------- foods to refuse and favorites ----------
     The same two pickers sit in setup and in settings. Setup keeps the answers until the end,
     settings saves each tap. Typing filters without redrawing, so the keyboard stays up. */
  const plain = t => t.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim();
  const stem = w => w.replace(/(oes|ies)$/, m => m === 'ies' ? 'y' : 'o').replace(/([^s])s$/, '$1');
  /* every word typed has to start a word in the text. 3 for the name itself, 1 for another word for it */
  const hits = (q, name, words = '') => { const need = plain(q).split(' ').filter(Boolean).map(stem), start = t => { const a = plain(t).split(' ').map(stem); return need.length && need.every(n => a.some(w => w.startsWith(n))); }; return start(name) ? 3 : start(name + ' ' + words) ? 1 : 0; };
  const MEAT = ['beef', 'pork', 'chicken', 'turkey', 'fish', 'shellfish'], WHICH = { b: 'breakfasts', l: 'lunches', d: 'dinners' };
  const pref = () => ex ? { ...P(), ...ex.p } : P();
  /* returns false when the change would leave too little to plan a week from */
  const setPref = patch => { if (patch.avoid) { const now = { ...pref(), ...patch }, t = G.room(now).thin; if (t && patch.avoid.length > pref().avoid.length) { toast(`That leaves too few ${WHICH[t]} to plan a week.`); return false; } } if (ex) Object.assign(ex.p, patch); else { Store.savePrefs(patch); render(); } return true; };
  const clash = () => { if (ex) return 0; const wk = week(), a = P().avoid; if (!wk) return 0; let n = 0; for (let i = Math.max(0, G.diff(wk.start, today())); i < 7; i++) for (const s of ['b', 'l', 's', 'd']) if (!eaten(wk, i, s) && G.at(wk, i, s)?.m?.tags.some(t => a.includes(t))) n++; return n; };
  const clashStrip = () => `<button class="strip" data-a="shuffle"><span><b>${plural(clash(), 'meal')} here ${clash() > 1 ? 'have' : 'has'} food you won't eat.</b> Plan this week again</span>${IC.r}</button>`;
  const roomLine = () => { const r = G.room(pref()), n = clash(); return `${r.fit === r.all ? `All ${r.all} meals are in play.` : `${r.fit} of ${r.all} meals still fit you.`}${n ? ` ${plural(n, 'meal')} still on your week ${n > 1 ? 'have' : 'has'} it. Plan the week again to drop ${n > 1 ? 'them' : 'it'}.` : ''}`; };
  const chip = (a, k, t, on) => `<button data-a="${a}" data-k="${esc(k)}" aria-pressed="${on}">${esc(t)}</button>`;
  const box = (kind, hint) => `<label class="find">${IC.find}<input type="text" data-find="${kind}" placeholder="${hint}" aria-label="${hint}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></label>`;
  const foodPicker = () => { const a = pref().avoid; return `<div class="picker foods">${box('food', 'Type a food, like onions')}<div class="toggles quick">${chip('noMeat', 'x', 'All meat and fish', MEAT.every(k => a.includes(k)))}</div>${Object.entries(FOODS).map(([g, f]) => `<section><h3>${g}</h3><div class="toggles">${Object.entries(f).map(([k, t]) => chip('food', k, t, a.includes(k))).join('')}</div></section>`).join('')}<p class="none" hidden></p></div>`; };
  const favPicker = () => `<div class="picker favs">${box('fav', 'Type a meal, like lasagna')}<div class="toggles found" hidden></div><p class="none" hidden></p><div class="toggles mine"></div><div class="popular"><h3>Popular</h3><div class="toggles"></div></div></div>`;
  /* the parts that change on a tap */
  const freshen = root => {
    const f = root.querySelector('.foods'), v = root.querySelector('.favs'), a = pref().avoid, fav = pref().fav;
    if (f) { f.querySelectorAll('[data-a=food]').forEach(b => b.setAttribute('aria-pressed', a.includes(b.dataset.k))); f.querySelector('[data-a=noMeat]').setAttribute('aria-pressed', MEAT.every(k => a.includes(k))); }
    if (v) {
      const at = (k, on) => chip('fav', k, G.favorite(k).name, on);
      v.querySelector('.mine').innerHTML = fav.filter(G.favorite).map(k => at(k, true)).join('');
      const rest = POPULAR.filter(k => !fav.includes(k)); v.querySelector('.popular .toggles').innerHTML = rest.map(k => at(k, false)).join(''); v.querySelector('.popular').hidden = !rest.length;
    }
    const line = root.querySelector('.roomline'); if (line) line.innerHTML = f ? `${a.length ? `<b class="crossed">Won't eat: ${esc(and([...a].reverse().filter(k => AVOID[k]).map(k => low(AVOID[k]))))}</b>` : ''}${esc(roomLine())}` : '';
    const go = root.querySelector('[data-next]'); if (go) go.textContent = f && a.length ? `Never plan ${a.length === 1 ? 'this' : 'these ' + a.length}` : !f && fav.length ? 'Next' : f ? 'I eat everything' : 'Skip this';
  };
  const firstHit = root => [...root.querySelectorAll('section button, .found button')].find(b => !b.hidden && !b.closest('[hidden]') && b.getAttribute('aria-pressed') === 'false');
  const search = el => {
    const root = el.closest('.picker'), q = el.value, none = root.querySelector('.none'), on = plain(q).length > 0; let n = 0;
    if (el.dataset.find === 'food') {
      root.querySelector('.quick').hidden = on;
      root.querySelectorAll('section').forEach(sec => { let any = 0; sec.querySelectorAll('button').forEach(b => { const ok = !on || hits(q, b.textContent, FOODWORDS[b.dataset.k]); b.hidden = !ok; any += ok ? 1 : 0; }); sec.hidden = !any; n += any; });
      const free = UNUSED.find(w => plain(q).length > 2 && hits(q, w)); none.textContent = free ? `No meal here uses ${free}, so you're already set.` : `I can't leave out "${q.trim()}". Check the spelling, or try a simpler word.`;
    } else {
      const pool = [...Object.values(DISHES).map(d => [d.name, d.name, d.words]), ...Object.values(MEALS).filter(m => m.slot !== 's' && !m.rescue && !DISHES[m.name]).map(m => [m.id, m.name, ''])];
      /* "my mom's lasagna" should still find lasagna */
      const long = plain(q).split(' ').filter(w => w.length > 3), find = t => pool.map(([k, name, w]) => [k, name, hits(t, name, w)]).filter(x => x[2]);
      let got = on ? find(q) : []; if (!got.length) for (const w of long.reverse()) { got = find(w); if (got.length) break; }
      got = got.sort((a, b) => b[2] - a[2] || !!DISHES[b[0]] - !!DISHES[a[0]] || a[1].length - b[1].length).slice(0, 8); n = got.length;
      const out = root.querySelector('.found'); out.hidden = !n; out.innerHTML = got.map(([k, name]) => chip('fav', k, name, pref().fav.includes(k))).join('');
      root.querySelector('.popular').style.display = on ? 'none' : ''; none.textContent = `I don't know "${q.trim()}". Try a simpler name, like soup or tacos.`;
    }
    none.hidden = !on || n > 0;
    /* while something is typed, the big button adds it, so it can't be lost by moving on */
    const go = root.closest('dialog').querySelector('[data-next]'), f = on && firstHit(root); if (go) { if (f) { go.textContent = (el.dataset.find === 'food' ? 'Cross off ' : 'Add ') + low(f.textContent); go.dataset.add = 1; } else { delete go.dataset.add; freshen(root.closest('dialog')); } }
  };
  document.addEventListener('input', e => { if (e.target.dataset?.find) search(e.target); });
  document.addEventListener('keydown', e => { const el = e.target; if (e.key !== 'Enter' || !el.dataset?.find) return; e.preventDefault(); const first = firstHit(el.closest('.picker')); if (el.value.trim() && first) first.click(); else el.blur(); });
  /* after a tap: clear what was typed, keep the keyboard if it was up */
  const tapped = el => { const root = el.closest('dialog'), i = el.closest('.picker').querySelector('input'); if (i.value) { i.value = ''; search(i); } freshen(root); };
  const sheetOf = (title, lead, body) => { show(`<div class="pad"><h2>${title}</h2><p class="lead">${lead}</p>${body}<footer class="pin"><p class="lead roomline" role="status"></p><div class="acts2"><button class="btn hot" data-a="replan">Plan the week again</button></div></footer></div>`); freshen(sheet); };

  /* the taste test. Nothing is saved until the last button */
  let ex = null, busy = false, was = '#ffc42e';
  const EAT = { 90: 'Regular', 115: 'Extra', 140: 'I lift' };
  const startExam = () => { was = document.querySelector('meta[name="theme-color"]')?.content || was; ex = { step: 'hello', answers: [], first: !Store.S.prefs?.set, p: { avoid: Store.S.prefs?.set ? [...P().avoid] : [], fav: [...P().fav], cook: P().cook, hh: P().hh, target: Store.S.prefs?.set ? P().target : 115 } }; drawExam(); };
  const drawExam = () => {
    const n = ex.answers.length, back = `<button class="round" data-a="exback" aria-label="Back">${IC.l}</button>`, out = ex.first ? '<i></i>' : `<button class="round" data-a="exshut" aria-label="Close">${IC.x}</button>`;
    const top = (b, mid) => `<header class="extop">${b}${mid}${out}</header>`;
    let h = '';
    if (ex.step === 'hello') h = `${top('<i></i>', '<i></i>')}<div class="exbody hello"><div class="specs"><span>${Art.meal('d_lsou')}</span><span>${Art.meal('d_stk')}</span></div><h1>What do you like to eat?</h1><p>Start with the meals you love, then cross off what you won't eat. Then pick between plates, like an eye exam. About two minutes.</p></div><footer class="exfoot"><button class="btn go" data-a="exgo" data-to="favs">Start</button>${ex.first ? '<button class="btn soft" data-a="exhouse">Skip it</button><p>Skipping gives you steak, eggs and easy comfort food, no beans.</p>' : ''}</footer>`;
    if (ex.step === 'avoid') h = `${top(back, '<i></i>')}<div class="exbody"><h1>Now, what won't you eat?</h1><p>Tap a food to cross it off. It will never show up in your plan.</p>${foodPicker()}<p class="small">This is for taste, not allergies. Trace ingredients like soybean oil aren't counted, so read the label for those.</p></div><footer class="exfoot"><p class="roomline" role="status"></p><button class="btn go" data-next data-a="exgo" data-to="pair">Next</button></footer>`;
    if (ex.step === 'favs') h = `${top(back, '<i></i>')}<div class="exbody"><h1>What do you love?</h1><p>Name a few favorite meals. You'll get those, or the closest thing on the menu.</p>${favPicker()}</div><footer class="exfoot"><button class="btn go" data-next data-a="exgo" data-to="avoid">Next</button></footer>`;
    if (ex.step === 'pair') {
      const q = ex.q ??= G.nextPair(ex.answers, ex.p.avoid, ex.p.fav);
      if (!q) { ex.step = 'basics'; return drawExam(); }
      const lens = (k, no) => `<button class="lens ${k}" data-a="expick" data-pick="${k}"><b>${no}</b><span class="glass">${Art.meal(q[k])}</span><em>${esc(MEALS[q[k]].name)}</em></button>`;
      h = `${top(back, `<div class="prog" role="img" aria-label="Pair ${n + 1} of ${G.asks(ex.p.fav)}">${[...Array(G.asks(ex.p.fav))].map((_, j) => `<i class="${j <= n ? 'on' : ''}"></i>`).join('')}</div>`)}<h1 class="ask">Which looks better, ${2 * n + 1} or ${2 * n + 2}?</h1><div class="pair">${lens('a', 2 * n + 1)}${lens('b', 2 * n + 2)}</div><footer class="exfoot two"><button class="btn soft" data-a="expick" data-pick="both">Both</button><button class="btn soft" data-a="expick" data-pick="no">Neither</button></footer>`;
    }
    if (ex.step === 'basics') {
      const st = (k, v, min, max) => `<div class="step"><button class="round" data-a="exnum" data-k="${k}" data-n="-1" aria-label="Less" ${ex.p[k] <= min ? 'disabled' : ''}>${IC.minus}</button><b>${v}</b><button class="round" data-a="exnum" data-k="${k}" data-n="1" aria-label="More" ${ex.p[k] >= max ? 'disabled' : ''}>${IC.plus}</button></div>`;
      h = `${top(back, '<i></i>')}<div class="exbody"><h1>Three quick ones</h1><div class="set"><span>Nights you'll cook<small>The rest are heat and eat</small></span>${st('cook', ex.p.cook, 1, 6)}</div><div class="set"><span>Cooking for</span>${st('hh', ex.p.hh, 1, 4)}</div><div class="set tall"><span>Protein</span><div class="toggles">${Object.entries(EAT).map(([g, l]) => `<button data-a="exeat" data-g="${g}" aria-pressed="${ex.p.target === +g}">${l}<small>${g} g a day</small></button>`).join('')}</div></div></div><footer class="exfoot"><button class="btn go" data-a="exgo" data-to="done">See my results</button></footer>`;
    }
    if (ex.step === 'done') {
      ex.taste ??= G.readTaste(ex.answers, ex.p.fav);
      const p = { ...P(), ...ex.p, taste: ex.taste }, loved = G.closest(p), top3 = [...new Set([...loved.map(f => f.near[0]).filter(Boolean), ...Object.values(MEALS).filter(m => m.slot === 'd' && !m.rescue && !G.never(m, p) && G.allowed(m, p)).sort((a, b) => G.like(b, p) - G.like(a, p)).map(m => m.id)])].slice(0, 3).map(id => MEALS[id]), lost = loved.filter(f => !f.near.length).map(f => low(f.name));
      /* a taste nobody can serve them any more isn't worth promising */
      const open = t => Object.values(MEALS).some(m => m.slot !== 's' && m.t.includes(t) && G.allowed(m, p)), shown = { ...p, taste: Object.fromEntries(Object.entries(p.taste).filter(([t]) => open(t))) };
      const up = names(shown, v => v > 0), down = names(shown, v => v < 0), same = f => plain(MEALS[f.near[0]].name).includes(stem(plain(f.name))), kept = loved.filter(f => f.near.length && !same(f)).slice(0, 4);
      h = `${top(back, '<i></i>')}<div class="exbody"><h1>Here's your profile</h1><div class="three">${top3.map(m => `<figure>${Art.meal(m.id)}<figcaption>${esc(m.name)}</figcaption></figure>`).join('')}</div>${up.length ? `<p><b>More</b> ${esc(and(up))}.</p>` : '<p>You like a bit of everything.</p>'}${down.length ? `<p><b>Less</b> ${esc(and(down))}.</p>` : ''}${p.avoid.length ? `<p><b>Never</b> ${esc(and(p.avoid.filter(k => AVOID[k]).map(k => low(AVOID[k]))))}.</p>` : ''}${kept.map(f => `<p><b>For ${esc(low(f.name))},</b> ${esc(and(f.near.slice(0, 2).map(id => low(MEALS[id].name))))}.</p>`).join('')}${lost.length ? `<p><b>Left out</b> ${esc(and(lost))}, because of the foods you won't eat.</p>` : ''}<details ${ex.tune ? 'open' : ''}><summary>Something's off? Fix it</summary>${tasteRows(ex.taste)}</details></div><footer class="exfoot"><button class="btn go" data-a="exsave">${ex.first ? 'Build my week' : 'Plan my week again'}</button></footer>`;
    }
    const body = exam.querySelector('.exbody'), y = ex.was === ex.step && body ? body.scrollTop : 0; ex.was = ex.step;
    exam.className = 'at-' + ex.step; exam.innerHTML = h; freshen(exam); if (y) exam.querySelector('.exbody').scrollTop = y;
    exam.querySelector('details')?.addEventListener('toggle', e => { ex.tune = e.target.open; });
    if (!exam.open) { exam.classList.remove('bye'); exam.showModal(); } bar(ex.step === 'avoid' ? '#b3143f' : '#3a1547');
  };
  const bar = c => { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = c; };
  const endExam = () => { ex = null; bar(was); shut(exam); };
  exam.addEventListener('cancel', e => { e.preventDefault(); if (ex && !ex.first) endExam(); });
  /* anyone who already had a plan before the taste test existed keeps the menu they know */
  const settle = () => { const S = Store.S; if (!S.prefs?.set && (S.prefs || S.draft || Object.keys(S.weeks).length)) Store.savePrefs({ set: 'house', taste: HOUSE.taste, avoid: [...new Set([...(S.prefs?.avoid || []), ...HOUSE.avoid])] }); };

  /* ---------- cooking ---------- */
  let lock = null;
  const keepAwake = async () => { try { lock = await navigator.wakeLock?.request('screen'); } catch { } };
  const setCook = c => { ui.cook = c; try { c ? sessionStorage.setItem('ts-cook', JSON.stringify(c)) : sessionStorage.removeItem('ts-cook'); } catch { } };
  const drawCook = (dir = 1) => {
    const c = ui.cook, wk = c && (Store.S.weeks[c.start] || (week()?.start === c.start ? week() : null)), x = wk && G.at(wk, c.i, c.s); if (!x?.m) { setCook(null); return shut(cook); }
    const k = G.servings(wk, c.i, c.s, P().hh), box = k > P().hh;
    const steps = x.left ? [[x.m.reheat]] : x.m.steps, last = steps.length + (x.left ? 0 : 1), n = Math.min(c.n, last), pages = last + 1;
    let body;
    if (!x.left && n === 0) body = `<h2>Get these out</h2>${ings(x, k)}<p class="note">${x.m.min > 4 ? `Also salt, pepper and ${plural(k, 'plate')}.` : 'That\'s everything.'}${box ? ' This cooks tomorrow\'s lunch too.' : ''}</p>`;
    else if (n === last) body = `<div class="plate">${Art.meal(x.m.id)}</div><h2 style="text-align:center">Dinner is served</h2>`.replace('Dinner', SLOT[c.s] === 'After the gym' ? 'Snack' : SLOT[c.s]) + (box ? `<p class="note">Box up half before you sit down. That's tomorrow's lunch.</p>` : '');
    else { const st = steps[x.left ? n : n - 1]; body = `<p class="say">${esc(st[0])}</p>${st[1] ? `<button class="btn timerbtn" data-a="timer" data-m="${st[1]}">${IC.clock}Start ${st[1]} min timer</button>` : ''}`; }
    cook.className = c.s;
    cook.innerHTML = `<div class="chead"><p>${esc(x.m.name)}</p><button class="round" data-a="cookshut" aria-label="Close cooking">${IC.x}</button></div><div class="prog" role="img" aria-label="Step ${n + 1} of ${pages}">${[...Array(pages)].map((_, j) => `<i class="${j <= n ? 'on' : ''}"></i>`).join('')}</div><div id="tslot"></div><div class="stage" style="--from:${dir * 40}px"><div>${body}</div></div>
      <div class="cfoot">${n ? `<button class="btn soft" data-a="cookgo" data-n="-1">Back</button>` : ''}${n === last ? `<button class="btn go" data-a="cookdone">Ate it</button>` : `<button class="btn go" data-a="cookgo" data-n="1">${n === last - 1 ? 'Dish up' : !x.left && n === 0 ? 'Got it all' : 'Next'}</button>`}</div>`;
    if (!cook.open) { cook.showModal(); keepAwake(); }
    $('#tslot').append(tbox);
  };
  const closeCook = () => { document.body.append(tbox); shut(cook); lock?.release?.().catch(() => { }); lock = null; };
  cook.addEventListener('cancel', e => { e.preventDefault(); closeCook(); });

  /* timers keep running when you leave the recipe */
  const tbox = $('#timers'); let timers = [], ac = null;
  try { timers = JSON.parse(sessionStorage.getItem('ts-timers') || '[]'); } catch { }
  const beep = () => { try { ac.resume(); for (let k = 0; k < 6; k++) { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + k * .32; o.frequency.value = k % 2 ? 990 : 740; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .28); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .3); } navigator.vibrate?.([300, 120, 300, 120, 300]); } catch { } };
  const drawTimers = () => {
    for (const t of timers) if (!t.up && Date.now() >= t.end) { t.up = 1; beep(); keepT(); }
    const html = timers.map((t, k) => { const s = Math.max(0, Math.ceil((t.end - Date.now()) / 1000)); return `<button class="timer ${t.up ? 'up' : ''}" data-a="tdone" data-k="${k}" aria-label="${t.up ? 'Timer finished, dismiss' : 'Cancel timer'}">${t.up ? '<b>Time\'s up</b>' : `<b>${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}</b>`}${IC.x}</button>`; }).join('');
    if (tbox.dataset.h !== html) { tbox.dataset.h = html; if (tbox.children.length === timers.length && timers.length && !timers.some((t, k) => !!t.up !== tbox.children[k].classList.contains('up'))) timers.forEach((t, k) => { const s = Math.max(0, Math.ceil((t.end - Date.now()) / 1000)); if (!t.up) tbox.children[k].querySelector('b').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }); else tbox.innerHTML = html; }
  };
  const keepT = () => { try { sessionStorage.setItem('ts-timers', JSON.stringify(timers)); } catch { } };
  setInterval(() => { if (timers.length) drawTimers(); }, 250);

  /* ---------- changes ---------- */
  const setDays = (patch, msg, undo) => {
    const wk = week(), before = {}; for (const i in patch) { before[i] = {}; for (const s in patch[i]) before[i][s] = wk.days[i][s] ?? null; }
    const n0 = new Set(G.list(wk, P()).filter(r => r.left).map(r => r.id)), nw = Store.saveWeek(wk, { days: patch }); ui.start = nw.start === current().start ? null : nw.start;
    const add = G.list(nw, P()).filter(r => r.left && !n0.has(r.id)).length;
    shut(); render(); toast(msg + (add ? ` ${plural(add, 'new thing')} on your list.` : ''), 'Undo', () => { undo?.(); Store.saveWeek(week(), { days: before }); render(); });
  };
  const eat = (i, s) => {
    const wk = week(), on = !eaten(wk, i, s), x = G.at(wk, i, s); Store.saveWeek(wk, { eaten: { [i + s]: on } });
    if (x?.m?.rescue) { const st = {}; for (const id of Object.keys(x.m.ing)) if (PRODUCTS[id].bk) st[id] = !on; Store.savePrefs({ stock: st }); }
    ui.open = null; render(); return on;
  };
  const shuffle = (msg = 'New week, new list.', undo) => {
    const wk = week(), t = today(), prefs = P(), keep = {}; let from = Math.max(0, G.diff(wk.start, t)); if (from > 6) from = 0;
    for (let i = 0; i < 7; i++) if (i < from || G.SLOTS.some(s => eaten(wk, i, s))) keep[i] = wk.days[i];
    const old = wk, shown = { days: Object.fromEntries(Object.entries(wk.days).filter(([i]) => !keep[i])) }, nw = G.plan(wk.start, prefs, { seed: Math.floor(Math.random() * 1e9), keep, prev: [shown, ...recent(wk.start)] });
    if (!nw) return render();
    /* null clears a snack that the new plan does not have, so merging matches */
    for (let i = 0; i < 7; i++) nw.days[i] = { s: null, ...nw.days[i] };
    Store.saveWeek(old); Store.setWeek({ ...week(), days: nw.days, menu: G.MENU }); ui.open = null; ui.fold = null; render();
    toast(msg, 'Undo', () => { undo?.(); Store.setWeek({ ...week(), days: old.days }); render(); });
  };
  const goNext = () => { const s = nextStart(); if (!Store.S.weeks[s]) { const cur = current(); Store.saveWeek(cur); const nw = G.plan(s, P(), { prev: recent(s) }); if (!nw) return; Store.setWeek(nw); } ui.start = s; ui.day = null; ui.open = null; ui.fold = null; if (ui.tab === 'today') location.hash = '#week'; else render(); };

  const fly = (from, ico) => {
    if (calm() || !from) return; const b = $('#bag')?.getBoundingClientRect(), up = b && b.bottom > 40, to = up ? { x: b.left + b.width / 2, y: b.top + b.height * .35 } : { x: 60, y: 16 }, r = from.getBoundingClientRect();
    const el = document.createElement('div'); el.className = 'fly'; el.innerHTML = Art.ico(ico); document.body.append(el);
    const x = r.left, y = r.top, tx = to.x - 22, ty = to.y - 22, mx = (x + tx) / 2 + 30, my = Math.min(y, ty) - 50;
    el.animate([{ transform: `translate(${x}px,${y}px) scale(1)` }, { transform: `translate(${mx}px,${Math.max(6, my)}px) scale(1.5) rotate(-14deg)`, offset: .5 }, { transform: `translate(${tx}px,${ty}px) scale(.8) rotate(20deg)` }], { duration: 480, easing: 'cubic-bezier(.4,0,.5,1)' }).onfinish = () => { el.remove(); $('#bag')?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05,.95)' }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' }); };
  };

  const A = {
    tastes: () => tasteSheet(), exam: () => { shut(); startExam(); },
    level: e => { const v = +e.v; if (ex) { ex.taste[e.t] = v; ex.tune = true; return drawExam(); } Store.savePrefs({ taste: { [e.t]: v } }); tasteSheet(false); },
    exshut: () => endExam(),
    exgo: (e, el) => { if (e.add) return firstHit(exam)?.click(); ex.step = e.to; ex.q = null; ex.taste = null; ex.tune = false; drawExam(); },
    exback: () => {
      if (ex.step === 'favs') ex.step = 'hello';
      else if (ex.step === 'avoid') ex.step = 'favs';
      else if (ex.step === 'pair' && !ex.answers.length) ex.step = 'avoid';
      else if (ex.step === 'done') { ex.step = 'basics'; ex.taste = null; }
      else { ex.step = 'pair'; const { pick, ...q } = ex.answers.pop() || {}; ex.q = q.a ? q : null; }
      drawExam();
    },
    food: (e, el) => { const a = pref().avoid; if (setPref({ avoid: a.includes(e.k) ? a.filter(x => x !== e.k) : [...a, e.k] })) { if (ex) ex.answers = []; tapped(el); } },
    noMeat: (e, el) => { const a = pref().avoid, all = MEAT.every(k => a.includes(k)); if (setPref({ avoid: all ? a.filter(k => !MEAT.includes(k)) : [...new Set([...a, ...MEAT])] })) { if (ex) ex.answers = []; tapped(el); } },
    fav: (e, el) => { const f = pref().fav; if (!f.includes(e.k) && f.length >= 12) return toast('Twelve is plenty. Take one off first.'); setPref({ fav: f.includes(e.k) ? f.filter(x => x !== e.k) : [...f, e.k] }); if (ex) ex.answers = []; tapped(el); },
    foods: () => sheetOf('Foods you never eat', "Tap a food to cross it off. It never shows up in your plan. This is for taste, not allergies. Trace ingredients like soybean oil aren't counted.", foodPicker()),
    favs: () => sheetOf('Favorite meals', "You'll get these, or the closest thing on the menu.", favPicker()),
    exnum: e => { ex.p[e.k] += +e.n; drawExam(); }, exeat: e => { ex.p.target = +e.g; drawExam(); },
    expick: (e, el) => {
      if (busy || !ex?.q) return; busy = true;
      exam.querySelectorAll('.lens').forEach(l => l.classList.add(e.pick === 'both' || l.dataset.pick === e.pick ? 'yes' : 'no'));
      setTimeout(() => { busy = false; if (!ex?.q) return; ex.answers.push({ ...ex.q, pick: e.pick }); ex.q = null; drawExam(); }, calm() ? 0 : 240);
    },
    exhouse: () => { Store.savePrefs({ set: 'house', taste: HOUSE.taste, avoid: HOUSE.avoid, fav: [] }); endExam(); route(); },
    exsave: () => {
      const before = JSON.parse(JSON.stringify(Store.S.prefs || {})), first = ex.first;
      Store.savePrefs({ set: 'quiz', taste: ex.taste, ...ex.p, ...(first ? { gym: ex.p.target >= 140 ? P().gym : [] } : {}) }); endExam();
      if (first) { Store.setDraft(null); route(); } else shuffle('Planned around your taste.', () => Store.savePrefs({ set: before.set, taste: { ...HOUSE.taste, ...before.taste }, avoid: before.avoid || HOUSE.avoid, fav: before.fav || [], cook: before.cook ?? G.DEFAULTS.cook, hh: before.hh ?? 1, target: before.target ?? G.DEFAULTS.target }));
    },
    open: e => { const was = $('.band.open'); ui.open = e.s; const next = $(`.band[data-s="${e.s}"]`); if (!was || !next) return render(); /* toggle in place so the bands can glide */ const h = document.createElement('div'); h.innerHTML = vToday(); for (const s of [was.dataset.s, e.s]) { const o = $(`.band[data-s="${s}"]`), n = h.querySelector(`.band[data-s="${s}"]`); o.innerHTML = n.innerHTML; o.className = n.className; } },
    day: e => { const wk = week(); ui.day = Math.max(0, Math.min(6, dayIndex(wk) + +e.n)); ui.open = null; render(); },
    goday: e => { ui.day = +e.i; ui.open = null; location.hash = '#today'; },
    eat: e => { const i = e.i !== undefined ? +e.i : dayIndex(week()), on = eat(i, e.s); if (sheet.open) shut(); if (on) toast(e.s === 's' ? 'Logged.' : 'Nice. One more meal at home.', 'Undo', () => eat(i, e.s)); },
    cook: e => { const wk = week(); setCook({ start: wk.start, i: e.i !== undefined ? +e.i : dayIndex(wk), s: e.s, n: 0 }); if (sheet.open) { shut(); setTimeout(drawCook, calm() ? 0 : 210); } else drawCook(); },
    cookgo: e => { ui.cook.n = Math.max(0, ui.cook.n + +e.n); setCook(ui.cook); drawCook(+e.n); },
    cookshut: () => { closeCook(); setCook(null); },
    cookdone: () => { const c = ui.cook; timers = []; keepT(); delete tbox.dataset.h; tbox.innerHTML = ''; if (week().start !== c.start) ui.start = c.start; if (!eaten(week(), c.i, c.s)) eat(c.i, c.s); closeCook(); setCook(null); render(); setTimeout(() => toast('Nice. One more meal at home.'), 220); },
    timer: e => { ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.(); timers.push({ end: Date.now() + e.m * 6e4 }); keepT(); drawTimers(); },
    tdone: e => { timers.splice(+e.k, 1); keepT(); delete tbox.dataset.h; drawTimers(); if (!timers.length) tbox.innerHTML = ''; },
    meal: e => mealSheet(+e.i, e.s), swap: e => swapSheet(e.i !== undefined ? +e.i : dayIndex(week()), e.s), swapall: e => swapSheet(+e.i, e.s, true),
    pick: e => { const wk = week(); setDays(G.change(wk, P(), +e.i, e.s, e.id), e.id === 'out' ? 'Taken off the plan.' : 'Swapped.'); },
    trade: e => setDays(G.exchange(week(), P(), e.s, +e.i, +e.j), `Traded with ${dow(G.add(week().start, +e.j))}.`),
    /* clears every remaining spot this week, not only the one you tapped */
    never: e => {
      Store.savePrefs({ hide: { [e.id]: true } });
      let w = week(), patch = {}; const from = Math.max(0, G.diff(w.start, today()));
      for (let i = from; i < 7; i++) {
        if (w.days[i][e.s] !== e.id || eaten(w, i, e.s)) continue;
        const o = G.options(w, P(), i, e.s).find(o => !o.m.rescue); if (!o) continue;
        const p = G.change(w, P(), i, e.s, o.m.id); patch = Store.merge(patch, p); w = G.withDays(w, p);
      }
      setDays(patch, `${MEALS[e.id].name} won't be planned again.`, () => Store.savePrefs({ hide: { [e.id]: false } }));
    },
    unhide: e => { Store.savePrefs({ hide: { [e.id]: false } }); settings(false); render(); },
    settings: () => settings(), close: () => shut(),
    num: e => { const lim = { target: [80, 170], hh: [1, 4], out: [8, 60], cook: [1, 6] }[e.k]; Store.savePrefs({ [e.k]: Math.max(lim[0], Math.min(lim[1], P()[e.k] + +e.n)) }); settings(false); render(); },
    gym: e => { const g = P().gym, d = +e.d; Store.savePrefs({ gym: g.includes(d) ? g.filter(x => x !== d) : [...g, d] }); settings(false); },
    sec: e => { const o = [...P().order], n = +e.n, m = n + +e.by;[o[n], o[m]] = [o[m], o[n]]; Store.savePrefs({ order: o }); settings(false); render(); },
    replan: () => { shut(); shuffle(); }, shuffle: () => shuffle(), nextweek: goNext,
    morecook: () => { const n = P().cook; Store.savePrefs({ cook: n + 1 }); shuffle(`${n + 1} nights of cooking. You've got this.`, () => Store.savePrefs({ cook: n })); }, thisweek: () => { ui.start = null; ui.day = null; ui.fold = null; render(); },
    fold: e => { ui.fold[e.k] = !ui.fold[e.k]; render(); },
    tick: (e, el) => {
      const wk = week(), r = G.list(wk, P()).find(r => r.id === e.id); if (!r) return; const on = !r.done;
      if (on) fly(el.querySelector('.ico'), r.p.ico);
      Store.saveWeek(wk, { got: { [r.id]: on ? r.count : 0 } }); if (r.p.st || G.BACKUP.includes(r.id)) Store.savePrefs({ stock: { [r.id]: on } });
      render(); $(`[data-a="tick"][data-id="${r.id}"]`)?.focus({ preventScroll: true });
    },
    ranout: e => { Store.savePrefs({ stock: { [e.id]: false } }); render(); toast(`${PRODUCTS[e.id].name} is back on the list.`, 'Undo', () => { Store.savePrefs({ stock: { [e.id]: true } }); render(); }); },
    item: e => itemSheet(e.id),
    owntick: e => { const o = week().own[e.k]; Store.saveWeek(week(), { own: { [e.k]: { t: o.t, ok: !o.ok } } }); render(); },
    owndel: e => { const o = week().own[e.k]; Store.saveWeek(week(), { own: { [e.k]: { t: '', ok: false } } }); render(); toast(`${o.t} removed.`, 'Undo', () => { Store.saveWeek(week(), { own: { [e.k]: { ...o } } }); render(); }); },
    copy: async () => {
      const wk = week(), p = P(), rows = G.list(wk, p).filter(r => r.left), own = Object.values(wk.own || {}).filter(o => o?.t && !o.ok);
      const line = r => `- ${r.left > 1 ? r.left + ' x ' : ''}${r.p.name} (${r.p.size})`, part = (t, a) => a.length ? `${t}\n${a.join('\n')}` : '';
      const text = [...p.order.map(k => part(SECTIONS[k], rows.filter(r => r.p.sec === k).map(line))), part('Anything else', own.map(o => '- ' + o.t))].filter(Boolean).join('\n\n');
      try { await navigator.clipboard.writeText(text); toast('List copied. Paste it anywhere.'); } catch { show(`<div class="pad"><h2>Your list</h2><p class="lead">Press and hold to copy.</p><pre style="white-space:pre-wrap;font:inherit">${esc(text)}</pre></div>`); }
    }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && A[b.dataset.a]) A[b.dataset.a](b.dataset, b); });
  document.addEventListener('submit', e => { e.preventDefault(); const inp = $('#own'), t = inp?.value.trim(); if (!t) return; inp.value = ''; Store.saveWeek(week(), { own: { ['o' + Date.now().toString(36)]: { t, ok: false } } }); render(); $('#own').focus(); });
  document.addEventListener('keydown', e => { if (e.target.matches('input') || e.metaKey || e.ctrlKey || e.altKey) return; const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!n) return; if (exam.open) return; if (cook.open) { const b = cook.querySelector(`[data-a="cookgo"][data-n="${n}"]`); b?.click(); } else if (!sheet.open && ui.tab === 'today') A.day({ n }); });
  addEventListener('hashchange', route);
  /* a phone left open overnight should wake up on the right day */
  let seen = today(); document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (cook.open) keepAwake(); if (seen !== today()) { seen = today(); ui.day = null; ui.start = null; } ui.open = null; if (!sheet.open && !ex) render(); });
  addEventListener('claude:export', e => { const wk = week(); if (ui.tab === 'shop') e.detail.setRows('#list', G.list(wk, P()).map(r => ({ Item: r.p.name, Size: r.p.size, Count: r.count, Price: money2(r.p.price * r.count), Section: SECTIONS[r.p.sec], Got: r.done || r.home ? 'yes' : 'no' }))); });
  window.claude?.hot?.snapshot?.(() => ({ own: $('#own')?.value || '', start: ui.start, day: ui.day }));

  let up = false;
  Store.connect(() => { settle(); if (!Store.S.prefs?.set) { if (!ex) startExam(); return; } if (ex?.first) endExam(); if (!up) { up = true; route(); if (ui.cook) drawCook(); if (timers.length) drawTimers(); } else render(); });
  window.claude?.hot?.ready?.(d => { if (!d || !Store.S.prefs?.set) return; ui.start = d.start ?? null; ui.day = d.day ?? null; if (up) { render(); if (d.own && $('#own')) $('#own').value = d.own; } });
}
