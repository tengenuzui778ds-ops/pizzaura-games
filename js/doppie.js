/* Pizzaura Games - Circa Pizzimpostor (risposte in numeri) e Question Pizzimpostor (risposte scritte).
   Tutti ricevono la stessa domanda, tranne gli impostori: la loro è simile ma diversa, e non lo sanno. */
/* 325000000 diventa "325 milioni"; gli anni restano come sono */
const cifre = (n, d = 2) => n.toLocaleString({ it: 'it-IT', en: 'en-GB', es: 'es-ES' }[lingua()], { maximumFractionDigits: d, useGrouping: n >= 10000 || lingua() !== 'es' });
function leggi(n, anno) { // [numero, parola]
  if (anno) return [String(n), '']; const es = lingua() === 'es', m = n >= 1e9 && !es ? 1e9 : n >= 1e6 ? 1e6 : 1; if (m === 1) return [cifre(n, 1), '']; const v = n / m, u = cifre(v, v >= 100 ? 1 : 2);
  return [u, T(m === 1e9 ? (v === 1 ? 'miliardo' : 'miliardi') : v === 1 ? 'milione' : 'milioni')];
}
const leggiHtml = (n, anno) => { const [u, w] = leggi(n, anno); return `<span class="nm l${Math.min(9, u.length)}">${u}${w ? `<i>${w}</i>` : ''}</span>`; };
function Pizzimpostor(id, o) {
  const num = id === 'circa';
  return {
    modo: 'gruppo', id, btn: 'giallo', ...o,
    avvia(campo, api) {
      const g = GIOCHI[id], O = opz(id, { max: 1, sorpresa: true, giri: 3, voto: 'insieme', usate: [], fatti: [] }), maxImp = n => Math.max(1, Math.floor((n - 1) / 2)); let viva = true; const dopo = (f, ms) => setTimeout(() => viva && f(), ms);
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
          const L = doppie(id), U = num ? 'fatti' : 'usate'; let F = L.filter(x => !O[U].includes(x.i)); if (!F.length) { O[U] = []; F = L; } const q = pick(F); O[U].push(q.i); Dati.salva(); const k = O.sorpresa ? 1 + rnd(O.max) : O.max, imp = shuffle(nomi.map((_, i) => i)).slice(0, Math.min(k, maxImp(n))), R = []; chiedi(0);
          function chiedi(i) { api.segna(`<small class="giro">${giro + 1} / ${O.giri}</small>`); passaA(campo, nomi[i], i, num ? T('Leggi la tua domanda e scrivi di nascosto quanto pensi che sia.') : T('Leggi la tua domanda e rispondi di nascosto.'), () => rispondi(i), T('Vedi la domanda')); }
          function rispondi(i) {
            const t = imp.includes(i) ? q.f : q.v; let val = '';
            campo.innerHTML = `<div class="prep entra comandap"><div class="comanda"><small>${T('Solo per {n}', { n: esc(nomi[i]) })}</small><p>${esc(t)}</p><i class="perno"></i></div>${num ? `<output class="cifra" aria-live="polite">?</output><div class="tastiera">${q.anno ? '' : `<div class="grandi"><button data-c="," aria-label="${T('Virgola')}">${lingua() === 'en' ? '.' : ','}</button><button data-g="1000" aria-pressed="false">${T('mila')}</button><button data-g="1000000" aria-pressed="false">${T('milioni')}</button><button data-g="1000000000" aria-pressed="false">${T('miliardi')}</button></div>`}${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'via', 0, 'ok'].map(x => `<button data-c="${x}" class="${x === 'ok' ? 'si' : x === 'via' ? 'no' : ''}" aria-label="${x === 'ok' ? T('Conferma') : x === 'via' ? T('Canc') : x}">${x === 'ok' ? IC.ok : x === 'via' ? IC.x : x}</button>`).join('')}</div>` : `<input class="campotesto rispt" maxlength="36" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" placeholder="${T('La tua risposta')}" aria-label="${T('La tua risposta')}"><button class="btn giallo" data-ok disabled>${T('Conferma')}</button>`}</div>`;
            const fatto = v => { if (v === '' || R[i] != null) return; R[i] = v; Suono('martello'); vibra(25); const c = $('.comanda', campo); c.insertAdjacentHTML('beforeend', `<b class="consegna">${T('Consegnata')}</b>`); $$('button', campo).forEach(b => b.disabled = true); dopo(() => c.closest('.prep').classList.add('esce2'), 520); dopo(() => i + 1 < n ? chiedi(i + 1) : scopri(), 800); };
            if (num) {
              const out = $('.cifra', campo); let gr = 1; const vale = () => +(parseFloat(val.replace(',', '.') || 'x') * gr).toPrecision(12), scrive = () => {
                if (val === '') { out.textContent = '?'; out.style.fontSize = ''; return; } const [a, d] = val.split(','), u = (q.anno ? a : cifre(+a)) + (d != null ? (lingua() === 'en' ? '.' : ',') + d : ''), w = gr === 1 ? '' : T({ 1000: 'mila', 1000000: val === '1' ? 'milione' : 'milioni', 1000000000: val === '1' ? 'miliardo' : 'miliardi' }[gr]); out.innerHTML = u + (w ? `<i>${w}</i>` : ''); out.style.fontSize = u.length > 9 ? '40px' : u.length > 6 ? '52px' : ''; out.classList.remove('salto'); void out.offsetWidth; out.classList.add('salto');
              };
              $('.tastiera', campo).onclick = e => {
                const b = e.target.closest('button'); if (!b || api.pausa) return; const c = b.dataset.c;
                if (b.dataset.g) { const g2 = +b.dataset.g; gr = gr === g2 ? 1 : g2; $$('[data-g]', campo).forEach(x => x.setAttribute('aria-pressed', +x.dataset.g === gr)); Suono('tap'); return scrive(); }
                if (c === 'ok') { if (val === '' || isNaN(vale())) { Suono('no'); out.classList.remove('trema'); void out.offsetWidth; out.classList.add('trema'); return; } return fatto(vale()); }
                if (c === 'via') val = val.slice(0, -1); else if (c === ',') { if (!val.includes(',')) val = (val || '0') + ','; } else if (val.replace(',', '').length < (q.anno ? 4 : 12) && !(val.includes(',') && val.split(',')[1].length > 1)) val = (val === '0' ? '' : val) + c; Suono('tap'); scrive();
              };
            }
            else { const inp = $('.rispt', campo), ok = $('[data-ok]', campo); inp.focus(); inp.oninput = () => ok.disabled = !inp.value.trim(); inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) { inp.blur(); fatto(inp.value.trim()); } }; ok.onclick = () => fatto(inp.value.trim()); }
          }
          const testo = i => num ? leggiHtml(R[i], q.anno) : esc(R[i]), quanti = () => O.max > 1 && O.sorpresa ? T('Gli impostori possono essere da 1 a {n}.', { n: O.max }) : imp.length === 1 ? T("C'è un solo impostore.") : T('Gli impostori sono {n}.', { n: imp.length });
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
            /* chi si è avvicinato di più alla risposta vera, tra chi aveva letto la domanda giusta: un punto */
            const scarto = i => q.anno ? Math.abs(R[i] - q.rv) : Math.abs(Math.log((R[i] + 1e-6) / q.rv)), stime = num ? nomi.map((_, i) => i).filter(i => !imp.includes(i)).sort((a, b) => scarto(a) - scarto(b)) : [], vicini = stime.filter(i => Math.abs(scarto(i) - scarto(stime[0])) < 1e-9); vicini.forEach(i => pt[i]++);
            const nota = t => t === '~' ? T('circa') : /^\d+$/.test(t) ? T('dato del {n}', { n: t }) : '', vera = num ? `<div class="soluzione" hidden><small>${T('La risposta vera')}</small><p>${esc(q.v)}</p><strong>?</strong>${nota(q.nv) ? `<em>${nota(q.nv)}</em>` : ''}<ul hidden>${stime.map((i, z) => `<li class="${vicini.includes(i) ? 'vic' : ''}" style="animation-delay:${z * 120}ms">${faccia(i, 40)}<span>${esc(nomi[i])}</span><b>${testo(i)}</b>${vicini.includes(i) ? '<u>+1</u>' : ''}</li>`).join('')}</ul></div>` : '';
            const ord = [...A, ...scappati]; campo.innerHTML = `<div class="prep entra verdettop"><h1 class="domanda">${T('Il verdetto')}</h1><div class="risposte gira2 ${num ? 'num' : ''}">${ord.map(i => `<div data-i="${i}"><span class="fronte2">${faccia(i, 62, 'wow')}<b>${testo(i)}</b><small>${esc(nomi[i])}</small></span><span class="retro2 ${imp.includes(i) ? 'imp' : 'inn'}">${faccia(i, 62, imp.includes(i) ? (A.includes(i) ? 'ko' : 'ciao') : 'zen')}<b>${imp.includes(i) ? T('Impostore') : T('Innocente')}</b><small>${esc(nomi[i])}</small>${imp.includes(i) && !A.includes(i) ? `<em>${T("L'ha fatta franca")}</em>` : ''}</span></div>`).join('')}</div>${vera}<div class="comanda falsa" hidden><small>${imp.length > 1 ? T('Gli impostori avevano letto') : T("L'impostore aveva letto")}</small><p>${esc(q.f)}</p>${num ? `<span class="rfalsa">${T('Risposta vera')}: ${leggiHtml(q.rf, q.anno)}</span>` : ''}<i class="perno"></i></div><div class="punteggi" hidden>${classificaHtml(nomi.map((x, i) => [i, x, pt[i]]).sort((a, b) => b[2] - a[2]).map(([i, x, p]) => [i, x, punti1(p, '1 punto', '{n} punti') + (p > prima[i] ? ` <u>+${p - prima[i]}</u>` : '')]))}</div></div><div class="piede" hidden><button class="btn giallo" data-ok>${giro + 1 < O.giri ? T('Prossima domanda') : T('Classifica finale')}</button></div>`;
            ord.forEach((i, k) => dopo(() => { const c = $(`.gira2 [data-i="${i}"]`, campo); if (!c) return; c.classList.add('girata'); const e = imp.includes(i); Suono(e && A.includes(i) ? 'vinci' : e ? 'perdi' : 'no'); vibra(e ? [30, 30, 60] : 60); }, 900 + k * 1100));
            const fine1 = 1500 + ord.length * 1100, porta = (e, dove = 'center') => e.scrollIntoView({ block: dove, behavior: CALMO() ? 'auto' : 'smooth' }), chiudi = () => { const f = $('.falsa', campo); if (!f) return; f.hidden = false; $('.punteggi', campo).hidden = false; $('.piede', campo).hidden = false; if (!scappati.length && !num) festa(40); else Suono('carta'); if (!num) porta(f); };
            if (!num) dopo(chiudi, fine1); else dopo(() => { // il numero vero sale piano, poi si vede chi ci era andato vicino
              const v = $('.soluzione', campo), st = $('strong', v); v.hidden = false; porta(v); Suono('alza'); const t0 = performance.now(), dur = CALMO() ? 1 : 1700; let tic = 0;
              (function sali(t) { if (!viva || !v.isConnected) return; const k = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 4), da = q.anno ? 1800 : 0, n = k < 1 ? da + (q.rv - da) * e : q.rv; st.innerHTML = leggiHtml(q.rv < 100 && k === 1 ? q.rv : k === 1 ? q.rv : Math.round(n), q.anno); if (t - tic > 90 && k < 1) { tic = t; Suono('tic'); } if (k < 1) return requestAnimationFrame(sali); st.classList.add('ecco3'); Suono('vinci'); vibra([20, 30, 60]); festa(34); $('ul', v).hidden = false; dopo(() => { porta(v); }, 200); dopo(chiudi, 1500); })(t0);
            }, fine1);
            $('[data-ok]', campo).onclick = () => { Suono('pop'); ++giro < O.giri ? nuovo() : fine(); };
          }
        }
        function fine() { api.segna(''); api.corso(false); api.premia(30); festa(); Suono('vinci'); const cl = nomi.map((x, k) => [k, x, pt[k]]).sort((a, b) => b[2] - a[2]); finaleGruppo(`${vincitore(cl[0][0])}<h2>${cl[1][2] === cl[0][2] ? T('Pareggio') : T('Vince {n}', { n: esc(cl[0][1]) })}</h2>${classificaHtml(cl.map(([k, x, p]) => [k, x, punti1(p, '1 punto', '{n} punti')]))}`, parti, impostazioni); }
      }
      impostazioni(); return () => { viva = false; };
    }
  };
}
GIOCHI.circa = Pizzimpostor('circa', { nome: 'Circa Pizzimpostor', breve: 'Fatti veri, risposte a occhio e un impostore', bg: '#c8481c', fg: '#fff8ea', come: "Ognuno legge di nascosto una domanda su un fatto vero e scrive il numero che gli sembra giusto. L'impostore ne ha una diversa e non lo sa. Alla fine si scoprono lui e la risposta esatta." });
GIOCHI.question = Pizzimpostor('question', { nome: 'Question Pizzimpostor', breve: 'Risposte scritte, e una domanda che non torna', bg: '#1f6f4a', fg: '#fff8ea', come: "A turno scrivete di nascosto una risposta. L'impostore ha una domanda diversa e non lo sa. Poi si legge la domanda vera e si cerca la risposta che stona." });
