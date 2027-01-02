/* Pizzaura Games - schermo in piedi, orizzontale (solo per Rise of Pizza) e tablet. Ogni schermata ragiona in misure "logiche": il telefono in piedi
   è largo quanto è largo, in orizzontale è alto almeno 400, sul tablet tutto si ingrandisce. Se il telefono non si può girare davvero, si gira la pagina.
   La scelta resta su questo telefono: su un altro può essere diversa */
const Schermo = (() => {
  const KEY = 'pizzaura-verso', H = document.documentElement, B = document.body, A = () => window.PizzauraApp, SOGLIE = { w: [350, 375, 379], h: [480, 560, 620, 640, 690] };
  let scelto = ''; try { scelto = localStorage.getItem(KEY) || ''; } catch (e) { } if (scelto !== 'v' && scelto !== 'o') scelto = '';
  let W = 0, L = 0, s = 1, rot = 0, ox = 0, modo = 'v', tab = false, rw = 0, rh = 0, paziente = 0, timer = 0, rise = false; const dito = matchMedia('(pointer:coarse)').matches;
  /* dal punto toccato sul vetro al punto della pagina */
  const dentro = (x, y) => rot === 90 ? [y / s, (rw - x) / s] : rot === -90 ? [(rh - y) / s, x / s] : [(x - ox) / s, y / s], dritto = () => !rot && s === 1 && !ox;
  const orig = Element.prototype.getBoundingClientRect, prop = k => Object.getOwnPropertyDescriptor(MouseEvent.prototype, k).get, CX = prop('clientX'), CY = prop('clientY'); let messo = false;
  /* i giochi leggono dito e posizioni come sempre: ci pensa questo a raddrizzarli */
  function toppa() {
    if (messo) return; messo = true; const lg = (k, i) => Object.defineProperty(MouseEvent.prototype, k, { configurable: true, enumerable: true, get() { const x = CX.call(this), y = CY.call(this); return dritto() ? (i ? y : x) : dentro(x, y)[i]; } }); lg('clientX', 0); lg('clientY', 1); lg('x', 0); lg('y', 1);
    Element.prototype.getBoundingClientRect = function () { const r = orig.call(this); if (dritto()) return r; const a = dentro(r.left, r.top), b = dentro(r.right, r.bottom), x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]); return new DOMRect(x, y, Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])); };
  }
  const scrive = () => { const e = document.activeElement; return !!e && (e.tagName === 'TEXTAREA' || e.tagName === 'INPUT' && !/range|checkbox|button/.test(e.type)); };
  function misura(forza) {
    const w = H.clientWidth, h = H.clientHeight; if (!w || !h) return; const tastiera = !forza && scrive() && w === rw && h < rh; rw = w; rh = Math.max(tastiera ? rh : 0, h); const alto = h;
    const naturale = w > rh ? 'o' : 'v'; tab = Math.min(w, rh) >= 560 || !dito && w > 700; modo = !rise ? 'v' : scelto || naturale; rot = 0; ox = 0;
    if (modo !== naturale) { if (performance.now() < paziente) { clearTimeout(timer); timer = setTimeout(() => misura(1), paziente - performance.now() + 30); modo = naturale; } else if (modo === 'o') rot = 90; else if (!tab) rot = -90; else ox = -1; }
    const a = rot ? rh : w, b = rot ? w : rh; /* larga e alta come la vede chi gioca */
    s = modo === 'o' ? (b >= 560 ? Math.max(1, b / 600) : b < 400 ? Math.max(.7, b / 400) : 1) : tab ? Math.max(1, Math.min(a / 600, b / 740)) : 1; if (Math.abs(s - 1) < .015) s = 1;
    W = a / s; L = (tastiera && !rot ? alto : b) / s; if (rot && tastiera) W = alto / s; if (ox) { W = Math.min(a / s, 640); ox = Math.round((a - W * s) / 2); if (ox < 1) ox = 0; }
    const S = B.style; if (dritto()) { S.cssText = ''; W = w; L = h; ['--vw', '--vh', '--vmin', '--vmax'].forEach(k => H.style.removeProperty(k)); }
    else { toppa(); S.cssText = `position:fixed;left:0;top:0;margin:0;width:${W}px;height:${L}px;transform-origin:0 0;transform:${rot === 90 ? `translate(${rw}px,0) rotate(90deg)` : rot === -90 ? `translate(0,${rh}px) rotate(-90deg)` : `translate(${ox}px,0)`} scale(${s})`; H.style.setProperty('--vw', W / 100 + 'px'); H.style.setProperty('--vh', L / 100 + 'px'); H.style.setProperty('--vmin', Math.min(W, L) / 100 + 'px'); H.style.setProperty('--vmax', Math.max(W, L) / 100 + 'px'); }
    const C = H.classList; C.toggle('oriz', modo === 'o'); C.toggle('tab', tab); C.toggle('basso', modo === 'o' && L <= 480); C.toggle('girato', !!rot); SOGLIE.w.forEach(n => C.toggle('w' + n, W <= n)); SOGLIE.h.forEach(n => C.toggle('h' + n, L <= n));
  }
  /* il telefono si gira da solo se può: con l'app nuova sempre, nel browser solo se installata; se no si gira la pagina */
  function chiedi(v) {
    const a = A(); if (a && a.orienta) { paziente = performance.now() + 1500; try { a.orienta(v); } catch (e) { paziente = 0; } return; }
    const o = window.screen && screen.orientation; if (o && o.lock && matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches) { paziente = performance.now() + 900; const no = () => { paziente = 0; cambia(); }; try { if (v) o.lock(v === 'o' ? 'landscape' : 'portrait').catch(no); else { o.unlock(); paziente = 0; } } catch (e) { no(); } }
  }
  const cambia = () => { misura(1); dispatchEvent(new Event('resize')); };
  /* fuori da Rise of Pizza si sta in piedi; dentro come si è scelto, e se non si è ancora scelto come si tiene il tablet */
  const gira = () => { chiedi(!rise ? (tab ? '' : 'v') : scelto || (tab ? '' : 'v')); cambia(); };
  function scegli(v) { scelto = v === 'o' || v === 'v' ? v : ''; try { scelto ? localStorage.setItem(KEY, scelto) : localStorage.removeItem(KEY); } catch (e) { } gira(); document.dispatchEvent(new CustomEvent('verso', { detail: modo })); }
  misura(1); if (matchMedia('(display-mode:standalone)').matches && !A()) chiedi(tab ? '' : 'v'); addEventListener('resize', e => e.isTrusted && misura(), true); document.addEventListener('focusin', () => { if (modo === 'o' && scrive()) try { A()?.scrive?.(true); } catch (e) { } }); document.addEventListener('focusout', () => { try { A()?.scrive?.(false); } catch (e) { } }); document.addEventListener('focusout', () => setTimeout(() => { if (!scrive() && H.clientHeight !== rh) cambia(); }, 350));
  return { scegli, dentro, rise(si) { if (si === rise) return; rise = si; const m = modo; if (scelto === 'o' || scelto === 'v' && tab || tab) gira(); else cambia(); return m !== modo; }, get W() { return W; }, get H() { return L; }, get scala() { return s; }, get modo() { return modo; }, get scelto() { return scelto; }, get oriz() { return modo === 'o'; }, get tab() { return tab; }, get rot() { return rot; }, get puoGirare() { return !!(A() && A().orienta); } };
})();
