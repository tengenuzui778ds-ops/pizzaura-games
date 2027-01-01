/* Pizzaura Games - giochi in gruppo con un solo telefono */

const CATEG = { pizza: { n: 'Pizza', art: 'fetta' }, classica: { n: 'Classiche', art: 'trofeo' }, cibo: { n: 'Cibo', art: 'uovo' }, animali: { n: 'Animali', art: 'acciuga' }, luoghi: { n: 'Luoghi', art: 'mappamondo' }, scuola: { n: 'Scuola', art: 'impasto-zen' }, sport: { n: 'Sport', art: 'bocconcino-wow' }, schermo: { n: 'Film e videogiochi', art: 'ciak' }, lavori: { n: 'Mestieri', art: 'cappello' }, casa: { n: 'In casa', art: 'mattarello' } };
const parole = k => voci(banca().categ[k] || '').map(x => x.split('|'));

/* schermata di preparazione comune: la copertina grande, i giocatori, le opzioni */
function prepara(campo, api, g, { min, max, fissi, prima = '', extra = '', lega, cambia, via }) {
  api.corso(false); api.pausa = false; api.segna(''); api.titolo(T(g.nome)); api.colori(g.bg, g.fg); api.menu(true);
  campo.innerHTML = `<div class="prep pmenu"><div class="eroico"><div class="foto"><img src="${Art.src('copertina:' + g.id)}" alt=""></div><div class="detto"><h1 class="${lungo(g)}">${T(g.nome)}</h1><p>${T(g.come)}</p></div></div>${prima}<div data-g></div>${extra}</div><div class="piede"><button class="btn grande ${g.btn || ''}" data-via>${T('Gioca')}</button></div>`;
  const p = $('.prep', campo); p.addEventListener('scroll', () => api.barra(p.scrollTop > 210), { passive: true }); lega?.(p); if (min) editorGiocatori($('[data-g]', p), { min, max, fissi, cambia }); else $('[data-g]', p).remove();
  $('[data-via]', campo).onclick = () => { api.menu(false); if (via() !== false) { Suono('pop'); vibra(15); } else api.menu(true); };
}
const vincitore = i => `<div class="vincitore">${i ? faccia(i, 118, 'wow', 'rimbalza') : Io(118, 'wow', { nudo: 1, look: { cap: '' }, cls: 'rimbalza' })}<img class="cor" src="${Art.src('corona')}" alt=""></div>`;
const finaleGruppo = (html, ancora, impostazioni) => foglio(`<div class="centro">${html}<span class="auraplus">+30 aura</span>${usaLivello()}</div>`, [{ t: T('Rivincita'), f: ancora }, { t: T('Cambia impostazioni'), c: 'chiaro', f: impostazioni }]);

/* pizza sul piatto che si alza col dito, con la mozzarella che fila */
function Alzata(host, { gusto, nome, scritta, ferma = false, alto = .56, quota = .56, aperta = () => { } }) {
  const W = host.clientWidth, H = host.clientHeight, D = Math.round(Math.min(W * .88, H * quota, 380)), L = Math.round(D * 1.04), cy = Math.round(H * alto);
  const el = document.createElement('div'); el.className = 'alzata'; el.style.cssText = `width:${D}px;height:${D}px;top:${cy - D / 2}px;left:${(W - D) / 2}px`;
  el.innerHTML = `${Art.tag('piatto', D)}<div class="scritta" aria-hidden="true">${scritta}</div><i class="ombra"></i><canvas class="fili"></canvas><i class="vapore"></i><div class="sopra">${Art.tag('pizza:' + gusto, D * .97)}<div class="targa"><b>${esc(nome)}</b></div></div>`;
  host.append(el);
  const sopra = $('.sopra', el), sc = $('.scritta', el), cv = $('.fili', el), omb = $('.ombra', el), c = cv.getContext('2d'), M = 30; cv.style.cssText = `width:${D}px;height:${D + L + M}px;top:${-L - M}px`; cv.width = D * Art.DPR; cv.height = (D + L + M) * Art.DPR;
  // il testo entra sempre nel piatto
  $$('[data-adatta]', sc).forEach(t => { let s = +t.dataset.adatta; const mx = D * .6; t.style.fontSize = s + 'px'; while ((t.scrollWidth > mx || t.offsetHeight > D * .36) && s > 15) t.style.fontSize = --s + 'px'; });
  const tg = $('.targa b', el); let ts = 40; tg.style.fontSize = ts + 'px'; while (tg.scrollWidth > D * .74 && ts > 17) tg.style.fontSize = --ts + 'px';
  const R = rng(rnd(9999)), F = Array.from({ length: gusto === 'marinara' ? 0 : 13 }, () => { const a = R() * TAU, r = Math.sqrt(R()) * .34 * D; return { x: D / 2 + Math.cos(a) * r, y: D / 2 + Math.sin(a) * r * .8, w: 9 + R() * 15, s: .4 + R() * .42, o: (R() - .5) * 26 }; });
  let p = 0, v = 0, meta = 0, raf = 0, su = false, blocco = ferma, vivo = true;
  function mostra() {
    sc.style.visibility = p > .02 ? 'visible' : 'hidden'; sc.setAttribute('aria-hidden', String(!su));
    sopra.style.transform = `translateY(${-p * L}px) rotateX(${p * 34}deg) scale(${1 + p * .05})`; omb.style.opacity = Math.max(0, .55 - p * .6); omb.style.transform = `translate(${p * 26}px,${p * 60}px) scale(${1 + p * .16})`;
    c.setTransform(Art.DPR, 0, 0, Art.DPR, 0, 0); c.clearRect(0, 0, D, D + L + M); if (p < .02 || p > .995) return; c.translate(0, L + M);
    F.forEach(f => {
      const q = p / f.s, y1 = f.y, y2 = f.y - p * L + D * .1, x2 = f.x + f.o * p;
      const tratto = (dx, col) => {
        c.fillStyle = col; c.beginPath();
        if (q < 1) { const m = f.w * .5 * Math.pow(1 - q, .8) + 1.1, my = (y1 + y2) / 2, mx = (f.x + x2) / 2 + dx; c.moveTo(f.x - f.w + dx, y1); c.bezierCurveTo(f.x - f.w * .3 + dx, y1 - 8, mx - m, lerp(y1, my, .6), mx - m, my); c.bezierCurveTo(mx - m, lerp(my, y2, .4), x2 - f.w * .3 + dx, y2 + 8, x2 - f.w + dx, y2); c.lineTo(x2 + f.w + dx, y2); c.bezierCurveTo(x2 + f.w * .3 + dx, y2 + 8, mx + m, lerp(my, y2, .4), mx + m, my); c.bezierCurveTo(mx + m, lerp(y1, my, .6), f.x + f.w * .3 + dx, y1 - 8, f.x + f.w + dx, y1); }
        else { const h = Math.max(0, 1 - (p - f.s) * 4) * 46; if (h > 1) { c.moveTo(f.x - f.w + dx, y1); c.quadraticCurveTo(f.x + dx, y1 - 4, f.x + dx + f.o * .2, y1 - h); c.quadraticCurveTo(f.x + dx, y1 - 4, f.x + f.w + dx, y1); } const g = 60 * Math.max(.25, 1 - (p - f.s)); c.moveTo(x2 - f.w + dx, y2); c.quadraticCurveTo(x2 + dx, y2 + 4, x2 + dx, y2 + g); c.quadraticCurveTo(x2 + dx, y2 + 4, x2 + f.w + dx, y2); }
        c.fill();
      };
      tratto(3, '#d9973a'); tratto(1, '#ffe29a'); tratto(-1.2, '#fff8e2');
    });
  }
  function anima() {
    cancelAnimationFrame(raf); if (CALMO()) { p = meta; mostra(); arrivo(); return; } let l = performance.now();
    const giro = t => { if (!vivo) return; const dt = Math.min(.03, (t - l) / 1000); l = t; v += ((meta - p) * 190 - v * 24) * dt; p += v * dt; if (Math.abs(meta - p) < .004 && Math.abs(v) < .03) { p = meta; v = 0; mostra(); arrivo(); return; } mostra(); raf = requestAnimationFrame(giro); }; raf = requestAnimationFrame(giro);
  }
  function arrivo() { if (meta === 1 && !su) { su = true; sc.setAttribute('aria-hidden', 'false'); el.classList.add('aperta'); aperta(); } else if (meta === 0) su = false; }
  const apri = () => { el.classList.remove('aperta'); if (meta !== 1) { Suono('alza'); vibra(12); } meta = 1; anima(); }, copri = () => { meta = 0; anima(); };
  let y0 = null, p0 = 0;
  const giu = e => { if (blocco || e.target.closest('button')) return; y0 = e.clientY; p0 = p; cancelAnimationFrame(raf); v = 0; try { host.setPointerCapture(e.pointerId); } catch (x) { } }, mv = e => { if (y0 == null) return; p = clamp(p0 + (y0 - e.clientY) / (L * .8), 0, 1); mostra(); }, fine = e => { if (y0 == null) return; const d = y0 - e.clientY; y0 = null; if (d > 34 || (p > .3 && d > -34)) apri(); else { if (Math.abs(d) < 6 && p < .05) { v = 2.2; } copri(); } };
  host.addEventListener('pointerdown', giu); host.addEventListener('pointermove', mv); host.addEventListener('pointerup', fine); host.addEventListener('pointercancel', fine);
  mostra();
  return { el, apri, copri, blocca: () => { blocco = true; y0 = null; }, via() { vivo = false; cancelAnimationFrame(raf);['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach((n, i) => host.removeEventListener(n, [giu, mv, fine, fine][i])); el.remove(); } };
}

/* ========== Pizza Impostor ========== */
GIOCHI.impostor = {
  modo: 'gruppo', id: 'impostor', larga: 1, nome: 'Pizza Impostor', breve: 'Tutti sanno la parola, tranne uno. Da 3 a 16', bg: '#7c1013', fg: '#fff8ea', btn: 'giallo',
  come: 'La parola segreta è dipinta sul piatto, sotto la pizza. Chi trova scritto "Impostor" deve fingere di conoscerla.',
  stato: () => IMP && { ...IMP },
  avvia(campo, api, salvato) {
    const g = GIOCHI.impostor, O = Dati.d.imp; let al = null, viva = true; const timer = []; const dopo = (f, ms) => timer.push(setTimeout(() => viva && f(), ms));
    const maxImp = n => Math.max(1, Math.floor((n - 1) / 2));
    if (!O.cat.length) O.cat = ['pizza'];
    function impostazioni() {
      IMP = null; al?.via(); al = null;
      prepara(campo, api, g, {
        min: 3, max: 16,
        extra: `<div class="pannello"><h3>${T('Impostori')}</h3>${rigaLeva('imp-ind', O.indizio, T("Dai un indizio all'impostore"), T('Una parola vaga, per non restare a secco'))}
        <div class="opz"><span>${T('Massimo di impostori')}</span><div class="conta"><button data-m="-1" aria-label="${T('Meno')}">−</button><b id="imp-n"></b><button data-m="1" aria-label="${T('Più')}">+</button></div></div>
        <div class="opz" id="imp-r"><span>${T('Numero a sorpresa')}<small id="imp-rs"></small></span>${leva('imp-sor', O.sorpresa, T('Numero a sorpresa'))}</div></div>
        <div class="pannello"><h3>${T('Categorie')}</h3><div class="cats">${Object.entries(CATEG).map(([k, x]) => `<button data-c="${k}" aria-pressed="${O.cat.includes(k)}">${Art.tag(x.art, 46)}${T(x.n)}</button>`).join('')}<button data-c="mie" aria-pressed="${O.cat.includes('mie')}">${Art.tag('farina', 46)}${T('Parole mie')}</button></div>
        <div id="imp-mie" ${O.cat.includes('mie') ? '' : 'hidden'}><label for="imp-testo"><b>${T('Le tue parole, una per riga')}</b></label><textarea id="imp-testo" rows="5" placeholder="${T('La prof di mate')}&#10;${T('Il cane di Luca')}">${esc(O.mie)}</textarea></div></div>`,
        cambia: n => { const M = maxImp(n); if (O.max > M) O.max = M; conta(M); },
        lega(p) {
          p.addEventListener('click', e => {
            const b = e.target.closest('button'); if (!b) return;
            if (b.id === 'imp-ind' || b.id === 'imp-sor') { const k = b.id === 'imp-ind' ? 'indizio' : 'sorpresa'; O[k] = !O[k]; b.setAttribute('aria-checked', O[k]); Suono('pop'); Dati.salva(); conta(); }
            else if (b.dataset.m) { O.max = clamp(O.max + +b.dataset.m, 1, maxImp(Dati.d.nomi.length)); Suono('tap'); Dati.salva(); conta(); }
            else if (b.dataset.c) { const k = b.dataset.c, on = O.cat.includes(k); if (on && O.cat.length === 1) { avviso('impasto', T('Serve almeno una categoria')); return; } O.cat = on ? O.cat.filter(x => x !== k) : [...O.cat, k]; b.setAttribute('aria-pressed', !on); if (k === 'mie') { $('#imp-mie').hidden = on; } Suono('pop'); Dati.salva(); }
          });
          p.addEventListener('input', e => { if (e.target.id === 'imp-testo') { O.mie = e.target.value.slice(0, 2000); Dati.salva(); } });
        }, via: nuova
      });
    }
    function conta(M = maxImp(Dati.d.nomi.length)) { const n = $('#imp-n'); if (!n) return; n.textContent = O.max; $('[data-m="-1"]').disabled = O.max <= 1; $('[data-m="1"]').disabled = O.max >= M; $('#imp-r').hidden = O.max < 2; $('#imp-rs').textContent = O.sorpresa ? T('Da 1 a {n}, non lo sa nessuno', { n: O.max }) : T('Sempre {n}', { n: O.max }); }
    function nuova() {
      const nomi = nomiGiocatori(), n = nomi.length, mie = O.mie.split('\n').map(x => x.trim()).filter(Boolean).map(x => [x, T('Roba vostra')]); let L = [];
      O.cat.forEach(k => { if (k === 'mie') L.push(...mie.map(x => [...x, T('Parole mie')])); else L.push(...parole(k).map(x => [...x, T(CATEG[k]?.n || '')])); });
      if (!L.length) { avviso('farina', T('Scrivi almeno una parola tua')); return false; }
      let F = L.filter(x => !O.usate.includes(x[0])); if (!F.length) { O.usate = O.usate.filter(u => !L.some(x => x[0] === u)); F = L; }
      const w = pick(F); O.usate = [...O.usate, w[0]].slice(-150); Dati.salva();
      const mx = Math.min(O.max, maxImp(n)), k = O.sorpresa ? 1 + rnd(mx) : mx, imp = shuffle([...Array(n).keys()]).slice(0, k);
      IMP = { fase: 'passa', nomi, parola: w[0], ind: w[1], cat: w[2], imp, indizio: O.indizio, i: 0, fuori: [], gusti: shuffle(Art.IDS) }; api.corso(true); passa();
    }
    const S = () => IMP;
    const base = h => { al?.via(); al = null; campo.innerHTML = h; };
    /* giro del telefono: una pizza a testa */
    function passa() {
      const s = S(), i = s.i, nome = s.nomi[i], ult = i === s.nomi.length - 1, sono = s.imp.includes(i), gusto = s.gusti[i % s.gusti.length]; api.titolo(''); api.segna(`<small class="giro">${i + 1} / ${s.nomi.length}</small>`);
      base(`<div class="scena entra"><p class="passa">${T('Passa il telefono a')} <b>${esc(nome)}</b></p><p class="gusto">${T(Art.GUSTI[gusto])}</p><div class="base"><button class="scorri" aria-label="${T('Alza la pizza')}">${IC.su}<span>${T("Scorri verso l'alto")}</span></button><button class="btn giallo" data-av hidden>${ult ? T('Comincia') : T('Avanti')}</button></div></div>`);
      const sc = $('.scena', campo), av = $('[data-av]', campo), sw = $('.scorri', campo);
      al = Alzata(sc, {
        gusto, nome, scritta: sono ? `<b class="imp" data-adatta="50">Impostor</b>${s.indizio ? `<span>${T('Indizio')}</span><b class="ind" data-adatta="25">${esc(s.ind)}</b>` : ''}` : `<span>${T('La parola è')}</span><b data-adatta="44">${esc(s.parola)}</b>`,
        aperta() { sw.hidden = true; av.hidden = false; }
      });
      sw.onclick = () => al.apri();
      av.onclick = () => { av.disabled = true; al.blocca(); al.copri(); Suono('swish'); dopo(() => { sc.classList.add('esce'); }, 300); dopo(() => { s.i++; if (ult) { s.fase = 'inizia'; inizia(); } else passa(); }, 560); };
    }
    /* chi parla per primo */
    function inizia() {
      const s = S(), vivi = s.nomi.map((_, i) => i).filter(i => !s.fuori.includes(i)); if (s.primo == null || s.fuori.includes(s.primo)) s.primo = pick(vivi); api.segna(''); api.titolo('');
      base(`<div class="scena inizio"><p class="passa">${T('Comincia')}</p><div class="ruota"><i class="alone"></i>${Art.tag('pizza:' + s.gusti[s.nomi.length % s.gusti.length], Math.min(300, campo.clientWidth * .74, campo.clientHeight * .42), 'giraPizza')}<div class="targa grande"><b id="primo"></b></div></div><p class="regola" style="opacity:0">${T("Di' una parola legata a quella segreta, senza svelarla. Poi si continua in cerchio, uno alla volta.")}</p><div class="base"><button class="btn giallo" data-voto disabled>${T("Votate l'impostore")}</button><button class="btn vino" data-riv disabled>${T('Rivela tutto')}</button></div></div>`);
      const t = $('#primo'), adatta = () => { let f = 44; t.style.fontSize = f + 'px'; while (t.scrollWidth > campo.clientWidth * .7 && f > 17) t.style.fontSize = --f + 'px'; }; let n = 0; const tot = CALMO() ? 0 : 15;
      const giro = () => { if (n++ < tot) { t.textContent = s.nomi[pick(vivi)]; adatta(); Suono('tic'); dopo(giro, 50 + n * n * .9); } else { t.textContent = s.nomi[s.primo]; adatta(); $('.targa.grande').classList.add('ecco'); $('.regola').style.opacity = 1; Suono('giusto'); vibra(40);$$('.base .btn', campo).forEach(b => b.disabled = false); } }; giro();
      $('[data-voto]').onclick = () => { Suono('tap'); s.fase = 'voto'; voto(); };
      $('[data-riv]').onclick = () => foglio(`<h2>${T('Rivelare tutto?')}</h2><p>${T('La partita finisce e tutti vedono parola e impostori.')}</p>`, [{ t: T('Rivela'), f: () => { s.fase = 'fine'; s.esito = 'svelato'; fine(); } }, { t: T('Continua a giocare'), c: 'chiaro' }], { fuori() { } });
    }
    function voto() {
      const s = S(); api.segna('');
      base(`<div class="prep"><h1 class="domanda">${T("Chi è l'impostore?")}</h1><p class="come">${T('Contate fino a tre e indicate tutti insieme. Poi toccate il nome più votato.')}</p><div class="sosp">${s.nomi.map((n, i) => s.fuori.includes(i) ? '' : `<button data-i="${i}">${faccia(i, 62, 'wow')}<b>${esc(n)}</b></button>`).join('')}</div></div><div class="piede"><button class="btn vino" data-ind>${T('Torna alla discussione')}</button></div>`);
      $('.sosp', campo).onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; Suono('tap'); foglio(`<div class="centro">${faccia(i, 90, 'wow')}<h2>${T('Accusate {n}?', { n: esc(s.nomi[i]) })}</h2></div>`, [{ t: T('Sì, alza la pizza'), f: () => { s.fase = 'verdetto'; s.acc = i; verdetto(); } }, { t: T('No, ripensiamoci'), c: 'chiaro' }], { fuori() { } }); };
      $('[data-ind]').onclick = () => { Suono('tap'); s.fase = 'inizia'; inizia(); };
    }
    function verdetto() {
      const s = S(), i = s.acc, era = s.imp.includes(i);
      base(`<div class="scena entra"><p class="passa">${T('{n} era...', { n: esc(s.nomi[i]) })}</p><div class="base"><p class="esito" hidden></p><button class="btn giallo" data-av hidden></button></div></div>`); const sc = $('.scena', campo), av = $('[data-av]', campo), es = $('.esito', campo);
      al = Alzata(sc, {
        gusto: s.gusti[(i + 5) % s.gusti.length], nome: s.nomi[i], ferma: true, ...(campo.clientHeight < 560 ? { alto: .42, quota: .5 } : { alto: .46 }), scritta: era ? '<b class="imp" data-adatta="50">Impostor</b>' : '<b class="inn" data-adatta="46">' + T('Innocente') + '</b>', aperta() {
          if (!s.fuori.includes(i)) s.fuori.push(i); const impVivi = s.imp.filter(x => !s.fuori.includes(x)).length, innVivi = s.nomi.length - s.fuori.length - impVivi; Suono(era ? 'vinci' : 'perdi'); vibra(era ? [30, 30, 80] : 160);
          let fin = null; if (!impVivi) fin = 'innocenti'; else if (impVivi >= innVivi) fin = 'impostor';
          es.textContent = fin === 'innocenti' ? T('Impostore scoperto! Vincono gli innocenti.') : fin === 'impostor' ? T("Gli innocenti sono troppo pochi: vince l'impostore.") : era ? T("Un impostore in meno, ma ce n'è ancora almeno uno.") : T("{n} è fuori. L'impostore è ancora tra voi.", { n: s.nomi[i] }); es.hidden = false; av.textContent = fin ? T("Vedi com'è andata") : T('Un altro giro'); av.hidden = false; if (era) festa(26);
          av.onclick = () => { Suono('tap'); if (fin) { s.fase = 'fine'; s.esito = fin; fine(); } else { s.fase = 'inizia'; s.primo = null; inizia(); } };
        }
      });
      dopo(() => { Suono('tic'); }, 250); dopo(() => Suono('tic'), 600); dopo(() => Suono('tic'), 900); dopo(() => al.apri(), 1300);
    }
    function fine() {
      const s = S(), piu = s.imp.length > 1; api.segna(''); api.corso(false); if (!s.dato) { s.dato = 1; api.premia(30); }
      base(`<div class="prep fine"><h1 class="domanda">${s.esito === 'innocenti' ? T('Vincono gli innocenti') : s.esito === 'impostor' ? (piu ? T('Vincono gli impostori') : T("Vince l'impostore")) : T('Carte scoperte')}</h1><div class="svela"><div class="sosp">${s.imp.map(i => `<div>${faccia(i, 84, s.esito === 'impostor' ? 'ciao' : 'ko')}<b>${esc(s.nomi[i])}</b></div>`).join('')}</div><p>${piu ? T('Erano gli impostori') : T("Era l'impostore")}</p></div><div class="pannello parolona"><span>${T('La parola era')}</span><b>${esc(s.parola)}</b><small>${esc(s.cat)}${s.indizio ? `, ${T('indizio')}: ${esc(s.ind)}` : ''}</small></div><span class="auraplus" style="justify-self:center;color:#35100c">+30 aura</span>${usaLivello()}</div><div class="piede pila"><button class="btn giallo" data-a>${T('Altra partita')}</button><button class="btn vino" data-im>${T('Cambia impostazioni')}</button></div>`); if (s.esito === 'innocenti') festa();
      $('[data-a]').onclick = () => { Suono('pop'); nuova(); }; $('[data-im]').onclick = () => { Suono('tap'); impostazioni(); };
    }
    if (salvato && salvato.fase && salvato.nomi) { IMP = JSON.parse(JSON.stringify(salvato)); if (IMP.fase === 'verdetto') IMP.fase = 'voto'; api.corso(true); ({ passa, inizia, voto, fine })[IMP.fase]?.(); } else impostazioni();
    return () => { viva = false; timer.forEach(clearTimeout); al?.via(); IMP = null; };
  }
};
let IMP = null;

/* ========== Pizza bollente ========== */
GIOCHI.bollente = {
  modo: 'gruppo', id: 'bollente', nome: 'Pizza bollente', breve: 'Rispondi e passa, prima che scotti', bg: '#ff7a1f', fg: '#35100c',
  come: 'Esce un tema. Di\' una cosa che c\'entra, tocca la pizza e passa il telefono. Quando scoppia, chi ce l\'ha in mano perde una vita.',
  avvia(campo, api) {
    const g = GIOCHI.bollente; let stop = null, usati = [];
    const setup = () => { stop?.(); stop = null; prepara(campo, api, g, { min: 2, max: 16, via: () => gioca() }); };
    function gioca() {
      stop?.(); api.corso(true); const nomi = nomiGiocatori(), vite = nomi.map(() => 3); let chi = rnd(nomi.length), tema, tempo = 0, tot = 1, fase = 'pronto', t = 0, tic = 0, salto = 0, bum = 0; const fx = Effetti();
      campo.innerHTML = '<div class="tema"></div><div class="banco"></div><div class="file"></div>'; const TE = $('.tema', campo), B = $('.banco', campo), F = $('.file', campo);
      const file = () => { F.innerHTML = nomi.map((n, i) => `<div class="${i === chi ? 'ora' : ''} ${vite[i] ? '' : 'fuori'}">${faccia(i, 34, vite[i] ? 'ciao' : 'ko')}<b>${esc(n)}</b><span class="vite">${[0, 1, 2].map(v => Art.tag('cuore', 13, '', v < vite[i] ? '' : 'opacity:.2')).join('')}</span></div>`).join(''); $('.ora', F)?.scrollIntoView({ block: 'nearest', inline: 'center' }); };
      const nuovo = () => { const BO = voci(banca().bollenti), L = BO.filter(x => !usati.includes(x)); if (!L.length) usati = []; tema = pick(L.length ? L : BO); usati.push(tema); tot = 16 + Math.random() * 34; tempo = tot; fase = 'pronto'; bum = 0; TE.innerHTML = `<small>${T('Il tema è')}</small><b>${tema}</b>`; file(); };
      const pros = () => { do chi = (chi + 1) % nomi.length; while (!vite[chi]); };
      const GG = {
        giu() { if (fase === 'pronto') { fase = 'va'; Suono('pop'); } else if (fase === 'va') { pros(); salto = 1; Suono('swish'); vibra(12); file(); } },
        passo(dt, w, h) {
          t += dt; fx.passo(dt); salto = Math.max(0, salto - dt * 4); if (fase !== 'va') return; tempo -= dt; const k = 1 - tempo / tot; if ((tic -= dt) <= 0) { Suono('tic'); tic = lerp(.85, .13, k * k); }
          if (tempo <= 0) { fase = 'bum'; bum = 1; Suono('bum'); vibra([120, 60, 260]); fx.schizzo(w / 2, h / 2, '#ff5a1a', 46, 620); fx.pezzi(w / 2, h / 2, 'salame', 9, 44, 520); fx.pezzi(w / 2, h / 2, 'peperoncino', 6, 40, 460); GG.scossa = 1.3; fx.schizzo(w / 2, h / 2, '#ffd45c', 30, 420); vite[chi]--; file(); const v = vite.filter(Boolean).length, no = nomi[chi], out = !vite[chi];
            setTimeout(() => { if (!B.isConnected) return; if (v === 1) { const vinc = vite.findIndex(Boolean); api.corso(false); api.premia(30); festa(); Suono('vinci'); finaleGruppo(`${vincitore(vinc)}<h2>${T('Vince {n}', { n: esc(nomi[vinc]) })}</h2><p>${T('Nessun altro ha ancora le dita intere.')}</p>`, gioca, setup); } else foglio(`<div class="centro">${faccia(chi, 92, 'ko')}<h2>${T('{n} si scotta', { n: esc(no) })}</h2><p>${out ? T("Era l'ultima vita: è fuori.") : vite[chi] === 1 ? T('Resta una vita.') : T('Restano {n} vite.', { n: vite[chi] })}</p></div>`, [{ t: T('Prossimo tema'), f: () => { if (out) pros(); nuovo(); } }]); }, 900); }
        },
        disegna(c, w, h) {
          const k = fase === 'pronto' ? 0 : 1 - Math.max(0, tempo) / tot, R = Math.min(w * .4, h * .44), x = w / 2, y = h / 2; c.clearRect(0, 0, w, h); Art.disc(c, x, y, h * .62, Art.rad(c, x, y, h * .62, 'rgba(255,214,110,.75)', `rgba(255,120,30,${.25 + k * .5})`, 'rgba(255,90,20,0)'));
          for (let i = 0; i < 7; i++) fiamma(c, w * (.04 + i * .155), h + 8, 60 + k * 70 + (i % 3) * 20, t * (1 + k * .6), i);
          if (fase !== 'bum') { const s = 1 + Math.sin(t * (5 + k * 20)) * (.012 + k * .03) - salto * .1, j = k > .5 ? (k - .5) * 9 : 0; c.save(); c.translate(x + (Math.random() - .5) * j, y + (Math.random() - .5) * j); c.scale(s, s); Art.oval(c, 0, R * .1, R * 1.02, R * 1.02, 0, 'rgba(90,20,0,.35)'); put(c, 'pizza:diavola', 0, 0, R * 2.05, t * .25 + salto * .8); c.globalAlpha = k * .42; Art.disc(c, 0, 0, R, '#ff2a00'); c.globalAlpha = 1; c.restore(); cartello(c, w, h, nomi[chi], 1, .5, Math.min(46, w * 1.3 / Math.max(5, nomi[chi].length))); }
          else cartello(c, w, h, T('Scoppiata!'), 1, .5, 52); if (fase === 'pronto') cartello(c, w, h, T('Tocca per partire'), .7 + Math.sin(t * 4) * .3, .93, 24); else if (fase === 'va') cartello(c, w, h, T('Tocca e passa'), .85, .93, 20); fx.disegna(c);
        }
      }; stop = arcade(B, api, GG); nuovo();
    }
    setup(); return () => stop?.();
  }
};

/* ========== Gira la pizza ========== */
GIOCHI.gira = {
  modo: 'gruppo', id: 'gira', nome: 'Gira la pizza', breve: 'Obbligo o verità, decide la fetta', bg: '#ffc53d', fg: '#35100c',
  come: 'Ogni fetta ha un nome. Fai girare la pizza: chi finisce sotto la freccia sceglie tra obbligo e verità.',
  avvia(campo, api) {
    const g = GIOCHI.gira; let stop = null, solo = false, uv = [], uo = [];
    const setup = () => { stop?.(); stop = null; prepara(campo, api, g, { min: 2, max: 16, extra: `<div class="pannello"><h3>${T('Quando si ferma')}</h3><div class="segm" id="gira-modo"><button aria-pressed="${!solo}" data-s="0">${T('Obbligo o verità')}</button><button aria-pressed="${solo}" data-s="1">${T('Solo il nome')}</button></div></div>`, lega(p) { $('#gira-modo', p).onclick = e => { const b = e.target.closest('button'); if (!b) return; solo = b.dataset.s === '1'; $$('#gira-modo button', p).forEach(x => x.setAttribute('aria-pressed', x === b)); Suono('tap'); }; }, via: () => gioca() }); };
    const carta = (L, u) => { const f = L.filter(x => !u.includes(x)); if (!f.length) u.length = 0; const x = pick(f.length ? f : L); u.push(x); return x; };
    function gioca() {
      stop?.(); api.corso(true); const nomi = nomiGiocatori(), n = nomi.length, A = TAU / n; let a = Math.random() * 6, v = 0, gira = false, img = null, t = 0, ult = 0, giri = 0;
      campo.innerHTML = `<div class="banco"></div><div class="piede"><button class="btn" data-gira>${T('Gira')}</button></div>`; const B = $('.banco', campo), b = $('[data-gira]', campo);
      const via = () => { if (gira || $('#foglio')) return; gira = true; v = 11 + Math.random() * 9; b.disabled = true; Suono('swish'); }; b.onclick = via;
      function tocca(i) {
        Suono('giusto'); vibra(50); if (++giri === 5) api.premia(30); const due = () => { gira = false; b.disabled = false; };
        if (solo) return foglio(`<div class="centro">${faccia(i, 100, 'wow')}<h2>${T('Tocca a {n}', { n: esc(nomi[i]) })}</h2></div>`, [{ t: T('Gira ancora'), f: due }]);
        const carta2 = (ti, L, u) => foglio(`<div class="centro">${faccia(i, 76, 'ciao')}<h2>${ti}</h2><p class="cartina">${esc(carta(L, u))}</p></div>`, [{ t: T('Fatto'), c: 'verde', f: due }, { t: T("Dammene un'altra"), c: 'chiaro', f: () => carta2(ti, L, u) }]);
        foglio(`<div class="centro">${faccia(i, 100, 'wow')}<h2>${T('Tocca a {n}', { n: esc(nomi[i]) })}</h2></div>`, [{ t: T('Verità'), c: 'giallo', f: () => carta2(T('Verità'), voci(banca().verita), uv) }, { t: T('Obbligo'), f: () => carta2(T('Obbligo'), voci(banca().obblighi), uo) }]);
      }
      /* ogni giocatore ha la fetta di una pizza diversa, staccata dalle altre */
      const GP = ['diavola', 'formaggi', 'ortolana', 'hawaiana', 'marinara', 'rucola', 'americana', 'funghi', 'bufala', 'tonno', 'capricciosa', 'bismarck', 'peperoni', 'boscaiola', 'napoli', 'margherita'], FET = GP.slice(0, n);
      function ruota(R) {
        const S = Math.round(R * 2 * Art.DPR), cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d'); c.translate(S / 2, S / 2); const r = S / 2 * .955, stacco = r * .028;
        FET.forEach((p, i) => {
          const m = i * A, a0 = m - A / 2, a1 = m + A / 2, ox = Math.cos(m) * stacco, oy = Math.sin(m) * stacco, im = Art.img('pizza:' + p), taglio = Math.min(.05, A * .09), via2 = () => { c.beginPath(); c.moveTo(Math.cos(m) * r * .03, Math.sin(m) * r * .03); c.arc(0, 0, r * 1.02, a0 + taglio * .5, a1 - taglio * .5); c.closePath(); };
          c.save(); c.translate(ox, oy); c.save(); c.shadowColor = 'rgba(50,15,0,.75)'; c.shadowBlur = r * .05; c.shadowOffsetY = r * .022; via2(); c.fillStyle = '#c98232'; c.fill(); c.restore(); via2(); c.clip(); if (Art.pronta(im)) { c.save(); c.rotate(m + i * 1.7); c.drawImage(im, -r * 1.02, -r * 1.02, r * 2.04, r * 2.04); c.restore(); } via2(); c.lineWidth = r * .02; c.strokeStyle = 'rgba(255,238,190,.85)'; c.stroke(); c.restore();
        });
        nomi.forEach((x, i) => {
          c.save(); c.rotate(i * A); c.translate(stacco, 0); const f = clamp(r * .4 / Math.max(2.4, x.length * .56), r * .05, Math.min(r * .15, r * A * .27)), s = Math.min(r * .3, r * A * .56); c.save(); c.translate(r * .74, 0); c.rotate(Math.PI / 2); const im = Art.get(volto(i), s), k = Math.max(im.width, im.height) || 1; c.shadowColor = 'rgba(40,10,0,.7)'; c.shadowBlur = s * .12; c.drawImage(im, -s / 2 * im.width / k, -s / 2 * im.height / k, s * im.width / k, s * im.height / k); c.restore();
          c.font = `400 ${f}px ${FONT}`; c.textAlign = 'right'; c.textBaseline = 'middle'; const X = r * .74 - s / 2 - f * .3, w2 = c.measureText(x).width; c.fillStyle = 'rgba(255,250,236,.95)'; c.shadowColor = 'rgba(40,10,0,.5)'; c.shadowBlur = f * .3; Art.rr(c, X - w2 - f * .42, -f * .72, w2 + f * .84, f * 1.4, f * .5); c.fill(); c.shadowBlur = 0; c.fillStyle = '#35100c'; c.fillText(x, X, f * .02); c.restore();
        }); return cv;
      }
      let R0 = 0; stop = arcade(B, api, {
        misura(w, h) { R0 = Math.min(w * .46, h * .44); img = ruota(R0); document.fonts?.ready.then(() => img = ruota(R0)); Art.carica(['legno', ...FET.map(p => 'pizza:' + p), ...nomi.map((_, i) => volto(i))]).then(() => img = ruota(R0)); }, giu: via,
        passo(dt) { t += dt; if (!gira || v <= 0) return; a += v * dt; v -= (1.6 + v * .52) * dt; const k = Math.floor(a / A + .5); if (k !== ult) { ult = k; Suono('tic'); } if (v <= .02) { v = 0; const i = ((Math.round((-Math.PI / 2 - a) / A) % n) + n) % n; setTimeout(() => B.isConnected && tocca(i), 450); } },
        disegna(c, w, h) { c.clearRect(0, 0, w, h); const x = w / 2, y = h / 2 + 12; Art.oval(c, x, y + 14, R0 * 1.04, R0 * 1.04, 0, 'rgba(50,15,0,.4)'); Art.disc(c, x, y, R0 * 1.035, Art.lin(c, x - R0, y - R0, x + R0, y + R0, '#e0a45c', '#a86428', '#7a4318')); Art.disc(c, x, y, R0 * .985, Art.rad(c, x, y, R0, '#8a4d1e', '#6b3812')); c.save(); c.translate(x, y); c.rotate(a); c.drawImage(img, -R0, -R0, R0 * 2, R0 * 2); c.restore(); const j = Math.sin(t * 40) * Math.min(.18, v * .02); c.save(); c.translate(x, y - R0 - 16); c.rotate(j); c.beginPath(); c.moveTo(-22, -18); c.lineTo(22, -18); c.lineTo(0, 34); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff8ea'; c.stroke(); c.fillStyle = '#d9281c'; c.fill(); c.restore(); }
      });
    }
    setup(); return () => stop?.();
  }
};

/* ========== Pizza in fronte ========== */
GIOCHI.fronte = {
  modo: 'gruppo', id: 'fronte', nome: 'Pizza in fronte', breve: 'Indovina la parola che hai sulla testa', bg: '#2f8f3e', fg: '#fff8ea', btn: 'giallo',
  come: 'Tieni il telefono sulla fronte, in orizzontale. Gli altri mimano o spiegano, tu indovini. Verde se ci arrivi, rosso per saltare. Un minuto a testa.',
  avvia(campo, api) {
    const g = GIOCHI.fronte; let cat = 'pizza', tim = 0, viva = true;
    function setup() {
      clearInterval(tim); prepara(campo, api, g, { extra: `<div class="pannello"><h3>${T('Categoria')}</h3><div class="cats">${Object.entries(CATEG).map(([k, x]) => `<button data-c="${k}" aria-pressed="${k === cat}">${Art.tag(x.art, 46)}${T(x.n)}</button>`).join('')}</div></div>`, lega(p) { $('.cats', p).onclick = e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; $$('.cats button', p).forEach(x => x.setAttribute('aria-pressed', x === b)); Suono('pop'); }; }, via: () => gioca() });
    }
    function gioca() {
      api.corso(true); api.titolo(''); const L = shuffle(parole(cat).map(x => x[0])); let i = 0, sec = 60, es = [], att = false, conto = 3;
      campo.innerHTML = `<div class="fronte"><canvas class="pioggia"></canvas><div class="rot"><button class="no" data-e="0">${IC.x}<b>${T('Passo')}</b></button><div class="mezzo"><small></small><strong></strong></div><button class="si" data-e="1">${IC.ok}<b>${T('Giusta')}</b></button></div></div>`; const box = $('.fronte', campo), rot = $('.rot', campo), st = $('strong', campo), sm = $('small', campo);
      const gira = () => { const w = box.clientWidth, h = box.clientHeight, v = h > w; rot.style.cssText = v ? `width:${h}px;height:${w}px;transform:translate(${w}px,0) rotate(90deg)` : `width:${w}px;height:${h}px`; }; gira(); addEventListener('resize', gira); Art.pioggia($('.pioggia', campo), { n: .9, a: .55 });
      const scrivi = x => { st.textContent = x; const lim = Math.max(box.clientHeight, box.clientWidth) - 220; let f = 78; st.style.fontSize = f + 'px'; while ((st.scrollWidth > lim || st.offsetHeight > Math.min(box.clientWidth, box.clientHeight) * .72) && f > 22) st.style.fontSize = --f + 'px'; };
      scrivi(T('Telefono in fronte')); sm.textContent = T('Si parte tra {n}', { n: 3 });
      const fine = () => { clearInterval(tim); att = false; removeEventListener('resize', gira); api.corso(false); const ok = es.filter(x => x[1]).length; api.premia(30); Suono(ok ? 'vinci' : 'perdi'); if (ok > 4) festa(); foglio(`<div class="centro">${Art.tag(ok > 4 ? 'fetta-wow' : 'fetta-ciao', 84)}<h2>${T('Tempo!')}</h2><div class="punti">${ok}</div><p>${ok === 1 ? T('parola indovinata') : T('parole indovinate')}</p></div><div class="lparole">${es.map(x => `<span class="${x[1] ? 'si' : 'no'}">${esc(x[0])}</span>`).join('')}</div>`, [{ t: T('Tocca al prossimo'), f: gioca }, { t: T('Cambia categoria'), c: 'chiaro', f: setup }]); };
      clearInterval(tim); tim = setInterval(() => { if (!viva) return clearInterval(tim); if (api.pausa) return; if (conto > 0) { conto--; Suono('tic'); if (conto) sm.textContent = T('Si parte tra {n}', { n: conto }); else { att = true; scrivi(L[0]); sm.textContent = '60'; Suono('giusto'); } return; } sec--; sm.textContent = sec; if (sec <= 5) Suono('tic'); if (sec <= 0) fine(); }, 1000);
      rot.onclick = e => { const b = e.target.closest('button'); if (!b || !att || api.pausa) return; const ok = b.dataset.e === '1'; es.push([L[i % L.length], ok]); Suono(ok ? 'giusto' : 'no'); vibra(ok ? 30 : 15); att = false; box.className = 'fronte ' + (ok ? 'ok' : 'ko'); setTimeout(() => { if (!viva || sec <= 0) return; box.className = 'fronte'; i++; scrivi(L[i % L.length]); att = true; }, 420); };
    }
    setup(); return () => { viva = false; clearInterval(tim); };
  }
};

/* ========== Tiro alla mozzarella ========== */
GIOCHI.tiro = {
  modo: 'gruppo', id: 'tiro', nome: 'Tiro alla mozzarella', breve: 'Uno contro uno, vince il dito più svelto', bg: '#5cb8e4', fg: '#35100c',
  come: 'Telefono sul tavolo, un giocatore per lato. Al via tocca la tua metà più veloce che puoi e tira la mozzarella. Vince chi arriva a tre.',
  avvia(campo, api) {
    const g = GIOCHI.tiro; let stop = null; const setup = () => { stop?.(); stop = null; prepara(campo, api, g, { min: 2, max: 16, fissi: 2, via: () => gioca() }); };
    function gioca() {
      stop?.(); campo.innerHTML = '<div class="banco"></div>'; api.corso(true); const nomi = nomiGiocatori(2), fx = Effetti(), pt = [0, 0], sp = [0, 0]; let pos = 0, vel = 0, fase = 'conto', conto = 3.2, t = 0, ultimo = 4, vinto = -1, H = campo.clientHeight;
      const st = arcade($('.banco', campo), api, {
        giu(x, y) { if (fase !== 'va') return; const chi = y < H / 2 ? 1 : 0; vel += chi ? -.052 : .052; sp[chi] = 1; Suono('tap'); vibra(5); fx.schizzo(x, y, '#fff8ea', 3, 160); },
        misura(w, h) { H = h; }, passo(dt, w, h) {
          t += dt; fx.passo(dt); sp[0] = Math.max(0, sp[0] - dt * 7); sp[1] = Math.max(0, sp[1] - dt * 7);
          if (fase === 'conto') { conto -= dt; const k = Math.ceil(conto); if (k !== ultimo && k > 0 && k < 4) { ultimo = k; Suono('tic'); } pos = lerp(pos, 0, .1); if (conto <= 0) { fase = 'va'; Suono('giusto'); } }
          if (fase === 'va') { pos += vel * dt * 6; vel *= Math.pow(.02, dt); if (Math.abs(pos) >= 1) { vinto = pos > 0 ? 0 : 1; pt[vinto]++; fase = 'punto'; Suono('vinci'); vibra(80); fx.schizzo(w / 2, vinto ? h * .25 : h * .75, '#fff8ea', 40, 480); setTimeout(() => { if (pt[vinto] >= 3) { api.corso(false); api.premia(30); festa(); finaleGruppo(`${vincitore(vinto)}<h2>${T('Vince {n}', { n: esc(nomi[vinto]) })}</h2><p>${pt[0]} - ${pt[1]}</p>`, gioca, setup); } else { conto = 3.2; ultimo = 4; vel = 0; fase = 'conto'; } }, 1300); } }
        },
        disegna(c, w, h) {
          const y = h / 2 + pos * h * .27; quadri(c, 0, 0, w, y, 26, '#e23a28', '#d02c1c'); quadri(c, 0, y, w, h - y, 26, '#ffca4a', '#f7b62c'); [[0, y, 'rgba(60,0,0,.42)', 'rgba(60,0,0,0)', 'rgba(255,200,120,.2)'], [y, h - y, 'rgba(255,240,170,.3)', 'rgba(120,50,0,0)', 'rgba(120,50,0,.4)']].forEach(([a, l, ...st]) => { if (l > 0) { c.fillStyle = Art.lin(c, 0, a, 0, a + l, ...st); c.fillRect(0, a, w, l); } }); Art.cascata(c, w, h, t, { n: .8, a: .6 }); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, y - 3, w, 6);
          [h * .23, h * .77].forEach((q, i) => { c.setLineDash([14, 12]); c.lineWidth = 4; c.strokeStyle = i ? 'rgba(53,16,12,.35)' : 'rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(20, q); c.lineTo(w - 20, q); c.stroke(); c.setLineDash([]); });
          const s = Math.min(w * .34, 140), a = 74 - sp[1] * 8, b = h - 74 + sp[0] * 8; filaccio(c, w / 2, a + s * .25, b - s * .25, s * .62, t); put(c, vinto === 1 && fase === 'punto' ? 'fetta-wow' : fase === 'punto' ? 'fetta-ko' : 'fetta-ciao', w / 2, a, s, Math.PI); put(c, vinto === 0 && fase === 'punto' ? 'fetta-wow' : fase === 'punto' ? 'fetta-ko' : 'fetta-ciao', w / 2, b, s, 0); put(c, 'bocconcino-' + (fase === 'va' ? 'wow' : 'ciao'), w / 2, y, 74, Math.sin(t * 12) * .06 * (fase === 'va'));
          const et = (i, X, Y, r) => { c.save(); c.translate(X, Y); c.rotate(r); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = i ? '#fff8ea' : '#35100c'; c.font = `400 26px ${FONT}`; c.fillText(nomi[i].slice(0, 9), 0, 0); for (let k = 0; k < 3; k++) put(c, 'pomodorino', 12 + k * 27, 32, 24, 0, k < pt[i] ? 1 : .25); c.restore(); }; et(0, 18, h - 68, 0); et(1, w - 18, 68, Math.PI);
          const mez = s => { cartello(c, w, h, s, 1, .64, 60); c.save(); c.translate(w, h); c.rotate(Math.PI); cartello(c, w, h, s, 1, .64, 60); c.restore(); }; if (fase === 'conto') mez(conto > 3 ? '' : String(Math.ceil(conto))); else if (fase === 'va' && Math.abs(pos) < .05 && Math.abs(vel) < .1) mez(T('Tira!')); fx.disegna(c);
        }
      }); stop = st;
    }
    setup(); return () => stop?.();
  }
};
function filaccio(c, x, y0, y1, l, t) { [['#e9b04a', 3], ['#fff3cd', 0]].forEach(([col, d]) => { c.fillStyle = col; [-.42, -.16, .12, .4].forEach((o, i) => { const X = x + o * l + d, m = X + Math.sin(t * 7 + i) * 4 * (t ? 1 : 0), w = l * .13, k = l * .05; c.beginPath(); c.moveTo(X - w, y0); c.quadraticCurveTo(m - k, (y0 + y1) / 2, X - w, y1); c.lineTo(X + w, y1); c.quadraticCurveTo(m + k, (y0 + y1) / 2, X + w, y0); c.fill(); }); }); }

/* ========== giochi da tavolo in due: turni e punteggio ========== */
function dueGiocatori(campo, api, pezzi) {
  const nomi = nomiGiocatori(2), pt = [0, 0]; campo.innerHTML = `<div class="duello">${[0, 1].map(i => `<div data-p="${i}">${Art.tag(pezzi[i], 44)}<span><b>${esc(nomi[i])}</b><small></small></span></div>`).join('')}</div><div class="tavola"></div>`;
  return { nomi, pt, tavola: $('.tavola', campo), turno(i) { $$('[data-p]', campo).forEach((e, k) => { e.classList.toggle('ora', k === i); $('small', e).textContent = punti1(pt[k], '1 vinta', '{n} vinte'); }); } };
}

/* ========== Quattro in fila ========== */
GIOCHI.quattro = {
  modo: 'gruppo', id: 'quattro', nome: 'Quattro in fila', breve: 'Salame contro olive', bg: '#ffb84a', fg: '#35100c',
  come: 'A turno, tocca una colonna per lasciare cadere il tuo ingrediente. Vince chi ne mette quattro in fila, anche in diagonale.',
  avvia(campo, api) {
    const g = GIOCHI.quattro, PZ = ['salame', 'olivona']; let primo = 0; const setup = () => prepara(campo, api, g, { min: 2, max: 16, fissi: 2, via: () => { primo = rnd(2); partita(); } });
    function partita(pt) {
      api.corso(true); const U = dueGiocatori(campo, api, PZ); if (pt) { U.pt[0] = pt[0]; U.pt[1] = pt[1]; } let G = Array.from({ length: 7 }, () => []), chi = primo, fin = false; primo = 1 - primo;
      U.tavola.innerHTML = `<div class="q4">${Array.from({ length: 7 }, (_, k) => `<button data-k="${k}" aria-label="${T('Colonna {n}', { n: k + 1 })}">${'<i></i>'.repeat(6)}</button>`).join('')}</div>`; U.turno(chi); const q4 = $('.q4', campo);
      q4.onclick = e => {
        const b = e.target.closest('button'); if (!b || fin || api.pausa) return; const k = +b.dataset.k; if (G[k].length >= 6) { Suono('no'); return; } const r = G[k].length; G[k].push(chi); const cel = b.children[5 - r]; cel.innerHTML = Art.tag(PZ[chi], 56); cel.style.setProperty('--d', 6 - r); cel.classList.add('cade'); setTimeout(() => { Suono('tonfo'); vibra(12); }, 190 + (6 - r) * 28);
        const L = linea(k, r); if (L || G.every(x => x.length === 6)) { fin = true; const v = chi; if (L) { U.pt[v]++; setTimeout(() => L.forEach(([a, z]) => q4.children[a].children[5 - z].classList.add('vince')), 500); } U.turno(L ? v : -1); api.corso(false); setTimeout(() => { if (!q4.isConnected) return; api.premia(30); if (L) { festa(); Suono('vinci'); } finaleGruppo(L ? `${vincitore(v)}<h2>${T('Vince {n}', { n: esc(U.nomi[v]) })}</h2><p>${U.pt[0]} - ${U.pt[1]}</p>` : `${Art.tag('impasto-zen', 96)}<h2>${T('Pareggio')}</h2><p>${T('La teglia è piena.')}</p>`, () => partita(U.pt), setup); }, 1500); return; }
        chi = 1 - chi; U.turno(chi);
      };
      function linea(k, r) { const p = G[k][r], at = (a, b) => a >= 0 && a < 7 && b >= 0 && G[a][b] === p; for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const L = [[k, r]]; for (const s of [1, -1]) for (let i = 1; at(k + dx * i * s, r + dy * i * s); i++) L.push([k + dx * i * s, r + dy * i * s]); if (L.length >= 4) return L; } }
    }
    setup(); return () => { };
  }
};

/* ========== Tris infinito ========== */
GIOCHI.tris = {
  modo: 'gruppo', id: 'tris', nome: 'Tris infinito', breve: 'Al quarto ingrediente il primo sparisce', bg: '#ff9d6b', fg: '#35100c',
  come: 'Fai tre in fila. Nella versione infinita ognuno ha solo tre ingredienti sul tavolo: quando metti il quarto, il più vecchio se ne va.',
  avvia(campo, api) {
    const g = GIOCHI.tris, PZ = ['basilico', 'fungo']; let primo = 0, inf = true; const setup = () => prepara(campo, api, g, { min: 2, max: 16, fissi: 2, extra: `<div class="pannello"><h3>${T('Versione')}</h3><div class="segm" id="tris-v"><button aria-pressed="${inf}" data-v="1">${T('Infinita')}</button><button aria-pressed="${!inf}" data-v="0">${T('Classica')}</button></div></div>`, lega(p) { $('#tris-v', p).onclick = e => { const b = e.target.closest('button'); if (!b) return; inf = b.dataset.v === '1'; $$('#tris-v button', p).forEach(x => x.setAttribute('aria-pressed', x === b)); Suono('tap'); }; }, via: () => { primo = rnd(2); partita(); } });
    const LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    function partita(pt) {
      api.corso(true); const U = dueGiocatori(campo, api, PZ); if (pt) { U.pt[0] = pt[0]; U.pt[1] = pt[1]; } const C = Array(9).fill(null), M = [[], []]; let chi = primo, fin = false; primo = 1 - primo;
      U.tavola.innerHTML = `<div class="tris">${Art.tag('pizza:vuota', 340, 'fondo')}<div>${Array.from({ length: 9 }, (_, i) => `<button data-i="${i}" aria-label="${T('Casella {n}', { n: i + 1 })}"></button>`).join('')}</div></div>`; const B = $$('.tris button', campo);
      const segna = () => { U.turno(chi); B.forEach(b => b.classList.remove('vecchio')); if (inf && M[chi].length === 3 && !fin) B[M[chi][0]].classList.add('vecchio'); }; segna();
      $('.tris', campo).onclick = e => {
        const b = e.target.closest('button'); if (!b || fin || api.pausa) return; const i = +b.dataset.i; if (C[i] != null) { Suono('no'); return; } if (inf && M[chi].length === 3) { const o = M[chi].shift(); C[o] = null; B[o].innerHTML = ''; }
        C[i] = chi; M[chi].push(i); b.innerHTML = Art.tag(PZ[chi], 80, 'nato'); Suono('splat'); vibra(12); const L = LN.find(l => l.every(x => C[x] === chi));
        if (L || C.every(x => x != null)) { fin = true; const v = chi; if (L) { U.pt[v]++; L.forEach(x => B[x].classList.add('vince')); } segna(); U.turno(L ? v : -1); api.corso(false); setTimeout(() => { if (!b.isConnected) return; api.premia(30); if (L) { festa(); Suono('vinci'); } finaleGruppo(L ? `${vincitore(v)}<h2>${T('Vince {n}', { n: esc(U.nomi[v]) })}</h2><p>${U.pt[0]} - ${U.pt[1]}</p>` : `${Art.tag('impasto-zen', 96)}<h2>${T('Pareggio')}</h2><p>${T('Nessuno la spunta.')}</p>`, () => partita(U.pt), setup); }, 1100); return; }
        chi = 1 - chi; segna();
      };
    }
    setup(); return () => { };
  }
};
