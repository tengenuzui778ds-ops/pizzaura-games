/* Pizzaura Games - cielo, avvio, schermate, partite */
const VERSIONE = '3.4.0';

/* ---------- sfondo dipinto, con le cose che cadono davanti ---------- */
const Cielo = (() => {
  const cv = $('#cielo'), c = cv.getContext('2d'), sf = $('#sfondo'), St = $$('i', sf), vel = $('b', sf); let w = 0, h = 0, last = 0, t = 0, acceso = true, giro = 0, forza = 1, dentro = null, P = [], sy = 0, ox = 0, tx = 0, ora = 0, quale = '', Q = [];
  const GRANI = { piazza: 'polvere', orto: 'polvere', golfo: 'polvere', notte: 'lucciole', dolce: 'zucchero', forno: 'braci', neve: 'neve', neon: 'gocce', mare: 'bolle', tempio: 'lucciole', spazio: 'astri', oro: 'oro' };
  const tema = () => Dati.d.tema;
  const nuovo = (p, su) => { const z = Math.random(); return Object.assign(p, { k: pick(Art.GIRI), z, x: Math.random() * w, y: su ? -90 : Math.random() * h, s: 22 + z * z * 70, v: 38 + z * 125, g: Math.random(), vg: (.12 + Math.random() * .3) * (Math.random() < .5 ? -1 : 1), r: Math.random() * 6, o: Math.random() * 6 }); };
  const semina = () => { P = Array.from({ length: Math.min(64, Math.round(w * h / 9000) + 9) }, () => nuovo({}, false)).sort((a, b) => a.z - b.z); };
  function misura() { w = innerWidth; h = innerHeight; cv.width = w * Art.DPR; cv.height = h * Art.DPR; semina(); Q = Array.from({ length: 64 }, (_, i) => ({ x: Math.random(), y: Math.random(), z: Math.random(), o: Math.random() * TAU, i })); }
  /* immagine di sfondo: due strati che si danno il cambio, più quello sfocato per i menù */
  function sfondo(velo) {
    const id = tema(); sf.classList.toggle('velo', !!velo); if (id === quale) return; quale = id; const nuova = St[1 - ora], vecchia = St[ora]; vel.style.backgroundImage = sfoc('sb_' + id); sf.style.setProperty('--base', coloreTema(id));
    const metti = () => { if (quale !== id) return; nuova.style.backgroundImage = `url(${Art.src('tema:' + id)})`; nuova.classList.add('su'); vecchia.classList.remove('su'); ora = 1 - ora; }, i = Art.img('tema:' + id); Art.pronta(i) ? metti() : i.addEventListener('load', metti, { once: true });
  }
  function grani(id) {
    const g = GRANI[id], N = (n, f) => { for (let i = 0; i < n; i++) f(Q[i], i); }; c.save();
    if (g === 'polvere') N(26, q => { const y = (q.y - t * (.006 + q.z * .012)) % 1, yy = (y < 0 ? y + 1 : y) * h; c.globalAlpha = (.25 + .35 * Math.sin(t * .9 + q.o)) * (q.z + .3); Art.disc(c, q.x * w + Math.sin(t * .4 + q.o) * 26, yy, 1 + q.z * 2.4, '#fff3c4'); });
    else if (g === 'lucciole') N(24, q => { const x = q.x * w + Math.sin(t * .5 + q.o) * 34, y = h * (.42 + q.y * .55) + Math.cos(t * .37 + q.o * 2) * 26, a = Math.max(0, Math.sin(t * 1.1 + q.o * 3)); if (a < .02) return; c.globalAlpha = a; Art.disc(c, x, y, 11, Art.rad(c, x, y, 11, 'rgba(255,240,130,.75)', 'rgba(255,220,90,0)')); Art.disc(c, x, y, 1.9, '#fffbd6'); });
    else if (g === 'zucchero') N(40, q => { const y = ((q.y + t * (.03 + q.z * .05)) % 1) * (h + 40) - 20; c.save(); c.translate(q.x * w + Math.sin(t + q.o) * 10, y); c.rotate(t * (q.z - .5) * 3 + q.o); c.fillStyle = ['#ff6fa3', '#ffd84a', '#7fdcff', '#a7e86b', '#fff', '#c89bff'][q.i % 6]; Art.rr(c, -5, -1.6, 10, 3.2, 1.6); c.fill(); c.restore(); });
    else if (g === 'braci') N(34, q => { const k = (t * (.07 + q.z * .1) + q.y) % 1; c.globalAlpha = (1 - k) * .95; Art.disc(c, w * (.12 + q.x * .76) + Math.sin(t * 2 + q.o) * 18, h * (.86 - k * .82), 1 + q.z * 2.2, q.i % 3 ? '#ffb347' : '#ffe28a'); });
    else if (g === 'neve') N(64, q => { const y = ((q.y + t * (.035 + q.z * .07)) % 1) * (h + 20) - 10; c.globalAlpha = .45 + q.z * .5; Art.disc(c, q.x * w + Math.sin(t * .8 + q.o) * (10 + q.z * 22), y, 1 + q.z * 3, '#fff'); });
    else if (g === 'gocce') { c.lineCap = 'round'; N(54, q => { const y = ((q.y + t * (.8 + q.z * .7)) % 1) * (h + 60) - 40, l = 10 + q.z * 18; c.globalAlpha = .12 + q.z * .26; c.lineWidth = .7 + q.z; c.strokeStyle = q.i % 7 ? '#cfe6ff' : '#ff9ae8'; c.beginPath(); c.moveTo(q.x * w, y); c.lineTo(q.x * w - l * .14, y + l); c.stroke(); }); }
    else if (g === 'bolle') N(26, q => { const k = (q.y + t * (.03 + q.z * .05)) % 1, r = 2 + q.z * 8, x = q.x * w + Math.sin(t * 1.3 + q.o) * 12, y = h * (1.05 - k * 1.1); c.globalAlpha = .55; c.lineWidth = 1.2; c.strokeStyle = 'rgba(225,250,255,.9)'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); Art.disc(c, x - r * .35, y - r * .35, r * .22, '#fff'); });
    else if (g === 'astri') { N(50, q => { c.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * (.5 + q.z) + q.o)); Art.disc(c, q.x * w, q.y * h * .75, .6 + q.z * 1.5, '#fff6dc'); }); const k = (t % 7) / 1.1; if (k < 1) { const x = w * (.95 - k * .8), y = h * (.06 + k * .24), L = c.createLinearGradient(x, y, x + 90, y - 28); L.addColorStop(0, '#fff'); L.addColorStop(1, 'rgba(255,255,255,0)'); c.globalAlpha = Math.sin(k * Math.PI); c.strokeStyle = L; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 90, y - 28); c.stroke(); } }
    else if (g === 'oro') N(44, q => { const y = ((q.y + t * (.025 + q.z * .05)) % 1) * h, a = Math.abs(Math.sin(t * (1.5 + q.z * 2) + q.o)); c.globalAlpha = a; stella(c, q.x * w + Math.sin(t * .6 + q.o) * 14, y, 1.5 + q.z * 4 * a, q.o, q.i % 4 ? '#ffd85a' : '#fff6cf'); });
    c.restore();
  }
  /* i pezzi cadono sempre, in ogni schermata: la tela sta in fondo a tutto, dietro a scritte, carte e pulsanti */
  function disegna() {
    c.setTransform(Art.DPR, 0, 0, Art.DPR, 0, 0); c.clearRect(0, 0, w, h); const cadi = p => Art.giro(c, p.k, p.x + ox * (4 + p.z * 26), p.y - sy * (.05 + p.z * .3), p.s, p.g, p.r);
    P.forEach(p => p.z < .5 && cadi(p)); if (!dentro) grani(tema()); P.forEach(p => p.z >= .5 && cadi(p));
  }
  function passo(dt) { t += dt; ox += (tx - ox) * Math.min(1, dt * 4); P.forEach(p => { p.y += p.v * dt * forza; p.x += Math.sin(t + p.o) * 10 * dt; p.g += p.vg * dt * (forza > 1 ? 3 : 1); p.r += p.vg * .5 * dt; if (p.y - sy * (.05 + p.z * .3) > h + 70) { nuovo(p, true); p.y += sy * (.05 + p.z * .3); } }); }
  const loop = q => { const id = giro; if (!acceso) return; const dt = Math.min(.05, (q - last) / 1000 || 0); last = q; passo(dt); disegna(); requestAnimationFrame(x => id === giro && loop(x)); };
  addEventListener('resize', () => { misura(); if (acceso) disegna(); }); addEventListener('pointermove', e => { tx = (e.clientX / w - .5) * 2; }, { passive: true }); misura();
  return {
    /* la stessa cascata vale per tutte le schermate: dentro = la sezione del gioco che la ospita dietro di sé */
    accendi(si, dove = null) { if (si === acceso && giro && dove === dentro) return; if (dove !== dentro || cv.parentNode !== (dove || document.body)) { dentro = dove; dove ? dove.prepend(cv) : sf.after(cv); } sy = 0; acceso = si; giro++; sf.hidden = !si || !!dove; if (si) { if (CALMO()) disegna(); else requestAnimationFrame(loop); } }, tocca() { forza = 6; setTimeout(() => forza = 1, 900); },
    scorri(y) { sy = y; sf.style.setProperty('--sy', (-Math.min(60, y * .07)).toFixed(1) + 'px'); if (CALMO() && acceso) disegna(); }, ridisegna: disegna, sfondo, semina
  };
})();

/* ---------- schermata di avvio: la pizza si fa da sola ---------- */
async function Avvio() {
  const el = $('#avvio'); if (!el) return; const cv = $('canvas', el), c = cv.getContext('2d'), bar = $('.cottura i', el), tx = $('.cottura span', el); let fatto = 0; const primi = ['tema:forno', 'pizza:cruda', 'pizza:vuota', 'pizza:bianca', 'impasto', 'salame', 'basilico', 'logo'];
  const resto = ['pizza:margherita', 'r:_mini', 'r:e_forno', 'nube', 'piatto', 'aura1', 'tema:' + Dati.d.tema, ...Art.GIRI.map(k => 'giro:' + k), Dati.d.avatar + '-ciao', ...Object.keys(GIOCHI).map(k => 'copertina:' + k), 'fetta', 'pomodoro', 'moneta', 'corona', 'fetta-ciao', 'pomodoro-ciao', 'fungo-ciao'], tot = primi.length + resto.length;
  tx.textContent = T('Accendo il forno'); const passo = q => k => { bar.style.width = clamp((q + k * (q ? resto.length : primi.length)) / tot * 100, 4, 100) + '%'; }; await Art.carica(primi, passo(0)); const via = Art.carica(resto, passo(primi.length)).then(() => { fatto = 1; if (CALMO()) Cielo.ridisegna(); });
  if (CALMO()) { await Promise.race([via, attendi(6000)]); el.remove(); return; }
  const misura = () => { cv.width = innerWidth * Art.DPR; cv.height = innerHeight * Art.DPR; }; misura(); addEventListener('resize', misura); let salta = false; el.onclick = () => salta = true; const R0 = rng(4), top = [...Art.scatter(R0, 7, [], .56, .1).map((p, i) => ['salame', p[0], p[1], .34, i * .055, R0() * 6]), ...Art.scatter(R0, 4, [], .5, .1).map((p, i) => ['basilico', p[0], p[1], .4, .42 + i * .07, R0() * 6])];
  const E = { out: k => 1 - Math.pow(1 - k, 3), bk: k => { const s = 1.9; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); } }, f = (t, a, b) => clamp((t - a) / (b - a), 0, 1), briciole = Array.from({ length: 34 }, () => [R0() * TAU, .5 + R0() * .9, 3 + R0() * 6]); let t0 = 0, uscita = 0, suo = {};
  const una = (k, s) => { if (!suo[k]) { suo[k] = 1; Suono(s); } };
  await new Promise(fine => {
    const giro = q => {
      if (!t0) t0 = q; let t = (q - t0) / 1000; const W = innerWidth, H = innerHeight, r = Math.min(W * .36, H * .22), x = W / 2, y = H * .43; c.setTransform(Art.DPR, 0, 0, Art.DPR, 0, 0); c.fillStyle = '#2a0f0a'; c.fillRect(0, 0, W, H); { const zo = 1.05 + t * .012; c.save(); c.translate(W / 2, H * .62); c.scale(zo, zo); Art.riempi(c, 'tema:forno', -W / 2, -H * .62, W, H); c.restore(); } c.fillStyle = Art.rad(c, x, y, H * .7, 'rgba(255,150,40,.28)', 'rgba(60,10,0,.12)', 'rgba(20,4,2,.72)'); c.fillRect(0, 0, W, H); { const v = Art.rad(c, W / 2, H * .82, W * .8, `rgba(255,140,40,${.26 + .1 * Math.sin(t * 9) * Math.sin(t * 5.3)})`, 'rgba(255,90,10,0)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
      for (let i = 0; i < 30; i++) { const k = (t * (.1 + i % 5 * .025) + i * .137) % 1; c.globalAlpha = (1 - k) * .9; Art.disc(c, W * ((i * 97 % 100) / 100) + Math.sin(t * 2 + i) * 18, H * (.9 - k * .85), 1.2 + i % 3, i % 3 ? '#ffb347' : '#ffe28a'); } c.globalAlpha = 1;
      const a = f(t, 0, .38), b = f(t, .38, .85), s = f(t, .8, 1.2), m = f(t, 1.12, 1.55), z = f(t, 2.3, 2.62); const sp = E.bk(b);
      if (a < 1) { const yy = lerp(-r * 1.4, y, a * a); Art.oval(c, x, y + r * .75, r * .6 * a, r * .12 * a, 0, 'rgba(40,0,0,.35)'); put(c, 'impasto', x, yy, r * 1.15); } else {
        una('a', 'tonfo'); c.save(); c.translate(x, y); const pulse = 1 + Math.sin(Math.min(1, z) * Math.PI) * .07; c.scale(pulse, pulse); Art.oval(c, 5, r * .1, r * sp, r * sp, 0, 'rgba(40,0,0,.35)'); c.rotate((1 - E.out(b)) * 2.4 + t * .12); const sc = lerp(.5, 1, sp); put(c, 'pizza:cruda', 0, 0, r * 2 * sc);
        const cerchio = (n, k) => { if (k <= 0) return; c.save(); c.beginPath(); const R1 = rng(3); Art.blob(c, 0, 0, r * 1.06 * E.out(k), .05 * (1 - k), 16, R1); c.clip(); put(c, n, 0, 0, r * 2); c.restore(); }; if (s > 0) una('s', 'splat'); cerchio('pizza:vuota', s); if (m > 0) una('m', 'swish'); cerchio('pizza:bianca', m);
        if (t > 1.5) top.forEach(([k, px, py, sz, d, an], i) => { const g = f(t, 1.5 + d, 1.74 + d); if (g <= 0) return; if (g >= 1) una('t' + i, 'tap'); const e = g * g, hh = (1 - e) * r * 1.5; Art.oval(c, px * r + 3, py * r + 5, sz * r * .42, sz * r * .4, 0, `rgba(60,10,0,${.3 * e})`); put(c, k, px * r, py * r - hh, sz * r * (1 + (1 - e) * .8), an, Math.min(1, g * 3)); }); c.restore();
        if (z > 0) { una('z', 'giusto'); c.save(); c.translate(x, y); c.strokeStyle = `rgba(255,240,190,${1 - z})`; c.lineWidth = 12 * (1 - z) + 1; c.beginPath(); c.arc(0, 0, r * (1 + z * .9), 0, TAU); c.stroke(); briciole.forEach(([an, d, s2]) => { c.globalAlpha = 1 - z; Art.disc(c, Math.cos(an) * r * (1 + z * d), Math.sin(an) * r * (1 + z * d), s2 * (1 - z * .5), '#ffd45c'); }); c.restore(); c.globalAlpha = 1; } }
      const wt = E.bk(f(t, .5, .95)); c.save(); c.translate(x, y + r + Math.min(96, H * .12)); c.scale(wt, wt); c.font = `400 ${Math.min(58, W * .15)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = '#5a0a0d'; c.strokeText('Pizzaura', 0, 6); c.lineWidth = 11; c.strokeStyle = '#d9281c'; c.strokeText('Pizzaura', 0, 0); c.fillStyle = '#fff8ea'; c.fillText('Pizzaura', 0, 0); c.restore();
      if (!uscita && (fatto || t > 9) && (t > 2.7 || salta)) { uscita = 1; el.classList.add('via'); setTimeout(fine, 480); } if (el.isConnected && uscita < 2) requestAnimationFrame(giro);
    }; requestAnimationFrame(giro);
  }); uscita = 2; removeEventListener('resize', misura); el.remove();
}

/* ---------- schermate ---------- */
const vista = $('#vista'); let qui = '', partita = null, ultimaTab = 'home', ultimoGioco = '';
const TAB = [['home', 'fetta', 'Home'], ['solo', 'bocconcino-ciao', 'Da solo'], ['insieme', 'pizza:margherita', 'Insieme'], ['rise', 'r:e_forno', 'Rise'], ['profilo', '', 'Profilo']];
function barraTab() {
  const n = $('#tab'), i = TAB.findIndex(x => x[0] === qui), k = lingua() + Dati.d.avatar; if (!n.children.length || n.dataset.l !== k) { n.dataset.l = k; n.innerHTML = `<i class="goccia"></i>` + TAB.map(([id, a, t]) => `<button data-vai="${id}">${Art.tag(a || Dati.d.avatar + '-ciao', 34)}<span>${T(t)}</span></button>`).join(''); }
  n.style.setProperty('--i', Math.max(0, i)); $$('button', n).forEach((b, k) => k === i ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
}
const inLista = (g, m) => g.modo === m || g.anche === m, elenco = m => Object.entries(GIOCHI).filter(([, g]) => inLista(g, m));
const NUOVI = ['circa', 'question', 'disegna'], VETRINA = ['impostor', 'circa', 'question', 'draft', 'quiz', 'disegna', 'chisono', 'scacchi', 'gira', 'affetta'];
const lungo = g => T(g.nome).split(' ').some(w => w.length > 10) ? 'lungo' : '';
const badge = id => !Dati.d.giocate[id] && NUOVI.includes(id) ? `<i class="nuovo">${T('Nuovo')}</i>` : '';
const tessere = m => { const L = elenco(m).sort((a, b) => !!b[1].larga - !!a[1].larga || NUOVI.includes(b[0]) - NUOVI.includes(a[0])); return `<div class="griglia">${L.map(([id, g], i) => `<button class="tessera ${g.larga ? 'larga' : ''}" data-gioco="${id}" style="--bg:${g.bg};--fg:${g.fg};animation-delay:${Math.min(i, 9) * 45}ms"><img src="${Art.src('copertina:' + id)}" alt="" loading="lazy">${badge(id)}<div><strong class="${lungo(g)}">${T(g.nome)}</strong><span>${T(g.breve)}</span></div></button>`).join('')}</div>`; };
const presto = () => `<div class="presto">${Art.tag('impasto-zen', 62)}<span><b>${T('Un telefono a testa')}</b>${T('I giochi con più telefoni stanno ancora lievitando.')}</span></div>`;
const boxMissioni = () => { const M = missioni(), S = Dati.d.mis; return `<div class="pannello mis"><div class="capos"><h3>${T('Missioni di oggi')}</h3><em>+25 aura</em></div>${M.map(m => { const v = Math.min(m.n, S.p[m.id] || 0), ok = S.f[m.id]; return `<div class="${ok ? 'fatta' : ''}">${Art.tag(m.art, 44)}<span><b>${testoMis(m)}</b><i><u style="width:${ok ? 100 : v / m.n * 100}%"></u></i></span><em>${ok ? IC.ok : `${v}/${m.n}`}</em></div>`; }).join('')}</div>`; };
/* il gioco grande ha una locandina tutta sua */
const cartaRise = () => { const R = Dati.d.rise; return `<button class="cartarise" data-vai="rise"><img src="${Art.src('r:_mini')}" alt=""><div><strong>Rise of Pizza</strong><span>${R ? T('Il regno ti aspetta') : T('Fonda un impero, attacca isole e sfida i boss')}</span></div>${R ? '' : `<i class="nuovo">${T('Nuovo')}</i>`}</button>`; };
const MARCHIO = `<svg class="marchio" viewBox="0 0 424 132" role="img" aria-label="Pizzaura Games"><defs><linearGradient id="mzz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff6de"/><stop offset="1" stop-color="#ffe2a0"/></linearGradient><linearGradient id="gmz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#ffb81c"/></linearGradient></defs><g font-family="Shrikhand,'Cooper Black',serif" text-anchor="middle" stroke-linejoin="round" paint-order="stroke"><text x="212" y="78" font-size="82" fill="#5a0a0d" stroke="#5a0a0d" stroke-width="22" transform="translate(0 8)">Pizzaura</text><text x="212" y="78" font-size="82" fill="url(#mzz)" stroke="#d9281c" stroke-width="16">Pizzaura</text><text x="276" y="119" font-size="35" fill="url(#gmz)" stroke="#5a0a0d" stroke-width="11">games</text></g></svg>`;

const SCHERMI = {
  home() {
    const L = livello(), F = Forno.giorni(), zi = zitto();
    return `<section class="schermo home"><div class="testa"><button class="chi" data-vai="profilo">${Forno.vestito(50)}<span>${esc(Dati.d.nome || T('Il tuo profilo'))}<small>${T('Livello {n}', { n: L.n + 1 })}, ${L.nome}</small></span></button><span class="vuoto"></span><button class="brace ${Forno.daRitirare() ? 'dapren' : ''}" data-forno aria-label="${T('{n} giorni di fila', { n: F })}"><i></i>${F}</button><button class="tondo" data-suono aria-label="${T('Suoni e musica')}">${zi ? IC.muto : IC.suono}</button></div>
    <div class="eroe"><div class="fettona"><img class="au" src="img/aura1.webp" alt=""><img class="lo" src="img/logo.webp" alt="${T('Una fetta di pizza con la sua aura')}"><i class="fumi"><b></b><b></b><b></b></i>${[0, 1, 2, 3, 4, 5].map(i => `<i class="luccio" style="--k:${i}"></i>`).join('')}</div><h1>${MARCHIO}</h1></div>
    ${cartaRise()}<div class="vetrina">${VETRINA.map(id => { const g = GIOCHI[id]; return `<button class="locandina" data-gioco="${id}" style="--bg:${g.bg}"><img src="${Art.src('copertina:' + id)}" alt="">${badge(id)}<div><strong class="${lungo(g)}">${T(g.nome)}</strong><span>${T(g.breve)}</span></div></button>`; }).join('')}</div>
    <div class="coppia"><button class="modo" data-vai="solo">${Art.tag('fetta-ciao', 104, '', 'right:-10px;top:-26px;transform:rotate(12deg)')}<strong>${T('Da solo')}</strong><span>${T('{n} giochi', { n: elenco('solo').length })}</span></button><button class="modo b" data-vai="insieme">${Art.tag('fungo-ciao', 68, '', 'right:-4px;top:2px;transform:rotate(9deg)')}${Art.tag('pomodoro-ciao', 74, '', 'right:42px;top:-16px;transform:rotate(-8deg)')}<strong>${T('Insieme')}</strong><span>${T('{n} giochi, un telefono', { n: elenco('gruppo').length })}</span></button></div>${boxMissioni()}${presto()}</section>`;
  },
  solo: () => `<section class="schermo elenco"><header>${Art.tag('fetta-ciao', 104)}<div><h1>${T('Da solo')}</h1><p>${T('Batti i tuoi record e guadagna punti aura.')}</p></div></header>${tessere('solo')}</section>`,
  insieme: () => `<section class="schermo elenco"><header>${Art.tag('pomodoro-ciao', 104)}<div><h1>${T('Insieme')}</h1><p>${T('Basta un telefono, da passarsi di mano in mano.')}</p></div></header>${tessere('gruppo')}${presto()}</section>`,
  rise: () => Rise.html(),
  profilo() {
    const D = Dati.d, L = livello(), pr = Math.round((D.aura - L.da) / (L.a - L.da) * 100), fatti = TRAG.filter(t => D.traguardi[t.id]).length, rc = Object.entries(GIOCHI).filter(([id, g]) => D.record[id] != null);
    return `<section class="schermo profilo"><div class="tessera-io"><span class="faccia">${Forno.vestito(150)}</span><input id="nome-profilo" maxlength="14" autocomplete="off" autocapitalize="words" value="${esc(D.nome)}" placeholder="${T('Il tuo nome')}" aria-label="${T('Il tuo nome')}"><b class="chisei">${T('Che ingrediente sei?')}</b><div class="ingr">${INGREDIENTI.map(([k, n, l]) => { const no = chiuso(k, l); return `<button data-ingr="${k}" ${no ? `class="chiuso" data-liv="${l}"` : ''} aria-pressed="${k === D.avatar}" aria-label="${T(n)}${no ? ', ' + T('Dal livello {n}', { n: l }) : ''}">${Art.tag(k + '-ciao', 62)}${no ? `<em>${LUCC}${l}</em>` : ''}</button>`; }).join('')}</div></div>
    <div class="pannello"><div class="capos"><h3>${T('Livello {n}', { n: L.n + 1 })}</h3><em>${L.nome}</em></div><div class="barraaura"><i style="width:${pr}%"></i></div><p>${T('{a} punti aura, {b} al livello {n}.', { a: D.aura, b: L.a - D.aura, n: L.n + 2 })}</p></div>
    <div class="pannello prete"><h3>${T('Il tuo account')}</h3>${Conto.html()}<p id="stato-rete">${Rete.frase()}</p>${rigaLeva('leva-rete', Rete.si, T('Salva anche online'), T('Chi gestisce il gioco può vedere nome e progressi'))}<div class="coppia"><button class="btn chiaro basso" data-mostracod>${T('Il mio codice')}</button><button class="btn chiaro basso" data-riprendi>${T('Ho già un codice')}</button></div></div>
    ${boxMissioni()}
    ${Forno.scelta()}
    <div class="pannello"><h3>${T('Sfondo')}</h3><div class="sfondi">${TEMI.map(([k, n, c, l]) => { const no = chiuso(k, l); return `<button data-tema="${k}" ${no ? `class="chiuso" data-liv="${l}"` : ''} aria-pressed="${k === D.tema}"><i><img src="${Art.src('mini:' + k)}" alt="" loading="lazy">${no ? `<em>${LUCC}${T('Liv. {n}', { n: l })}</em>` : ''}</i><span>${T(n)}</span></button>`; }).join('')}</div></div>
    <div class="pannello"><h3>${T('Impostazioni')}</h3><b>${T('Lingua')}</b><div class="segm" id="sc-lingua">${Object.entries(LINGUE).map(([k, n]) => `<button data-lingua="${k}" aria-pressed="${k === lingua()}">${n}</button>`).join('')}</div>${rigaLeva('leva-suono', D.suono && !D.muto, T('Suoni'))}${rigaLeva('leva-musica', D.musica && !D.muto, T('Musica di sottofondo'))}<div class="opz volume ${D.musica && !D.muto ? '' : 'spento'}"><label for="vol-musica">${T('Volume della musica')}</label><input type="range" id="vol-musica" min="5" max="100" step="5" value="${D.volMusica}" style="--v:${D.volMusica}%"></div>${rigaLeva('leva-vibra', D.vibra, T('Vibrazione'), T('Solo sui telefoni che la permettono'))}${rigaLeva('leva-calmo', D.calmo, T('Meno animazioni'), T('Più leggero sui telefoni vecchi'))}</div>
    <div class="pannello"><div class="miapizza"><h3>${T('La tua pizza')}</h3><canvas id="miapizza" width="480" height="480" role="img" aria-label="${T('La tua pizza')}"></canvas><p>${fatti ? T('{n} ingredienti su {m}.', { n: fatti, m: TRAG.length }) : T('Per ora è solo impasto.')} ${T('Ogni traguardo ne aggiunge uno.')}</p></div><div class="trag">${TRAG.map(t => `<div class="${D.traguardi[t.id] ? '' : 'no'}">${Art.tag(t.art, 46)}<span><b>${T(t.n)}</b><small>${T(t.t)}</small></span>${D.traguardi[t.id] ? `<em>${IC.ok}</em>` : ''}</div>`).join('')}</div></div>
    <div class="pannello"><h3>${T('I tuoi record')}</h3>${rc.length ? `<div class="rec">${rc.map(([id, g]) => `<span>${T(g.nome)}</span><b>${g.vittorie ? punti1(D.record[id], '1 vittoria', '{n} vittorie') : D.record[id] + (g.unita || '')}</b>`).join('')}</div>` : `<p>${T('Gioca una partita da solo e il record appare qui.')}</p>`}<p>${T('{a} partite finite, {b} giochi provati.', { a: tot(), b: nGiochi() })}</p></div>
    <div class="pannello"><h3>${T("L'app")}</h3><div id="stato-app"></div><claude-share hidden><button class="btn giallo basso">${T("Condividi l'app")}</button></claude-share><button class="btn chiaro basso" data-azzera>${T('Ricomincia da zero')}</button></div>
    <form class="codice" data-codice><label for="codice">${Dati.tutto ? T("Tutto sbloccato fino alla chiusura dell'app") : T('Hai un codice?')}</label><div><input id="codice" maxlength="40" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${T('Codice')}"><button class="btn basso">${T('Usa')}</button></div></form>${Gestore.html()}</section>`;
  }
};
function disegnaMiaPizza() {
  const cv = $('#miapizza'); if (!cv) return; const X = Dati.d.traguardi, q = { basilico: [5, .16], salame: [6, .14], fungo: [5, .15], oliva: [7, .08], peperone: [5, .14], cipolla: [4, .14], prosciutto: [4, .18], patatina: [6, .15], rucola: [5, .15], uovo: [1, .28] }, base = !Object.keys(X).length ? 'cruda' : X.mozzarella ? 'bianca' : X.pomodoro ? 'vuota' : 'cruda', L = Object.keys(q).filter(k => X[k]);
  Art.carica(['pizza:' + base, ...L]).then(() => { if (!cv.isConnected) return; const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 480, 480); c.translate(240, 240); Art.componi(c, 232, base, L.map(k => [k, ...q[k]]), 77); });
}

/* ---------- navigazione ---------- */
function barraTelefono(c) { try { const x = c || coloreTema(Dati.d.tema), [r, g, b] = [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); $('meta[name=theme-color]').content = x; window.PizzauraApp?.colore(x, r * .3 + g * .59 + b * .11 > 150); } catch (e) { } }
function vai(h, dati) { if (h !== qui) { mostra(h, dati); try { if (location.hash.slice(1) !== h) location.hash = h; } catch (e) { } } }
function cambia(fn, tipo) { // passaggio animato tra schermate, con la copertina che si ingrandisce
  if (!document.startViewTransition || CALMO() || document.hidden || !tipo) return fn(); try { document.documentElement.dataset.vt = tipo; const v = document.startViewTransition(fn); v.finished.catch(() => { }).finally(() => { delete document.documentElement.dataset.vt; $$('[data-vtn]').forEach(e => { e.style.viewTransitionName = ''; delete e.dataset.vtn; }); }); v.ready.catch(() => { }); } catch (e) { fn(); }
}
const zitto = () => { const D = Dati.d; return D.muto || !D.suono && !D.musica; };
function mostra(h, dati, senza) {
  const gid = h.startsWith('gioco-') ? h.slice(6) : null; if (gid ? !GIOCHI[gid] : !SCHERMI[h]) h = 'home'; const g = h.startsWith('gioco-'), era = qui.startsWith('gioco-'); chiudiFoglio(); const prima = partita; partita = null; const ord = TAB.map(x => x[0]), tipo = senza || !qui ? '' : g ? 'entra' : era ? 'esce' : ord.indexOf(h) > ord.indexOf(qui) ? 'avanti' : 'dietro'; if (!g) ultimaTab = h; else ultimoGioco = h.slice(6); qui = h; Musica.per(h === 'rise' ? 'rise' : 'app');
  cambia(() => {
    prima?.fine(); if (qui !== h) return; Rise.esci(); const ri = h === 'rise'; $('#tab').hidden = g || ri; barraTelefono(g ? GIOCHI[h.slice(6)].bg : ri ? '#7a140a' : null); if (!g) Cielo.accendi(!ri); if (!g) Cielo.sfondo(h !== 'home'); Cielo.scorri(0); if (g) { partita = Partita(h.slice(6), dati); return; } vista.innerHTML = SCHERMI[h](); barraTab(); const s = $('.schermo', vista); s.addEventListener('scroll', () => Cielo.scorri(s.scrollTop), { passive: true }); disegnaMiaPizza(); statoApp(); if (h === 'profilo') { Conto.controlla(); if (Rete.gestore) Gestore.carica(); } if (ri) Rise.monta(); if (era && ultimoGioco) { const im = $(`.schermo [data-gioco="${ultimoGioco}"] img`); if (im) { im.closest('button').scrollIntoView({ block: 'center', inline: 'center' }); im.style.viewTransitionName = 'copertina'; im.dataset.vtn = 1; } }
  }, tipo);
}
addEventListener('hashchange', () => { const h = location.hash.slice(1) || 'home'; if (h === qui) return; if (qui === 'rise' && Rise.indietro()) { try { history.pushState(null, '', '#rise'); } catch (e) { } return; } mostra(h); });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const D = Dati.d;
  if (b.dataset.vai) { Suono('tap'); vibra(8); vai(b.dataset.vai); }
  else if (b.dataset.gioco) { Suono('pop'); vibra(12); const im = $('img', b); if (im) { im.style.viewTransitionName = 'copertina'; im.dataset.vtn = 1; } vai('gioco-' + b.dataset.gioco, { solo: ultimaTab === 'solo', gruppo: ultimaTab === 'insieme' }); }
  else if ('suono' in b.dataset) { if (zitto()) { D.muto = false; if (!D.suono && !D.musica) D.suono = D.musica = true; } else D.muto = true; Dati.salva(); b.innerHTML = zitto() ? IC.muto : IC.suono; Suono('pop'); Musica.aggiorna(); }
  else if ('forno' in b.dataset) { vibra(10); Forno.apri(); }
  else if (b.dataset.giorni) { Suono('chiuso'); vibra([20, 30, 20]); b.classList.remove('trema'); void b.offsetWidth; b.classList.add('trema'); avviso('corona', T('Si sblocca con {n} giorni di fila', { n: b.dataset.giorni })); }
  else if ('cornice' in b.dataset) { D.cornice = b.dataset.cornice; Dati.salva(); Suono('vesti'); vibra(15); $$('[data-cornice]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.tessera-io .faccia').innerHTML = Forno.vestito(150, 'wow'); setTimeout(() => { const f = $('.tessera-io .faccia img'); if (f) f.src = Art.src(D.avatar + '-ciao'); }, 700); }
  else if (b.dataset.lingua) { D.lingua = b.dataset.lingua; document.documentElement.lang = lingua(); Dati.salva(); Suono('giusto'); const y = $('.schermo').scrollTop; mostra('profilo', null, 1); $('.schermo').scrollTop = y; }
  else if (b.dataset.liv) { Suono('chiuso'); vibra([20, 30, 20]); b.classList.remove('trema'); void b.offsetWidth; b.classList.add('trema'); avviso(b.dataset.ingr ? b.dataset.ingr + '-zen' : 'corona', T('Si sblocca al livello {n}: gioca e guadagna aura', { n: b.dataset.liv })); }
  else if (b.dataset.ingr) { D.avatar = b.dataset.ingr; Dati.salva(); Suono('vesti'); vibra(15); $$('[data-ingr]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.tessera-io .faccia').innerHTML = D.cornice ? Forno.vestito(150, 'wow') : Io(150, 'wow', { cls: 'rimbalza' }); setTimeout(() => { const f = $('.tessera-io .faccia img'); if (f) f.src = Art.src(D.avatar + '-ciao'); }, 700); barraTab(); }
  else if (b.dataset.tema) { D.tema = b.dataset.tema; Dati.salva(); Suono('carta'); vibra(12); $$('[data-tema]').forEach(x => x.setAttribute('aria-pressed', x === b)); Cielo.sfondo(true); barraTelefono(); }
  else if (b.id === 'leva-rete') { Suono('pop'); const su = !Rete.si; if (!su) return foglio(`<h2>${T('Spegnere il salvataggio online?')}</h2><p>${T('La copia online viene cancellata. Sul telefono resta tutto.')}</p>`, [{ t: T('Spegni'), c: 'vino', f: async () => { b.setAttribute('aria-checked', false); await Rete.interruttore(false); } }, { t: T('Lascia acceso'), c: 'chiaro' }], { fuori() { } }); if (!Rete.linea()) Rete.serveRete(); b.setAttribute('aria-checked', true); Rete.interruttore(true); }
  else if (b.id.startsWith('leva-')) { const k = b.id.slice(5); if (D.muto && (k === 'suono' || k === 'musica')) { D.muto = D.suono = D.musica = false; D[k] = true; } else D[k] = !D[k]; b.setAttribute('aria-checked', D[k]); Dati.salva(); if (k === 'musica' || k === 'suono') { Musica.aggiorna(); $('.volume')?.classList.toggle('spento', !D.musica); } document.documentElement.classList.toggle('calmo', D.calmo); if (k === 'calmo') { Cielo.accendi(false); Cielo.accendi(true); } Suono('pop'); vibra(30); }
  else if ('mostracod' in b.dataset) { Suono('tap'); if (!Rete.si) return avviso('mappamondo', T('Prima accendi il salvataggio online')); const c = Rete.mostraCodice(); foglio(`<h2>${T('Il tuo codice')}</h2><p>${T('Scrivilo su un altro telefono per ritrovare i tuoi progressi. Tienilo per te: chi ce l\'ha entra nel tuo profilo.')}</p><output class="codmio">${c}</output>`, [{ t: T('Copia'), c: 'giallo', resta: 1, f: async () => { try { await navigator.clipboard.writeText(c); avviso('corona', T('Copiato')); } catch (e) { const s = getSelection(); s.selectAllChildren($('#foglio .codmio')); } } }, { t: T('Chiudi'), c: 'chiaro' }], { fuori() { } }); }
  else if ('riprendi' in b.dataset) { Suono('tap'); if (!Rete.linea()) return Rete.serveRete(); foglio(`<h2>${T('Ho già un codice')}</h2><p>${T('Su questo telefono arrivano i progressi salvati online, al posto di quelli di adesso.')}</p><input id="codvecchio" class="incod" maxlength="60" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="${T('Codice')}" aria-label="${T('Codice')}">`, [{ t: T('Riprendi i progressi'), resta: 1, f: async () => { const i = $('#codvecchio'), e = await Rete.riprendi(i.value); if (e === 'rete') return Rete.serveRete(); if (e) { Suono('no'); i.classList.remove('trema'); void i.offsetWidth; i.classList.add('trema'); return avviso('impasto-ko', T('Codice non valido')); } chiudiFoglio(); Suono('livello'); festa(50); document.documentElement.lang = lingua(); mostra('profilo', null, 1); } }, { t: T('Annulla'), c: 'chiaro' }], { fuori() { } }); }
  else if ('azzera' in b.dataset) foglio(`<h2>${T('Ricominciare da zero?')}</h2><p>${T('Perdi nome, punti aura, record, ingredienti della tua pizza e il regno di Rise of Pizza. Non si può annullare.')}</p>${Rete.go ? `<p>${T('Il profilo si scollega anche da Google e riparte da zero su tutti i tuoi telefoni.')}</p>` : ''}`, [{ t: T('Cancella tutto'), f: async () => { if (Rete.go && !(await Rete.googleVia())) return Rete.serveRete(); Dati.azzera(); Rete.sincronizza(); mostra('profilo', null, 1); } }, { t: T('Tieni tutto'), c: 'chiaro' }], { fuori() { } });
});
document.addEventListener('input', e => { if (e.target.id === 'vol-musica') { const D = Dati.d; D.volMusica = +e.target.value; e.target.style.setProperty('--v', D.volMusica + '%'); if (!D.musica || D.muto) { if (D.muto) D.suono = D.muto = false; D.musica = true; $('#leva-musica')?.setAttribute('aria-checked', true); $('.volume')?.classList.remove('spento'); } Dati.salva(); Musica.aggiorna(); return; } if (e.target.id === 'nome-profilo') { Dati.d.nome = e.target.value.trim(); Dati.salva(); } });
document.addEventListener('submit', e => { // codice in fondo al profilo
  if (!e.target.matches('[data-codice]')) return; e.preventDefault(); const i = $('#codice'); if (!i.value.trim()) return i.focus();
  if (Dati.codice(i.value)) { // tutto sbloccato, solo su questo telefono
    i.blur(); Suono('livello'); vibra([30, 40, 80]); festa(90, 'fuochi'); avviso('corona', T("Tutto sbloccato fino alla chiusura dell'app")); RP.sblocca(); setTimeout(() => vai('rise'), 900); }
  else Gestore.prova(i);
});
$('#cielo').addEventListener('pointerdown', () => Cielo.tocca());

/* ---------- versione e aggiornamenti ---------- */
function statoApp() {
  const e = $('#stato-app'); if (!e) return; const A = window.PizzauraApp, tel = !!A || matchMedia('(display-mode:standalone)').matches; let v = VERSIONE; try { v = A ? A.versione() : VERSIONE; } catch (x) { } let st = ''; try { st = A ? A.stato() : ''; } catch (x) { }
  e.innerHTML = `<p>${T('Versione {v}', { v })}. ${!tel ? '' : st === 'senza' ? T("Gli aggiornamenti automatici non sono ancora collegati.") : st === 'offline' ? T('Non sono riuscito a controllare gli aggiornamenti: riprovo al prossimo avvio.') : T('Gli aggiornamenti si controllano a ogni avvio.')}</p>${A && st !== 'senza' ? `<button class="btn chiaro basso" data-agg>${T('Controlla adesso')}</button>` : window.__installa ? `<button class="btn giallo basso" data-inst>${T("Installa l'app sul telefono")}</button>` : ''}`;
  const a = $('[data-agg]', e); if (a) a.onclick = () => { Suono('tap'); A.controlla(); }; const i = $('[data-inst]', e); if (i) i.onclick = async () => { Suono('tap'); try { await window.__installa.prompt(); } catch (x) { } window.__installa = null; statoApp(); };
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__installa = e; statoApp(); });
/* tasto indietro del telefono, chiamato dall'app Android: vero = gestito */
window.pizzauraIndietro = () => { const f = $('#foglio'); if (f) { const c = $$('.btn', f).find(b => b.classList.contains('chiaro')) || $('.btn', f); c?.click(); return true; } if (qui.startsWith('gioco-')) { $('[data-esci]')?.click(); return true; } if (qui === 'rise' && Rise.indietro()) return true; if (qui !== 'home') { vai('home'); return true; } return false; };

/* ---------- una partita ---------- */
function Partita(id, dati) {
  const g = GIOCHI[id]; let ferma = null, inCorso = false, viva = true; const s = document.createElement('section'); s.className = 'gioco' + (['volante', 'torre', 'affetta'].includes(id) ? ' pieno' : ''); s.style.cssText = `--bg:${g.bg};--fg:${g.fg}`; s.style.setProperty('--cop', sfoc('b_' + id));
  s.innerHTML = `<div class="barra"><button class="tondo" data-esci aria-label="${T('Indietro')}">${IC.indietro}</button><h2>${T(g.nome)}</h2><div class="segna"></div></div><div class="campo"></div>`; vista.innerHTML = ''; vista.append(s); Cielo.accendi(true, s); const campo = $('.campo', s), segna = $('.segna', s), titolo = $('.barra h2', s);
  const api = {
    pausa: false, segna: h => { if (segna.innerHTML !== h) { segna.innerHTML = h; segna.classList.remove('salto'); void segna.offsetWidth; segna.classList.add('salto'); } }, titolo: t => titolo.textContent = t, barra: v => s.classList.toggle('scesa', v), menu: v => { s.classList.toggle('menu', v); s.classList.remove('scesa'); }, colori(bg, fg) { s.style.setProperty('--bg', bg); if (fg) s.style.setProperty('--fg', fg); }, corso: v => inCorso = v,
    vite: n => `<span class="vite" aria-label="${n}">${[0, 1, 2].map(i => Art.tag('cuore', 27, i < n ? '' : 'spento')).join('')}</span>`,
    premia(a, nuovoRec) { Dati.d.giocate[id] = (Dati.d.giocate[id] || 0) + 1; if (nuovoRec != null) Dati.d.record[id] = nuovoRec; accendiForno(); const p = livNum(); Dati.d.aura += a; segnaMissioni(id, nuovoRec); controllaTraguardi(); Dati.salva(); if (saliDi(p)) setTimeout(() => { if (salito) { usaLivello(); avviso(Dati.d.avatar + '-wow', T('Livello {n}!', { n: livNum() })); } }, 2600); },
    fine({ punti, aura, titolo: tt, testo = '', etichetta = '', vinto = true }) {
      if (!viva) return; inCorso = false; api.pausa = true; const v = Dati.d.record[id], nuovo = vinto && punti != null && punti > 0 && (v == null || (g.basso ? punti < v : punti > v)); if (nuovo) Dati.d.record[id] = punti; segnaMissioni.punti = punti;
      aura = clamp(Math.round(aura), 3, 90); Dati.d.mis.x = punti; const pp = livNum(); Dati.d.giocate[id] = (Dati.d.giocate[id] || 0) + 1; accendiForno(); Dati.d.aura += aura; segnaMissioni(id, punti); controllaTraguardi(); Dati.salva(); const su = saliDi(pp); Suono(nuovo || (vinto && g.basso) ? 'vinci' : 'perdi'); if (nuovo || su) festa();
      setTimeout(() => { if (!viva) return; foglio(`<div class="centro">${Io(128, nuovo ? 'wow' : vinto ? 'ciao' : 'ko', { cls: 'rimbalza' })}<h2>${tt || (nuovo ? T('Nuovo record!') : T('Partita finita'))}</h2>${punti != null ? `<div class="punti"><span>0</span>${g.unita || ''}</div>` : ''}<p>${etichetta}${testo ? ' ' + testo : ''}${!nuovo && v != null ? ' ' + T('Il tuo record è {n}.', { n: v + (g.unita || '') }) : ''}</p><span class="auraplus">+${aura} aura</span>${usaLivello()}</div>`, [{ t: T('Gioca ancora'), f: via }, { t: T('Esci'), c: 'chiaro', f: esci }]); conta($('.punti span'), punti); }, 650);
    }
  };
  const pulisci = () => { try { ferma?.(); } catch (e) { } ferma = null; campo.innerHTML = ''; api.segna(''); }, esci = () => vai(ultimaTab === 'profilo' ? 'home' : ultimaTab);
  function via() { pulisci(); api.pausa = false; inCorso = true; ferma = g.avvia(campo, api, dati); }
  function intro() {
    pulisci(); inCorso = false; api.menu(false); const r = Dati.d.record[id]; campo.innerHTML = `<div class="intro"><div class="quadro"><img src="${Art.src('copertina:' + id)}" alt=""></div><div class="testo"><h1>${T(g.nome)}</h1><p>${T(g.come)}</p>${r != null ? `<p class="record">${Art.tag('trofeo', 34)}${T('Il tuo record: {n}', { n: r + (g.unita || '') })}</p>` : ''}</div><button class="btn grande ${g.btn || ''}" data-via>${T('Gioca')}</button></div>`; api.titolo(''); $('[data-via]', campo).onclick = () => { Suono('pop'); vibra(15); api.titolo(g.arcade ? '' : T(g.nome)); via(); };
  }
  $('[data-esci]', s).onclick = () => {
    Suono('tap'); if (!inCorso) return esci(); if ($('#foglio')) return; api.pausa = true; const solo = g.modo === 'solo';
    foglio(`<div class="centro">${Art.tag('impasto-zen', 96, 'galleggia')}<h2>${solo ? T('In pausa') : T('Uscire dalla partita?')}</h2></div>`, [{ t: T('Continua'), f: () => api.pausa = false }, { t: T('Ricomincia'), c: 'giallo', f: () => solo ? (g.daCapo?.(), via()) : (pulisci(), api.pausa = false, inCorso = false, ferma = g.avvia(campo, api, {})) }, { t: T('Esci'), c: 'chiaro', f: esci }], { fuori: () => api.pausa = false });
  };
  if (g.modo === 'solo') intro(); else { s.classList.add('gruppo'); ferma = g.avvia(campo, api, dati); }
  return { fine() { viva = false; pulisci(); }, stato: () => g.stato?.() };
}
document.addEventListener('visibilitychange', () => { if (document.hidden && partita && qui.startsWith('gioco-') && GIOCHI[qui.slice(6)].arcade && !$('#foglio')) $('[data-esci]')?.click(); });

/* ---------- avvio ---------- */
{
  document.documentElement.lang = lingua(); document.documentElement.classList.toggle('calmo', Dati.d.calmo); const hot = window.claude?.hot; hot?.snapshot(() => ({ h: qui, s: partita?.stato?.() }));
  const parti = async d => {
    const rip = d && d.h; d = d || {}; const h = location.hash.slice(1), via = () => mostra(d.h || h || 'home', d.s, 1); via(); if (rip) $('#avvio')?.remove(); else { await Avvio(); document.body.classList.add('pronto'); }
    setTimeout(() => { Rete.avvia(); Conto.riprendi(); }, 900); setTimeout(Forno.saluta, 1700); document.addEventListener('visibilitychange', () => { if (!document.hidden && qui === 'home' && !$('#foglio') && Forno.daRitirare()) { mostra('home', null, 1); Forno.saluta(); } }); Dati.online(() => { if (!qui.startsWith('gioco-') && document.activeElement?.tagName !== 'INPUT') { document.documentElement.lang = lingua(); mostra(qui, null, 1); } });
  }; hot?.ready ? hot.ready(parti) : parti(hot?.data);
  /* versione web installabile: aggiornamento a ogni avvio */
  if ('serviceWorker' in navigator && document.querySelector('link[rel=manifest]') && !window.PizzauraApp) navigator.serviceWorker.register('sw.js').then(r => { r.update().catch(() => { }); let ric = !navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!ric && performance.now() < 20000 && !qui.startsWith('gioco-') && qui !== 'rise') { ric = true; location.reload(); } }); }).catch(() => { });
}
