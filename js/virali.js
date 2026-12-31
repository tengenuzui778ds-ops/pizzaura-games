/* Pizzaura Games - chi sono, classifica alla cieca, preferiresti, chi di noi */
const PERS = { fantasia: { n: 'Personaggi inventati', art: 'fedora' }, storia: { n: 'Storia e scienza', art: 'corona' }, famosi: { n: 'Sport, musica e cinema', art: 'trofeo' }, animali: { n: 'Animali', art: 'acciuga' }, cibo: { n: 'Cibo', art: 'uovo' }, lavori: { n: 'Mestieri', art: 'cappello' } };

/* ========== Chi sono? ========== */
GIOCHI.chisono = {
  modo: 'gruppo', id: 'chisono', nome: 'Chi sono?', breve: 'Vedi gli altri, ma non te stesso', bg: '#e0486d', fg: '#fff8ea', btn: 'giallo',
  come: 'Ognuno è un personaggio e lo sanno tutti tranne lui. Guardi chi sono gli altri, poi a turno fai domande da sì o no per scoprire chi sei tu.',
  avvia(campo, api) {
    const g = GIOCHI.chisono, O = opz('chisono', { cat: ['fantasia', 'storia'], chi: 'app', ancora: true }); let viva = true;
    function impostazioni() {
      prepara(campo, api, g, { min: 2, max: 12, prima: '', extra: `<div class="pannello"><h3>${T('Chi sceglie i personaggi?')}</h3>${segm('chi', O.chi, [['app', T("L'app")], ['voi', T('Voi')]])}<p data-voi ${O.chi === 'voi' ? '' : 'hidden'}>${T('Ognuno scrive di nascosto il personaggio della persona dopo di lui.')}</p><div data-cat ${O.chi === 'app' ? '' : 'hidden'}>${chips('cat', O.cat, Object.entries(PERS).map(([k, x]) => [k, T(x.n), x.art]))}</div></div><div class="pannello">${levaO(O, 'ancora', T('Dopo un sì si fa un\'altra domanda'))}</div>`, lega(p) { legaOpz(p, O, () => { $('[data-voi]', p).hidden = O.chi !== 'voi'; $('[data-cat]', p).hidden = O.chi !== 'app'; }); }, via: parti });
    }
    function parti() {
      const nomi = nomiGiocatori(12), n = nomi.length; api.corso(true); api.titolo(''); if (O.chi === 'voi') return scrivi(0, Array(n).fill('')); let L = []; O.cat.forEach(k => L.push(...(banca().persone[k] ? voci(banca().persone[k]) : parole(k).map(x => x[0])))); guarda(0, shuffle(L).slice(0, n));
      function scrivi(i, C) { const d = (i + 1) % n; passaA(campo, nomi[i], i, T('Scrivi chi sarà {n}, senza farti vedere.', { n: nomi[d] }), () => { campo.innerHTML = `<div class="prep entra"><h1 class="domanda">${T('{n} sarà...', { n: esc(nomi[d]) })}</h1><div class="pannello"><label for="cs-nome"><b>${T('Un personaggio che conoscono tutti')}</b></label><input id="cs-nome" class="campotesto" maxlength="28" autocomplete="off" autocapitalize="words" enterkeyhint="done"></div></div><div class="piede"><button class="btn giallo" data-ok disabled>${T('Avanti')}</button></div>`; const inp = $('#cs-nome'), ok = $('[data-ok]', campo); inp.focus(); inp.oninput = () => ok.disabled = !inp.value.trim(); inp.onkeydown = e => { if (e.key === 'Enter' && !ok.disabled) ok.click(); }; ok.onclick = () => { C[d] = inp.value.trim(); Suono('pop'); i + 1 < n ? scrivi(i + 1, C) : guarda(0, C); }; }); }
      function scatola(i, C, poi, bot) {
        campo.innerHTML = `<div class="scenas entra"><p class="passa">${T('Passa il telefono a')} <b>${esc(nomi[i])}</b></p><div class="scatola"><div class="fondo"><div class="foglio2"><h3>${T('Chi sono gli altri')}</h3><ul>${nomi.map((x, k) => `<li class="${k === i ? 'tu' : ''}">${Art.tag(volto(k), 36)}<span><small>${esc(x)}</small><b>${k === i ? T('Tu: non lo sai!') : esc(C[k])}</b></span></li>`).join('')}</ul></div></div><button class="coperchio" aria-label="${T('Apri la scatola')}"><span>${Art.tag('fetta', 110)}<b>${esc(nomi[i])}</b></span></button></div><div class="base"><p class="invito">${IC.su}<span>${T('Tocca per aprire')}</span></p><button class="btn giallo" data-ok hidden>${bot}</button></div></div>`;
        const sc = $('.scatola', campo), co = $('.coperchio', campo), ok = $('[data-ok]', campo); let ap = false; const apri = () => { if (ap) return; ap = true; sc.classList.add('aperta'); Suono('alza'); vibra(15); $('.invito', campo).hidden = true; ok.hidden = false; }; co.onclick = apri; let y0 = null; sc.addEventListener('pointerdown', e => y0 = e.clientY); sc.addEventListener('pointermove', e => { if (y0 != null && y0 - e.clientY > 30) { y0 = null; apri(); } });
        ok.onclick = () => { ok.disabled = true; sc.classList.remove('aperta'); Suono('carta'); setTimeout(() => viva && poi(), 420); };
      }
      function guarda(i, C) { scatola(i, C, () => i + 1 < n ? guarda(i + 1, C) : gioca(C), i + 1 < n ? T('Chiudi e passa') : T('Comincia')); }
      function gioca(C) {
        let chi = rnd(n); const dom = Array(n).fill(0), ordine = [], fuori = new Set(); const succ = () => { do chi = (chi + 1) % n; while (fuori.has(chi)); };
        const turno = () => {
          campo.innerHTML = `<div class="prep entra turnocs"><div class="grandev">${Art.tag(volto(chi, 'wow'), 150, 'galleggia')}</div><h1 class="domanda">${T('Tocca a {n}', { n: esc(nomi[chi]) })}</h1><p class="come">${T('Fai una domanda da sì o no: "Sono famoso?", "Sono un animale?"')}</p><div class="coppia"><button class="btn verde" data-si>${T('Hanno detto sì')}</button><button class="btn" data-no>${T('Hanno detto no')}</button></div><button class="btn giallo" data-ind>${T('Ho indovinato chi sono!')}</button><button class="btn vino basso" data-riv>${T('Riguarda chi sono gli altri')}</button>${classificaHtml(nomi.map((x, k) => [k, x, k]).map(([k, x]) => [k, x, fuori.has(k) ? `${ordine.indexOf(k) + 1}°` : punti1(dom[k], '1 domanda', '{n} domande')]))}</div>`;
          $('[data-si]', campo).onclick = () => { dom[chi]++; Suono('giusto'); if (!O.ancora) succ(); turno(); }; $('[data-no]', campo).onclick = () => { dom[chi]++; Suono('swish'); succ(); turno(); }; $('[data-riv]', campo).onclick = () => { Suono('tap'); scatola(chi, C, turno, T('Torna al gioco')); };
          $('[data-ind]', campo).onclick = () => { Suono('tap'); api.pausa = true; foglio(`<h2>${T('Che cosa hai detto?')}</h2><p>${T("Di' a voce chi sei, poi fai toccare agli altri.")}</p>`, [{ t: T('Giusto!'), c: 'verde', f: () => { api.pausa = false; dom[chi]++; ordine.push(chi); fuori.add(chi); festa(30); Suono('vinci'); const k = chi; foglio(`<div class="centro">${Art.tag(volto(k, 'wow'), 110, 'rimbalza')}<h2>${esc(C[k])}</h2><p>${T(dom[k] === 1 ? '{n} ha indovinato alla prima domanda.' : '{n} ha indovinato in {d} domande.', { n: esc(nomi[k]), d: dom[k] })}</p></div>`, [{ t: T('Avanti'), f: () => { if (fuori.size >= n - 1) return fine(); succ(); turno(); } }]); } }, { t: T('Sbagliato'), f: () => { api.pausa = false; dom[chi]++; Suono('no'); succ(); turno(); } }, { t: T('Annulla'), c: 'chiaro', f: () => api.pausa = false }], { fuori: () => api.pausa = false }); };
        };
        const fine = () => { nomi.forEach((_, k) => { if (!fuori.has(k)) ordine.push(k); }); api.corso(false); api.premia(15); festa(); finaleGruppo(`${Art.tag(volto(ordine[0], 'wow'), 104, 'rimbalza')}<h2>${T('Vince {n}', { n: esc(nomi[ordine[0]]) })}</h2>${classificaHtml(ordine.map(k => [k, nomi[k], esc(C[k])]))}`, parti, impostazioni); }; turno();
      }
    }
    impostazioni(); return () => { viva = false; };
  }
};

/* ========== Classifica alla cieca ========== */
GIOCHI.classifica = {
  modo: 'gruppo', anche: 'solo', id: 'classifica', nome: 'Classifica alla cieca', breve: 'Scegli il posto senza sapere che cosa arriva', bg: '#d9860f', fg: '#35100c',
  come: 'Arriva una cosa alla volta e devi darle subito un posto in classifica. Non si torna indietro, e non sai che cosa viene dopo.',
  avvia(campo, api, dati) {
    const g = GIOCHI.classifica, O = opz('classifica', { cat: 'condimenti', n: 5, chi: 'gruppo' }); if (dati?.solo) O.chi = 'solo'; else if (dati?.gruppo) O.chi = 'gruppo'; let viva = true;
    function impostazioni() { prepara(campo, api, g, { min: O.chi === 'solo' ? 0 : 2, max: 8, prima: `<div class="pannello">${segm('chi', O.chi, [['solo', T('Da solo')], ['gruppo', T('In gruppo')]])}<p>${T('In gruppo tutti ricevono le stesse carte e alla fine si confrontano.')}</p></div>`, extra: `<div class="pannello"><h3>${T('Categoria')}</h3>${chips('cat', [O.cat], Object.entries(DRAFT).map(([k, x]) => [k, T(x.n), x.art]))}</div><div class="pannello"><h3>${T('Posti in classifica')}</h3>${segm('n', O.n, [[5, 5], [7, 7], [10, 10]])}</div>`, lega(p) { let c = O.chi; legaOpz(p, O, () => { if (O.chi !== c) { const y = p.scrollTop; impostazioni(); $('.prep', campo).scrollTop = y; } }); }, via: parti }); }
    function parti() {
      const nomi = O.chi === 'solo' ? [nomiGiocatori(1)[0]] : nomiGiocatori(8), V = voci(banca().draft[O.cat]).map((v, i) => ({ v, a: DRAFT[O.cat].im[i % DRAFT[O.cat].im.length] })), L = shuffle(V).slice(0, O.n), E = []; api.corso(true); api.titolo('');
      const uno = i => { if (nomi.length > 1) passaA(campo, nomi[i], i, T('Stesse carte per tutti: non spiare.'), () => gioca(i)); else gioca(i); };
      function gioca(i) {
        const P = Array(O.n).fill(null); let k = 0; campo.innerHTML = `<div class="cieca entra"><div class="arrivo"></div><ol class="posti">${P.map((_, j) => `<li><button data-j="${j}"><i>${j + 1}</i><b></b></button></li>`).join('')}</ol></div>`; const ar = $('.arrivo', campo), ol = $('.posti', campo);
        const mostra = () => { if (k >= L.length) { ar.innerHTML = `<div class="cartac fatta"><b>${T('Fatto!')}</b></div>`; Suono('vinci'); E[i] = P; setTimeout(() => viva && (i + 1 < nomi.length ? uno(i + 1) : fine()), 1100); return; } ar.innerHTML = `<div class="cartac">${Art.tag(L[k].a, 84)}<span><small>${k + 1} / ${O.n}</small><b>${esc(L[k].v)}</b></span></div>`; Suono('carta'); }; mostra();
        ol.onclick = e => { const b = e.target.closest('button'); if (!b || k >= L.length || api.pausa) return; const j = +b.dataset.j; if (P[j]) { Suono('no'); return; } P[j] = L[k]; b.classList.add('pieno'); b.innerHTML = `<i>${j + 1}</i>${Art.tag(L[k].a, 34, 'nato')}<b>${esc(L[k].v)}</b>`; Suono('tonfo'); vibra(15); k++; mostra(); };
      }
      function fine() { api.corso(false); api.premia(nomi.length > 1 ? 15 : 10); festa(30); campo.innerHTML = `<div class="prep entra"><h1 class="domanda">${nomi.length > 1 ? T('Le vostre classifiche') : T('La tua classifica')}</h1><div class="confronto">${E.map((P, i) => `<div class="pannello"><div class="capos">${Art.tag(volto(i), 44)}<h3>${esc(nomi[i])}</h3></div><ol class="posti fermi">${P.map((x, j) => `<li><i>${j + 1}</i>${Art.tag(x.a, 30)}<b>${esc(x.v)}</b></li>`).join('')}</ol></div>`).join('')}</div>${nomi.length > 1 ? `<p class="come">${T('Il più discusso: {n}', { n: `<b>${esc(discusso())}</b>` })}</p>` : ''}</div><div class="piede pila"><button class="btn" data-a>${T('Altre carte')}</button><button class="btn chiaro" data-i>${T('Cambia impostazioni')}</button></div>`; $('[data-a]', campo).onclick = () => { Suono('pop'); parti(); }; $('[data-i]', campo).onclick = () => { Suono('tap'); impostazioni(); }; }
      const discusso = () => L.map(x => { const p = E.map(P => P.indexOf(x)); return [x.v, Math.max(...p) - Math.min(...p)]; }).sort((a, b) => b[1] - a[1])[0][0]; uno(0);
    }
    impostazioni(); return () => { viva = false; };
  }
};

/* ========== Preferiresti? ========== */
GIOCHI.preferiresti = {
  modo: 'gruppo', id: 'preferiresti', nome: 'Preferiresti?', breve: 'Due scelte assurde, voti segreti', bg: '#2f8f3e', fg: '#fff8ea', btn: 'giallo',
  come: 'Ogni giocatore vota di nascosto una delle due scelte. Poi si scopre chi sta da che parte: chi è in minoranza prende un punto controcorrente.',
  avvia(campo, api) {
    const g = GIOCHI.preferiresti, O = opz('preferiresti', { giri: 5, usate: [] }); let viva = true;
    const impostazioni = () => prepara(campo, api, g, { min: 2, max: 12, extra: `<div class="pannello"><h3>${T('Domande')}</h3>${segm('giri', O.giri, [[3, 3], [5, 5], [10, 10], [15, 15]])}</div>`, lega(p) { legaOpz(p, O); }, via: parti });
    function parti() {
      const nomi = nomiGiocatori(12), B = voci(banca().preferisci).map((x, i) => [i, ...x.split('|')]); let nu = B.filter(x => !O.usate.includes(x[0])); if (nu.length < O.giri) { O.usate = []; nu = B; } const L = shuffle(nu).slice(0, O.giri), pt = nomi.map(() => 0); O.usate.push(...L.map(x => x[0])); Dati.salva(); let i = 0; api.corso(true); api.titolo('');
      const giro = () => { const [, a, b] = L[i]; api.segna(`<small class="giro">${i + 1} / ${L.length}</small>`); votoSegreto(campo, nomi, { domanda: T('Preferiresti...'), classe: 'due', scelte: () => [{ v: 'a', c: 'a', h: `<b>${esc(a)}</b>` }, { v: 'b', c: 'b', h: `<b>${esc(b)}</b>` }], poi: V => svela(a, b, V) }); };
      function svela(a, b, V) {
        const A = V.map((v, k) => v === 'a' ? k : -1).filter(k => k >= 0), B2 = V.map((v, k) => v === 'b' ? k : -1).filter(k => k >= 0), min = A.length === B2.length ? null : A.length < B2.length ? A : B2; if (min && min.length) min.forEach(k => pt[k]++); const pa = Math.round(A.length / nomi.length * 100);
        campo.innerHTML = `<div class="svelap entra"><div class="lato a" style="flex:${Math.max(22, pa)}"><strong data-n="${pa}">0</strong><p>${esc(a)}</p><div class="facce">${A.map((k, z) => `<span style="animation-delay:${400 + z * 110}ms">${Art.tag(volto(k), 48)}<small>${esc(nomi[k])}</small></span>`).join('')}</div></div><div class="lato b" style="flex:${Math.max(22, 100 - pa)}"><strong data-n="${100 - pa}">0</strong><p>${esc(b)}</p><div class="facce">${B2.map((k, z) => `<span style="animation-delay:${400 + z * 110}ms">${Art.tag(volto(k), 48)}<small>${esc(nomi[k])}</small></span>`).join('')}</div></div></div><div class="piede"><button class="btn giallo" data-av>${i + 1 < L.length ? T('Prossima domanda') : T('Chi è il più controcorrente?')}</button></div>`; $$('strong[data-n]', campo).forEach(e => { const n = +e.dataset.n, t0 = performance.now(); (function f(t) { const k = clamp((t - t0) / 800, 0, 1); e.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + '%'; if (k < 1 && e.isConnected) requestAnimationFrame(f); })(t0); }); Suono(min && min.length ? 'vinci' : 'pop'); $('[data-av]', campo).onclick = () => { Suono('pop'); ++i < L.length ? giro() : fine(); };
      }
      function fine() { api.segna(''); api.corso(false); api.premia(15); festa(); const cl = nomi.map((n, k) => [k, n, pt[k]]).sort((a, b) => b[2] - a[2]); finaleGruppo(`${Art.tag(volto(cl[0][0], 'wow'), 104, 'rimbalza')}<h2>${cl[0][2] ? T('{n} va controcorrente', { n: esc(cl[0][1]) }) : T('Siete tutti d\'accordo')}</h2>${classificaHtml(cl.map(([k, n, p]) => [k, n, punti1(p, '1 punto', '{n} punti')]))}`, parti, impostazioni); } giro();
    }
    impostazioni(); return () => { viva = false; };
  }
};

/* ========== Chi di noi? ========== */
GIOCHI.chidinoi = {
  modo: 'gruppo', id: 'chidinoi', nome: 'Chi di noi?', breve: 'Voti segreti, verità scomode', bg: '#128a86', fg: '#fff8ea', btn: 'giallo',
  come: 'Esce una domanda su di voi. Ognuno vota di nascosto la persona giusta, anche se stesso. Poi si contano i voti.',
  avvia(campo, api) {
    const g = GIOCHI.chidinoi, O = opz('chidinoi', { giri: 5, usate: [] }); let viva = true;
    const impostazioni = () => prepara(campo, api, g, { min: 3, max: 12, extra: `<div class="pannello"><h3>${T('Domande')}</h3>${segm('giri', O.giri, [[3, 3], [5, 5], [10, 10], [15, 15]])}</div>`, lega(p) { legaOpz(p, O); }, via: parti });
    function parti() {
      const nomi = nomiGiocatori(12), B = voci(banca().chidinoi).map((x, i) => [i, x]); let nu = B.filter(x => !O.usate.includes(x[0])); if (nu.length < O.giri) { O.usate = []; nu = B; } const L = shuffle(nu).slice(0, O.giri), pt = nomi.map(() => 0); O.usate.push(...L.map(x => x[0])); Dati.salva(); let i = 0; api.corso(true); api.titolo('');
      const giro = () => { api.segna(`<small class="giro">${i + 1} / ${L.length}</small>`); votoSegreto(campo, nomi, { domanda: esc(L[i][1]), classe: 'griglia2', scelte: () => nomi.map((n, k) => ({ v: k, h: `${Art.tag(volto(k), 54)}<b>${esc(n)}</b>` })), poi: svela }); };
      function svela(V) { const c = nomi.map((_, k) => V.filter(v => +v === k).length), m = Math.max(...c), W = c.map((x, k) => x === m ? k : -1).filter(k => k >= 0); c.forEach((x, k) => pt[k] += x); const O2 = nomi.map((n, k) => k).sort((a, b) => c[b] - c[a]); campo.innerHTML = `<div class="prep entra"><h1 class="domanda">${esc(L[i][1])}</h1><div class="corona2">${Art.tag(volto(W[0], 'wow'), 130, 'rimbalza')}<img class="cor" src="${Art.src('corona')}" alt=""></div><h2 class="chie">${W.map(k => esc(nomi[k])).join(', ')}</h2><div class="barre">${O2.map(k => `<div>${Art.tag(volto(k), 34)}<b>${esc(nomi[k])}</b><i><u style="--w:${m ? c[k] / m * 100 : 0}%"></u></i><em>${c[k]}</em></div>`).join('')}</div></div><div class="piede"><button class="btn giallo" data-av>${i + 1 < L.length ? T('Prossima domanda') : T('Vedi i premi')}</button></div>`; Suono('vinci'); festa(24); $('[data-av]', campo).onclick = () => { Suono('pop'); ++i < L.length ? giro() : fine(); }; }
      function fine() { api.segna(''); api.corso(false); api.premia(15); festa(); const cl = nomi.map((n, k) => [k, n, pt[k]]).sort((a, b) => b[2] - a[2]); finaleGruppo(`${Art.tag(volto(cl[0][0], 'wow'), 104, 'rimbalza')}<h2>${T('{n} è la stella della serata', { n: esc(cl[0][1]) })}</h2>${classificaHtml(cl.map(([k, n, p]) => [k, n, punti1(p, '1 voto', '{n} voti')]))}`, parti, impostazioni); } giro();
    }
    impostazioni(); return () => { viva = false; };
  }
};
