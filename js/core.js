/* Pizzaura Games - lingua, dati salvati, suoni, finestre, motore dei giochi arcade */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const attendi = ms => new Promise(r => setTimeout(r, ms));
const GIOCHI = {};

/* ---------- lingua: la chiave è il testo italiano ---------- */
const LINGUE = { it: 'Italiano', en: 'English', es: 'Español' };
const linguaTelefono = () => { const l = (navigator.language || 'it').slice(0, 2).toLowerCase(); return LINGUE[l] ? l : 'en'; };
const lingua = () => Dati.d.lingua || linguaTelefono();
function T(s, p) { const l = lingua(); let r = l === 'it' ? s : (DIZ[l] && DIZ[l][s]); if (r == null) { if (window.__mancanti) window.__mancanti.add(l + ': ' + s); r = s; } return p ? r.replace(/\{(\w+)\}/g, (m, k) => p[k] ?? m) : r; }
const banca = () => BANCA[lingua()] || BANCA.it;
const voci = s => s.split(';').map(x => x.trim()).filter(Boolean);

const IC = {
  indietro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  suono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/></svg>',
  muto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  su: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l7-7 7 7M5 19l7-7 7 7"/></svg>',
  ok: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg>',
  gira: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 11-2.6-5.9M20 3v5h-5"/></svg>'
};

/* ---------- dati ---------- */
const oggi = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const impronta = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let g = 0; g < 900; g++) for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i) + g; a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); a ^= b >>> 13; b ^= a >>> 16; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
const Dati = (() => {
  const KEY = 'pizzaura-v1', VT = { margherita: 'piazza', napoli: 'golfo', pesto: 'orto', fragola: 'dolce' }; // sfondi della versione 2.0
  const base = () => ({ v: 1, ts: 0, azz: 0, nome: '', avatar: 'fetta', aura: 0, giocate: {}, record: {}, traguardi: {}, suono: true, vibra: true, calmo: false, lingua: '', tema: 'piazza', rise: null, nomi: ['', '', '', ''], ultimo: '', fuoco: { g: '', n: 0, max: 0, p: '' }, musica: true, volMusica: 55, muto: false, cornice: '', mis: { g: '', p: {}, f: {} }, imp: { indizio: true, max: 1, sorpresa: true, cat: ['pizza'], mie: '', usate: [] }, opz: {}, s2048: null });
  const unisci = ({ look, ...s }) => ({ ...base(), ...s, tema: VT[s.tema] || s.tema || 'piazza', imp: { ...base().imp, ...s.imp }, mis: { ...base().mis, ...s.mis }, fuoco: { ...base().fuoco, ...s.fuoco, max: Math.max(s.fuoco?.max || 0, s.fuoco?.n || 0) }, musica: s.musica ?? s.suono !== false, opz: { ...(s.opz || {}) } });
  let d = base(), ref = null, timer = 0, occupato = false, sporco = false, mio = null; // mio = com'era il regno prima del codice
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) d = unisci(s); } catch (e) { }
  const regno = x => JSON.parse(JSON.stringify({ rise: x.rise || null })), daSalvare = () => mio ? { ...d, ...mio } : d;
  const scrivi = () => { try { localStorage.setItem(KEY, JSON.stringify(daSalvare())); } catch (e) { } };
  async function invia() { if (!ref) return; if (occupato) { sporco = true; return; } occupato = true; sporco = false; try { await ref.set(JSON.parse(JSON.stringify(daSalvare()))); } catch (e) { } occupato = false; if (sporco) invia(); }
  function salva() { d.ts = Date.now(); scrivi(); clearTimeout(timer); timer = setTimeout(invia, 2500); Rete.cambiato(); }
  function fondi(r) { // unisce il profilo salvato online con quello del telefono
    if (!r || r.v !== 1) return; if ((r.slot || 'uno') !== (d.slot || 'uno')) return Salvataggi.accogli(r); // è un altro salvataggio: non si mescolano
    if ((r.azz || 0) !== (d.azz || 0)) { if ((r.azz || 0) > (d.azz || 0)) d = unisci(r); return; }
    const nuovo = (r.ts || 0) > d.ts ? r : d, out = unisci(nuovo); out.aura = Math.max(d.aura, r.aura || 0); out.ts = Math.max(d.ts, r.ts || 0); const ra = d.rise, rb = r.rise, za = d.azzR || 0, zb = r.azzR || 0; out.azzR = Math.max(za, zb); out.rise = za !== zb ? (zb > za ? rb : ra) || null : ra && rb ? ((rb.visto || 0) > (ra.visto || 0) ? rb : ra) : ra || rb || null; out.giocate = {}; out.record = {};
    for (const k of new Set([...Object.keys(d.giocate), ...Object.keys(r.giocate || {})])) out.giocate[k] = Math.max(d.giocate[k] || 0, (r.giocate || {})[k] || 0);
    for (const k of new Set([...Object.keys(d.record), ...Object.keys(r.record || {})])) { const a = d.record[k], b = (r.record || {})[k], f = GIOCHI[k]?.basso ? Math.min : Math.max; out.record[k] = a == null ? b : b == null ? a : f(a, b); }
    { const a = d.fuoco, b = { n: 0, g: '', max: 0, p: '', ...r.fuoco }, q = a.g === b.g ? (a.n >= b.n ? a : b) : a.g > b.g ? a : b; out.fuoco = { ...q, max: Math.max(a.max || 0, b.max || 0, a.n, b.n), p: (a.p || '') > (b.p || '') ? a.p : b.p || '' }; } out.traguardi = { ...(r.traguardi || {}), ...d.traguardi }; if (mio) { mio = regno(out); out.rise = d.rise; } d = out;
  }
  const soloQui = r => { const s = JSON.parse(JSON.stringify(r)); s.nomi = d.nomi; s.imp = { ...(s.imp || {}), mie: d.imp.mie, usate: d.imp.usate }; if (d.opz.draft?.mie) { s.opz = s.opz || {}; s.opz.draft = { ...(s.opz.draft || d.opz.draft), mie: d.opz.draft.mie }; } return s; };
  async function online(poi) {
    try {
      const cl = window.claude; if (!cl || !cl.use) return; const [db, user] = await Promise.all([cl.use('db'), cl.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return;
      const rf = db.doc('data/users/' + id + '/profilo'), s = await rf.get(); if (s.metadata && s.metadata.fromCache) return;
      if (s.exists) fondi(JSON.parse(JSON.stringify(s.data()))); ref = rf; scrivi(); if (d.ts) invia(); poi();
    } catch (e) { }
  }
  return {
    get d() { return d; }, get tutto() { return !!mio; }, salva, online, tieni: scrivi,
    /* codice in fondo al profilo: in Rise of Pizza tutto gratis e subito finché l'app resta aperta, senza salvare niente */
    codice(t) { if (impronta(t.trim().toLowerCase()) !== 'l0fx6q1bph7ab') return false; if (!mio) mio = regno(d); return true; },
    /* online: quello che si manda al server, senza i nomi degli amici e le parole scritte da voi, che restano qui */
    esporta() { const { nomi, ...s } = JSON.parse(JSON.stringify(daSalvare())); if (s.imp) { delete s.imp.mie; delete s.imp.usate; } if (s.opz?.draft) delete s.opz.draft.mie; return s; },
    /* più salvataggi: il profilo com'è adesso, e lo scambio con un altro. Nome, avatar e impostazioni del telefono restano */
    intero() { return JSON.parse(JSON.stringify(daSalvare())); }, pulito(r) { const { nomi, ...s } = JSON.parse(JSON.stringify(r)); if (s.imp) { delete s.imp.mie; delete s.imp.usate; } if (s.opz?.draft) delete s.opz.draft.mie; return s; },
    scambia(r, slot) { const n = unisci(r || {}), v = d, m = mio; for (const k of ['lingua', 'suono', 'vibra', 'calmo', 'musica', 'volMusica', 'muto', 'nomi', 'nome', 'avatar']) n[k] = d[k]; n.imp = { ...n.imp, mie: d.imp.mie, usate: d.imp.usate }; n.slot = slot; n.ts = Date.now(); mio = null; d = n; let ok = false; try { const t = JSON.stringify(d); localStorage.setItem(KEY, t); ok = localStorage.getItem(KEY) === t; } catch (e) { } if (!ok) { d = v; mio = m; scrivi(); return false; } RP.carica(); salva(); return true; },
    importa(r) { fondi(soloQui(r)); scrivi(); RP.carica(); }, sostituisci(r) { mio = null; d = unisci(soloQui(r)); scrivi(); RP.carica(); },
    regno(r) { d.azzR = Date.now(); d.rise = r; if (mio) mio.rise = r; RP.carica(); salva(); },
    /* armi e armature regalate: se non c'è ancora un regno aspettano lì */
    donaOgg(L) { const metti = R => L.forEach(o => R.inv.push({ id: R.nog++, t: o.t, r: o.r, l: o.l, nuovo: 1 })), R = mio ? mio.rise : d.rise; if (R) metti(R); else d.doniO = [...(d.doniO || []), ...L].slice(-60); if (mio && d.rise) metti(d.rise); salva(); },
    /* un altro comandante scelto da chi gestisce il gioco; se il regno è aperto lo cambia la sua schermata */
    cambiaCom(k) { const L = [...new Set([mio?.rise, d.rise])].filter(r => r?.imp); if (!L.length || !RP.IMPERI[k]) return false; L.forEach(r => { if (r === RP.S && RP._base) r.comN = k; else RP.cambiaIn(r, k); }); salva(); RP.comAtteso?.(); return true; },
    dona(o) { const R = mio ? mio.rise : d.rise, v = R ? R.ris : d.doni = d.doni || {}; for (const k in o) v[k] = (v[k] || 0) + o[k]; if (mio && d.rise) for (const k in o) d.rise.ris[k] += o[k]; salva(); },
    azzera() { const l = d.lingua, n = base(); n.azz = Date.now(); n.lingua = l; if (d.slot) n.slot = d.slot; mio = null; d = n; salva(); }
  };
})();
const CALMO = () => Dati.d.calmo || matchMedia('(prefers-reduced-motion:reduce)').matches;
const opz = (k, def) => { const o = Dati.d.opz; o[k] = { ...def, ...(o[k] || {}) }; return o[k]; }; // opzioni ricordate di un gioco

/* livelli in punti aura */
const LIV = ['Impasto crudo', 'Panetto in lievitazione', 'Focaccia', 'Margherita', 'Diavola', 'Capricciosa', 'Aiuto pizzaiolo', 'Pizzaiolo', 'Mastro fornaio', 'Leggenda del forno'];
const soglia = n => { let t = 0; for (let k = 0; k < n; k++) t += Math.min(700, 100 + 20 * k); return t; };
function livello(a = Dati.d.aura) { let n = 0; while (a >= soglia(n + 1)) n++; return { n, nome: T(LIV[Math.min(Math.floor(n / 5), LIV.length - 1)]), da: soglia(n), a: soglia(n + 1) }; }

/* traguardi: ognuno mette un ingrediente sulla pizza del profilo */
const tot = () => Object.values(Dati.d.giocate).reduce((a, b) => a + b, 0), nGiochi = () => Object.keys(Dati.d.giocate).filter(k => GIOCHI[k]).length, rec = k => Dati.d.record[k] || 0, gio = k => Dati.d.giocate[k] || 0;
const TRAG = [
  { id: 'pomodoro', art: 'pomodoro', n: 'Salsa di pomodoro', t: 'Finisci la prima partita', ok: () => tot() >= 1 },
  { id: 'mozzarella', art: 'mozzarella', n: 'Mozzarella', t: 'Finisci 10 partite', ok: () => tot() >= 10 },
  { id: 'basilico', art: 'basilico', n: 'Basilico', t: 'Finisci una partita a 5 giochi diversi', ok: () => nGiochi() >= 5 },
  { id: 'salame', art: 'salame', n: 'Salame piccante', t: 'Fai 5 partite a Pizza Impostor', ok: () => gio('impostor') >= 5 },
  { id: 'fungo', art: 'fungo', n: 'Funghi', t: 'Fai 90 punti al Pizza quiz da solo', ok: () => rec('quiz') >= 90 },
  { id: 'oliva', art: 'oliva', n: 'Olive', t: 'Impila 25 cartoni nella Torre', ok: () => rec('torre') >= 25 },
  { id: 'peperone', art: 'peperone', n: 'Peperoni', t: 'Fai 150 punti in Affetta!', ok: () => rec('affetta') >= 150 },
  { id: 'cipolla', art: 'cipolla', n: 'Cipolla rossa', t: 'Fai 20 punti con la Pizza volante', ok: () => rec('volante') >= 20 },
  { id: 'patatina', art: 'patatina', n: 'Patatine', t: 'Vinci a scacchi contro il computer', ok: () => rec('scacchi') >= 1 },
  { id: 'prosciutto', art: 'prosciutto', n: 'Prosciutto', t: 'Arriva a 1000 punti aura', ok: () => Dati.d.aura >= 1000 },
  { id: 'rucola', art: 'rucola', n: 'Rucola', t: 'Tieni il forno acceso 7 giorni di fila', ok: () => Dati.d.fuoco.n >= 7 },
  { id: 'uovo', art: 'uovo', n: "Uovo all'occhio", t: 'Finisci una partita a tutti i giochi', ok: () => nGiochi() >= Object.keys(GIOCHI).length }
];
function controllaTraguardi() { TRAG.filter(t => !Dati.d.traguardi[t.id] && t.ok()).forEach((t, i) => { Dati.d.traguardi[t.id] = Date.now(); setTimeout(() => avviso(t.art, T('Nuovo ingrediente: {n}', { n: T(t.n) })), 900 + i * 2700); }); }

/* missioni: tre al giorno, uguali per tutti in quella data */
const MISS = [
  ...['affetta', 'torre', 'volante', 'snake'].map(g => ({ id: 'p-' + g, g, art: { affetta: 'rotella', torre: 'cartone', volante: 'mattarello', snake: 'bocconcino' }[g], t: 'Fai {n} punti a {g}', n: { affetta: 40, torre: 12, volante: 8, snake: 12 }[g], v: 'max' })),
  { id: 'tre', art: 'trofeo', t: 'Finisci {n} partite', n: 3, v: 'conta' }, { id: 'due', art: 'mappamondo', t: 'Prova {n} giochi diversi', n: 2, v: 'diversi' },
  ...['quiz', 'memory', 'parola', 'campo', 'scacchi', 'navale'].map(g => ({ id: 'g-' + g, g, art: { quiz: 'ciak', memory: 'fetta', parola: 'farina', campo: 'peperoncino', scacchi: 'corona', navale: 'pomodorino' }[g], t: 'Finisci una partita a {g}', n: 1, v: 'gioco' })),
  ...['impostor', 'draft', 'chisono', 'bollente', 'preferiresti'].map(g => ({ id: 'g-' + g, g, art: { impostor: 'fedora', draft: 'moneta', chisono: 'uovo', bollente: 'bomba', preferiresti: 'ananas' }[g], t: 'Gioca con gli amici a {g}', n: 1, v: 'gioco' }))
];
function missioni() { const g = oggi(), D = Dati.d; if (D.mis.g !== g) { D.mis = { g, p: {}, f: {} }; } const R = rng(+g.replace(/-/g, '') * 7), L = MISS.slice(), o = []; while (o.length < 3) { const m = L.splice(Math.floor(R() * L.length), 1)[0]; if (!o.some(x => x.v === m.v && m.v !== 'gioco' && m.v !== 'max')) o.push(m); } return o; }
const testoMis = m => T(m.t, { n: m.n, g: m.g ? T(GIOCHI[m.g].nome) : '' });
function segnaMissioni(id, punti) {
  const M = missioni(), S = Dati.d.mis; S.d = [...new Set([...(S.d || []), id])]; S.k = (S.k || 0) + 1;
  M.forEach((m, i) => { if (S.f[m.id]) return; const v = m.v === 'conta' ? S.k : m.v === 'diversi' ? S.d.length : m.g === id ? (m.v === 'max' ? Math.max(S.p[m.id] || 0, punti || 0) : 1) : S.p[m.id] || 0; S.p[m.id] = v; if (v >= m.n) { S.f[m.id] = 1; Dati.d.aura += 25; setTimeout(() => avviso(m.art, T('Missione compiuta: +25 aura')), 1500 + i * 500); } });
}
function accendiForno() { // giorni di fila
  const F = Dati.d.fuoco, g = oggi(); if (F.g === g) return; const ieri = new Date(); ieri.setDate(ieri.getDate() - 1); F.n = F.g === oggi(ieri) ? F.n + 1 : 1; F.g = g; F.max = Math.max(F.max || 0, F.n); Dati.tieni();
}
const giorniForno = () => { const F = Dati.d.fuoco, ieri = new Date(); ieri.setDate(ieri.getDate() - 1); return F.g === oggi() || F.g === oggi(ieri) ? F.n : 0; };

/* ---------- suoni ---------- */
const Suono = (() => {
  let ac = null, rum = null;
  const sveglia = () => { if (!Dati.d.suono || Dati.d.muto) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume().catch(() => { }); } catch (e) { } return ac; };
  addEventListener('pointerdown', sveglia, { passive: true });
  function nota(f0, f1, dur, tipo = 'sine', vol = .18, quando = 0) {
    const a = sveglia(); if (!a) return; const t = a.currentTime + quando, o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02);
  }
  function soffio(dur, f0, f1, vol = .2, quando = 0) {
    const a = sveglia(); if (!a) return; const t = a.currentTime + quando; if (!rum) { rum = a.createBuffer(1, a.sampleRate, a.sampleRate); const b = rum.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1; }
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = rum; f.type = 'bandpass'; f.Q.value = .9; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f).connect(g).connect(a.destination); s.start(t, Math.random() * .4, dur + .05);
  }
  const E = {
    tap: () => nota(420, 620, .07, 'triangle', .14), pop: () => { nota(300, 760, .1, 'sine', .22); nota(1200, 1700, .05, 'sine', .05, .04); }, prendi: () => { nota(620, 920, .09, 'triangle', .16); nota(1240, 1840, .08, 'sine', .05, .02); },
    giusto: () => { nota(660, 660, .1, 'triangle', .16); nota(990, 990, .16, 'triangle', .16, .09); nota(1980, 1980, .2, 'sine', .04, .12); }, no: () => { nota(190, 110, .22, 'sawtooth', .1); }, splat: () => { soffio(.16, 900, 240, .32); nota(180, 70, .13, 'sine', .2); }, swish: () => soffio(.15, 1200, 4200, .1),
    alza: () => { soffio(.4, 300, 1700, .12); nota(200, 520, .35, 'sine', .08); }, tonfo: () => { nota(150, 55, .16, 'sine', .32); soffio(.07, 500, 200, .16); }, tic: () => nota(1250, 1150, .035, 'square', .05), bum: () => { soffio(.7, 700, 60, .5); nota(120, 32, .6, 'sawtooth', .28); },
    vinci: () => [523, 659, 784, 1047, 1319].forEach((f, i) => { nota(f, f, .22, 'triangle', .15, i * .09); nota(f * 2, f * 2, .18, 'sine', .04, i * .09); }), perdi: () => [392, 330, 262].forEach((f, i) => nota(f, f * .97, .24, 'triangle', .14, i * .14)), ala: () => soffio(.1, 500, 1100, .13), moneta: () => { nota(988, 988, .07, 'square', .06); nota(1319, 1319, .3, 'square', .06, .07); },
    pezzo: () => { nota(320, 180, .06, 'triangle', .3); soffio(.04, 1800, 900, .14); }, acqua: () => { soffio(.35, 1400, 300, .22); nota(500, 160, .22, 'sine', .1); }, martello: () => { nota(210, 90, .09, 'square', .16); soffio(.06, 1200, 400, .2); nota(210, 90, .09, 'square', .14, .16); soffio(.06, 1200, 400, .18, .16); }, scacco: () => { nota(740, 740, .1, 'triangle', .14); nota(554, 554, .2, 'triangle', .14, .1); }, carta: () => soffio(.12, 2600, 900, .14), livello: () => { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => { nota(f, f, .3, 'triangle', .14, i * .075); nota(f * 1.5, f * 1.5, .4, 'sine', .05, .45 + i * .04); }); }, botto: () => { soffio(.45, 500, 90, .22); nota(160, 45, .3, 'sine', .16); }, vesti: () => { soffio(.14, 900, 2600, .14); nota(700, 1050, .1, 'triangle', .14, .06); }, chiuso: () => { nota(240, 200, .09, 'square', .07); nota(180, 160, .12, 'square', .07, .08); }, matita: () => soffio(.05, 3000, 2200, .06)
  };
  return n => { if (Dati.d.suono && !Dati.d.muto && E[n]) try { E[n](); } catch (e) { } };
})();
const vibra = p => { if (!Dati.d.vibra) return; try { if (window.PizzauraApp) window.PizzauraApp.vibra(Array.isArray(p) ? p.reduce((a, b, i) => i % 2 ? a : a + b, 0) : p); else navigator.vibrate && navigator.vibrate(p); } catch (e) { } };

/* ---------- finestre ---------- */
function foglio(html, bottoni = [], o = {}) {
  chiudiFoglio(); const f = document.createElement('div'); f.id = 'foglio';
  f.innerHTML = `<div class="carta ${o.cls || ''}" role="dialog" aria-modal="true"><i class="maniglia"></i>${html}<div class="pila">${bottoni.map((b, i) => `<button class="btn ${b.c || ''}" data-i="${i}">${b.t}</button>`).join('')}</div></div>`;
  f.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { Suono('tap'); if (!bottoni[b.dataset.i].resta) chiudiFoglio(); bottoni[b.dataset.i].f?.(); } else if (e.target === f && o.fuori) { chiudiFoglio(); o.fuori(); } });
  document.body.append(f); f.querySelector('.btn')?.focus({ preventScroll: true }); return f;
}
const chiudiFoglio = () => $('#foglio')?.remove();
let tAvv = 0;
function avviso(art, testo) {
  $('#avviso')?.remove(); clearTimeout(tAvv); const a = document.createElement('div'); a.id = 'avviso'; a.setAttribute('role', 'status'); a.innerHTML = Art.tag(art, 42) + `<span>${esc(testo)}</span>`; document.body.append(a); tAvv = setTimeout(() => { a.classList.add('via'); setTimeout(() => a.remove(), 300); }, 2500);
}
function stella(c, x, y, r, rot, col) { c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, k = i % 2 ? r * .46 : r; c.lineTo(Math.cos(a) * k, Math.sin(a) * k); } c.closePath(); c.fillStyle = col; c.fill(); c.restore(); }
function festa(n = 54, tipo = 'misto') {
  if (tipo === 'misto' && qui === 'rise') tipo = 'fuochi'; // nel regno non cadono ingredienti: fuochi d'artificio
  if (CALMO()) return; $('#festa')?.remove(); const cv = document.createElement('canvas'); cv.id = 'festa'; document.body.append(cv); const w = Schermo.W, h = Schermo.H, c = cv.getContext('2d'); cv.width = w * Art.DPR; cv.height = h * Art.DPR;
  const ORO = ['#ffd84a', '#fff3b8', '#ffb31c', '#ff8fb0', '#8fe0ff'], fu = tipo === 'fuochi', P = Array.from({ length: fu ? 0 : n }, (_, i) => { const sx = i % 2 ? -1 : 1; return { k: tipo === 'misto' ? pick(Art.GIRI) : tipo, x: sx > 0 ? -20 : w + 20, y: h * (.55 + Math.random() * .25), vx: sx * (160 + Math.random() * 620), vy: -560 - Math.random() * 720, g: Math.random(), vg: .6 + Math.random() * 1.6, r: Math.random() * 6, vr: (Math.random() - .5) * 5, s: 30 + Math.random() * 34, a: Math.random() * .35, col: pick(ORO) }; });
  const F = fu ? Array.from({ length: Math.max(5, Math.round(n / 7)) }, (_, i) => { const hue = rnd(360), m = 34; return { x: w * (.14 + Math.random() * .72), y: h * (.12 + Math.random() * .38), t: i * .27, hue, R: 90 + Math.random() * 90, L: Array.from({ length: m }, (_, k) => [k / m * TAU + Math.random() * .1, .55 + Math.random() * .45, rnd(40)]) }; }) : []; let t0 = 0, last = 0;
  (function giro(t) {
    if (!cv.isConnected) return; if (!t0) t0 = last = t || 0; const dt = Math.min(.034, ((t || 0) - last) / 1000), T0 = ((t || 0) - t0) / 1000; last = t || 0; c.setTransform(Art.DPR, 0, 0, Art.DPR, 0, 0); c.clearRect(0, 0, w, h);
    P.forEach(p => { if (T0 < p.a) return; p.vy += 1080 * dt; p.vx *= .995; p.x += p.vx * dt; p.y += p.vy * dt; p.g += p.vg * dt; p.r += p.vr * dt; if (tipo === 'misto') Art.giro(c, p.k, p.x, p.y, p.s, p.g, p.r); else if (tipo === 'stelle') stella(c, p.x, p.y, p.s * .42, p.r, p.col); else { const q = Math.cos(p.g * TAU); put(c, p.k, p.x, p.y, p.s * .9, p.r * .3, 1, Math.max(.08, Math.abs(q)), 1); } });
    F.forEach(f => { const q = T0 - f.t; if (q < 0) return; if (q < .42) { const k = q / .42; c.fillStyle = `hsl(${f.hue} 100% 80%)`; for (let i = 0; i < 7; i++) { c.globalAlpha = 1 - i / 7; Art.disc(c, f.x, lerp(h + 10, f.y, Math.min(1, 1 - Math.pow(1 - k, 2) - i * .012)), 3.2 - i * .35, c.fillStyle); } c.globalAlpha = 1; return; } const k = (q - .42) / 1.25; if (k > 1) return; if (!f.b) { f.b = 1; Suono('botto'); } const e = 1 - Math.pow(1 - k, 3); c.save(); c.globalCompositeOperation = 'lighter'; f.L.forEach(([a, v, hh], i) => { const r = f.R * v * e, x = f.x + Math.cos(a) * r, y = f.y + Math.sin(a) * r + 70 * k * k; c.globalAlpha = Math.max(0, 1 - k) * (i % 3 ? 1 : .6 + .4 * Math.sin(q * 40 + i)); c.strokeStyle = `hsl(${f.hue + hh} 100% ${70 - k * 20}%)`; c.lineWidth = 3.2 * (1 - k) + .6; c.lineCap = 'round'; c.beginPath(); c.moveTo(f.x + Math.cos(a) * r * .82, f.y + Math.sin(a) * r * .82 + 62 * k * k); c.lineTo(x, y); c.stroke(); }); c.globalAlpha = Math.max(0, .5 - k * 2); Art.disc(c, f.x, f.y, f.R * .8, Art.rad(c, f.x, f.y, f.R * .8, `hsla(${f.hue},100%,85%,.9)`, 'rgba(255,255,255,0)')); c.restore(); });
    if (T0 > 3.6) cv.remove(); else requestAnimationFrame(giro);
  })();
}
/* numero che sale */
function conta(el, a, ms = 800) { if (CALMO() || !el) { if (el) el.textContent = a; return; } const t0 = performance.now(); (function g(t) { if (!el.isConnected) return; const k = clamp((t - t0) / ms, 0, 1), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(a * e); if (k < 1) requestAnimationFrame(g); })(t0); }

/* ---------- comandi riusabili ---------- */
const leva = (id, su, et) => `<button class="leva" role="switch" id="${id}" aria-checked="${!!su}" aria-label="${esc(et)}"></button>`;
const rigaLeva = (id, su, t, s = '') => `<div class="opz"><span>${t}${s ? `<small>${s}</small>` : ''}</span>${leva(id, su, t)}</div>`;
const segm = (k, v, L) => `<div class="segm" data-segm="${k}">${L.map(([x, t]) => `<button data-v="${x}" aria-pressed="${String(x) === String(v)}">${t}</button>`).join('')}</div>`;
const chips = (k, sel, L) => `<div class="cats" data-chips="${k}">${L.map(([x, t, a]) => `<button data-c="${x}" aria-pressed="${sel.includes(x)}">${Art.tag(a, 46)}${t}</button>`).join('')}</div>`;
/* collega leve, segmenti e gettoni alle opzioni O; ch(k) dopo ogni cambio */
function legaOpz(host, O, ch = () => { }) {
  host.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const sg = b.closest('[data-segm]'), cp = b.closest('[data-chips]');
    if (sg) { const k = sg.dataset.segm, v = b.dataset.v; O[k] = v === 'true' ? true : v === 'false' ? false : v !== '' && !isNaN(v) ? +v : v; $$('button', sg).forEach(x => x.setAttribute('aria-pressed', x === b)); }
    else if (cp) { const k = cp.dataset.chips, c = b.dataset.c; if (Array.isArray(O[k])) { const on = O[k].includes(c); if (on && O[k].length === 1) return avviso('impasto', T('Serve almeno una categoria')); O[k] = on ? O[k].filter(x => x !== c) : [...O[k], c]; b.setAttribute('aria-pressed', !on); } else { O[k] = c; $$('button', cp).forEach(x => x.setAttribute('aria-pressed', x === b)); } }
    else if (b.dataset.leva) { const k = b.dataset.leva; O[k] = !O[k]; b.setAttribute('aria-checked', O[k]); } else return;
    Suono('tap'); Dati.salva(); ch();
  });
}
const levaO = (O, k, t, s = '') => `<div class="opz"><span>${t}${s ? `<small>${s}</small>` : ''}</span><button class="leva" role="switch" data-leva="${k}" aria-checked="${!!O[k]}" aria-label="${esc(t)}"></button></div>`;
const VOLTI = ['pomodoro', 'fungo', 'bocconcino', 'peperonata', 'olivona', 'ananas', 'salame', 'basilico', 'uovo', 'impasto', 'fetta', 'peperoncino'];
/* il primo giocatore ha l'ingrediente scelto nel profilo */
const facce = () => { const a = Dati.d.avatar; return [a, ...VOLTI.filter(v => v !== a)]; };
const volto = (i, m = 'ciao') => { const F = facce(); return F[i % F.length] + '-' + m; };
function nomiGiocatori(n) {
  const visti = {}; return Dati.d.nomi.slice(0, n || 99).map((n, i) => { n = n.trim() || (i === 0 && Dati.d.nome.trim()) || T('Giocatore {n}', { n: i + 1 }); const k = n.toLowerCase(); visti[k] = (visti[k] || 0) + 1; return visti[k] > 1 ? n + ' ' + visti[k] : n; });
}
function editorGiocatori(host, { min = 2, max = 16, fissi = 0, cambia = () => { } } = {}) {
  const D = Dati.d; while (D.nomi.length < min) D.nomi.push(''); const box = document.createElement('div'); box.className = 'pannello'; host.append(box);
  const disegna = (fuoco, nato) => {
    const L = D.nomi.slice(0, fissi || max); box.innerHTML = `<div class="capos"><h3>${T('Giocatori')}</h3>${fissi ? '' : `<em>${L.length}</em>`}</div><div class="gioc ${L.length === 2 && fissi ? 'due' : ''}">${L.map((n, i) => `<div class="${nato === i ? 'nato' : ''}">${faccia(i, 62)}<input id="gioc-${i}" data-n="${i}" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="next" value="${esc(n)}" placeholder="${esc(i === 0 && D.nome ? D.nome : T('Giocatore {n}', { n: i + 1 }))}" aria-label="${T('Nome del giocatore {n}', { n: i + 1 })}">${!fissi && D.nomi.length > min ? `<button class="via" data-x="${i}" aria-label="${T('Togli il giocatore {n}', { n: i + 1 })}">${IC.x}</button>` : ''}</div>`).join('')}${fissi || L.length >= max ? '' : `<button class="aggiungi" data-piu><i>+</i><span>${T('Aggiungi giocatore')}</span></button>`}</div>`;
    if (fuoco != null) $(`[data-n="${fuoco}"]`, box)?.focus(); cambia(Math.min(max, D.nomi.length));
  };
  box.addEventListener('input', e => { if (e.target.dataset.n) { D.nomi[e.target.dataset.n] = e.target.value; Dati.salva(); } });
  box.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.n) { const n = +e.target.dataset.n + 1, x = $(`[data-n="${n}"]`, box); x ? x.focus() : e.target.blur(); } });
  box.addEventListener('click', e => { const x = e.target.closest('[data-x]'); if (x) { D.nomi.splice(+x.dataset.x, 1); Suono('tap'); Dati.salva(); disegna(); } else if (e.target.closest('[data-piu]')) { D.nomi.push(''); Suono('pop'); Dati.salva(); disegna(D.nomi.length - 1, D.nomi.length - 1); } });
  disegna(); return box;
}

/* ---------- motore arcade ---------- */
function arcade(host, api, G) {
  const cv = document.createElement('canvas'); cv.className = 'arcade'; host.append(cv); const c = cv.getContext('2d'); let w = 0, h = 0, last = 0, morto = false;
  const misura = () => { const W = host.clientWidth, H = host.clientHeight; if (!W || !H || (W === w && H === h)) return; w = W; h = H; cv.width = w * Art.DPR; cv.height = h * Art.DPR; G.misura?.(w, h); };
  const ro = new ResizeObserver(misura); ro.observe(host); misura(); G.inizio?.(w, h);
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height, e.pointerId]; };
  const lega = (ev, fn) => fn && cv.addEventListener(ev, e => { e.preventDefault(); if (!api.pausa) fn(...pos(e)); });
  cv.addEventListener('pointerdown', e => { try { cv.setPointerCapture(e.pointerId); } catch (x) { } }); lega('pointerdown', G.giu); lega('pointermove', G.muovi); lega('pointerup', G.su); lega('pointercancel', G.su);
  const tasti = e => { if (!api.pausa && G.tasto?.(e.key) === true) e.preventDefault(); }; addEventListener('keydown', tasti);
  const giro = t => {
    if (morto) return; requestAnimationFrame(giro); const dt = Math.min(.034, (t - last) / 1000 || 0); last = t; if (!w) return; if (!api.pausa) G.passo(dt, w, h);
    c.setTransform(Art.DPR, 0, 0, Art.DPR, 0, 0); if (G.scossa > 0) { G.scossa = Math.max(0, G.scossa - dt * 2.6); if (!CALMO()) { const k = G.scossa * G.scossa * 14; c.translate((Math.random() - .5) * k, (Math.random() - .5) * k); } } G.disegna(c, w, h);
  }; requestAnimationFrame(giro);
  return () => { morto = true; ro.disconnect(); removeEventListener('keydown', tasti); cv.remove(); };
}
/* scintille, schizzi e scritte volanti */
function Effetti() {
  const P = [], T_ = [], A = [], G = [];
  return {
    schizzo(x, y, col, n = 12, v = 260) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, k = v * (.25 + Math.random() * .85), t = .5 + Math.random() * .45; P.push({ x, y, vx: Math.cos(a) * k, vy: Math.sin(a) * k - 90, r: 2 + Math.random() * 6.5, col, t, T: t }); } A.push({ x, y, col, t: .35, R: v * .17 }); },
    pezzi(x, y, k, n = 6, s = 26, v = 300) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, q = v * (.4 + Math.random() * .7); G.push({ k, x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - 160, s: s * (.7 + Math.random() * .6), g: Math.random(), vg: 1 + Math.random() * 2, t: 1.1 }); } },
    scritta(x, y, s, col = '#35100c', gr = 24) { T_.push({ x, y, s, col, gr, t: .95 }); },
    passo(dt) { for (let i = P.length; i--;) { const p = P[i]; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if ((p.t -= dt) <= 0) P.splice(i, 1); } for (let i = G.length; i--;) { const p = G[i]; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.g += p.vg * dt; if ((p.t -= dt) <= 0) G.splice(i, 1); } for (let i = T_.length; i--;) { T_[i].y -= 62 * dt; if ((T_[i].t -= dt) <= 0) T_.splice(i, 1); } for (let i = A.length; i--;) if ((A[i].t -= dt) <= 0) A.splice(i, 1); },
    disegna(c) {
      A.forEach(a => { const k = 1 - a.t / .35; c.globalAlpha = (1 - k) * .7; c.lineWidth = 10 * (1 - k) + 1; c.strokeStyle = a.col; c.beginPath(); c.arc(a.x, a.y, a.R * (.3 + k * 1.1), 0, TAU); c.stroke(); });
      P.forEach(p => { c.globalAlpha = Math.min(1, p.t * 3); c.fillStyle = p.col; const l = Math.hypot(p.vx, p.vy), s = 1 + Math.min(1.4, l / 420); c.save(); c.translate(p.x, p.y); c.rotate(Math.atan2(p.vy, p.vx)); c.beginPath(); c.ellipse(0, 0, p.r * s * (p.t / p.T * .6 + .4), p.r / s, 0, 0, TAU); c.fill(); c.restore(); }); c.globalAlpha = 1;
      G.forEach(p => Art.giro(c, p.k, p.x, p.y, p.s, p.g, 0, Math.min(1, p.t * 2.5)));
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; T_.forEach(t => { const k = Math.min(1, (.95 - t.t) * 7), s = k < 1 ? k * 1.25 : 1 + Math.max(0, .25 - (.95 - t.t - .143) * 2); c.globalAlpha = Math.min(1, t.t * 2.4); c.save(); c.translate(t.x, t.y); c.scale(s, s); c.font = `400 ${t.gr}px Shrikhand, serif`; c.lineWidth = t.gr * .26; c.strokeStyle = '#fff8ea'; c.strokeText(t.s, 0, 0); c.fillStyle = t.col; c.fillText(t.s, 0, 0); c.restore(); }); c.globalAlpha = 1;
    }
  };
}
function quadri(c, x, y, w, h, q, a, b, dx = 0) {
  c.fillStyle = a; c.fillRect(x, y, w, h); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = b; const o = ((dx % (2 * q)) + 2 * q) % (2 * q); for (let j = 0; j * q < h; j++) for (let i = -2; i * q < w + 2 * q; i++) if ((i + j) % 2 === 0) c.fillRect(x + i * q - o, y + j * q, q, q); c.restore();
}
