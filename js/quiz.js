/* Pizzaura Games - pizza quiz */
const QCAT = { cultura: { n: 'Cultura generale', art: 'cappello' }, film: { n: 'Film', art: 'ciak' }, bandiere: { n: 'Bandiere', art: 'trofeo' }, geografia: { n: 'Geografia', art: 'mappamondo' }, scienza: { n: 'Scienza', art: 'fungo-wow' }, sport: { n: 'Sport', art: 'bocconcino-wow' }, cibo: { n: 'Cibo e pizza', art: 'fetta' }, musica: { n: 'Musica e giochi', art: 'salame-wow' } };
const nomePaese = c => { try { return new Intl.DisplayNames([lingua()], { type: 'region' }).of(c.toUpperCase()); } catch (e) { return c.toUpperCase(); } };
const DIFF = [['facile', 'Facile', 1, 1], ['media', 'Media', 2, 1.5], ['difficile', 'Difficile', 3, 2], ['mista', 'Mista', 0, 0]], peperoncini = n => `<span class="piccante">${n ? Array.from({ length: n }, () => Art.tag('peperoncino', 20)).join('') : Art.tag('peperoncino', 20) + Art.tag('basilico', 20)}</span>`;
const perDiff = [1, 1.5, 2]; // quanto valgono le domande facili, medie e difficili
GIOCHI.quiz = {
  modo: 'gruppo', anche: 'solo', id: 'quiz', nome: 'Pizza quiz', breve: 'Film, bandiere, scienza e altro', bg: '#1f7fc4', fg: '#fff8ea', btn: 'giallo',
  come: 'Scegli argomenti e difficoltà, poi rispondi prima che la pizza finisca. Da soli si punta al record, in gruppo si risponde a turno.',
  avvia(campo, api, dati) {
    const g = GIOCHI.quiz, O = opz('quiz', { chi: 'gruppo', cat: ['cultura', 'film', 'bandiere', 'geografia'], n: 10, sec: 15, diff: 'mista', uso: [] }); if (dati?.solo) O.chi = 'solo'; else if (dati?.gruppo) O.chi = 'gruppo'; let raf = 0, viva = true;
    function impostazioni() {
      cancelAnimationFrame(raf); prepara(campo, api, g, { min: O.chi === 'solo' ? 0 : 2, max: 12, prima: `<div class="pannello">${segm('chi', O.chi, [['solo', T('Da solo')], ['gruppo', T('In gruppo')]])}</div>`, extra: `<div class="pannello"><h3>${T('Argomenti')}</h3>${chips('cat', O.cat, Object.entries(QCAT).map(([k, x]) => [k, T(x.n), x.art]))}</div><div class="pannello"><h3>${T('Difficoltà')}</h3><div class="segm diff" data-segm="diff">${DIFF.map(([k, n, p]) => `<button data-v="${k}" aria-pressed="${k === O.diff}">${peperoncini(p)}${T(n)}</button>`).join('')}</div><p>${T('Più è difficile, più punti vale ogni risposta.')}</p></div><div class="pannello"><h3>${T('Partita')}</h3><b>${T(O.chi === 'solo' ? 'Domande' : 'Domande a testa')}</b>${segm('n', O.n, [[5, 5], [10, 10], [15, 15], [20, 20]])}<b>${T('Tempo per rispondere')}</b>${segm('sec', O.sec, [[10, '10 s'], [15, '15 s'], [25, '25 s'], [0, '∞']])}</div>`,
        lega(p) { let c = O.chi; legaOpz(p, O, () => { if (O.chi !== c) { const y = p.scrollTop; impostazioni(); $('.prep', campo).scrollTop = y; } }); }, via: () => parti() });
    }
    function domande(tot) {
      const per = {}, l = lingua(), LI = ['it', 'en', 'es'].indexOf(l), D0 = DIFF.findIndex(x => x[0] === O.diff), va = d => D0 > 2 || D0 < 0 || d === D0;
      /* tre risposte sbagliate: stesso continente, e nelle domande facili anche stesso livello */
      const altri = p => { const al = shuffle(PAESI.filter(x => x.c !== p.c && x.k === p.k && (p.d || !x.d))).slice(0, 3); while (al.length < 3) { const x = pick(PAESI); if (x.c !== p.c && !al.includes(x) && (p.d || !x.d)) al.push(x); } return al; };
      O.cat.forEach(k => {
        let L; if (k === 'bandiere') L = PAESI.filter(p => va(p.d)).map(p => { const al = altri(p); return Math.random() < .4 ? { id: 'b2' + p.c, z: p.d, d: T('Qual è la bandiera di questo paese?') + `<strong>${esc(nomePaese(p.c))}</strong>`, r: [p, ...al].map(x => bandiera(x)), img: 1, v: nomePaese(p.c) } : { id: 'b' + p.c, z: p.d, d: T('Di quale paese è questa bandiera?'), b: bandiera(p, 'grande'), r: [p, ...al].map(x => esc(nomePaese(x.c))) }; });
        else if (k === 'geografia') L = PAESI.filter(p => va(p.d)).map(p => { const al = altri(p), n = esc(nomePaese(p.c)), o = [{ id: 'g' + p.c, z: p.d, d: T('Qual è la capitale di questo paese?') + `<strong>${n}</strong>`, r: [p, ...al].map(x => esc(x.cap[l])) }, { id: 'h' + p.c, z: p.d, d: T('Di quale paese è la capitale questa città?') + `<strong>${esc(p.cap[l])}</strong>`, r: [p, ...al].map(x => esc(nomePaese(x.c))) }]; if (!p.d && p.c !== 'tr' && p.c !== 'eg') o.push({ id: 'k' + p.c, z: 0, d: T('In quale continente si trova questo paese?') + `<strong>${n}</strong>`, r: [CONT[p.k], ...shuffle(Object.values(CONT).filter(x => x !== CONT[p.k])).slice(0, 3)].map(x => T(x)) }); return pick(o); });
        else {
          const base = banca().quiz[k].split('\n').map((q, i) => { const [d, ...r] = q.trim().split('|'); return { id: k + i, z: QUIZ2.basi[k].includes(i) ? 1 : 0, d: esc(d), r: r.map(esc) }; });
          const piu = (t, z) => QUIZ2[k][t].split('\n').map((r, i) => { const P = r.trim().split('¦'), it = P[0].split('|'), q = P[LI].split('|'); return { id: k + t + i, z, d: esc(q[0]), r: (q.length > 1 ? q.slice(1) : it.slice(1)).map(esc) }; }); L = [...base, ...piu('m', 1), ...piu('d', 2)].filter(q => va(q.z));
        }
        const nuove = L.filter(q => !O.uso.includes(q.id)); per[k] = shuffle(nuove.length >= 3 ? nuove : (O.uso = O.uso.filter(u => !L.some(q => q.id === u)), L)).map(q => ({ ...q, k }));
      }); const out = [], K = shuffle(O.cat); for (let i = 0; out.length < tot; i++) { const k = K[i % K.length]; if (!per[k].length) { if (K.every(z => !per[z].length)) break; continue; } out.push(per[k].pop()); } O.uso = [...O.uso, ...out.map(q => q.id)].slice(-420); Dati.salva(); return out;
    }
    function parti() {
      const solo = O.chi === 'solo', nomi = solo ? [nomiGiocatori(1)[0]] : nomiGiocatori(12), D = domande(O.n * nomi.length), pt = nomi.map(() => 0), giuste = nomi.map(() => 0); let i = 0, serie = 0, aiuti = { meta: 1, salta: 1 }; api.corso(true); api.titolo('');
      const segna = () => api.segna(solo ? String(pt[0]) : '');
      function passaggio() { if (i >= D.length) return fine(); if (!solo && nomi.length > 1) { const c = i % nomi.length; if (O.passa !== false && nomi.length > 1) return passaA(campo, nomi[c], c, T('Domanda {n} di {m}', { n: Math.floor(i / nomi.length) + 1, m: O.n }), domanda, T('Sono pronto')); } domanda(); }
      function domanda() {
        const q = D[i], c = i % nomi.length, ord = shuffle([0, 1, 2, 3]); let finita = false, t = O.sec, ult = performance.now(), tic = 0; segna(); cancelAnimationFrame(raf);
        campo.innerHTML = `<div class="quiz entra"><div class="qtesta"><span class="qcat">${Art.tag(QCAT[q.k].art, 34)}${T(QCAT[q.k].n)}${peperoncini(q.z + 1)}</span>${solo ? `<b>${i + 1} / ${D.length}</b>` : `<b>${esc(nomi[c])}: ${pt[c]}</b>`}</div><div class="qtempo" style="--p:1">${Art.tag('pizza:diavola', 104)}<b></b></div><div class="qdom">${q.b || ''}<p>${q.d}</p></div><div class="qrisp ${q.img ? 'imm' : ''}">${ord.map((o, k) => `<button data-o="${o}" style="animation-delay:${k * 70}ms">${q.r[o]}</button>`).join('')}</div>${solo ? `<div class="qaiuti"><button data-meta ${aiuti.meta ? '' : 'disabled'}>50 : 50</button><button data-salta ${aiuti.salta ? '' : 'disabled'}>${T('Cambia domanda')}</button></div>` : ''}</div>`;
        const te = $('.qtempo', campo), tb = $('.qtempo b', campo), R = $('.qrisp', campo); if (!O.sec) te.classList.add('ferma');
        const giro = n => { if (!viva || finita || !te.isConnected) return; raf = requestAnimationFrame(giro); const dt = (n - ult) / 1000; ult = n; if (api.pausa || !O.sec) return; t -= dt; te.style.setProperty('--p', Math.max(0, t / O.sec)); const s = Math.ceil(t); tb.textContent = Math.max(0, s); if (s !== tic && s <= 5 && s > 0) { tic = s; Suono('tic'); te.classList.add('poco'); } if (t <= 0) rispondi(null); }; raf = requestAnimationFrame(giro);
        R.onclick = e => { const b = e.target.closest('button'); if (b && !finita && !api.pausa) rispondi(b); };
        if (solo) { $('[data-meta]', campo).onclick = e => { if (finita || !aiuti.meta) return; aiuti.meta = 0; e.target.disabled = true; Suono('swish'); shuffle($$('button', R).filter(b => b.dataset.o !== '0')).slice(0, 2).forEach(b => { b.disabled = true; b.classList.add('sparita'); }); }; $('[data-salta]', campo).onclick = () => { if (finita || !aiuti.salta) return; aiuti.salta = 0; finita = true; const n = domande(1)[0]; if (n) D[i] = n; Suono('swish'); domanda(); }; }
        function rispondi(b) {
          if (finita) return; finita = true; cancelAnimationFrame(raf); const ok = b && b.dataset.o === '0', gi = $('[data-o="0"]', R); $$('button', R).forEach(x => x.disabled = true); let p = 0; if (ok) { serie++; p = Math.round((6 + (O.sec ? Math.round(t / O.sec * 4) : 2) + (solo && serie > 2 ? 2 : 0)) * perDiff[q.z]); pt[c] += p; giuste[c]++; b.classList.add('ok'); Suono('giusto'); vibra(20); const f = document.createElement('em'); f.className = 'piu'; f.textContent = '+' + p; b.append(f); scoppia(b); } else { serie = 0; b?.classList.add('ko'); gi.classList.add('era'); Suono('no'); vibra(120); if (!b) avviso('impasto-ko', T('Tempo scaduto')); } segna(); i++; setTimeout(() => viva && passaggio(), ok ? 1150 : 2100);
        }
      }
      function scoppia(b) { if (CALMO()) return; for (let k = 0; k < 9; k++) { const s = document.createElement('img'), a = k / 9 * TAU, d = 60 + Math.random() * 50; s.src = Art.src(pick(['pomodorino', 'basilico', 'oliva', 'fungo'])); s.alt = ''; s.className = 'schizzetto'; s.style.cssText = `--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${Math.random() * 500 - 250}deg`; b.append(s); setTimeout(() => s.remove(), 800); } }
      function fine() {
        cancelAnimationFrame(raf); api.corso(false); if (solo) { const n = giuste[0]; return api.fine({ punti: pt[0], aura: pt[0] * .4 + 5, etichetta: T('Risposte giuste: {n} su {m}.', { n, m: D.length }) }); }
        const cl = nomi.map((n, k) => ({ n, k, p: pt[k], g: giuste[k] })).sort((a, b) => b.p - a.p); api.premia(30); festa(); Suono('vinci'); finaleGruppo(`${vincitore(cl[0].k)}<h2>${cl[1] && cl[1].p === cl[0].p ? T('Pareggio') : T('Vince {n}', { n: esc(cl[0].n) })}</h2>${classificaHtml(cl.map(x => [x.k, x.n, punti1(x.p, '1 punto', '{n} punti')]))}`, parti, impostazioni);
      } passaggio();
    }
    impostazioni(); return () => { viva = false; cancelAnimationFrame(raf); };
  }
};
const classificaHtml = L => `<ol class="podio">${L.map(([k, n, v], i) => `<li style="animation-delay:${i * 90}ms"><i>${i + 1}</i>${faccia(k, 38, 'ciao')}<b>${esc(n)}</b><em>${v}</em></li>`).join('')}</ol>`;
