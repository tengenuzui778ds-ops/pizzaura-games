/* Pizzaura Games - immagini.
   Ingredienti, pizze, personaggi e copertine sono render 3D in img/*.webp.
   Art.tag() li mette nella pagina, Art.put() li stampa su un canvas (con cache alla misura giusta). */
const TAU = Math.PI * 2;
function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const Art = (() => {
  const DPR = Math.min(2, (window.devicePixelRatio || 1) * Schermo.scala), BASE = 'img/';
  const VOLTO = /-(ciao|zen|ko|wow)$/;
  const file = n => {
    const [k, id] = n.split(':');
    if (k === 'pizza') return 'p_' + id; if (k === 'copertina') return 'c_' + id; if (k === 'giro') return 't_' + id; if (k === 'scacchi') return 'x_' + id;
    if (k === 'r') return 'r' + id; if (k === 'tema') return 'sf_' + id; if (k === 'mini') return 'sm_' + id;
    if (VOLTO.test(k)) return 'v_' + k; if (['piatto', 'legno', 'sugo', 'nube', 'nube1', 'nube2', 'nube3', 'mtesta', 'mcorpo', 'logo', 'aura1'].includes(k) || /^n[2-5s]$/.test(k)) return k; return 's_' + k;
  };
  /* dove i file sono contati (l'artefatto) molte immagini viaggiano in pacchi: window.PACCHI dice quali; finché il pacco non arriva c'è un segnaposto */
  const PAC = {}, IND = {}, VIA = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==#', ATT = {};
  function pacco(p) { return ATT[p] = ATT[p] || fetch('pac/' + p + '.json').then(r => r.json()).then(o => { Object.assign(PAC, o); document.querySelectorAll('img[src^="' + VIA + '"]').forEach(i => { const f = i.src.split('#')[1]; if (PAC[f]) i.src = PAC[f]; }); }, () => { ATT[p] = null; }); }
  if (window.PACCHI) { for (const p in PACCHI) PACCHI[p].forEach(f => { IND[f] = p; }); setTimeout(async () => { for (const p in PACCHI) await pacco(p); }, 2500); }
  const url = f => PAC[f] || (IND[f] ? (pacco(IND[f]), VIA + f) : BASE + f + '.webp');
  const src = n => n.startsWith('em:') ? EMO.uri(n) : url(file(n)); // em: = emoji disegnate (emoji.js)
  /* ---------- caricamento ---------- */
  const IM = new Map(), CA = new Map();
  function img(n) { const f = file(n); let i = IM.get(f); if (!i) { i = new Image(); i.decoding = 'async'; if (IND[f] && !PAC[f]) pacco(IND[f]).then(() => { if (PAC[f]) i.src = PAC[f]; }); else i.src = url(f); IM.set(f, i); } return i; }
  const pronta = i => i.complete && i.naturalWidth > 0;
  function carica(L, passo = () => { }) { let n = 0; return Promise.all(L.map(x => { const i = img(x), ok = () => passo(++n / L.length); return pronta(i) ? (ok(), 0) : new Promise(r => { i.addEventListener('load', () => { ok(); r(); }, { once: true }); i.addEventListener('error', () => { ok(); r(); }, { once: true }); }); })); }
  const BUCK = [32, 48, 64, 96, 128, 192, 256, 384, 512, 768], VUOTO = document.createElement('canvas'); VUOTO.width = VUOTO.height = 1;
  function get(n, px) {
    const i = img(n); if (!pronta(i)) return VUOTO; const b = BUCK.find(v => v >= px * .9) || 768, k = file(n) + '@' + b; let c = CA.get(k); if (c) return c;
    const r = i.naturalWidth / i.naturalHeight; c = document.createElement('canvas'); c.width = Math.round(r >= 1 ? b : b * r); c.height = Math.round(r >= 1 ? b / r : b);
    let s = i, sw = i.naturalWidth, sh = i.naturalHeight; // riduce a metà per volta: bordi più puliti
    while (sw / 2 > c.width) { const t = document.createElement('canvas'); t.width = sw >> 1; t.height = sh >> 1; t.getContext('2d').drawImage(s, 0, 0, t.width, t.height); s = t; sw = t.width; sh = t.height; }
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, c.width, c.height); CA.set(k, c); return c;
  }
  function put(c, n, x, y, size, rot = 0, alpha = 1, sx = 1, sy = 1) {
    const im = get(n, size * DPR); if (im.width < 2) return; const r = im.width / im.height, w = r >= 1 ? size : size * r, h = r >= 1 ? size / r : size;
    c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (sx !== 1 || sy !== 1) c.scale(sx, sy); if (alpha !== 1) c.globalAlpha *= Math.max(0, alpha); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore();
  }
  /* la stessa striscia di fotogrammi, ma d'oro */
  function dorato(n) {
    const k = 'oro:' + n; if (CA.has(k)) return CA.get(k); const i = img('giro:' + n); if (!pronta(i)) return null; const v = document.createElement('canvas'); v.width = i.naturalWidth; v.height = i.naturalHeight; const x = v.getContext('2d');
    x.drawImage(i, 0, 0); x.globalCompositeOperation = 'color'; x.fillStyle = '#ffb81c'; x.fillRect(0, 0, v.width, v.height); x.globalCompositeOperation = 'overlay'; x.fillStyle = 'rgba(255,214,90,.75)'; x.fillRect(0, 0, v.width, v.height); x.globalCompositeOperation = 'destination-in'; x.drawImage(i, 0, 0); CA.set(k, v); return v;
  }
  /* fotogramma di un ingrediente che ruota in 3D: g = giri, anche con la virgola */
  function giro(c, n, x, y, size, g, rot = 0, alpha = 1) {
    const i = n.startsWith('oro:') ? dorato(n.slice(4)) : img('giro:' + n); if (!i || (i.complete !== undefined && !pronta(i))) return; const F = 24, w = (i.naturalWidth || i.width) / F, k = ((Math.floor(g * F) % F) + F) % F;
    c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (alpha !== 1) c.globalAlpha *= alpha; c.drawImage(i, k * w, 0, w, i.naturalHeight || i.height, -size / 2, -size / 2, size, size); c.restore();
  }
  const GIRI = ['pomodorino', 'basilico', 'salame', 'fungo', 'oliva', 'peperone', 'cipolla', 'pomodoro', 'peperoncino', 'mozzarella', 'olivona', 'peperoneV'];
  /* cascata per gli sfondi disegnati su tela: posizione calcolata dal tempo, senza tenere niente in memoria */
  const caso = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  function cascata(c, w, h, t, { n = 1, a = 1, s = 1, seme = 0, pezzi = GIRI } = {}) {
    if (CALMO()) t = 9; const N = Math.min(60, Math.round((w * h / 9000 + 9) * n)), H = h + 190; for (let i = 0; i < N; i++) { const q = i + seme, z = i / N, k = t * (38 + z * 125) * Math.sqrt(s) / H + caso(q), g = Math.floor(k), y = (k - g) * H - 95, x = caso(q * 3.3 + g * 17.9) * w + Math.sin(t + q) * 12; giro(c, pezzi[Math.floor(caso(q * 7.7 + g * 3.1) * pezzi.length)], x, y, (22 + z * z * 70) * s, t * (.12 + caso(q * 2.9) * .3) * (q % 2 ? 1 : -1) + caso(q), t * (caso(q * 5.1) - .5) * .5 + q, a * (z < .35 ? .8 : 1)); }
  }
  /* la stessa cascata su una tela sua, per i pannelli fatti di HTML: gira finché la tela è sulla pagina */
  function pioggia(cv, o) { const c = cv.getContext('2d'), t0 = performance.now(); const giro = q => { if (!cv.isConnected) return; if (!CALMO()) requestAnimationFrame(giro); const w = cv.clientWidth, h = cv.clientHeight; if (!w || document.hidden) return; if (cv.width !== Math.round(w * DPR) || cv.height !== Math.round(h * DPR)) { cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); } c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, w, h); cascata(c, w, h, (q - t0) / 1000 + 20, o); }; requestAnimationFrame(giro); if (CALMO()) setTimeout(() => cv.isConnected && giro(performance.now()), 900); }
  const tag = (n, size, cls = '', style = '') => `<img class="art ${cls}" src="${src(n)}" alt="" draggable="false" style="width:${size}px;height:${size}px;${style}">`;
  const hydrate = () => { };

  /* ---------- pizze ---------- */
  const GUSTI = { margherita: 'Margherita', diavola: 'Diavola', capricciosa: 'Capricciosa', funghi: 'Funghi', formaggi: 'Quattro formaggi', ortolana: 'Ortolana', hawaiana: 'Hawaiana', americana: 'Würstel e patatine', tonno: 'Tonno e cipolla', napoli: 'Napoli', rucola: 'Crudo e rucola', bufala: 'Bufala e pomodorini', bismarck: 'Bismarck', boscaiola: 'Boscaiola', marinara: 'Marinara', peperoni: 'Peperoni' };
  const IDS = Object.keys(GUSTI);
  function scatter(R, n, placed, rMax, gap) {
    const out = [];
    for (let i = 0; i < n; i++) {
      let best = null, bd = -9;
      for (let k = 0; k < 90; k++) { const a = R() * TAU, r = Math.sqrt(R()) * rMax, x = Math.cos(a) * r, y = Math.sin(a) * r; let d = 9; for (const p of placed) d = Math.min(d, Math.hypot(p[0] - x, p[1] - y) - (p[2] || 0)); if (d > bd) { bd = d; best = [x, y, gap]; } }
      placed.push(best); out.push(best);
    } return out;
  }
  /* pizza su misura: base + ingredienti sparsi (profilo) */
  function componi(c, r, base, tops, seed = 7) {
    put(c, 'pizza:' + base, 0, 0, r * 2); const P = [], R = rng(seed), L = [];
    tops.slice().sort((a, b) => b[2] - a[2]).forEach(([k, n, s]) => { if (n === 1) { P.push([0, 0, s]); L.push([k, 0, 0, s, .2]); } else scatter(R, n, P, .62, s * .75).forEach(p => L.push([k, p[0], p[1], s, R() * TAU])); });
    L.forEach(([k, x, y, s, a]) => { c.fillStyle = 'rgba(70,15,4,.28)'; c.beginPath(); c.ellipse(x * r + s * r * .1, y * r + s * r * .16, s * r * .85, s * r * .8, 0, 0, TAU); c.fill(); put(c, k, x * r, y * r, s * r * 2.15, a); });
  }

  /* ---------- pennelli ---------- */
  const rad = (c, x, y, r, ...st) => { const g = c.createRadialGradient(x, y, 0, x, y, r); st.forEach((s, i) => Array.isArray(s) ? g.addColorStop(s[0], s[1]) : g.addColorStop(i / (st.length - 1), s)); return g; };
  const lin = (c, x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => Array.isArray(s) ? g.addColorStop(s[0], s[1]) : g.addColorStop(i / (st.length - 1), s)); return g; };
  const disc = (c, x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = f; c.fill(); };
  const oval = (c, x, y, a, b, rot, f) => { c.beginPath(); c.ellipse(x, y, a, b, rot, 0, TAU); c.fillStyle = f; c.fill(); };
  const rr = (c, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, Math.max(0, r)) : c.rect(x, y, w, h); };
  function blob(c, x, y, r, wob, n, R) {
    const p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, k = r * (1 + (R() - .5) * 2 * wob); p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); }
    c.beginPath(); for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; if (!i) { const z = p[n - 1]; c.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.closePath();
  }
  function box(c, x, y, w, h, u, T) { // cartone visto di fronte
    const top = h * .36, sk = Math.min(h * .55, w * .2);
    c.beginPath(); c.moveTo(x + sk * .5, y); c.lineTo(x + w - sk * .5, y); c.lineTo(x + w, y + top); c.lineTo(x, y + top); c.closePath(); c.fillStyle = lin(c, x, y, x + w, y + top, '#fff', T[0], T[0]); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill();
    c.fillStyle = lin(c, x, y + top, x, y + h, T[1], T[2]); c.fillRect(x, y + top, w, h - top); c.fillStyle = lin(c, x, 0, x + w, 0, 'rgba(255,255,255,.28)', 'rgba(255,255,255,0)', 'rgba(70,20,0,.2)'); c.fillRect(x, y + top, w, h - top);
    c.fillStyle = 'rgba(90,40,10,.4)'; c.fillRect(x, y + top, w, 1.6); c.save(); c.beginPath(); c.rect(x, y + top, w, h - top); c.clip(); c.fillStyle = T[3] || '#d9281c'; const q = (h - top) * .17; for (let i = 0; x + i * q < x + w; i++) c.fillRect(x + i * q, y + h - q * (i % 2 ? 2 : 1) - 1, q, q); c.restore();
  }
  const nuvola = (c, x, y, w, a = 1, k = 0) => { const i = img('nube' + (k % 4 || '')); if (pronta(i)) { c.save(); c.globalAlpha *= a; c.drawImage(i, x, y, w, w * i.naturalHeight / i.naturalWidth); c.restore(); } };
  const riempi = (c, n, x, y, w, h, a = 1) => { const i = img(n); if (!pronta(i)) return false; const k = Math.max(w / i.naturalWidth, h / i.naturalHeight), W = i.naturalWidth * k, H = i.naturalHeight * k; c.save(); c.globalAlpha *= a; c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(i, x + (w - W) / 2, y + (h - H) / 2, W, H); c.restore(); return true; };
  return { DPR, src, img, pronta, carica, get, put, giro, GIRI, cascata, pioggia, tag, hydrate, GUSTI, IDS, scatter, componi, rad, lin, disc, oval, rr, blob, box, nuvola, riempi };
})();
