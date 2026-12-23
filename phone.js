/* Only in the phone version: works offline, colours the status bar, and shows how to install. */
{
  /* A new version loads in the background, then the page swaps to it: at once if nobody has touched anything yet,
     otherwise the next time the app is put away. Never in the middle of a quiz, a recipe or a timer. */
  if ('serviceWorker' in navigator) {
    const sw = navigator.serviceWorker, had = !!sw.controller; let touched = false, fresh = false;
    for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { touched = true; }, { once: true, capture: true });
    const busy = () => !!document.querySelector('dialog[open]') || !!document.querySelector('#timers')?.childElementCount;
    const swap = () => { if (fresh && !(touched && busy())) location.reload(); };
    sw.addEventListener('controllerchange', () => { if (!had || fresh) return; fresh = true; if (!touched) swap(); });
    sw.register('sw.js').then(r => document.addEventListener('visibilitychange', () => { document.hidden ? swap() : r.update().catch(() => { }); })).catch(() => { });
  }

  const bar = document.querySelector('meta[name="theme-color"]'), view = document.getElementById('view');
  const paint = () => { let el = view.querySelector('header'); while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== 'rgba(0, 0, 0, 0)') { bar.content = c; return; } el = el.parentElement; } };
  new MutationObserver(paint).observe(view, { attributes: true, attributeFilter: ['data-tab'] });

  const installed = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const touch = matchMedia('(pointer: coarse)').matches, KEY = 'three-square-install';
  let seen = false; try { seen = localStorage.getItem(KEY) === 'no'; } catch { }
  const ask = (body, act) => {
    const d = document.getElementById('install') || document.body.appendChild(Object.assign(document.createElement('dialog'), { id: 'install' }));
    d.innerHTML = `<img src="icon-192.png" alt="" width="84" height="84"><h2>Put it on your phone</h2>${body}<button class="btn soft" data-x>Not now</button>`;
    d.querySelector('[data-x]').onclick = () => { try { localStorage.setItem(KEY, 'no'); } catch { } d.close(); };
    d.querySelector('[data-go]')?.addEventListener('click', () => { d.close(); act(); });
    if (!d.open) d.showModal();
  };
  const share = '<svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M8 7l4-4 4 4M7 11H5.5v9.5h13V11H17"/></svg>';
  /* only Apple's browsers have navigator.standalone, and they have no install button to call */
  if (touch && !installed() && !seen && 'standalone' in navigator) ask(`<p>Do this first. Your plan is saved inside the app, so start there.</p><ol><li>Tap Share ${share} in Safari</li><li>Choose <b>Add to Home Screen</b></li><li>Open Three Square from your home screen</li></ol>`);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); if (touch && !seen) ask('<p>It opens full screen, works with no signal in the store, and keeps your plan on this phone.</p><button class="btn hot" data-go>Install</button>', () => e.prompt()); });
}
