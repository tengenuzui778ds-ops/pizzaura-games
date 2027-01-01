/* Rise of Pizza - regole: imperi, edifici, truppe, ricerche, equipaggiamento, tempi e salvataggio */
const RP = {};
(() => {
  const G = RP;
  /* ---------- imperi: un gusto, un comandante, due bonus per sempre ---------- */
  G.IMPERI = {
    diavola: { n: 'Diavola', com: 'Generale Vesuvio', c: '#d2301c', d: 'Piccante e senza paura: le sue truppe colpiscono più forte di tutte.', bonus: [['atk', .08], ['addestra', .2]], arma: 'pala', sup: 'eruzione' },
    formaggi: { n: 'Quattro formaggi', com: 'Re Gorgo', c: '#e0a62a', d: 'Ricco e goloso: le sue dispense non si svuotano mai.', bonus: [['prod_m', .25], ['cap', .2]], arma: 'sugo', sup: 'fonduta' },
    capricciosa: { n: 'Capricciosa', com: 'Lady Carciofa', c: '#6f9c35', d: 'Studia tutto: scopre le ricette prima degli altri.', bonus: [['ricerca', .25], ['dif', .1]], arma: 'rotella', sup: 'foglie' },
    napoli: { n: 'Napoli', com: 'Capitan Acciuga', c: '#4f86b8', d: 'Pirata del mare di sugo: torna sempre con più bottino.', bonus: [['bottino', .2], ['vel', .12]], arma: 'forchettone', sup: 'mareggiata' },
    ortolana: { n: 'Ortolana', com: 'Druida Melanzana', c: '#7a4aa6', d: "Parla con le piante: il bosco si apre quasi da solo.", bonus: [['alberi', .3], ['prod_p', .2]], arma: 'fionda', sup: 'bosco' },
    hawaiana: { n: 'Hawaiana', com: 'Tiki Ananas', c: '#ef8a1c', d: 'O la ami o la odi, ma nessuno resiste quanto lui.', bonus: [['eroe_v', .15], ['ricarica', .15]], arma: 'calzone', sup: 'tempesta' },
    americana: { n: 'Würstel e patatine', com: 'Sergente Patatina', c: '#7d8a3a', d: 'Muratori velocissimi e accampamenti sempre pieni.', bonus: [['costruisci', .25], ['campo', .1]], arma: 'macinapepe', sup: 'friggitrice' }
  };
  G.BONUS = { atk: 'Attacco delle truppe +{n}%', vita: 'Vita delle truppe +{n}%', addestra: 'Addestramento +{n}% veloce', prod_f: 'Farina +{n}%', prod_p: 'Pomodoro +{n}%', prod_m: 'Mozzarella +{n}%', cap: 'Spazio nelle dispense +{n}%', ricerca: 'Ricerca +{n}% veloce', dif: 'Difese +{n}%', bottino: 'Bottino +{n}%', vel: 'Truppe +{n}% veloci', alberi: 'Alberi -{n}% di costo', eroe_v: 'Vita del comandante +{n}%', eroe_a: 'Attacco del comandante +{n}%', ricarica: 'Abilità +{n}% veloci', costruisci: 'Costruzione +{n}% veloce', campo: 'Posti per le truppe +{n}%' };
  G.testoBonus = ([k, v]) => T(G.BONUS[k], { n: Math.round(v * 100) });

  /* ---------- risorse ---------- */
  G.RIS = { f: ['Farina', 'farina'], p: ['Pomodoro', 'pomodoro'], m: ['Mozzarella', 'bocconcino'], b: ["Basilico d'oro", 'r:q_basilicoro'], s: ['Spezie', 'r:q_spezie'] };
  G.ico = (k, s = 24) => Art.tag(G.RIS[k][1], s);

  /* ---------- edifici: lato in caselle, costo del livello 1, crescita, tempo, quanti se ne possono avere ---------- */
  const mx = s => s.split(',').map(Number);
  G.ED = {
    forno: { n: 'Gran Forno', l: 3, c: { f: 700, p: 700 }, g: 1.95, t: 2.4, max: mx('1,1,1,1,1,1,1,1,1,1'), d: 'Il cuore del regno. Salendo di livello sblocca nuovi edifici.' },
    mulino: { n: 'Mulino', l: 2, c: { p: 120 }, g: 1.7, t: 1, max: mx('2,2,3,3,4,4,5,5,6,6'), r: 'f', d: 'Macina farina anche mentre non giochi.' },
    serra: { n: 'Serra', l: 2, c: { f: 120 }, g: 1.7, t: 1, max: mx('2,2,3,3,4,4,5,5,6,6'), r: 'p', d: 'Fa crescere pomodori anche mentre non giochi.' },
    caseificio: { n: 'Caseificio', l: 2, c: { f: 150, p: 150 }, g: 1.7, t: 1.2, max: mx('1,2,2,3,3,4,4,5,5,6'), r: 'm', d: 'Produce mozzarella anche mentre non giochi.' },
    dispensa: { n: 'Dispensa', l: 2, c: { f: 200, p: 120 }, g: 1.7, t: 1.1, max: mx('1,1,2,2,3,3,4,4,5,5'), d: 'Più spazio per farina, pomodoro e mozzarella.' },
    casa: { n: 'Casa del pizzaiolo', l: 2, c: { f: 400, m: 300 }, g: 3.2, t: 2, max: mx('1,1,2,2,3,3,3,4,4,4'), unico: 1, d: 'Ogni casa dà un costruttore in più.' },
    campo: { n: 'Accampamento', l: 2, c: { f: 200, p: 200 }, g: 1.72, t: 1.1, max: mx('1,2,2,3,3,3,4,4,4,5'), d: 'Qui dormono le truppe: più posti, esercito più grande.' },
    caserma: { n: 'Caserma', l: 2, c: { f: 220, p: 220 }, g: 1.75, t: 1.3, max: mx('1,1,1,1,1,1,1,1,1,1'), d: 'Addestra le truppe e ne sblocca di nuove.' },
    portale: { n: 'Portale dei boss', l: 2, c: { f: 250, m: 200 }, g: 1.75, t: 1.3, max: mx('1,1,1,1,1,1,1,1,1,1'), d: 'Porta il comandante nelle arene dei boss.' },
    torre: { n: 'Torre delle olive', l: 2, c: { f: 260, m: 120 }, g: 1.72, t: 1.2, max: mx('1,2,2,3,3,4,5,5,6,7'), dif: 1, d: 'Lancia olive a chi attacca il regno.' },
    accademia: { n: 'Accademia', l: 2, c: { f: 300, p: 300, m: 150 }, g: 1.78, t: 1.6, max: mx('0,1,1,1,1,1,1,1,1,1'), d: 'Studia ricette che migliorano tutto il regno.' },
    fucina: { n: 'Fucina', l: 2, c: { f: 320, m: 260 }, g: 1.78, t: 1.5, max: mx('0,1,1,1,1,1,1,1,1,1'), d: "Potenzia armi, elmi e armature del comandante." },
    circolo: { n: 'Circolo del clan', l: 2, c: { f: 350, p: 350 }, g: 1.8, t: 1.4, max: mx('0,1,1,1,1,1,1,1,1,1'), d: 'Il clan aiuta a costruire e manda rinforzi.' },
    cannone: { n: 'Cannone a calzoni', l: 2, c: { f: 420, m: 300 }, g: 1.72, t: 1.4, max: mx('0,0,1,1,2,2,3,3,4,5'), dif: 1, d: 'Spara calzoni che esplodono sulle truppe vicine.' },
    mercato: { n: 'Mercato', l: 2, c: { f: 500, p: 500 }, g: 1.75, t: 1.4, max: mx('0,0,1,1,1,1,1,1,1,1'), d: 'Scambia le risorse che ti avanzano.' },
    fontana: { n: 'Fontana della fetta', l: 2, c: { m: 900, f: 900 }, g: 1.9, t: 1.8, max: mx('0,0,0,1,1,1,1,1,1,1'), d: "Ogni giorno regala basilico d'oro." }
  };
  const TEMPI = [6, 25, 80, 260, 720, 1800, 3900, 7500, 13500, 23400];
  G.N = 24; G.LIVMAX = 10;

  /* ---------- truppe ---------- */
  G.TR = {
    fante: { n: 'Fante Pomodoro', p: 1, t: 4, c: { p: 18 }, hp: 75, dps: 13, r: .9, v: 1.75, liv: 1, d: 'Economico e coraggioso: apre la strada.' },
    arciere: { n: 'Arciere Oliva', p: 1, t: 6, c: { p: 26 }, hp: 36, dps: 12, r: 3.6, v: 1.8, liv: 2, tiro: 'oliva', d: 'Colpisce da lontano, ma è fragile.' },
    furia: { n: 'Furia Piccante', p: 2, t: 10, c: { p: 55, f: 20 }, hp: 105, dps: 36, r: .9, v: 2.6, liv: 3, d: 'Velocissima e furiosa.' },
    ariete: { n: 'Ariete Salame', p: 4, t: 18, c: { p: 130, f: 60 }, hp: 430, dps: 34, r: .9, v: 1.35, liv: 4, pref: 'dif', d: 'Resistente: corre dritto verso le difese.' },
    curatore: { n: 'Fungo Curatore', p: 4, t: 20, c: { p: 90, m: 60 }, hp: 150, dps: 26, r: 3.2, v: 1.6, liv: 5, cura: 1, d: 'Non attacca: cura gli amici vicini.' },
    bomba: { n: 'Uovo Bombarolo', p: 2, t: 12, c: { p: 70, f: 40 }, hp: 50, dps: 240, r: .8, v: 2.5, liv: 6, boom: 1.8, d: "Si butta sull'edificio più vicino ed esplode." },
    mago: { n: 'Mago Ananas', p: 4, t: 24, c: { p: 160, m: 80 }, hp: 125, dps: 62, r: 3.3, v: 1.6, liv: 7, tiro: 'ananas', area: 1.2, d: 'Le sue magie colpiscono più bersagli insieme.' },
    colosso: { n: 'Colosso di Formaggio', p: 8, t: 42, c: { p: 320, m: 160 }, hp: 1500, dps: 78, r: 1.1, v: 1.1, liv: 8, pref: 'dif', d: 'Enorme. Lento. Inarrestabile.' }
  };

  /* ---------- ricerche ---------- */
  G.TEC = {
    lievito: { n: 'Lievito veloce', a: 'impasto', k: 'costruisci', v: .04 }, campi: { n: 'Campi fertili', a: 'basilico', k: ['prod_f', 'prod_p', 'prod_m'], v: .05 }, scaffali: { n: 'Scaffali alti', a: 'cartone', k: 'cap', v: .06 },
    ginnastica: { n: 'Ginnastica in caserma', a: 'martelletto', k: 'addestra', v: .06 }, lame: { n: 'Lame affilate', a: 'rotella', k: 'atk', v: .05 }, croste: { n: 'Croste dure', a: 'fetta', k: 'vita', v: .05 },
    boscaioli: { n: 'Boscaioli esperti', a: 'mattarello', k: 'alberi', v: .03 }, mira: { n: 'Mira perfetta', a: 'oliva', k: 'dif', v: .05 }, tattica: { n: 'Tende a castello', a: 'farina', k: 'campo', v: .03 },
    saccheggio: { n: 'Tasche profonde', a: 'moneta', k: 'bottino', v: .04 }, coraggio: { n: 'Cuore da comandante', a: 'cuore', k: 'eroe_v', v: .04 }, spezie: { n: 'Spezie segrete', a: 'peperoncino', k: 'eroe_a', v: .04 }
  };
  const TRIC = [20, 70, 220, 600, 1500, 3300, 6300, 11000, 18000, 28800];

  /* ---------- equipaggiamento ---------- */
  G.RARE = [['Comune', '#8fa3ad', 1], ['Raro', '#3d9be0', 1.4], ['Epico', '#a855e0', 1.95], ['Leggendario', '#f2a516', 2.8]];
  G.POSTI = { arma: 'Arma', elmo: 'Elmo', corazza: 'Armatura', amuleto: 'Amuleto' };
  G.OG = {
    mattarello: { p: 'arma', n: 'Mazza mattarello', d: 'Colpo largo da vicino, molto forte.', atk: 30 }, rotella: { p: 'arma', n: 'Ascia rotella', d: 'Vola, trapassa e torna indietro.', atk: 23 }, sugo: { p: 'arma', n: 'Spruzzasugo', d: 'Cinque schizzi a ventaglio, da vicino fanno male.', atk: 26 }, fionda: { p: 'arma', n: 'Fionda a olive', d: 'Precisa e rimbalza sul nemico vicino.', atk: 22 },
    forchettone: { p: 'arma', n: 'Forchettone', d: 'Affondo lunghissimo che trapassa tutti.', atk: 27 }, calzone: { p: 'arma', n: 'Calzone bomba', d: 'Supera i muri ed esplode.', atk: 29 }, pala: { p: 'arma', n: 'Pala di fuoco', d: 'Palle di fuoco che inseguono il nemico.', atk: 21 }, macinapepe: { p: 'arma', n: 'Macinapepe rotante', d: 'Raffica velocissima.', atk: 24 },
    e_scolapasta: { p: 'elmo', n: 'Scolapasta', hp: 130, dif: .02 }, e_cuoco: { p: 'elmo', n: 'Toque corazzata', hp: 100, sup: .1 }, e_pentola: { p: 'elmo', n: 'Pentola con le corna', hp: 175 }, e_alloro: { p: 'elmo', n: 'Elmo imperiale', hp: 110, atk: 6 },
    c_cartone: { p: 'corazza', n: 'Corazza di cartone', hp: 120, dif: .03, vel: .03 }, c_grembiule: { p: 'corazza', n: 'Grembiule da battaglia', hp: 150, dif: .04 }, c_grattugia: { p: 'corazza', n: 'Corazza grattugia', hp: 130, dif: .06, spine: .15 }, c_crosta: { p: 'corazza', n: 'Corazza di crosta', hp: 220, dif: .04 },
    a_aglio: { p: 'amuleto', n: "Collana d'aglio", cura: .006, hp: 40 }, a_basilico: { p: 'amuleto', n: 'Ciondolo basilico', ric: .06, hp: 30 }, a_mozzarella: { p: 'amuleto', n: 'Anello di mozzarella', vel: .06, hp: 50 }, a_peperoncino: { p: 'amuleto', n: 'Ciondolo ardente', crit: .07, atk: 4 }
  };
  G.STAT = { atk: 'Attacco', hp: 'Vita', dif: 'Difesa', vel: 'Velocità', ric: 'Ricarica', crit: 'Critico', cura: 'Recupero', sup: 'Carica super', spine: 'Spine' };
  const PERC = ['dif', 'vel', 'ric', 'crit', 'cura', 'sup', 'spine'];
  G.statOgg = o => { const b = G.OG[o.t], k = G.RARE[o.r][2] * (1 + .11 * (o.l - 1)), s = {}; ['atk', 'hp'].forEach(x => { if (b[x]) s[x] = Math.round(b[x] * k); }); PERC.forEach(x => { if (b[x]) s[x] = b[x] * (.75 + .25 * G.RARE[o.r][2]) * (1 + .05 * (o.l - 1)); }); return s; };
  G.scriviStat = (k, v) => PERC.includes(k) ? '+' + (v * 100 < 2 ? (v * 100).toFixed(1).replace('.0', '').replace('.', lingua() === 'en' ? '.' : ',') : Math.round(v * 100)) + (k === 'cura' ? '%/s' : '%') : '+' + G.num(v);

  /* ---------- abilità del comandante ---------- */
  G.AB = {
    scatto: { n: 'Scatto al burro', a: 'mozzarella', c: '#f2c230', cd: 5, d: 'Scivola veloce e travolge chi incontra.' }, onda: { n: 'Onda di sugo', a: 'pomodoro', c: '#e03a22', cd: 8, d: 'Un anello di sugo spinge via i nemici.' },
    sorso: { n: 'Sorso di basilico', a: 'basilico', c: '#3f9f3c', cd: 16, boss: 'ratto', d: 'Recuperi subito una parte della vita.' }, olive: { n: 'Pioggia di olive', a: 'olivona', c: '#7d9a2c', cd: 10, boss: 'forchetta', d: 'Olive pesanti cadono sul nemico.' },
    scudo: { n: 'Scudo di crosta', a: 'fetta', c: '#c98336', cd: 15, boss: 'cipolla', d: 'Una crosta assorbe i prossimi danni.' }, filante: { n: 'Trappola filante', a: 'bocconcino', c: '#f0d9a0', cd: 12, boss: 'golem', d: 'Formaggio appiccicoso: chi ci passa rallenta.' },
    torretta: { n: 'Torretta peperoncino', a: 'peperoncino', c: '#d0221a', cd: 16, boss: 'drago', d: 'Spara da sola per qualche secondo.' }, vortice: { n: 'Vortice di farina', a: 'farina', c: '#d9c7a4', cd: 14, boss: 'polpo', d: 'Risucchia i nemici e li trita.' },
    furia: { n: 'Furia piccante', a: 'bomba', c: '#ff6a1a', cd: 18, boss: 'forno', d: 'Per 6 secondi attacchi molto più veloce.' }, meteora: { n: 'Meteora di mozzarella', a: 'mozzarella', c: '#8fd4f0', cd: 18, boss: 'imperatore', d: 'La più potente: una mozzarella gigante dal cielo.' }
  };
  G.SUPER = { eruzione: ['Eruzione', 'Tre ondate di lava in tutte le direzioni.'], fonduta: ['Fonduta reale', 'Un lago di formaggio rallenta e scotta i nemici.'], foglie: ['Danza delle foglie', 'Foglie taglienti ti girano intorno.'], mareggiata: ['Mareggiata', "Un'onda enorme travolge tutto davanti a te."], bosco: ['Bosco antico', 'Un giardino ti cura e blocca chi entra.'], tempesta: ['Tempesta di ananas', 'Dodici ananas esplosivi dal cielo.'], friggitrice: ['Friggitrice', 'Patatine roventi ovunque per tre secondi.'] };

  /* ---------- boss ---------- */
  G.BOSS = {
    ratto: { n: 'Ratto Mangiacrosta', d: 'Ruba le croste e carica a testa bassa.', hp: 2600, atk: 46, v: 2.5, r: .85, h: 2.5, tema: 'vicolo' }, forchetta: { n: 'Ser Forchettone', d: 'Infilza tutto quello che si muove.', hp: 3600, atk: 58, v: 2.1, r: .8, h: 2.9, tema: 'salone' },
    cipolla: { n: 'Regina Cipolla', d: 'Fa piangere interi eserciti.', hp: 4300, atk: 54, v: 1.7, r: .9, h: 2.6, tema: 'orto' }, golem: { n: 'Golem di Parmigiano', d: 'Ogni pugno fa tremare la terra.', hp: 6600, atk: 82, v: 1.35, r: 1.15, h: 3, tema: 'formaggio' },
    drago: { n: 'Drago Calzone', d: 'Ripieno di lava di pomodoro.', hp: 7200, atk: 84, v: 1.9, r: 1.15, h: 2.9, tema: 'lava' }, polpo: { n: 'Polpo Fritto', d: 'Otto tentacoli croccanti e cattivissimi.', hp: 8200, atk: 86, v: 1.3, r: 1.15, h: 2.8, tema: 'mare' },
    forno: { n: 'Forno Maledetto', d: 'Brucia tutto, anche le pizze buone.', hp: 9600, atk: 94, v: 1.5, r: 1.1, h: 3.2, tema: 'lava' }, imperatore: { n: 'Imperatore Surgelato', d: 'Vuole un mondo di pizze surgelate. Fermalo.', hp: 12500, atk: 108, v: 1.9, r: 1.05, h: 3.3, tema: 'ghiaccio' }
  };
  G.BO = Object.keys(G.BOSS);

  /* ---------- stato ---------- */
  let S = null, V = 0; const ora = () => Date.now(), listen = new Set();
  Object.defineProperty(G, 'S', { get: () => S }); G.ora = ora;
  const nuovo = imp => {
    const t = ora(); let id = 1; const e = (k, x, y, l = 1) => ({ id: id++, k, x, y, l, tb: t });
    return { v: 2, imp, nato: t, visto: t, ris: { f: 1300, p: 1300, m: 600, b: 40, s: 60 }, ed: [e('forno', 10, 10), e('casa', 15, 11), e('dispensa', 11, 15)], nid: 20, alb: {}, tagli: 0, taglio: [], tr: { fante: 6 }, coda: [], codaT: 0, ric: {}, studio: null, liv: 1, xp: 0, inv: [{ id: 1, t: G.IMPERI[imp].arma, r: 0, l: 1 }, { id: 2, t: 'c_cartone', r: 0, l: 1 }], nog: 3, eq: { arma: 1, corazza: 2 }, ab: { scatto: 1, onda: 1 }, sl: ['scatto', 'onda', ''], boss: {}, tro: 0, vill: [], vseme: 1 + rnd(9e5), clan: null, diario: [], mis: 0, cont: {}, font: '', scudo: t + 36e5 * 8, tutto: 0 };
  };
  G.carica = () => { S = Dati.d.rise && Dati.d.rise.imp ? Dati.d.rise : null; if (S) { S.cont = S.cont || {}; S.taglio = S.taglio || []; if ((S.v || 1) < 2) { S.v = 2; S.mis += 2; } } /* v2: due obiettivi nuovi all'inizio, Mulino e Serra */ return S; };
  G.inizia = imp => { Dati.d.rise = S = nuovo(imp); Dati.salva(); };
  G.salva = () => { if (S) { S.visto = ora(); Dati.salva(); } }; G.ascolta = f => { listen.add(f); return () => listen.delete(f); }; const avvisa = (ev, d) => listen.forEach(f => f(ev, d)); G.avvisa = avvisa;
  G.conta = (k, n = 1) => { S.cont[k] = (S.cont[k] || 0) + n; };
  G.tutto = () => Dati.tutto; // codice: tutto gratis e subito, senza salvare

  /* ---------- numeri ---------- */
  G.num = n => { n = Math.round(n); if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/, '').replace('.', lingua() === 'en' ? '.' : ',') + 'M'; if (n >= 1e5) return Math.round(n / 1e3) + 'k'; return n.toLocaleString({ it: 'it-IT', en: 'en-GB', es: 'es-ES' }[lingua()], { useGrouping: n >= 1e4 || lingua() !== 'es' }); };
  G.numC = n => innerWidth < 352 && n >= 1e4 && n < 1e5 ? (Math.floor(n / 100) / 10 + 'k').replace('.', lingua() === 'en' ? '.' : ',') : G.num(n); G.nomeImp = k => T('Impero {n}', { n: T(G.IMPERI[k].n).replace(/^De (?=la |los )/, 'de ') });
  G.tempo = s => { s = Math.max(0, Math.ceil(s)); if (s < 60) return s + ' s'; if (s < 3600) return Math.floor(s / 60) + ' min' + (s < 600 && s % 60 ? ' ' + s % 60 + ' s' : ''); const h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60); return h + ' h' + (m ? ' ' + m + ' min' : ''); };
  const bonus = k => { let v = 0; if (!S) return 0; G.IMPERI[S.imp].bonus.forEach(([x, n]) => { if (x === k) v += n; }); for (const [t, l] of Object.entries(S.ric)) { const q = G.TEC[t]; if (q && (q.k === k || q.k.includes?.(k) && Array.isArray(q.k))) v += q.v * l; } if (S.clan) v += RP.Clan?.bonus(k) || 0; return v; };
  G.bonus = bonus; const di = k => S.ed.filter(e => e.k === k), liv = k => Math.max(0, ...di(k).filter(e => !(e.fine && e.nuovo)).map(e => e.l)); G.di = di; G.liv = liv;
  G.th = () => liv('forno') || 1; G.costruttori = () => 1 + di('casa').filter(e => !(e.fine && e.nuovo)).length; G.occupati = () => S.ed.filter(e => e.fine).length + S.taglio.length;
  const scala = (c, k) => Object.fromEntries(Object.entries(c).map(([r, v]) => [r, Math.round(v * k / 10) * 10]));
  G.costoEd = (k, l) => G.tutto() ? {} : scala(G.ED[k].c, Math.pow(G.ED[k].g, l - 1)); // per arrivare al livello l
  G.tempoEd = (k, l) => G.tutto() ? .6 : TEMPI[Math.min(9, l - 1)] * G.ED[k].t / (1 + bonus('costruisci'));
  G.capacita = () => G.tutto() ? 9e6 : Math.round(((2200 * Math.pow(1.52, G.th() - 1)) + di('dispensa').filter(e => !(e.fine && e.nuovo)).reduce((a, e) => a + 2400 * Math.pow(1.52, e.l - 1), 0)) * (1 + bonus('cap')) / 50) * 50;
  G.ritmo = e => 1500 * Math.pow(1.34, e.l - 1) * (1 + bonus('prod_' + G.ED[e.k].r)); // all'ora
  G.pieno = e => G.ritmo(e) * (5 + e.l * .5);
  G.pronto = e => e.fine ? 0 : Math.min(G.pieno(e), G.ritmo(e) * (ora() - e.tb) / 36e5);
  G.posti = () => Math.round(di('campo').filter(e => !(e.fine && e.nuovo)).reduce((a, e) => a + 14 + 7 * (e.l - 1), 10) * (1 + bonus('campo')));
  G.pesoTr = o => Object.entries(o).reduce((a, [k, n]) => a + (G.TR[k]?.p || 0) * n, 0); G.inCoda = () => S.coda.reduce((a, c) => a + G.TR[c.k].p * c.n, 0);
  G.tempoTr = k => G.tutto() ? .05 : G.TR[k].t / (1 + .12 * (liv('caserma') - 1)) / (1 + bonus('addestra')); G.forzaTr = () => 1 + .1 * (Math.max(1, liv('caserma')) - 1);
  G.costoTec = (k, l) => G.tutto() ? {} : { m: Math.round(140 * Math.pow(1.72, l - 1) / 10) * 10, f: Math.round(90 * Math.pow(1.72, l - 1) / 10) * 10 }; G.tempoTec = l => G.tutto() ? .6 : TRIC[Math.min(9, l - 1)] / (1 + bonus('ricerca'));
  G.gemme = s => G.tutto() ? 0 : Math.max(1, Math.ceil(Math.pow(Math.max(0, s) / 60, .78) * 1.15));

  G.puo = c => Object.entries(c).every(([k, v]) => S.ris[k] >= v || G.tutto()); G.paga = c => { if (!G.puo(c)) return false; if (!G.tutto()) for (const k in c) S.ris[k] -= c[k]; avvisa('ris'); return true; };
  G.dai = (k, n) => { const c = 'fpm'.includes(k) ? G.capacita() : 1e9, p = S.ris[k]; S.ris[k] = Math.max(p, Math.min(c, p + Math.round(n))); avvisa('ris'); return S.ris[k] - p; };

  /* ---------- bosco: 12 x 12 macchie da 2 x 2 caselle ---------- */
  G.ALBERI = ['basilico', 'pomodori', 'broccolo', 'olivo', 'peperone', 'fungo', 'basilico', 'broccolo', 'aglio', 'cipolla', 'ananas', 'parmigiano', 'olivo', 'pomodori'];
  /* radura grande al centro e qualche varco nel bosco (T = albero), così lo spazio si vede subito */
  const RADURA = ['TTT.TTTTT.TT', 'TTTTT.TTTTTT', 'TT.T....TTTT', 'TTT......T.T', 'T.........TT', 'TT..........', '...........T', 'TT........TT', 'T.T......TTT', 'TTTT....T.TT', 'TT.TTTT.TTTT', 'TTTT.TTTT.TT'], centro = (bx, by) => RADURA[by][bx] === '.';
  G.alberiIn = () => { let n = 0; for (let x = 0; x < 12; x++) for (let y = 0; y < 12; y++) if (!centro(x, y)) n++; return n; }; G.alberiRestano = () => { let n = 0; for (let x = 0; x < 12; x++) for (let y = 0; y < 12; y++) if (G.albero(x, y)) n++; return n; };
  G.albero = (bx, by) => bx >= 0 && by >= 0 && bx < 12 && by < 12 && !centro(bx, by) && !S.alb[bx + '_' + by]; G.tipoAlbero = (bx, by) => G.ALBERI[(bx * 7 + by * 13 + bx * by * 5) % G.ALBERI.length];
  G.libera = (x, y) => x >= 0 && y >= 0 && x < G.N && y < G.N && !G.albero(x >> 1, y >> 1);
  G.raggiungibile = (bx, by) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const x = bx + a, y = by + b; return x >= 0 && y >= 0 && x < 12 && y < 12 && !G.albero(x, y); });
  G.costoTaglio = () => G.tutto() ? {} : { f: Math.round((60 + 16 * Math.pow(S.tagli, 1.62)) * (1 - Math.min(.7, bonus('alberi'))) / 5) * 5 }; G.tempoTaglio = () => G.tutto() ? .5 : Math.min(1500, 4 + 1.6 * Math.pow(S.tagli, 1.45)) / (1 + bonus('costruisci'));
  G.taglia = (bx, by) => { if (G.occupati() >= G.costruttori()) return 'occupati'; if (!G.raggiungibile(bx, by)) return 'lontano'; const c = G.costoTaglio(); if (!G.paga(c)) return 'ris'; const t = ora(); S.taglio.push({ bx, by, ini: t, fine: t + G.tempoTaglio() * 1000 }); S.tagli++; G.salva(); return ''; };

  /* ---------- costruire ---------- */
  G.cabe = (k, x, y, io = 0) => { const n = G.ED[k].l; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!G.libera(x + i, y + j)) return false; return !S.ed.some(e => { if (e.id === io) return false; const m = G.ED[e.k].l; return x < e.x + m && x + n > e.x && y < e.y + m && y + n > e.y; }); };
  G.massimo = k => G.ED[k].max[G.th() - 1]; G.sbloccoEd = k => { const n = di(k).length, i = G.ED[k].max.findIndex(v => v > n); return i + 1; };
  G.posa = (k, x, y) => { if (di(k).length >= G.massimo(k)) return 'max'; if (G.occupati() >= G.costruttori()) return 'occupati'; if (!G.cabe(k, x, y)) return 'posto'; const c = G.costoEd(k, G.ED[k].unico ? di(k).length : 1); if (!G.paga(c)) return 'ris'; const t = ora(), e = { id: S.nid++, k, x, y, l: 1, nuovo: 1, ini: t, fine: t + G.tempoEd(k, 1) * 1000, tb: t }; S.ed.push(e); G.salva(); return e; };
  G.miglioraOk = e => e.fine ? 'lavori' : e.l >= G.LIVMAX || G.ED[e.k].unico ? 'max' : e.k !== 'forno' && e.l >= G.th() ? 'forno' : '';
  G.migliora = e => { const m = G.miglioraOk(e); if (m) return m; if (G.occupati() >= G.costruttori()) return 'occupati'; if (!G.paga(G.costoEd(e.k, e.l + 1))) return 'ris'; if (G.ED[e.k].r) G.raccogli(e); const t = ora(); e.ini = t; e.fine = t + G.tempoEd(e.k, e.l + 1) * 1000; G.salva(); return ''; };
  G.raccogli = e => { const q = Math.floor(G.pronto(e)); if (q < 1) return 0; const k = G.ED[e.k].r, d = G.dai(k, q); e.tb = ora() - (q - d) / G.ritmo(e) * 36e5; if (d > 0) G.conta('racc', d); return d; };
  function finisci(e) { delete e.fine; delete e.ini; delete e.aiuti; if (e.nuovo) delete e.nuovo; else e.l++; e.tb = ora(); G.conta('ed'); avvisa('fatto', e); }
  function tagliato(t) { S.alb[t.bx + '_' + t.by] = 1; const k = G.tipoAlbero(t.bx, t.by), r = rng(t.bx * 99 + t.by * 7 + S.nato % 1000), q = 20 + S.tagli * 6; let b = 0; G.dai({ basilico: 'f', broccolo: 'f', olivo: 'f', pomodori: 'p', peperone: 'p', cipolla: 'p' }[k] || 'm', q); if (r() < .34) { b = 1 + Math.floor(r() * 3); S.ris.b += b; } G.conta('alberi'); avvisa('tagliato', { ...t, b, k }); }
  G.accelera = (che, x) => { // finisce subito spendendo basilico d'oro
    const f = che === 'ed' || che === 'taglio' ? x.fine : S.studio.fine, g = G.gemme((f - ora()) / 1000); if (S.ris.b < g) return false; S.ris.b -= g; if (che === 'ed') finisci(x); else if (che === 'taglio') { S.taglio.splice(S.taglio.indexOf(x), 1); tagliato(x); } else studiato(); avvisa('ris'); G.salva(); return true;
  };
  /* ---------- ricerca e truppe ---------- */
  function studiato() { const k = S.studio.k; S.ric[k] = (S.ric[k] || 0) + 1; S.studio = null; G.conta('ric'); avvisa('studiato', k); }
  G.studia = k => { if (S.studio) return 'occupata'; const l = (S.ric[k] || 0) + 1; if (l > G.LIVMAX) return 'max'; if (l > liv('accademia')) return 'accademia'; if (!G.paga(G.costoTec(k, l))) return 'ris'; const t = ora(); S.studio = { k, ini: t, fine: t + G.tempoTec(l) * 1000 }; G.salva(); return ''; };
  G.addestra = (k, n) => { const liberi = G.posti() - G.pesoTr(S.tr) - G.inCoda(); n = Math.min(n, Math.floor(liberi / G.TR[k].p)); if (n < 1) return 'posti'; if (!G.tutto()) for (const r in G.TR[k].c) n = Math.min(n, Math.floor(S.ris[r] / G.TR[k].c[r])); if (n < 1) return 'ris'; G.paga(Object.fromEntries(Object.entries(G.TR[k].c).map(([r, v]) => [r, v * n]))); const u = S.coda[S.coda.length - 1]; if (!S.coda.length) S.codaT = ora(); if (u && u.k === k) u.n += n; else S.coda.push({ k, n }); G.salva(); avvisa('coda'); return n; };
  G.annulla = i => { const c = S.coda[i]; if (!c) return; for (const r in G.TR[c.k].c) G.dai(r, G.TR[c.k].c[r] * c.n); S.coda.splice(i, 1); if (!i) S.codaT = ora(); G.salva(); avvisa('coda'); };
  G.tempoCoda = () => S.coda.reduce((a, c) => a + c.n * G.tempoTr(c.k), 0) - (S.coda.length ? (ora() - S.codaT) / 1000 : 0);

  /* ---------- il tempo passa, anche ad app chiusa ---------- */
  G.aggiorna = () => {
    if (!S) return; const t = ora(); S.ed.forEach(e => { if (e.fine && t >= e.fine) finisci(e); }); for (let i = S.taglio.length; i--;) if (t >= S.taglio[i].fine) tagliato(S.taglio.splice(i, 1)[0]); if (S.studio && t >= S.studio.fine) studiato();
    let n = 0; while (S.coda.length && n++ < 4000) { const c = S.coda[0], d = G.tempoTr(c.k) * 1000; if (t < S.codaT + d) break; S.codaT += d; S.tr[c.k] = (S.tr[c.k] || 0) + 1; G.conta('tr'); if (--c.n <= 0) S.coda.shift(); avvisa('truppa', c.k); } if (!S.coda.length) S.codaT = t; RP.Clan?.passa(t);
  };

  /* ---------- comandante ---------- */
  G.xpPer = l => Math.round(80 * Math.pow(l, 1.55)); G.esperienza = n => { S.xp += Math.round(n); let su = 0; while (S.liv < 60 && S.xp >= G.xpPer(S.liv)) { S.xp -= G.xpPer(S.liv); S.liv++; su++; } return su; };
  G.ogg = id => S.inv.find(o => o.id === id); G.indossati = () => Object.values(S.eq).map(G.ogg).filter(Boolean);
  G.eroe = () => { const s = { atk: 34, hp: 620, dif: 0, vel: 0, ric: 0, crit: .05, cura: 0, sup: 0, spine: 0 }, k = Math.pow(1.058, S.liv - 1); G.indossati().forEach(o => { const q = G.statOgg(o); for (const x in q) s[x] += q[x]; }); const a = G.ogg(S.eq.arma); s.arma = a ? a.t : G.IMPERI[S.imp].arma; s.pref = s.arma === G.IMPERI[S.imp].arma; s.atk *= k * (1 + bonus('eroe_a')) * (s.pref ? 1.15 : 1); s.hp *= k * (1 + bonus('eroe_v')); s.dif = Math.min(.6, s.dif); s.ric = Math.min(.55, s.ric + bonus('ricarica')); s.atk = Math.round(s.atk); s.hp = Math.round(s.hp); return s; };
  G.potenza = () => { const e = G.eroe(); return Math.round(e.atk * 9 * (1 + e.crit) + e.hp * .55 / (1 - e.dif) + Object.values(S.ab).reduce((a, l) => a + l * 14, 0)); };
  G.nuovoOgg = (r, p) => { const L = Object.keys(G.OG).filter(k => !p || G.OG[k].p === p), o = { id: S.nog++, t: pick(L), r, l: 1, nuovo: 1 }; S.inv.push(o); return o; };
  G.costoOgg = o => G.tutto() ? 0 : Math.round(14 * Math.pow(1.38, o.l - 1) * (1 + o.r * .55)); G.maxOgg = () => Math.max(2, liv('fucina') * 2 + 1); G.vendita = o => Math.round((10 + 12 * o.r) * (1 + o.l * .4));
  G.costoAb = l => G.tutto() ? 0 : Math.round(26 * Math.pow(1.52, l - 1));
  G.potBoss = (k, l) => Math.round((560 + G.BO.indexOf(k) * 330) * Math.pow(1.2, l - 1)); G.bossLiv = k => (S.boss[k] || 0) + 1; G.bossAperto = k => { const i = G.BO.indexOf(k); return G.tutto() || !i || (S.boss[G.BO[i - 1]] || 0) >= 1; };

  /* ---------- obiettivi: uno alla volta, per imparare ---------- */
  const fatti = k => di(k).filter(e => !(e.fine && e.nuovo)).length; // conta quando è finito, non quando si comincia
  G.MIS = [
    ['Costruisci un Mulino', () => fatti('mulino'), 1, 6, 'costruisci', 'mulino'], ['Costruisci una Serra', () => fatti('serra'), 1, 6, 'costruisci', 'serra'], ['Costruisci un Caseificio', () => fatti('caseificio'), 1, 8, 'costruisci', 'caseificio'], ['Togli 1 albero', () => S.cont.alberi || 0, 1, 8, 'base'], ['Costruisci la Caserma', () => fatti('caserma'), 1, 10, 'costruisci', 'caserma'], ["Costruisci l'Accampamento", () => fatti('campo'), 1, 10, 'costruisci', 'campo'],
    ['Addestra 8 truppe', () => S.cont.tr || 0, 8, 10, 'truppe'], ["Attacca un'isola", () => S.cont.att || 0, 1, 15, 'mappa'], ['Costruisci il Portale dei boss', () => fatti('portale'), 1, 10, 'costruisci', 'portale'], ['Sconfiggi il Ratto Mangiacrosta', () => S.boss.ratto || 0, 1, 20, 'boss'],
    ['Porta il Gran Forno al livello 2', () => G.th(), 2, 20, 'base'], ["Costruisci l'Accademia", () => fatti('accademia'), 1, 12, 'costruisci', 'accademia'], ['Completa 2 ricerche', () => S.cont.ric || 0, 2, 15, 'ricerca'], ['Entra in un clan', () => S.clan ? 1 : 0, 1, 15, 'clan'], ['Costruisci la Fucina', () => fatti('fucina'), 1, 12, 'costruisci', 'fucina'],
    ['Potenzia un oggetto', () => S.cont.pot || 0, 1, 15, 'eroe'], ['Togli 10 alberi', () => S.cont.alberi || 0, 10, 25, 'base'], ['Vinci 5 attacchi', () => S.cont.vinti || 0, 5, 25, 'mappa'], ['Porta il Gran Forno al livello 3', () => G.th(), 3, 30, 'base'], ['Sconfiggi 3 boss diversi', () => Object.keys(S.boss).length, 3, 35, 'boss'],
    ['Togli 30 alberi', () => S.cont.alberi || 0, 30, 40, 'base'], ['Conquista 10 isole con 3 stelle', () => S.cont.perf || 0, 10, 50, 'mappa'], ['Porta il Gran Forno al livello 5', () => G.th(), 5, 60, 'base'], ['Sconfiggi 6 boss diversi', () => Object.keys(S.boss).length, 6, 70, 'boss'], ["Sconfiggi l'Imperatore Surgelato", () => S.boss.imperatore || 0, 1, 120, 'boss'], ['Togli tutti gli alberi', () => G.alberiIn() - G.alberiRestano(), 75, 200, 'base'], ['Porta il Gran Forno al livello 10', () => G.th(), 10, 300, 'base']
  ];
  G.missione = () => { const m = G.MIS[S.mis]; if (!m) return null; const v = Math.min(m[2], m[1]()); return { t: T(m[0]), v, n: m[2], b: m[3], va: m[4], ok: v >= m[2] }; };
  G.riscuoti = () => { const m = G.missione(); if (!m || !m.ok) return 0; S.ris.b += m.b; S.mis++; avvisa('ris'); G.salva(); return m.b; };
})();
/* codice segreto: regno di prova con tutto il meglio, non viene salvato */
RP.sblocca = () => { if (!RP.carica()) RP.inizia('diavola'); const S = RP.S; S.ris = { f: 9e5, p: 9e5, m: 9e5, b: 9999, s: 99999 }; S.liv = Math.max(S.liv, 30); Object.keys(RP.OG).forEach(t => S.inv.push({ id: S.nog++, t, r: 3, l: 5 })); Object.keys(RP.AB).forEach(k => { S.ab[k] = Math.max(S.ab[k] || 0, 5); }); };
