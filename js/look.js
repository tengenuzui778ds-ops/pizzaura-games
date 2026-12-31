/* Pizzaura Games - guardaroba: tutto quello che si sblocca salendo di livello */
const ANC = {pomodoro:[0.484,0.262,0.677,0.484,0.643,0.536],fungo:[0.499,0.124,0.649,0.504,0.46,0.452],bocconcino:[0.494,0.132,0.651,0.494,0.633,0.555],peperonata:[0.5,0.249,0.589,0.503,0.65,0.46],olivona:[0.5,0.117,0.478,0.503,0.601,0.45],ananas:[0.501,0.369,0.497,0.501,0.722,0.412],salame:[0.501,0.12,0.646,0.51,0.499,0.528],basilico:[0.511,0.217,0.424,0.514,0.543,0.385],uovo:[0.528,0.309,0.422,0.528,0.528,0.343],impasto:[0.501,0.222,0.674,0.493,0.615,0.533],fetta:[0.5,0.097,0.591,0.506,0.368,0.366],peperoncino:[0.5,0.294,0.658,0.509,0.643,0.572],aglio:[0.5,0.28,0.502,0.5,0.629,0.532],parmigiano:[0.528,0.187,0.706,0.503,0.605,0.583],melanzana:[0.5,0.224,0.46,0.503,0.65,0.494],oro:[0.5,0.112,0.707,0.5,0.547,0.4],cosmo:[0.502,0.14,0.749,0.508,0.538,0.651]};
/* cappelli: altezza/larghezza, larghezza rispetto alla testa, quanto scende sulla testa, rotazione */
const CAPP = { festa: [1.37, .56, .14, 9], cuoco: [.82, .9, .2, -5], berretto: [1.103, .82, .36, 0], paglia: [.553, 1.42, .42, -4], cuffie: [.913, 1.3, .74, 0], pirata: [.493, 1.2, .3, 0], fedora: [.627, 1.18, .3, -6], mago: [.75, 1.3, .24, 4], vichingo: [.72, 1.25, .36, 0], corna: [.733, .92, .3, 0], aureola: [.453, .78, -.55, -6], alloro: [.54, 1.1, .5, 0], astronauta: [.997, 0, 0, 0], corona: [.9, .72, .2, -7] };
const VISO = { sole: [.353, 1.12, 0], tondi: [.407, 1.14, 0], cuori: [.423, 1.18, 0], baffi: [.307, .74, .34], pixel: [.223, 1.16, 0], sci: [.54, 1.24, 0] };
const FOROL = { limoni: .545, drago: .545 };

const LOOK = {
  avatar: { n: 'Personaggi', art: 'pomodoro-ciao', v: [['pomodoro', 1, 'Pomodoro'], ['fungo', 1, 'Fungo'], ['bocconcino', 1, 'Mozzarella'], ['peperonata', 1, 'Peperone giallo'], ['olivona', 1, 'Oliva'], ['ananas', 1, 'Ananas'], ['salame', 1, 'Salame'], ['basilico', 1, 'Basilico'], ['uovo', 1, 'Uovo'], ['impasto', 1, 'Impasto'], ['fetta', 1, 'Fetta'], ['peperoncino', 1, 'Peperone rosso'], ['aglio', 8, 'Aglio'], ['melanzana', 14, 'Melanzana'], ['parmigiano', 20, 'Formaggio'], ['oro', 35, "Fetta d'oro"], ['cosmo', 50, 'Cosmo']] },
  cap: { n: 'Cappelli', art: 'acc:cuoco', zero: 1, v: [['festa', 2, 'Festa'], ['cuoco', 3, 'Pizzaiolo'], ['berretto', 4, 'Berretto'], ['paglia', 6, 'Paglia'], ['cuffie', 9, 'Cuffie'], ['pirata', 11, 'Pirata'], ['fedora', 13, 'Detective'], ['mago', 17, 'Mago'], ['vichingo', 21, 'Vichingo'], ['corna', 24, 'Diavoletto'], ['aureola', 28, 'Aureola'], ['alloro', 33, 'Imperatore'], ['astronauta', 39, 'Astronauta'], ['corona', 45, 'Corona']] },
  viso: { n: 'Viso', art: 'acc:cuori', zero: 1, v: [['sole', 5, 'Da sole'], ['tondi', 7, 'Tondi'], ['cuori', 10, 'Cuori'], ['baffi', 12, 'Baffi'], ['pixel', 16, 'Pixel'], ['sci', 26, 'Da sci']] },
  cor: { n: 'Cornici', art: 'cornice:crosta', zero: 1, v: [['crosta', 3, 'Crosta'], ['quadri', 5, 'Tovaglia'], ['legno', 8, 'Bosco'], ['maiolica', 12, 'Maiolica'], ['filante', 15, 'Filante'], ['ghiaccio', 19, 'Ghiaccio'], ['fuoco', 23, 'Fuoco'], ['neon', 27, 'Neon'], ['limoni', 31, 'Limoni'], ['galassia', 37, 'Galassia'], ['drago', 43, 'Drago'], ['reale', 49, 'Reale']] },
  aura: { n: 'Aure', art: 'fetta', zero: 1, v: [['luce', 4, 'Luce calda'], ['bolle', 10, 'Bolle'], ['cuori', 14, 'Cuori'], ['foglie', 18, 'Basilico'], ['fuoco', 22, 'Brace'], ['neve', 25, 'Neve'], ['fulmini', 30, 'Fulmini'], ['arcobaleno', 34, 'Arcobaleno'], ['galassia', 40, 'Galassia'], ['oro', 47, "Pioggia d'oro"]] },
  tema: { n: 'Sfondi', art: 'mappamondo', v: [['piazza', 1, 'La piazza', '#f6c9a0'], ['orto', 2, "L'orto", '#7f9a52'], ['golfo', 4, 'Golfo di Napoli', '#8fc4e8'], ['notte', 6, 'Luna di pizza', '#241a4e'], ['dolce', 9, 'Pizza dolce', '#e8b0d4'], ['forno', 12, 'Forno a legna', '#2a0f0a'], ['neve', 15, 'Baita', '#2c4a72'], ['neon', 19, 'Città al neon', '#1a2436'], ['mare', 23, 'In fondo al mare', '#157f97'], ['tempio', 28, 'Tempio perduto', '#4a3f3a'], ['spazio', 36, 'Spazio', '#0c0a22'], ['oro', 48, 'Sala del trono', '#1a1208']] },
  cade: { n: 'Pioggia', art: 'basilico', v: [['misto', 1, 'Ingredienti'], ['niente', 1, 'Niente'], ['salame', 4, 'Salame'], ['basilico', 7, 'Basilico'], ['pomodorino', 10, 'Pomodorini'], ['cuore', 13, 'Cuori'], ['moneta', 18, 'Monete'], ['peperoncino', 22, 'Peperoncini'], ['corona', 30, 'Corone'], ['oro', 41, "Ingredienti d'oro"]] },
  festa: { n: 'Coriandoli', art: 'trofeo', v: [['misto', 1, 'Ingredienti'], ['cuore', 6, 'Cuori'], ['moneta', 16, 'Monete'], ['stelle', 25, 'Stelle'], ['fuochi', 34, "Fuochi d'artificio"]] },
  tocco: { n: 'Tocco', art: 'farina', zero: 1, v: [['farina', 3, 'Farina'], ['scintille', 9, 'Scintille'], ['cuori', 15, 'Cuori'], ['basilico', 20, 'Basilico'], ['monete', 27, 'Monete'], ['fiamme', 32, 'Fiamme'], ['stelle', 44, 'Stelle cadenti']] },
  tasti: { n: 'Pulsanti', art: 'cartone', v: [['rosso', 1, 'Pomodoro'], ['basilico', 3, 'Basilico'], ['mare', 8, 'Mare'], ['viola', 13, 'Melanzana'], ['notte', 20, 'Notte'], ['neon', 25, 'Neon'], ['oro', 32, 'Oro'], ['arcobaleno', 42, 'Arcobaleno']] },
  tit: { n: 'Titoli', art: 'corona', v: [['t1', 1, 'Nuovo in cucina'], ['t2', 2, 'Assaggiatore'], ['t4', 4, 'Lavapiatti'], ['t6', 6, 'Re della crosta'], ['t8', 8, 'Cacciatore di fette'], ['t10', 10, 'Spia in cucina'], ['t13', 13, 'Lanciatore di impasti'], ['t16', 16, 'Capotavola'], ['t19', 19, 'Mani in pasta'], ['t22', 22, 'Incubo degli impostori'], ['t26', 26, 'Chef stellato'], ['t30', 30, 'Domatore di forni'], ['t35', 35, 'Leggenda del forno'], ['t40', 40, 'Aura infinita'], ['t46', 46, 'Imperatore della pizza'], ['t50', 50, 'Divinità della pizza']] }
};
/* tasti: chiaro, medio, scuro, bordo, scritta */
const TASTIC = { rosso: ['#ff5b48', '#e8392a', '#c11f15', '#7f0f0a', '#fff'], basilico: ['#63cc6a', '#379f46', '#237a31', '#17501f', '#fff'], mare: ['#53c4e8', '#1f8fc4', '#12669a', '#0b4268', '#fff'], viola: ['#b377e0', '#7d3fb8', '#5a2790', '#3a1660', '#fff'], notte: ['#5a64a8', '#323a78', '#1f2452', '#0f1230', '#fff'], neon: ['#ff7ad9', '#ff2fb3', '#b312c9', '#5a0a78', '#fff'], oro: ['#fff0a0', '#ffc93f', '#e59a12', '#8f5a06', '#4a1a08'], arcobaleno: ['#ff6a52', '#ff9f2e', '#4fb35a', '#4a2a8a', '#fff'] };
const RAR = [['comune', 'Comune'], ['raro', 'Raro'], ['epico', 'Epico'], ['leggendario', 'Leggendario']], rarita = l => l < 10 ? 0 : l < 20 ? 1 : l < 35 ? 2 : 3;

const livNum = () => livello().n + 1;
const aperto = l => Dati.tutto || livNum() >= l;
const vestito = k => k === 'avatar' || k === 'tema' ? Dati.d[k] : Dati.d.look[k];
const cosa = (k, id) => LOOK[k].v.find(x => x[0] === id);
const tuttoLook = () => Object.entries(LOOK).flatMap(([k, c]) => c.v.map(x => ({ k, id: x[0], l: x[1], n: x[2] })));
const titolo = () => T((cosa('tit', Dati.d.look.tit) || LOOK.tit.v[0])[2]);
const addosso = () => ({ ...Dati.d.look, avatar: Dati.d.avatar, tema: Dati.d.tema });

/* ---------- il personaggio vestito ---------- */
const NAURA = { luce: 0, bolle: 9, cuori: 8, foglie: 7, fuoco: 10, neve: 12, fulmini: 5, arcobaleno: 0, galassia: 12, oro: 11 };
function Aura(id, fx = 1) { const n = fx ? NAURA[id] || 0 : 0; return `<i class="aur au-${id}">${Array.from({ length: n }, (_, k) => `<b style="--k:${k};--n:${n};--x:${(k * 61 % 100) / 100};--z:${(k * 37 % 100) / 100}">${id === 'fulmini' ? '<svg viewBox="0 0 40 80"><path d="M24 2L8 40h12l-8 36 24-46H22z"/></svg>' : ''}</b>`).join('')}</i>`; }
function Io(size, umore = 'ciao', o = {}) {
  const L = { ...addosso(), ...(o.look || {}) }, a = ANC[L.avatar] ? L.avatar : 'fetta', A = ANC[a], cor = o.nudo ? '' : L.cor, P = v => (v * 100).toFixed(2) + '%'; let h = '';
  const pezzo = (id, x, y, w, r, cls) => `<img class="${cls}" src="${Art.src('acc:' + id)}" alt="" draggable="false" style="left:${P(x - w / 2)};top:${P(y)};width:${P(w)};${r ? `transform:rotate(${r}deg)` : ''}">`;
  const cap = CAPP[L.cap], vis = VISO[L.viso];
  if (vis) { const w = A[5] * vis[1], hh = w * vis[0]; h += pezzo(L.viso, A[3], A[4] - hh / 2 + vis[2] * A[5], w, 0, 'acv'); }
  if (cap) { if (L.cap === 'astronauta') h += pezzo(L.cap, .5, -.1, 1.2, 0, 'acc'); else if (L.cap === 'cuffie') { const w = Math.min(1.3, A[5] * 2.12), hh = w * cap[0]; h += pezzo(L.cap, A[3], Math.min(A[1] - hh * .16, A[4] - hh * .74), w, 0, 'acc'); } else { const w = A[2] * cap[1], hh = w * cap[0]; h += pezzo(L.cap, A[0] + (cap[3] ? cap[3] * .002 : 0), A[1] - hh * (1 - cap[2]), w, cap[3], 'acc'); } }
  return `<span class="art io3 ${cor ? 'inco' : ''} ${o.cls || ''}" style="width:${size}px;height:${size}px;${o.style || ''}">${L.aura && !o.nudo ? Aura(L.aura, size >= 84) : ''}${cor ? `<i class="fondoc" style="background-image:url(${Art.src('tema:' + (cosa('tema', L.tema) ? L.tema : 'piazza'))})"></i><img class="corn" src="${Art.src('cornice:' + cor)}" alt="" draggable="false">` : ''}<span class="corpo"><img src="${Art.src(a + '-' + umore)}" alt="" draggable="false">${h}</span></span>`;
}
/* faccia di un giocatore: il primo è il padrone del telefono, vestito come nel guardaroba */
const faccia = (i, size, umore = 'ciao', cls = '', style = '') => i === 0 ? Io(size, umore, { nudo: 1, cls, style }) : Art.tag(volto(i, umore), size, cls, style);

/* ---------- pulsanti colorati ---------- */
function vestiApp(id = Dati.d.look.tasti) { const c = TASTIC[id] || TASTIC.rosso, r = document.documentElement; ['--b1', '--b2', '--b3', '--bo', '--bt'].forEach((k, i) => r.style.setProperty(k, c[i])); r.classList.toggle('arco', id === 'arcobaleno'); r.classList.toggle('scuri', id === 'oro'); }

/* ---------- effetto sotto il dito ---------- */
function tocca(x, y, id = Dati.d.look.tocco) {
  if (!id || CALMO()) return; const n = { farina: 9, scintille: 8, cuori: 5, basilico: 5, monete: 5, fiamme: 8, stelle: 6 }[id] || 6, b = document.createElement('div'); b.className = 'tocco tc-' + id; b.style.cssText = `left:${x}px;top:${y}px`; const im = { cuori: 'cuore', basilico: 'basilico', monete: 'moneta' }[id];
  for (let i = 0; i < n; i++) { const a = i / n * TAU + Math.random() * .7, d = 26 + Math.random() * 40, e = document.createElement(im ? 'img' : 'i'); if (im) { e.src = Art.src(im); e.alt = ''; } e.style.cssText = `--x:${(Math.cos(a) * d).toFixed(1)}px;--y:${(Math.sin(a) * d - (id === 'fiamme' ? 40 : 8)).toFixed(1)}px;--r:${Math.round(Math.random() * 360 - 180)}deg;--g:${(.6 + Math.random() * .8).toFixed(2)};animation-delay:${Math.round(Math.random() * 60)}ms`; b.append(e); }
  document.body.append(b); setTimeout(() => b.remove(), 900);
}
addEventListener('pointerdown', e => tocca(e.clientX, e.clientY), { passive: true });

/* ---------- premi di livello ---------- */
const premiTra = (da, a) => tuttoLook().filter(x => x.l > da && x.l <= a).sort((x, y) => x.l - y.l || (x.k < y.k ? -1 : 1));
const mini = (k, id, s = 58) => { // figurina di un premio
  const im = (n, c = '') => `<img class="mini ${c}" src="${Art.src(n)}" alt="" draggable="false" loading="lazy" style="width:${s}px;height:${s}px">`;
  if (k === 'avatar') return im(id + '-ciao'); if (k === 'cap' || k === 'viso') return im('acc:' + id); if (k === 'cor') return im('cornice:' + id); if (k === 'tema') return `<img class="mini quadro" src="${Art.src('mini:' + id)}" alt="" draggable="false" loading="lazy" style="width:${s}px;height:${s}px">`;
  if (k === 'aura') return `<span class="mini aurm" style="width:${s}px;height:${s}px">${Aura(id, s > 50)}<img src="${Art.src(Dati.d.avatar + '-ciao')}" alt="" draggable="false"></span>`;
  if (k === 'tasti') { const c = TASTIC[id]; return `<span class="mini tastom ${id}" style="width:${s}px;height:${s}px"><i style="--b1:${c[0]};--b2:${c[1]};--b3:${c[2]};--bo:${c[3]};--bt:${c[4]}"></i></span>`; }
  if (k === 'tit') return im('corona');
  const A = { misto: ['pomodorino', 'basilico', 'salame'], oro: ['pomodorino', 'basilico', 'salame'], stelle: ['*', '*', '*'], fuochi: ['o', 'o', 'o'], farina: ['.', '.', '.'], scintille: ['+', '+', '+'], cuori: ['cuore', 'cuore', 'cuore'], monete: ['moneta', 'moneta', 'moneta'], fiamme: ['^', '^', '^'] }[id] || (id === 'niente' ? [] : [id, id, id]);
  return `<span class="mini trio ${id}" style="width:${s}px;height:${s}px">${A.map((a, i) => a.length === 1 ? `<i class="g${i} s${'*o.+^'.indexOf(a)}"></i>` : `<img class="g${i}" src="${Art.src(a)}" alt="" draggable="false" loading="lazy">`).join('') || '<em></em>'}</span>`;
};
const premiHtml = (L, liv) => `<div class="livup"><h3>${T('Livello {n}!', { n: liv })}</h3>${L.length ? `<p>${T('Hai sbloccato')}</p><div>${L.slice(0, 6).map((x, i) => `<span class="r${rarita(x.l)}" style="animation-delay:${500 + i * 130}ms">${mini(x.k, x.id, 54)}<small>${T(x.n)}</small></span>`).join('')}</div>` : ''}</div>`;
let premiNuovi = '';
function saliDi(p) { const a = livNum(); if (a > p) { premiNuovi = premiHtml(premiTra(p, a), a); setTimeout(() => Suono('livello'), 900); return true; } return false; }
const usaPremi = () => { const h = premiNuovi; premiNuovi = ''; return h; };
const daVedere = () => { const v = Dati.d.look.visto || 1; return tuttoLook().filter(x => x.l > v && x.l <= livNum()).length; };
