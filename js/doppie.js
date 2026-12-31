/* Pizzaura Games - Circa Pizzimpostor (risposte in numeri) e Question Pizzimpostor (risposte scritte).
   Tutti ricevono la stessa domanda, tranne gli impostori: la loro è simile ma diversa, e non lo sanno. */
function Pizzimpostor(id, o) {
  const num = id === 'circa';
  return {
    modo: 'gruppo', id, btn: 'giallo', ...o,
    avvia(campo, api) {
      const g = GIOCHI[id], O = opz(id, { max: 1, sorpresa: true, giri: 3, voto: 'insieme', usate: [] }), maxImp = n => Math.max(1, Math.floor((n - 1) / 2)); let viva = true; const dopo = (f, ms) => setTimeout(() => viva && f(), ms);
      const mostra = (n = Dati.d.nomi.length) => { const M = maxImp(Math.min(12, n)); if (O.max > M) O.max = M; const b = $('#dp-n'); if (!b) return; b.textContent = O.max; $('[data-m="-1"]').disabled = O.max <= 1; $('[data-m="1"]').disabled = O.max >= M; $('#dp-r').hidden = O.max < 2; };
      function impostazioni() {
        prepara(campo, api, g, {
          min: 3, max: 12, cambia: mostra, extra: `<div class="pannello"><h3>${T('Impostori')}</h3><div class="opz"><span>${T('Massimo di impostori')}</span><div class="conta"><button data-m="-1" aria-label="${T('Meno')}">−</button><b id="dp-n"></b><button data-m="1" aria-label="${T('Più')}">+</button></div></div><div id="dp-r">${levaO(O, 'sorpresa', T('Numero a sorpresa'), T('Nessuno sa quanti sono'))}</div></div>
          <div class="pannello"><h3>${T('Partita')}</h3><b>${T('Domande')}</b>${segm('giri', O.giri, [[1, 1], [3, 3], [5, 5], [8, 8]])}<b>${T('Come si vota')}</b>${segm('voto', O.voto, [['insieme', T('Tutti insieme')], ['segreto', T('Di nascosto')]])}</div>`,
          lega(p) { legaOpz(p, O); p.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { O.max += +b.dataset.m; Suono('tap'); Dati.salva(); mostra(); } }); }, via: parti
        }); mostra();
      }
      function parti() {
        const nomi = nomiGiocatori(12), n = nomi.length, pt = nomi.map(() => 0); let giro = 0; api.corso(true); api.titolo(''); nuovo();
        function nuovo() {
          const L = doppie(id); let F = L.filter(x => !O.usate.includes(x.i)); if (!F.length) { O.usate = []; F = L; } const q = pick(F); O.usate.push(q.i); Dati.salva(); const k = O.sorpresa ? 1 + rnd(O.max) : O.max, imp = shuffle(nomi.map((_, i) => i)).slice(0, Math.min(k, maxImp(n))), R = []; chiedi(0);
          function chiedi(i) { api.segna(`<small class="giro">${giro + 1} / ${O.giri}</small>`); passaA(campo, nomi[i], i, T('Leggi la tua domanda e rispondi di nascosto.'), () => rispondi(i), T('Vedi la domanda')); }
          function rispondi(i) {
            const t = imp.includes(i) ? q.f : q.v; let val = '';
            campo.innerHTML = `<div class="prep entra comandap"><div class="comanda"><small>${T('Solo per {n}', { n: esc(nomi[i]) })}</small><p>${esc(t)}</p><i class="perno"></i></div>${num ? `<output class="cifra" aria-live="polite">?</output><div class="tastiera">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'via', 0, 'ok'].map(x => `<button data-c="${x}" class="${x === 'ok' ? 'si' : x === 'via' ? 'no' : ''}" aria-label="${x === 'ok' ? T('Conferma') : x === 'via' ? T('Canc') : x}">${x === 'ok' ? IC.ok : x === 'via' ? IC.x : x}</button>`).join('')}</div>` : `<input class="campotesto rispt" maxlength="36" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" placeholder="${T('La tua risposta')}" aria-label="${T('La tua risposta')}"><button class="btn giallo" data-ok disabled>${T('Conferma')}</button>`}</div>`;
            const fatto = v => { if (v === '' || R[i] != null) return; R[i] = v; Suono('martello'); vibra(25); const c = $('.comanda', campo); c.insertAdjacentHTML('beforeend', `<b class="consegna">${T('Consegnata')}</b>`); $$('button', campo).forEach(b => b.disabled = true); dopo(() => c.closest('.prep').classList.add('esce2'), 520); dopo(() => i + 1 < n ? chiedi(i + 1) : scopri(), 800); };
            if (num) { const out = $('.cifra', campo); $('.tastiera', campo).onclick = e => { const b = e.target.closest('button'); if (!b || api.pausa) return; const c = b.dataset.c; if (c === 'ok') { if (val === '') { Suono('no'); out.classList.remove('trema'); void out.offsetWidth; out.classList.add('trema'); return; } return fatto(+val); } val = c === 'via' ? val.slice(0, -1) : val.length < 6 ? (val === '0' ? '' : val) + c : val; Suono('tap'); out.textContent = val === '' ? '?' : (+val).toLocaleString(lingua()); out.classList.remove('salto'); void out.offsetWidth; out.classList.add('salto'); }; }
            else { const inp = $('.rispt', campo), ok = $('[data-ok]', campo); inp.focus(); inp.oninput = () => ok.disabled = !inp.value.trim(); inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) { inp.blur(); fatto(inp.value.trim()); } }; ok.onclick = () => fatto(inp.value.trim()); }
          }
          const testo = i => num ? R[i].toLocaleString(lingua()) : esc(R[i]), quanti = () => O.max > 1 && O.sorpresa ? T('Gli impostori possono essere da 1 a {n}.', { n: O.max }) : imp.length === 1 ? T("C'è un solo impostore.") : T('Gli impostori sono {n}.', { n: imp.length });
          /* domanda vera e tutte le risposte */
          function scopri() {
            const S = new Set(); campo.innerHTML = `<div class="prep entra scopri"><div class="comanda vera"><small>${T('La vera domanda era')}</small><p>${esc(q.v)}</p><i class="perno"></i></div><div class="risposte ${num ? 'num' : ''}">${nomi.map((x, i) => `<button data-i="${i}" aria-pressed="false" style="animation-delay:${900 + i * 260}ms">${faccia(i, 54)}<b>${testo(i)}</b><small>${esc(x)}</small><em>${T('Sospetto')}</em></button>`).join('')}</div><p class="come quanti" style="animation-delay:${900 + n * 260}ms">${O.voto === 'insieme' ? T('Parlatene, poi toccate chi aveva una domanda diversa.') + ' ' : T('Parlatene, poi ognuno vota di nascosto chi aveva una domanda diversa.') + ' '}${quanti()}</p></div><div class="piede"><button class="btn giallo" data-ok ${O.voto === 'insieme' ? 'disabled' : ''}>${O.voto === 'insieme' ? T('Scoprite le carte') : T('Votate di nascosto')}</button></div>`;
            Suono('carta'); nomi.forEach((_, i) => dopo(() => Suono('pop'), 900 + i * 260)); const ok = $('[data-ok]', campo);
            $('.risposte', campo).onclick = e => { const b = e.target.closest('button'); if (!b || O.voto !== 'insieme') return; const i = +b.dataset.i; if (S.has(i)) S.delete(i); else { if (S.size >= O.max) { const u = [...S][0]; S.delete(u); $(`.risposte [data-i="${u}"]`, campo).setAttribute('aria-pressed', false); } S.add(i); } b.setAttribute('aria-pressed', S.has(i)); Suono('tap'); vibra(12); ok.disabled = !S.size; };
            ok.onclick = () => { Suono('pop'); if (O.voto === 'insieme') return verdetto([...S]); votoSegreto(campo, nomi, { domanda: T('Chi aveva una domanda diversa?'), classe: 'griglia2', scelte: i => nomi.map((x, k) => ({ v: k, no: k === i, h: `${faccia(k, 50)}<b>${esc(x)}</b><small class="datos">${testo(k)}</small>` })), poi: V => { const c = nomi.map((_, k) => V.filter(v => +v === k).length), m = Math.max(...c); verdetto(c.map((x, k) => x === m ? k : -1).filter(k => k >= 0), V); } }); };
          }
          /* si girano le carte */
          function verdetto(A, V) {
            const presi = imp.filter(i => A.includes(i)), scappati = imp.filter(i => !A.includes(i)), prima = [...pt]; if (V) V.forEach((v, i) => { if (imp.includes(+v)) pt[i]++; }); else nomi.forEach((_, i) => { if (!imp.includes(i)) pt[i] += presi.length; }); scappati.forEach(i => pt[i] += 2);
            const ord = [...A, ...scappati]; campo.innerHTML = `<div class="prep entra verdettop"><h1 class="domanda">${T('Il verdetto')}</h1><div class="risposte gira2 ${num ? 'num' : ''}">${ord.map(i => `<div data-i="${i}"><span class="fronte2">${faccia(i, 62, 'wow')}<b>${testo(i)}</b><small>${esc(nomi[i])}</small></span><span class="retro2 ${imp.includes(i) ? 'imp' : 'inn'}">${faccia(i, 62, imp.includes(i) ? (A.includes(i) ? 'ko' : 'ciao') : 'zen')}<b>${imp.includes(i) ? T('Impostore') : T('Innocente')}</b><small>${esc(nomi[i])}</small>${imp.includes(i) && !A.includes(i) ? `<em>${T("L'ha fatta franca")}</em>` : ''}</span></div>`).join('')}</div><div class="comanda falsa" hidden><small>${imp.length > 1 ? T('Gli impostori avevano letto') : T("L'impostore aveva letto")}</small><p>${esc(q.f)}</p><i class="perno"></i></div><div class="punteggi" hidden>${classificaHtml(nomi.map((x, i) => [i, x, pt[i]]).sort((a, b) => b[2] - a[2]).map(([i, x, p]) => [i, x, punti1(p, '1 punto', '{n} punti') + (p > prima[i] ? ` <u>+${p - prima[i]}</u>` : '')]))}</div></div><div class="piede" hidden><button class="btn giallo" data-ok>${giro + 1 < O.giri ? T('Prossima domanda') : T('Classifica finale')}</button></div>`;
            ord.forEach((i, k) => dopo(() => { const c = $(`.gira2 [data-i="${i}"]`, campo); if (!c) return; c.classList.add('girata'); const e = imp.includes(i); Suono(e && A.includes(i) ? 'vinci' : e ? 'perdi' : 'no'); vibra(e ? [30, 30, 60] : 60); }, 900 + k * 1100));
            dopo(() => { const f = $('.falsa', campo); if (!f) return; f.hidden = false; $('.punteggi', campo).hidden = false; $('.piede', campo).hidden = false; if (!scappati.length) festa(40); else Suono('carta'); f.scrollIntoView({ block: 'center', behavior: CALMO() ? 'auto' : 'smooth' }); }, 1500 + ord.length * 1100);
            $('[data-ok]', campo).onclick = () => { Suono('pop'); ++giro < O.giri ? nuovo() : fine(); };
          }
        }
        function fine() { api.segna(''); api.corso(false); api.premia(30); festa(); Suono('vinci'); const cl = nomi.map((x, k) => [k, x, pt[k]]).sort((a, b) => b[2] - a[2]); finaleGruppo(`${vincitore(cl[0][0])}<h2>${cl[1][2] === cl[0][2] ? T('Pareggio') : T('Vince {n}', { n: esc(cl[0][1]) })}</h2>${classificaHtml(cl.map(([k, x, p]) => [k, x, punti1(p, '1 punto', '{n} punti')]))}`, parti, impostazioni); }
      }
      impostazioni(); return () => { viva = false; };
    }
  };
}
GIOCHI.circa = Pizzimpostor('circa', { nome: 'Circa Pizzimpostor', breve: 'Tutti rispondono con un numero, ma uno ha letto altro', bg: '#c8481c', fg: '#fff8ea', come: "A turno rispondete di nascosto con un numero. L'impostore ha una domanda diversa e non lo sa. Poi si legge la domanda vera e si cerca il numero che stona." });
GIOCHI.question = Pizzimpostor('question', { nome: 'Question Pizzimpostor', breve: 'Risposte scritte, e una domanda che non torna', bg: '#1f6f4a', fg: '#fff8ea', come: "A turno scrivete di nascosto una risposta. L'impostore ha una domanda diversa e non lo sa. Poi si legge la domanda vera e si cerca la risposta che stona." });
