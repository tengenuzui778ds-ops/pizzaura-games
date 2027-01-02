/* Rise of Pizza - regole: imperi, edifici, truppe, ricerche, equipaggiamento, tempi e salvataggio */
const RP = {};
(() => {
  const G = RP;
  /* ---------- imperi: un gusto, un comandante, due bonus per sempre ---------- */
  G.IMPERI = {
    diavola: { n: 'Diavola', com: 'Generale Vesuvio', c: '#d2301c', d: 'Piccante e senza paura: le sue truppe colpiscono più forte di tutte.', bonus: [['atk', .08], ['addestra', .2]], arma: 'pala', sup: 'eruzione', st: [1.02, 1.12, 1], dote: 'brace' },
    formaggi: { n: 'Quattro formaggi', com: 'Re Gorgo', c: '#e0a62a', d: 'Ricco e goloso: le sue dispense non si svuotano mai.', bonus: [['prod_m', .25], ['cap', .2]], arma: 'sugo', sup: 'fonduta', st: [1.18, 0.9, 0.94], dote: 'scorza' },
    capricciosa: { n: 'Capricciosa', com: 'Lady Carciofa', c: '#6f9c35', d: 'Studia tutto: scopre le ricette prima degli altri.', bonus: [['ricerca', .25], ['dif', .1]], arma: 'rotella', sup: 'foglie', st: [0.9, 1.1, 1.08], dote: 'quinto' },
    napoli: { n: 'Napoli', com: 'Capitan Acciuga', c: '#4f86b8', d: 'Pirata del mare di sugo: torna sempre con più bottino.', bonus: [['bottino', .2], ['vel', .12]], arma: 'forchettone', sup: 'mareggiata', st: [1.06, 1.1, 1.05], dote: 'vento' },
    ortolana: { n: 'Ortolana', com: 'Druida Melanzana', c: '#7a4aa6', d: "Parla con le piante: il bosco si apre quasi da solo.", bonus: [['alberi', .3], ['prod_p', .2]], arma: 'fionda', sup: 'bosco', st: [1.03, 0.95, 1], dote: 'linfa' },
    hawaiana: { n: 'Hawaiana', com: 'Tiki Ananas', c: '#ef8a1c', d: 'O la ami o la odi, ma nessuno resiste quanto lui.', bonus: [['eroe_v', .15], ['ricarica', .15]], arma: 'calzone', sup: 'tempesta', st: [1.03, 1.14, 1], dote: 'botto' },
    americana: { n: 'Würstel e patatine', com: 'Sergente Patatina', c: '#7d8a3a', d: 'Muratori velocissimi e accampamenti sempre pieni.', bonus: [['costruisci', .25], ['campo', .1]], arma: 'macinapepe', sup: 'friggitrice', st: [0.95, 1.08, 1.03], dote: 'ritmo' },
    margherita: { n: 'Margherita', com: 'Regina Margherita', c: '#d23a5a', d: 'La pizza delle regine: rosso per colpire, bianco per proteggere, verde per curare.', bonus: [['vita', .1], ['costruisci', .12]], arma: 'baguette', sup: 'incoronazione', st: [1, .94, 1], dote: 'tricolore' },
    carbonara: { n: 'Carbonara', com: 'Professor Tuorlo', c: '#1f8f86', d: 'Mezzo cuoco e mezzo alchimista: nessuno sa che cosa esce dalle sue pozioni, nemmeno lui.', bonus: [['ricerca', .15], ['prod_f', .2]], arma: 'ricettario', sup: 'frittata', st: [0.94, 1.1, 1.02], dote: 'alchimia' },
    salsiccia: { n: 'Salsiccia e friarielli', com: 'Jarl Salsiccia', c: '#8f4a26', d: 'Un vichingo cotto alla brace: più lo ferisci, più si arrabbia.', bonus: [['atk', .05], ['campo', .1]], arma: 'salsicce', sup: 'valhalla', st: [1.04, .93, .98], dote: 'berserk' },
    boscaiola: { n: 'Boscaiola', com: 'Strega Porcina', c: '#4f56b8', d: 'Comanda i funghi del bosco: dove passa lei, qualcosa spunta e poi esplode.', bonus: [['alberi', .2], ['addestra', .15]], arma: 'lanterna', sup: 'sabba', st: [1, 1.04, 1.02], dote: 'sporette' }
  };
  /* la dote: una regola che vale solo per quel comandante */
  G.DOTI = {
    brace: ['Mani di brace', 'Ogni colpo lascia una scottatura che brucia ancora.'], scorza: ['Scorza dura', 'Sotto metà vita subisce il 25% di danni in meno.'], quinto: ['Quinta foglia', 'Un colpo ogni cinque è sempre critico.'], vento: ['Vento in poppa', 'I suoi colpi vanno più lontano e più veloci.'],
    linfa: ['Linfa vitale', 'Recupera vita da solo, anche mentre combatte.'], botto: ['Botto tropicale', 'Le sue esplosioni sono molto più larghe.'], ritmo: ['Ritmo serrato', 'Più colpi mette a segno di fila, più fanno male.'],
    tricolore: ['Tricolore', 'Ogni cinque secondi cambia: il rosso colpisce più forte, il bianco protegge, il verde cura.'], alchimia: ['Alchimia', 'Ogni abilità che usa ricarica un po\' le altre.'], berserk: ['Furia del nord', 'Meno vita ha, più colpisce forte: fino al 35% in più.'], sporette: ['Spore', 'Ogni dodici colpi spunta un fungo che esplode sotto al nemico.']
  };
  G.BONUS = { atk: 'Attacco delle truppe +{n}%', vita: 'Vita delle truppe +{n}%', addestra: 'Addestramento +{n}% veloce', prod_f: 'Farina +{n}%', prod_p: 'Pomodoro +{n}%', prod_m: 'Mozzarella +{n}%', cap: 'Spazio nelle dispense +{n}%', ricerca: 'Ricerca +{n}% veloce', dif: 'Difese +{n}%', bottino: 'Bottino +{n}%', vel: 'Truppe +{n}% veloci', alberi: 'Alberi -{n}% di costo', eroe_v: 'Vita del comandante +{n}%', eroe_a: 'Attacco del comandante +{n}%', ricarica: 'Abilità +{n}% veloci', costruisci: 'Costruzione +{n}% veloce', campo: 'Posti per le truppe +{n}%' };
  G.testoBonus = ([k, v]) => T(G.BONUS[k], { n: Math.round(v * 100) });

  /* ---------- risorse ---------- */
  G.RIS = { f: ['Farina', 'farina'], p: ['Pomodoro', 'pomodoro'], m: ['Mozzarella', 'bocconcino'], b: ["Basilico d'oro", 'r:q_basilicoro'], s: ['Spezie', 'r:q_spezie'] };
  G.ico = (k, s = 24) => Art.tag(G.RIS[k][1], s);

  /* ---------- edifici: lato in caselle, costo del livello 1, crescita, tempo, quanti se ne possono avere ---------- */
  const mx = (s, t) => (s + ',' + (t || Array(5).fill(s.split(',').pop()).join(','))).split(',').map(Number); // quanti ai livelli 1-10 del Gran Forno, poi 11-15
  G.ED = { // g: quanto cresce il costo a ogni livello; t: quanto dura rispetto agli altri; t1: secondi del primo
    forno: { n: 'Gran Forno', l: 3, c: { f: 700, p: 700 }, g: 2.3, t: 1, max: mx('1,1,1,1,1,1,1,1,1,1'), d: 'Il cuore del regno. Salendo di livello sblocca nuovi edifici.' },
    mulino: { n: 'Mulino', l: 2, c: { p: 120 }, g: 2.12, t: 1, max: mx('2,2,3,3,4,4,5,5,6,6', '6,7,7,8,8'), r: 'f', d: 'Macina farina anche mentre non giochi.' },
    serra: { n: 'Serra', l: 2, c: { f: 120 }, g: 2.12, t: 1, max: mx('2,2,3,3,4,4,5,5,6,6', '6,7,7,8,8'), r: 'p', d: 'Fa crescere pomodori anche mentre non giochi.' },
    caseificio: { n: 'Caseificio', l: 2, c: { f: 150, p: 150 }, g: 2.12, t: 1.1, max: mx('1,2,2,3,3,4,4,5,5,6', '6,6,7,7,8'), r: 'm', d: 'Produce mozzarella anche mentre non giochi.' },
    dispensa: { n: 'Dispensa', l: 2, c: { f: 200, p: 120 }, g: 2.12, t: 1, max: mx('1,1,2,2,3,3,4,4,5,5', '6,6,6,7,7'), d: 'Più spazio per farina, pomodoro e mozzarella.' },
    casa: { n: 'Casa del pizzaiolo', l: 2, c: {}, g: 1, t: 1, max: mx('1,1,2,2,3,3,3,4,4,4'), unico: 1, d: 'Ogni casa dà un costruttore in più.' },
    campo: { n: 'Accampamento', l: 2, c: { f: 200, p: 200 }, g: 2.14, t: 1.1, max: mx('1,2,2,3,3,3,4,4,4,5', '5,6,6,6,7'), d: 'Qui dormono le truppe: più posti, esercito più grande.' },
    caserma: { n: 'Caserma', l: 2, c: { f: 220, p: 220 }, g: 2.16, t: 1.25, max: mx('1,1,1,1,1,1,1,1,1,1'), d: 'Addestra le truppe e ne sblocca di nuove.' },
    fucina: { n: 'Fucina', l: 2, c: { f: 250, m: 200 }, g: 2.18, t: 1.3, max: mx('1,1,1,1,1,1,1,1,1,1'), d: "Potenzia armi, elmi e armature del comandante." },
    portale: { n: 'Portale dei boss', l: 2, c: { f: 600, p: 400, m: 400 }, g: 2.14, t: 1.2, t1: 30, max: mx('1,1,1,1,1,1,1,1,1,1'), d: 'Porta il comandante nelle arene dei boss.' },
    torre: { n: 'Torre delle olive', l: 2, c: { f: 300, m: 140 }, g: 2.12, t: 1.1, t1: 60, max: mx('1,2,2,3,3,4,5,5,6,7', '7,8,8,9,9'), dif: 1, d: 'Lancia olive a chi attacca il regno.' },
    fontana: { n: 'Fontana della fetta', l: 2, c: { m: 1500, f: 1500 }, g: 2.1, t: 1.2, t1: 1800, max: mx('0,1,1,1,1,1,1,1,1,1'), d: "Ogni giorno regala basilico d'oro." },
    accademia: { n: 'Accademia', l: 2, c: { f: 900, p: 900, m: 400 }, g: 2.15, t: 1.3, t1: 600, max: mx('0,1,1,1,1,1,1,1,1,1'), d: 'Studia ricette che migliorano tutto il regno.' },
    circolo: { n: 'Circolo del clan', l: 2, c: { f: 800, p: 800 }, g: 2.12, t: 1.1, t1: 300, max: mx('0,1,1,1,1,1,1,1,1,1'), d: 'Il clan aiuta a costruire, manda rinforzi e combatte i boss con te.' },
    cannone: { n: 'Cannone a calzoni', l: 2, c: { f: 1800, m: 1200 }, g: 2.1, t: 1.2, t1: 1200, max: mx('0,0,1,1,2,2,3,3,4,5', '5,6,6,7,7'), dif: 1, d: 'Spara calzoni che esplodono sulle truppe vicine.' },
    mercato: { n: 'Mercato', l: 2, c: { f: 2500, p: 2500 }, g: 2.1, t: 1.1, t1: 1800, max: mx('0,0,1,1,1,1,1,1,1,1'), d: 'Scambia le risorse che ti avanzano.' },
    lievito: { n: 'Cella di lievitazione', l: 2, c: { f: 1200, p: 600 }, g: 2.1, t: 1, t1: 600, max: mx('0,0,1,1,1,1,1,1,1,1'), dona: [['addestra', .06]], d: "L'impasto riposa al caldo: le truppe si addestrano più in fretta." },
    infermeria: { n: 'Infermeria del fungo', l: 2, c: { p: 3200, m: 1600 }, g: 2.1, t: 1.1, t1: 1800, max: mx('0,0,0,1,1,1,1,1,1,1'), d: 'Dopo ogni attacco rimette in piedi una parte delle truppe cadute.' },
    palestra: { n: 'Palestra di guerra', l: 2, c: { f: 9000, p: 9000 }, g: 2.1, t: 1.2, t1: 3600, max: mx('0,0,0,0,1,1,1,1,1,1'), dona: [['atk', .05], ['vita', .05]], d: 'Le truppe si allenano ogni giorno: più vita e colpi più forti.' },
    granita: { n: 'Torre della granita', l: 2, c: { f: 14e3, m: 9000 }, g: 2.08, t: 1.1, t1: 3600, max: mx('0,0,0,0,0,1,1,1,2,2', '2,3,3,3,4'), dif: 1, d: 'Gela le truppe nemiche, che camminano e colpiscono a metà velocità.' },
    faro: { n: 'Faro dei pirati', l: 2, c: { f: 3e4, p: 3e4, m: 1e4 }, g: 2.1, t: 1.2, t1: 5400, max: mx('0,0,0,0,0,0,1,1,1,1'), dona: [['bottino', .04]], d: 'Guida le navi cariche: ogni isola vinta rende di più.' },
    peperoncino: { n: 'Torre del peperoncino', l: 2, c: { p: 6e4, m: 3e4 }, g: 2.08, t: 1.2, t1: 7200, max: mx('0,0,0,0,0,0,0,1,1,2', '2,3,3,4,4'), dif: 1, d: 'Sputa fuoco da vicino e brucia tutto quello che passa.' },
    sala: { n: "Sala d'armi", l: 2, c: { f: 1e5, p: 1e5, m: 6e4 }, g: 2.08, t: 1.3, t1: 10800, max: mx('0,0,0,0,0,0,0,0,1,1'), dona: [['eroe_v', .03], ['eroe_a', .03]], d: 'Qui il comandante si allena: più vita e più attacco, anche contro i boss.' },
    mortaio: { n: 'Mortaio di mozzarelle', l: 2, c: { f: 2e5, m: 2e5 }, g: 2.05, t: 1.3, t1: 14400, max: mx('0,0,0,0,0,0,0,0,0,1', '1,2,2,3,3'), dif: 1, d: 'Tira lontanissimo e colpisce larghi gruppi, ma non chi è già sotto.' }
  };
  /* tempi per arrivare a ogni livello: 8 secondi, minuti, ore, poi giorni. Il Gran Forno ha i suoi */
  const TEMPI = [8, 300, 1500, 5400, 14400, 36000, 72000, 129600, 216000, 345600, 432000, 518400, 604800, 734400, 864000], TFORNO = [0, 1800, 10800, 28800, 64800, 129600, 216000, 345600, 518400, 777600, 864000, 950400, 1036800, 1123200, 1209600], CASE = [[{}, 0], [{ b: 2 }, 60], [{ b: 5 }, 7200], [{ b: 10 }, 36000], [{ b: 20 }, 129600]];
  G.LIVMAX = 15;
  /* il regno parte da 24 caselle per lato e cresce di due per parte a ogni allargamento: le caselle vecchie non cambiano posto */
  G.cresciuta = k => S?.gr?.[k] || 0; G.margine = () => 2 * G.cresciuta('casa'); G.lato = () => 24 + 2 * G.margine();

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

  for (const t of Object.values(G.TR)) { t.t = Math.round(t.t * 2.2); for (const r in t.c) t.c[r] = Math.round(t.c[r] * 2.2 / 5) * 5; }

  /* ---------- ricerche ---------- */
  G.TEC = {
    lievito: { n: 'Lievito veloce', a: 'impasto', k: 'costruisci', v: .04 }, campi: { n: 'Campi fertili', a: 'basilico', k: ['prod_f', 'prod_p', 'prod_m'], v: .05 }, scaffali: { n: 'Scaffali alti', a: 'cartone', k: 'cap', v: .06 },
    ginnastica: { n: 'Ginnastica in caserma', a: 'martelletto', k: 'addestra', v: .06 }, lame: { n: 'Lame affilate', a: 'rotella', k: 'atk', v: .05 }, croste: { n: 'Croste dure', a: 'fetta', k: 'vita', v: .05 },
    boscaioli: { n: 'Boscaioli esperti', a: 'mattarello', k: 'alberi', v: .03 }, mira: { n: 'Mira perfetta', a: 'oliva', k: 'dif', v: .05 }, tattica: { n: 'Tende a castello', a: 'farina', k: 'campo', v: .03 },
    saccheggio: { n: 'Tasche profonde', a: 'moneta', k: 'bottino', v: .04 }, coraggio: { n: 'Cuore da comandante', a: 'cuore', k: 'eroe_v', v: .04 }, spezie: { n: 'Spezie segrete', a: 'peperoncino', k: 'eroe_a', v: .04 }
  };
  const TRIC = [120, 900, 3600, 10800, 28800, 57600, 100800, 172800, 259200, 388800, 475200, 561600, 648000, 734400, 864000];

  /* ---------- equipaggiamento ---------- */
  G.RARE = [['Comune', '#8fa3ad', 1], ['Raro', '#3d9be0', 1.4], ['Epico', '#a855e0', 1.95], ['Leggendario', '#f2a516', 2.8]];
  G.STAT = { atk: 'Attacco', hp: 'Vita', dif: 'Difesa', vel: 'Velocità', ric: 'Ricarica', crit: 'Critico', cura: 'Recupero', sup: 'Carica super', spine: 'Spine' };
  const PERC = ['dif', 'vel', 'ric', 'crit', 'cura', 'sup', 'spine'];
  G.statOgg = o => { const b = G.OG[o.t], k = G.RARE[o.r][2] * (1 + .11 * (o.l - 1)), s = {}; ['atk', 'hp'].forEach(x => { if (b[x]) s[x] = Math.round(b[x] * k); }); PERC.forEach(x => { if (b[x]) s[x] = b[x] * (.75 + .25 * G.RARE[o.r][2]) * (1 + .05 * (o.l - 1)); }); return s; };
  G.scriviStat = (k, v) => PERC.includes(k) ? '+' + (v * 100 < 2 ? (v * 100).toFixed(1).replace('.0', '').replace('.', lingua() === 'en' ? '.' : ',') : Math.round(v * 100)) + (k === 'cura' ? '%/s' : '%') : '+' + G.num(v);

  /* ---------- abilità: quattro per comandante, nessuna in comune. lv = livello del comandante che la sblocca ---------- */
  G.AB = {
    carica: { imp: 'diavola', lv: 1, n: 'Carica di fuoco', a: 'peperoncino', c: '#ff5a1c', cd: 6, d: 'Scatta avanti e lascia una scia che brucia.' }, brace: { imp: 'diavola', lv: 4, n: 'Cerchio di brace', a: 'pomodoro', c: '#d2301c', cd: 9, d: 'Un anello di brace scotta tutti e li spinge via.' },
    olio: { imp: 'diavola', lv: 10, n: 'Olio piccante', a: 'bomba', c: '#ff8a1c', cd: 18, d: 'Per 6 secondi attacchi a velocità doppia.' }, vulcano: { imp: 'diavola', lv: 18, n: 'Vulcano tascabile', a: 'pomodorino', c: '#a81c0e', cd: 20, d: 'Un vulcano lancia lava sul nemico per 9 secondi.' },
    colata: { imp: 'formaggi', lv: 1, n: 'Colata filante', a: 'mozzarella', c: '#f2c230', cd: 9, d: 'Un lago di formaggio rallenta e scotta chi ci cammina.' }, crosta: { imp: 'formaggi', lv: 4, n: 'Crosta reale', a: 'corona', c: '#c98336', cd: 15, d: 'Una crosta assorbe i prossimi danni.' },
    forma: { imp: 'formaggi', lv: 10, n: 'Forma dal cielo', a: 'bocconcino', c: '#e0a62a', cd: 18, d: 'Una forma gigante piomba sul nemico.' }, tassa: { imp: 'formaggi', lv: 18, n: 'Tassa del re', a: 'moneta', c: '#8a5ab0', cd: 16, d: 'Ruba vita al nemico e la tiene per sé.' },
    petali: { imp: 'capricciosa', lv: 1, n: 'Ventaglio di petali', a: 'basilico', c: '#6f9c35', cd: 6, d: 'Nove petali affilati trapassano tutto.' }, ombra: { imp: 'capricciosa', lv: 4, n: "Passo d'ombra", a: 'olivona', c: '#4a3a6a', cd: 10, d: 'Appare alle spalle del nemico: il colpo dopo è triplo.' },
    spine: { imp: 'capricciosa', lv: 10, n: 'Corazza di spine', a: 'rucola', c: '#3f8f3c', cd: 16, d: 'Per 6 secondi subisce metà danni e li restituisce.' }, marchio: { imp: 'capricciosa', lv: 18, n: 'Marchio della Lady', a: 'rotella', c: '#c0397a', cd: 18, d: 'Il nemico segnato subisce il 40% di danni in più per 8 secondi.' },
    ancora: { imp: 'napoli', lv: 1, n: "Lancio dell'ancora", a: 'r:q_forchettone', c: '#4f86b8', cd: 7, d: "Un'ancora pesante va, colpisce e torna indietro." }, onda: { imp: 'napoli', lv: 4, n: 'Onda di sugo', a: 'pomodoro', c: '#e03a22', cd: 9, d: "Un'onda spinge via i nemici e cancella i loro colpi." },
    ciurma: { imp: 'napoli', lv: 10, n: 'Ciurma di acciughe', a: 'r:f_napoli', c: '#2f93a6', cd: 15, d: 'Sei acciughe inseguono il nemico e mordono.' }, bordata: { imp: 'napoli', lv: 18, n: 'Bordata', a: 'oliva', c: '#35506a', cd: 18, d: 'Dieci palle di cannone in fila verso il nemico.' },
    radici: { imp: 'ortolana', lv: 1, n: 'Radici', a: 'cipolla', c: '#7a4aa6', cd: 9, d: 'Radici che bloccano quasi del tutto chi ci passa.' }, sorso: { imp: 'ortolana', lv: 4, n: 'Sorso di basilico', a: 'basilico', c: '#3f9f3c', cd: 16, d: 'Recupera subito una parte della vita.' },
    semi: { imp: 'ortolana', lv: 10, n: 'Semi vivi', a: 'peperone', c: '#5fa83a', cd: 17, d: 'Tre piantine sparano semi per 8 secondi.' }, vortice: { imp: 'ortolana', lv: 18, n: 'Vortice di foglie', a: 'rucola', c: '#9ccf5a', cd: 16, d: 'Risucchia i nemici e li trita.' },
    rimbalzo: { imp: 'hawaiana', lv: 1, n: 'Ananas rimbalzante', a: 'ananas', c: '#ef8a1c', cd: 7, d: 'Rimbalza quattro volte ed esplode a ogni salto.' }, surf: { imp: 'hawaiana', lv: 4, n: 'Surf sul sugo', a: 'pomodoro', c: '#35a8c8', cd: 8, d: 'Una scivolata lunghissima in cui niente lo colpisce.' },
    totem: { imp: 'hawaiana', lv: 10, n: 'Totem tiki', a: 'r:f_hawaiana', c: '#c0662a', cd: 20, d: 'Vicino al totem recupera vita e attacca più veloce.' }, cocchi: { imp: 'hawaiana', lv: 18, n: 'Pioggia di cocchi', a: 'fungo', c: '#8a5a2a', cd: 16, d: 'Quattordici cocchi cadono intorno al nemico.' },
    granata: { imp: 'americana', lv: 1, n: 'Granata ketchup', a: 'bomba', c: '#c1260f', cd: 7, d: 'Una grande esplosione e una pozza che scotta.' }, torretta: { imp: 'americana', lv: 4, n: 'Torretta würstel', a: 'wurstel', c: '#b5651d', cd: 16, d: 'Spara da sola per 9 secondi.' },
    raffica: { imp: 'americana', lv: 10, n: 'Raffica totale', a: 'patatina', c: '#e0a62a', cd: 17, d: 'Trenta patatine a ventaglio in tre secondi, anche mentre corre.' }, trincea: { imp: 'americana', lv: 18, n: 'Trincea di pane', a: 'fetta', c: '#9a6a2a', cd: 18, d: 'Un muro di casse e una protezione per ripararsi.' },
    pomodori: { imp: 'margherita', lv: 1, n: 'Pomodori reali', a: 'pomodoro', c: '#e3311a', cd: 7, d: 'Tre pomodori a ventaglio, ognuno lascia una pozza che rallenta.' }, scudom: { imp: 'margherita', lv: 4, n: 'Abbraccio di mozzarella', a: 'mozzarella', c: '#e0a62a', cd: 15, d: 'Uno scudo bianco per lei e per i compagni vicini.' },
    guardia: { imp: 'margherita', lv: 10, n: 'Guardia reale', a: 'corona', c: '#c08a1c', cd: 18, d: 'Tre guardie pomodoro sparano per 9 secondi.' }, bandiera: { imp: 'margherita', lv: 18, n: 'Bandiera tricolore', a: 'basilico', c: '#2f9a44', cd: 19, d: 'Intorno alla bandiera lei si cura e i nemici si fanno male.' },
    pozione: { imp: 'carbonara', lv: 1, n: 'Pozione instabile', a: 'bomba', c: '#1f8f86', cd: 7, d: 'Fuoco, gelo o acido: l\'effetto è una sorpresa.' }, uova: { imp: 'carbonara', lv: 4, n: 'Uova a orologeria', a: 'uovo', c: '#e0a62a', cd: 9, d: 'Cinque uova circondano il nemico e poi scoppiano.' },
    pepe: { imp: 'carbonara', lv: 10, n: 'Nuvola di pepe', a: 'r:q_macinapepe', c: '#6a5a4a', cd: 17, d: 'Il nemico starnutisce: quasi fermo, e subisce il 40% in più per 4 secondi.' }, elisir: { imp: 'carbonara', lv: 18, n: "Elisir d'oro", a: 'moneta', c: '#c9930f', cd: 18, d: 'Per 7 secondi un colpo su tre in più è critico.' },
    asce: { imp: 'salsiccia', lv: 1, n: 'Asce gemelle', a: 'r:q_mezzaluna', c: '#5a7a94', cd: 6, d: 'Due asce vanno, tagliano e tornano indietro.' }, urlo: { imp: 'salsiccia', lv: 4, n: 'Urlo di guerra', a: 'peperoncino', c: '#d2561c', cd: 12, d: 'Spinge via tutti, poi attacca più veloce per qualche secondo.' },
    friarielli: { imp: 'salsiccia', lv: 10, n: 'Scorta di friarielli', a: 'rucola', c: '#3f8f3c', cd: 17, d: 'Si cura subito e continua a curarsi per 5 secondi.' }, valanga: { imp: 'salsiccia', lv: 18, n: 'Valanga di salsicce', a: 'salsiccia', c: '#8f4a26', cd: 15, d: 'Tre file di salsicce giganti rotolano e travolgono tutto.' },
    spore: { imp: 'boscaiola', lv: 1, n: 'Nuvola di spore', a: 'fungo', c: '#7a5ac0', cd: 8, d: 'Una nube che avvelena e rallenta per 6 secondi.' }, cerchio: { imp: 'boscaiola', lv: 4, n: 'Cerchio delle streghe', a: 'r:d_funghetti', c: '#4f56b8', cd: 10, d: 'Nove funghi spuntano intorno al nemico ed esplodono.' },
    tana: { imp: 'boscaiola', lv: 10, n: 'Tana del bosco', a: 'cappello', c: '#6a4a2a', cd: 14, d: 'Sparisce sottoterra, rispunta lontano e lascia funghi esplosivi.' }, luna: { imp: 'boscaiola', lv: 18, n: 'Luna dei porcini', a: 'r:o_luna', c: '#5a78c8', cd: 18, d: 'Un raggio di luna segue il nemico per 3 secondi.' }
  };
  G.abili = imp => Object.keys(G.AB).filter(k => G.AB[k].imp === (imp || S.imp));
  G.SUPER = { eruzione: ['Eruzione', 'Tre ondate di lava in tutte le direzioni.'], fonduta: ['Fonduta reale', 'Un lago di formaggio rallenta e scotta i nemici.'], foglie: ['Danza delle foglie', 'Foglie taglienti ti girano intorno.'], mareggiata: ['Mareggiata', "Un'onda enorme travolge tutto davanti a te."], bosco: ['Bosco antico', 'Un giardino ti cura e blocca chi entra.'], tempesta: ['Tempesta di ananas', 'Dodici ananas esplosivi dal cielo.'], friggitrice: ['Friggitrice', 'Patatine roventi ovunque per tre secondi.'], incoronazione: ['Incoronazione', 'Tre onde: la rossa brucia, la bianca rallenta, la verde cura.'], frittata: ['Frittata cosmica', 'Un uovo gigante cade dal cielo sul nemico.'], valhalla: ['Valhalla', 'Per 7 secondi non può cadere e i fulmini lo aiutano.'], sabba: ['Sabba dei funghi', 'Dodici funghi giganti esplodono sotto ai nemici.'] };

  /* ---------- boss: vita e attacco nascono dalla sfida, qui c'è il carattere (hp e atk sono pesi) ---------- */
  G.BOSS = {
    ratto: { n: 'Ratto Mangiacrosta', d: 'Ruba le croste e carica a testa bassa.', hp: 1, atk: 1, v: 2.6, r: .85, h: 2.5, tema: 'vicolo' }, moscone: { n: 'Moscone Bisunto', d: 'Atterra su ogni pizza lasciata sola.', hp: .92, atk: .92, v: 2.9, r: .8, h: 2.7, tema: 'vicolo' },
    forchetta: { n: 'Ser Forchettone', d: 'Infilza tutto quello che si muove.', hp: .95, atk: 1.08, v: 2.25, r: .8, h: 2.9, tema: 'salone' }, tartufo: { n: 'Barone Tartufo', d: 'Nobile, ricchissimo, e vive sottoterra.', hp: 1, atk: 1.05, v: 2, r: .85, h: 2.9, tema: 'bosco' },
    cipolla: { n: 'Regina Cipolla', d: 'Fa piangere interi eserciti.', hp: 1, atk: .98, v: 1.9, r: .9, h: 2.6, tema: 'orto' }, bufala: { n: 'Bufala Furiosa', d: 'Tira mozzarelle e travolge i muri.', hp: 1.08, atk: 1.1, v: 2.3, r: 1.05, h: 3, tema: 'prato' },
    golem: { n: 'Golem di Parmigiano', d: 'Ogni pugno fa tremare la terra.', hp: 1.28, atk: 1.15, v: 1.5, r: 1.15, h: 3, tema: 'formaggio' }, fantasma: { n: 'Pizzaiolo Fantasma', d: 'Inforna ancora, ogni notte, da cent\'anni.', hp: .92, atk: 1, v: 2.2, r: .85, h: 3, tema: 'notte' },
    drago: { n: 'Drago Calzone', d: 'Ripieno di lava di pomodoro.', hp: 1.12, atk: .92, v: 2.1, r: 1.15, h: 2.9, tema: 'lava' }, granchio: { n: 'Granchio Pentolone', d: 'Chi lo ha messo in pentola non è più tornato.', hp: 1.22, atk: 1.08, v: 2.2, r: 1.15, h: 2.7, tema: 'spiaggia' },
    polpo: { n: 'Polpo Fritto', d: 'Otto tentacoli croccanti e cattivissimi.', hp: 1.15, atk: 1.1, v: 1.5, r: 1.15, h: 2.8, tema: 'mare' }, gorgone: { n: 'Gorgone di Spaghetti', d: 'Non guardarla negli occhi. E nemmeno nelle polpette.', hp: 1.1, atk: 1, v: 1.9, r: .9, h: 3.1, tema: 'salone' },
    aglio: { n: 'Conte Aglio', d: 'Un vampiro che puzza di aglio: il colmo.', hp: 1.05, atk: .95, v: 2.4, r: .8, h: 3.1, tema: 'cripta' }, forno: { n: 'Forno Maledetto', d: 'Brucia tutto, anche le pizze buone.', hp: 1.2, atk: 1.06, v: 1.7, r: 1.1, h: 3.2, tema: 'lava' },
    wasabi: { n: 'Maestro Wasabi', d: 'Silenzioso, velocissimo, piccantissimo.', hp: 1, atk: .97, v: 2.8, r: .8, h: 2.9, tema: 'dojo' }, microonde: { n: 'Microonde X-9', d: 'Scalda la pizza in due minuti. E la rovina.', hp: 1.25, atk: 1.08, v: 1.7, r: 1.1, h: 3.1, tema: 'officina' },
    faraone: { n: 'Faraone Pagnotta', d: 'Lievita da quattromila anni.', hp: 1.2, atk: 1.12, v: 1.8, r: .95, h: 3.2, tema: 'deserto' }, fenice: { n: 'Fenice Arrosto', d: 'Ogni volta che la cuoci, rinasce.', hp: 1.15, atk: 1.04, v: 2.4, r: 1.05, h: 3.2, tema: 'lava' },
    imperatore: { n: 'Imperatore Surgelato', d: 'Vuole un mondo di pizze surgelate. Fermalo.', hp: 1.35, atk: 1.02, v: 2.1, r: 1.05, h: 3.3, tema: 'ghiaccio' }, divoratore: { n: 'Il Divoratore', d: 'Ha già mangiato tre pianeti. Ora vuole la pizza.', hp: 1.45, atk: 1.08, v: 1.9, r: 1.25, h: 3.5, tema: 'cosmo' }
  };
  G.BO = Object.keys(G.BOSS);
  /* quattro difficoltà: la successiva si apre solo battendo la precedente */
  G.DIF = [['Normale', '#4f9f3a', 'Difficile già così: arriva preparato.'], ['Difficile', '#3d86c6', 'Colpi più veloci e aiutanti che tornano.'], ['Estremo', '#a855e0', 'Due attacchi insieme e quasi nessuna pausa.'], ['Incubo', '#c1260f', 'Sempre infuriato, e il cielo ti cade addosso.']];
  G.potDa = e => e.atk * 9 * (1 + (e.crit ?? .07)) + e.hp * .55 / (1 - e.dif);
  /* potenza consigliata di ogni sfida: da qui nascono vita e attacco del boss, così a parità di potenza è sempre una lotta vera */
  /* primo e ultimo boss di ogni difficoltà: in mezzo si sale sempre della stessa parte */
  const SFIDE = [[1700, 48e3], [3200, 95e3], [7500, 175e3], [21e3, 29e4]], tondaP = v => { const q = Math.pow(10, Math.floor(Math.log10(v)) - 1); return Math.round(v / q) * q; };
  G.sfida = (k, d) => { const b = G.BOSS[k], u = G.BO.indexOf(k) / (G.BO.length - 1), [a, z] = SFIDE[d], pot = tondaP(a * Math.pow(z / a, u)); return { pot, g: u * 7, cons: Math.round(pot * [1, 1.05, 1.25, 1.9][d] / 50) * 50, hp: pot * .058 * 125 * b.hp * (1 + .08 * d) * (1 - .04 * u * 7), atk: pot * .72 * .115 * b.atk * [1, 1, .86, .68][d] * (1 - (d > 1 ? .054 : .046) * u * 7) }; }; // gli ultimi hanno colpi più difficili da schivare: un po' meno vita e danni

  /* ---------- stato ---------- */
  let S = null, V = 0; const ora = () => Date.now(), listen = new Set();
  Object.defineProperty(G, 'S', { get: () => S }); G.ora = ora;
  const nuovo = imp => {
    const t = ora(); let id = 1; const e = (k, x, y, l = 1) => ({ id: id++, k, x, y, l, tb: t });
    return { v: 3, imp, nato: t, visto: t, ris: { f: 1300, p: 1300, m: 700, b: 10, s: 20 }, ed: [e('forno', 10, 10), e('casa', 15, 11), e('dispensa', 11, 15)], nid: 20, alb: {}, tagli: 0, taglio: [], tr: { fante: 6 }, coda: [], codaT: 0, ric: {}, studio: null, liv: 1, xp: 0, inv: [{ id: 1, t: G.IMPERI[imp].arma, r: 0, l: 1 }, { id: 2, t: 'c_cartone', r: 0, l: 1 }], nog: 3, eq: { arma: 1, corazza: 2 }, ab: { [G.abili(imp)[0]]: 1 }, sl: [G.abili(imp)[0], '', ''], boss: {}, tro: 0, mare: {}, terre: {}, gr: {}, vi: {}, dec: [], str: {}, mag: {}, lez: { forno: 1, casa: 1, dispensa: 1 }, vseme: 1 + rnd(9e5), clan: null, diario: [], cor: 1, galla: [], gallaMie: [], gallaD: 1, mis: 0, mv: 2, cont: {}, font: '', scudo: t + 36e5 * 8, tutto: 0 };
  };
  /* regni delle versioni prima: abilità nuove, difficoltà dei boss, basilico d'oro raro, mare infinito */
  function migra() {
    if ((S.v || 1) >= 3) { S.mare = S.mare || {}; S.terre = S.terre || {}; return; } S.v = 3; S.nov = 1; S.mare = {}; S.terre = {}; delete S.vill; S.ris.b = Math.min(10, S.ris.b); const L = Object.values(S.ab || {}).sort((a, b) => b - a), A = G.abili(S.imp); S.ab = {}; A.forEach((k, i) => { if (S.liv >= G.AB[k].lv) S.ab[k] = clamp(L[i] || 1, 1, 10); }); S.sl = [0, 1, 2].map(i => S.ab[A[i]] ? A[i] : '');
    for (const k in S.boss) S.boss[k] = S.boss[k] >= 5 ? 2 : S.boss[k] ? 1 : 0; S.mis = G.MIS.findIndex(m => m[1]() < m[2]); if (S.mis < 0) S.mis = G.MIS.length;
  }
  G.impara = () => { const n = []; G.abili().forEach(k => { if (!S.ab[k] && S.liv >= G.AB[k].lv) { S.ab[k] = 1; n.push(k); const i = S.sl.findIndex(x => !x); if (i >= 0) S.sl[i] = k; } }); return n; };
  G.carica = () => { mio = null; S = Dati.d.rise && Dati.d.rise.imp ? Dati.d.rise : null; if (S) { S.cont = S.cont || {}; S.taglio = S.taglio || []; S.dec = S.dec || []; S.str = S.str || {}; S.mag = S.mag || {}; S.gr = S.gr || {}; S.vi = S.vi || {}; migra(); if (!S.mv) { let n = S.mis, i = 0; while (i < G.MIS.length && n > 0) { if (!G.MIS[i][6]) n--; i++; } S.mis = i; S.mv = 2; } G.oggVecchi(S); G.gallaVecchi(S); G.lezVecchie(S); if (S.comN) { G.cambiaIn(S, S.comN); delete S.comN; } sgombra(); } return S; };
  G.inizia = imp => { Dati.d.rise = S = nuovo(imp); const r = Dati.d.doni; if (r) { for (const k in r) S.ris[k] = (S.ris[k] || 0) + r[k]; delete Dati.d.doni; } if (Dati.d.doniO) { Dati.d.doniO.forEach(o => { if (G.OG[o.t]) S.inv.push({ id: S.nog++, t: o.t, r: o.r, l: o.l, nuovo: 1 }); }); delete Dati.d.doniO; } Dati.salva(); };
  /* un altro comandante con lo stesso regno: lo può fare solo chi gestisce il gioco, per sé o per qualcun altro */
  G.cambiaCom = k => { if (!G.cambiaIn(S, k)) return 'uguale'; G.salva(); avvisa('ris'); return ''; };
  G.cambiaIn = (S, k) => { if (!S || !G.IMPERI[k] || k === S.imp) return false; const A = G.abili(S.imp), B = G.abili(k), ab = {}; A.forEach((x, i) => { if (S.ab[x] && B[i]) ab[B[i]] = S.ab[x]; }); S.sl = S.sl.map(x => B[A.indexOf(x)] || ''); S.ab = ab; S.imp = k; const w = G.IMPERI[k].arma; if (!S.inv.some(o => o.t === w)) { const su = S.inv.find(o => o.id === S.eq.arma); S.inv.push({ id: S.nog++, t: w, r: su?.r || 0, l: 1, nuovo: 1 }); } return true; };
  /* in visita da un amico si guarda il suo regno senza toccare il proprio */
  let mio = null; G.visita = s => { if (!mio) mio = S; S = s; }; G.finevisita = () => { if (mio) { S = mio; mio = null; } }; Object.defineProperty(G, 'ospite', { get: () => !!mio });
  G.salva = () => { if (S && !mio) { S.visto = ora(); Dati.salva(); } }; G.ascolta = f => { listen.add(f); return () => listen.delete(f); }; const avvisa = (ev, d) => listen.forEach(f => f(ev, d)); G.avvisa = avvisa;
  G.conta = (k, n = 1) => { S.cont[k] = (S.cont[k] || 0) + n; };
  G.tutto = () => Dati.tutto; // codice: tutto gratis e subito, senza salvare

  /* ---------- numeri ---------- */
  G.num = n => { n = Math.round(n); if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/, '').replace('.', lingua() === 'en' ? '.' : ',') + 'M'; if (n >= 1e5) return Math.round(n / 1e3) + 'k'; return n.toLocaleString({ it: 'it-IT', en: 'en-GB', es: 'es-ES' }[lingua()], { useGrouping: n >= 1e4 || lingua() !== 'es' }); };
  G.numC = n => Schermo.W < 352 && n >= 1e4 && n < 1e5 ? (Math.floor(n / 100) / 10 + 'k').replace('.', lingua() === 'en' ? '.' : ',') : G.num(n); G.nomeImp = k => T('Impero {n}', { n: T(G.IMPERI[k].n).replace(/^De (?=la |los )/, 'de ') });
  G.tempo = s => { s = Math.max(0, Math.ceil(s)); if (s < 60) return s + ' s'; if (s < 3600) return Math.floor(s / 60) + ' min' + (s < 600 && s % 60 ? ' ' + s % 60 + ' s' : ''); if (s >= 86400) { const g = Math.floor(s / 86400), h = Math.round(s % 86400 / 3600); return g + (lingua() === 'it' ? ' g' : ' d') + (h ? ' ' + h + ' h' : ''); } const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h + ' h' + (m ? ' ' + m + ' min' : ''); };
  const bonus = k => { let v = 0; if (!S) return 0; G.IMPERI[S.imp].bonus.forEach(([x, n]) => { if (x === k) v += n; }); for (const [t, l] of Object.entries(S.ric)) { const q = G.TEC[t]; if (q && (q.k === k || q.k.includes?.(k) && Array.isArray(q.k))) v += q.v * l; } if (S.clan) v += RP.Clan?.bonus(k) || 0; for (const t in S.terre || {}) G.TERRE[t].bonus.forEach(([x, n]) => { if (x === k) v += n * (1 + .5 * G.cresciuta(t)); }); S.ed.forEach(e => { const q = G.ED[e.k]?.dona; if (q && !(e.fine && e.nuovo)) q.forEach(([x, n]) => { if (x === k) v += n * e.l; }); }); return v; };
  G.bonus = bonus; const di = k => S.ed.filter(e => e.k === k), liv = k => Math.max(0, ...di(k).filter(e => !(e.fine && e.nuovo)).map(e => e.l)); G.di = di; G.liv = liv;
  G.th = () => liv('forno') || 1; G.costruttori = () => 1 + di('casa').filter(e => !(e.fine && e.nuovo)).length; G.occupati = () => S.ed.filter(e => e.fine).length + S.taglio.length;
  const scala = (c, k) => Object.fromEntries(Object.entries(c).map(([r, v]) => [r, Math.round(v * k / 10) * 10]));
  const tondo = v => { const q = Math.pow(10, Math.max(1, Math.floor(Math.log10(v || 1)) - 1)); return Math.round(v / q) * q; }, per = (c, k) => Object.fromEntries(Object.entries(c).map(([r, v]) => [r, tondo(v * k)]));
  const oltre = l => Math.pow(1.62, Math.max(0, l - 10)); // sopra il livello 10 i costi salgono più piano
  G.costoEd = (k, l) => { if (G.tutto()) return {}; if (k === 'forno') { const v = 3200 * Math.pow(2.3, Math.min(10, l) - 2) * oltre(l); return per({ f: v, p: v, ...(l > 3 ? { m: v * .5 } : {}) }, 1); } return per(G.ED[k].c, l < 2 ? 1 : 2.5 * Math.pow(G.ED[k].g, Math.min(10, l) - 1) * oltre(l)); }; // per arrivare al livello l
  G.tempoEd = (k, l) => G.tutto() ? .6 : (k === 'forno' ? TFORNO[Math.min(14, l - 1)] : TEMPI[Math.min(14, l - 1)] * G.ED[k].t) / (1 + bonus('costruisci'));
  /* il primo di ogni tipo è svelto, i successivi costano e durano di più */
  G.costoNuovo = k => { if (G.tutto()) return {}; const n = di(k).length; return G.ED[k].unico === 1 ? CASE[Math.min(4, n)][0] : per(G.ED[k].c, 1 + n * n * 2.2); };
  G.tempoNuovo = k => { if (G.tutto()) return .6; const n = di(k).length; return (G.ED[k].unico === 1 ? CASE[Math.min(4, n)][1] : n ? 240 * n * n * G.ED[k].t : G.ED[k].t1 || 8) / (1 + bonus('costruisci')); };
  G.capacita = () => G.tutto() ? 9e6 : Math.round(((2400 * Math.pow(2.2, G.th() - 1)) + di('dispensa').filter(e => !(e.fine && e.nuovo)).reduce((a, e) => a + 2200 * Math.pow(1.96, e.l - 1), 0)) * (1 + bonus('cap')) / 50) * 50;
  G.ritmo = e => 520 * Math.pow(1.56, e.l - 1) * (1 + bonus('prod_' + G.ED[e.k].r)); // all'ora
  G.pieno = e => G.ritmo(e) * (7 + e.l * .5);
  G.pronto = e => e.fine ? 0 : Math.min(G.pieno(e), G.ritmo(e) * (ora() - e.tb) / 36e5);
  G.posti = () => Math.round(di('campo').filter(e => !(e.fine && e.nuovo)).reduce((a, e) => a + 14 + 7 * (e.l - 1), 10) * (1 + bonus('campo')));
  G.pesoTr = o => Object.entries(o).reduce((a, [k, n]) => a + (G.TR[k]?.p || 0) * n, 0); G.inCoda = () => S.coda.reduce((a, c) => a + G.TR[c.k].p * c.n, 0);
  G.tempoTr = k => G.tutto() ? .05 : G.TR[k].t * ((S.cont.tr || 0) < 8 ? .4 : 1) / (1 + .12 * (liv('caserma') - 1)) / (1 + bonus('addestra')); G.forzaTr = () => 1 + .1 * (Math.max(1, liv('caserma')) - 1);
  G.costoTec = (k, l) => G.tutto() ? {} : per({ m: 420, f: 300 }, Math.pow(2.2, Math.min(10, l) - 1) * oltre(l)); G.tempoTec = l => G.tutto() ? .6 : TRIC[Math.min(14, l - 1)] / (1 + bonus('ricerca'));
  G.gemme = s => G.tutto() ? 0 : Math.max(1, Math.ceil(Math.pow(Math.max(0, s) / 1200, .88))); // venti minuti costano 1, un giorno intero 43

  G.puo = c => Object.entries(c).every(([k, v]) => S.ris[k] >= v || G.tutto()); G.paga = c => { if (!G.puo(c)) return false; if (!G.tutto()) for (const k in c) S.ris[k] -= c[k]; avvisa('ris'); return true; };
  G.dai = (k, n) => { const c = 'fpm'.includes(k) ? G.capacita() : 1e9, p = S.ris[k]; S.ris[k] = Math.max(p, Math.min(c, p + Math.round(n))); avvisa('ris'); return S.ris[k] - p; };

  /* ---------- bosco: 12 x 12 macchie da 2 x 2 caselle ---------- */
  G.ALBERI = ['basilico', 'pomodori', 'broccolo', 'olivo', 'peperone', 'fungo', 'basilico', 'broccolo', 'aglio', 'cipolla', 'ananas', 'parmigiano', 'olivo', 'pomodori'];
  /* radura grande al centro e qualche varco nel bosco (T = albero), così lo spazio si vede subito */
  const RADURA = ['TTT.TTTTT.TT', 'TTTTT.TTTTTT', 'TT.T....TTTT', 'TTT......T.T', 'T.........TT', 'TT..........', '...........T', 'TT........TT', 'T.T......TTT', 'TTTT....T.TT', 'TT.TTTT.TTTT', 'TTTT.TTTT.TT'], centro = (bx, by) => RADURA[by][bx] === '.';
  G.alberiIn = () => { let n = 0; for (let x = 0; x < 12; x++) for (let y = 0; y < 12; y++) if (!centro(x, y)) n++; return n; }; G.alberiRestano = () => { let n = 0; for (let x = 0; x < 12; x++) for (let y = 0; y < 12; y++) if (G.albero(x, y)) n++; return n; };
  G.albero = (bx, by) => bx >= 0 && by >= 0 && bx < 12 && by < 12 && !centro(bx, by) && !S.alb[bx + '_' + by]; G.tipoAlbero = (bx, by) => G.ALBERI[(bx * 7 + by * 13 + bx * by * 5) % G.ALBERI.length];
  G.libera = (x, y) => (x >= -G.margine() && y >= -G.margine() && x < 24 + G.margine() && y < 24 + G.margine() && !G.albero(x >> 1, y >> 1)) || (!!S.terre && !!S.terre[G.terraIn(x, y)]);
  G.raggiungibile = (bx, by) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const x = bx + a, y = by + b; return x >= 0 && y >= 0 && x < 12 && y < 12 && !G.albero(x, y); });
  G.costoTaglio = () => G.tutto() ? {} : per({ f: 80 + 60 * Math.pow(S.tagli, 2.05) }, 1 - Math.min(.7, bonus('alberi'))); G.tempoTaglio = () => G.tutto() ? .5 : Math.min(43200, 5 + 14 * Math.pow(S.tagli, 1.9)) / (1 + bonus('costruisci'));
  G.taglia = (bx, by) => { if (G.occupati() >= G.costruttori()) return 'occupati'; if (!G.raggiungibile(bx, by)) return 'lontano'; const c = G.costoTaglio(); if (!G.paga(c)) return 'ris'; const t = ora(); S.taglio.push({ bx, by, ini: t, fine: t + G.tempoTaglio() * 1000 }); S.tagli++; G.salva(); return ''; };

  /* ---------- terre oltre il mare: si comprano, emergono dal sugo e un ponte le unisce al regno ---------- */
  G.TERRE = {
    grano: { n: 'Isola del Grano', x: 30, y: 6, l: 12, th: 2, c: { f: 9e3, p: 9e3, m: 5e3 }, bonus: [['prod_f', .25]], piu: { mulino: 1, dispensa: 1 }, e: 'mulino', d: 'Campi dorati: la farina cresce più in fretta.' },
    orto: { n: 'Isola dei Pomodori', x: 6, y: 30, l: 12, th: 4, c: { f: 6e4, p: 6e4, m: 35e3 }, bonus: [['prod_p', .25]], piu: { serra: 1, campo: 1 }, e: 'serra', d: 'Terra rossa, pomodori enormi.' },
    latte: { n: 'Isola del Latte', x: -18, y: 6, l: 12, th: 6, c: { f: 4e5, p: 4e5, m: 2e5 }, bonus: [['prod_m', .25], ['cap', .1]], piu: { caseificio: 1, torre: 1, dispensa: 1 }, e: 'caseificio', d: 'Pascoli morbidi e mozzarella ovunque.' },
    vulcano: { n: 'Isola del Vulcano', x: 6, y: -18, l: 12, th: 8, c: { f: 22e5, p: 22e5, m: 12e5 }, bonus: [['atk', .1], ['eroe_a', .1]], piu: { campo: 1, cannone: 1, torre: 1 }, e: 'fucina', d: 'Il fuoco che tempra truppe e comandante.' }
  };
  /* il posto delle terre dipende da quanto sono cresciute: il lato verso casa resta dov'è, e quando si allarga il regno si spostano un po' più in là */
  const VERSO = { grano: [1, 0], orto: [0, 1], latte: [-1, 0], vulcano: [0, -1] }, PASSO = 3;
  for (const k in G.TERRE) { const q = G.TERRE[k], [a, b] = VERSO[k], lungo = v => { const d = PASSO * G.cresciuta('casa'); return v > 0 ? 30 + d : -6 - d - q.l; }, traverso = () => 6 - 2 * G.cresciuta(k); Object.defineProperties(q, { l: { get: () => 12 + 4 * G.cresciuta(k) }, x: { get: () => a ? lungo(a) : traverso() }, y: { get: () => b ? lungo(b) : traverso() } }); }
  /* allargare: prima servono tutte le terre, poi il regno; le altre isole si allargano solo dopo il regno, un passo alla volta */
  const costoG = (f, m) => ({ f, p: f, m });
  G.CRESCE = { casa: [{ th: 9, c: costoG(26e5, 15e5) }, { th: 11, c: costoG(8e6, 5e6) }, { th: 13, c: costoG(2e7, 12e6) }] }; for (const k in G.TERRE) G.CRESCE[k] = [{ th: 10, casa: 1, c: costoG(22e5, 13e5) }, { th: 12, casa: 2, c: costoG(65e5, 4e6) }];
  /* edifici in più a ogni allargamento */
  G.CRESCEPIU = { casa: { torre: 1, dispensa: 1, campo: 1 }, grano: { mulino: 1 }, orto: { serra: 1 }, latte: { caseificio: 1 }, vulcano: { cannone: 1 } };
  G.puoCrescere = k => { const q = G.CRESCE[k][G.cresciuta(k)]; if (!q) return 'max'; if (k === 'casa') { if (Object.keys(G.TERRE).some(t => !S.terre[t])) return 'terre'; } else if (!S.terre[k]) return 'compra'; else if (G.cresciuta('casa') < q.casa) return 'casa'; return G.th() < q.th && !G.tutto() ? 'forno' : ''; };
  G.costoCresce = k => G.tutto() ? {} : G.CRESCE[k][G.cresciuta(k)]?.c || {};
  G.allarga = k => {
    const no = G.puoCrescere(k); if (no) return no; if (!G.paga(G.costoCresce(k))) return 'ris'; S.gr = S.gr || {};
    if (k === 'casa') { const su = (x, y) => { const t = G.terraIn(x, y); return t && S.terre[t] ? VERSO[t].map(v => v * PASSO) : null; }, L = [...S.ed, ...S.dec].map(o => [o, su(o.x, o.y)]), N = {}; for (const q in S.str) { const [x, y] = q.split('_').map(Number), d = su(x, y); N[d ? (x + d[0]) + '_' + (y + d[1]) : q] = S.str[q]; } L.forEach(([o, d]) => { if (d) { o.x += d[0]; o.y += d[1]; } }); S.str = N; }
    S.gr[k] = G.cresciuta(k) + 1; G.conta('cresce'); G.salva(); return '';
  };
  G.terraIn = (x, y) => { for (const k in G.TERRE) { const t = G.TERRE[k]; if (x >= t.x && y >= t.y && x < t.x + t.l && y < t.y + t.l) return k; } return ''; };
  G.costoTerra = k => G.tutto() ? {} : G.TERRE[k].c;
  G.compraTerra = k => { const t = G.TERRE[k]; if (S.terre[k]) return 'max'; if (G.th() < t.th && !G.tutto()) return 'forno'; if (!G.paga(G.costoTerra(k))) return 'ris'; S.terre[k] = ora(); G.conta('terre'); G.salva(); return ''; };

  /* ---------- decorazioni: si mettono subito e servono solo a fare bello il regno ---------- */
  G.DECO = { // l: lato in caselle; str: strada, sta a terra e ci si può mettere sopra; i: misure dell'immagine [larga, alta, piede x, piede y, fotogrammi, colonne]
    ciottoli: { n: 'Ciottoli', l: 1, str: 1, c: { f: 60 } }, mattoni: { n: 'Mattoni', l: 1, str: 1, c: { p: 60 } }, farina: { n: 'Sentiero di semola', l: 1, str: 1, c: { f: 40 } }, marmo: { n: 'Lastre di marmo', l: 1, str: 1, c: { m: 90 } }, tovaglia: { n: 'Tovaglia a quadri', l: 1, str: 1, c: { m: 70 } },
    vaso: { n: 'Vaso di basilico', l: 1, c: { f: 250 } }, aiuola: { n: 'Aiuola', l: 1, c: { f: 300 } }, siepe: { n: 'Siepe', l: 1, c: { f: 200 } }, girasoli: { n: 'Girasoli', l: 1, c: { p: 350 } }, limone: { n: 'Limone in vaso', l: 1, c: { p: 450 } }, cipresso: { n: 'Cipressi', l: 1, c: { f: 500 } },
    panchina: { n: 'Panchina', l: 1, c: { f: 400 } }, botti: { n: 'Botti', l: 1, c: { p: 400 } }, lampione: { n: 'Lampione', l: 1, c: { m: 450 } }, stendardo: { n: 'Stendardo', l: 1, c: { m: 500 } },
    laghetto: { n: 'Laghetto col cigno', l: 2, c: { b: 15 } }, fettadoro: { n: "Fetta d'oro", l: 2, c: { b: 20 } }, cuoco: { n: 'Statua del pizzaiolo', l: 2, c: { b: 20 } }, gazebo: { n: 'Gazebo di basilico', l: 2, c: { b: 20 } }, arco: { n: 'Arco di trionfo', l: 2, c: { b: 20 } }, mongolfiera: { n: 'Mongolfiera', l: 2, c: { b: 20 } }, pendente: { n: 'Torre pendente', l: 2, c: { b: 25 } }, giostra: { n: 'Giostra', l: 3, c: { b: 30 } }, ruota: { n: 'Ruota panoramica', l: 3, c: { b: 35 } },
    rose: { n: 'Cespuglio di rose', l: 1, pi: 1, c: { p: 300 } }, lavanda: { n: 'Lavanda', l: 1, pi: 1, c: { f: 300 } }, pomodorini: { n: 'Pomodorini rampicanti', l: 1, pi: 1, c: { p: 400 } }, peperoncini: { n: 'Peperoncini ornamentali', l: 1, pi: 1, c: { p: 450 } }, rosmarino: { n: 'Rosmarino in fiore', l: 1, pi: 1, c: { f: 450 } }, funghetti: { n: 'Funghetti rossi', l: 1, pi: 1, c: { m: 400 } },
    zucche: { n: 'Zucche giganti', l: 1, pi: 1, c: { p: 600 } }, olivo: { n: 'Ulivo antico', l: 1, pi: 1, c: { f: 900 } }, palma: { n: "Palma d'ananas", l: 1, pi: 1, c: { m: 900 } }, glicine: { n: 'Glicine viola', l: 1, pi: 1, c: { m: 1200 } }, ciliegio: { n: 'Ciliegio in fiore', l: 2, pi: 1, c: { f: 3000, p: 3000 } }, vigna: { n: "Pergola d'uva", l: 2, pi: 1, c: { f: 4000, m: 2000 } },
    tulipani: { n: 'Campo di tulipani', l: 2, pi: 1, c: { p: 2500 } }, carciofaia: { n: 'Campo di carciofi', l: 2, pi: 1, c: { f: 3000 } }, basilicone: { n: 'Basilico gigante', l: 2, pi: 1, c: { f: 5000 } }, arancio: { n: 'Arancio secolare', l: 2, pi: 1, c: { p: 6000 } }, salice: { n: 'Salice piangente', l: 2, pi: 1, c: { f: 6000, m: 3000 } }, magnolia: { n: 'Magnolia', l: 2, pi: 1, c: { p: 7000, m: 4000 } }, quercia: { n: 'Quercia con la casetta', l: 2, pi: 1, c: { f: 9000, p: 9000 } }, labirinto: { n: 'Labirinto di siepi', l: 2, pi: 1, c: { b: 12 } },
    fly: { n: 'Corona di Fly', l: 3, c: { b: 60 } }
  };
  G.STR = Object.keys(G.DECO).filter(k => G.DECO[k].str);
  const MIS_D = {vaso: [62.3, 73.1, 32.6, 62.3], limone: [60.1, 86.6, 28.9, 78.7], cipresso: [54.4, 100.4, 26.8, 92.5], aiuola: [59.6, 37.3, 29.6, 22.4], girasoli: [43.0, 83.2, 19.8, 73.0], siepe: [69.9, 61.4, 35.3, 42.5], lampione: [23.8, 90.6, 11.9, 84.5], panchina: [42.7, 46.1, 22.3, 35.9], botti: [44.9, 37.6, 24.6, 30.2], stendardo: [40.3, 103.3, 20.2, 97.5], fettadoro: [127.3, 145.7, 62.7, 114.4], cuoco: [125.4, 139.2, 62.7, 107.9], arco: [125.4, 158.1, 62.7, 126.8], pendente: [126.2, 181.1, 62.7, 149.9], gazebo: [125.1, 138.9, 62.5, 107.5], laghetto: [92.1, 69.9, 46.2, 46.9], mongolfiera: [125.3, 179.9, 62.4, 148.6], giostra: [190.3, 164.6, 95.2, 116.8, 12, 4], ruota: [190.4, 212.0, 95.2, 164.7, 12, 4]}, MAC = {mac20: [90.1, 51.1, 43.0, 27.3], mac21: [86.0, 53.4, 42.1, 31.9], mac30: [133.0, 78.3, 65.4, 45.2], mac31: [129.4, 80.6, 63.6, 45.2]}; for (const k in MIS_D) G.DECO[k].i = MIS_D[k]; G.MACERIE = MAC;
  const tocca = (L, D, x, y, n, io) => (L || []).some(d => { if (d === io) return false; const m = D[d.k]?.l || 1; return x < d.x + m && x + n > d.x && y < d.y + m && y + n > d.y; });
  G.decIn = (x, y) => S.dec.find(d => { const m = G.DECO[d.k].l; return x >= d.x && y >= d.y && x < d.x + m && y < d.y + m; }); G.strIn = (x, y) => S.str[x + '_' + y]; const strade = (x, y, n) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (S.str[(x + i) + '_' + (y + j)]) return true; return false; };
  /* le strade finite sotto a edifici e decorazioni (si poteva fino alla 3.2) tornano in magazzino */
  const sgombra = () => { const via = (L, D) => L.forEach(e => { const n = D[e.k].l; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = (e.x + i) + '_' + (e.y + j), k = S.str[q]; if (k) { S.mag[k] = (S.mag[k] || 0) + 1; delete S.str[q]; } } }); via(S.ed, G.ED); via(S.dec, G.DECO); };
  /* perché qui non ci sta: '' se va bene */
  G.decNo = (k, x, y, io) => { const n = G.DECO[k].l; for (const e of S.ed) { const m = G.ED[e.k].l; if (x < e.x + m && x + n > e.x && y < e.y + m && y + n > e.y) return e.k; } if (tocca(S.dec, G.DECO, x, y, n, io)) return 'deco'; if (!G.DECO[k].str && strade(x, y, n)) return 'strada'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!G.libera(x + i, y + j)) return G.albero((x + i) >> 1, (y + j) >> 1) ? 'albero' : 'mare'; return ''; };
  /* quello che si toglie finisce in magazzino e si rimette gratis */
  G.costoDec = k => S.mag[k] > 0 || G.tutto() ? {} : G.DECO[k].c; const via = (k, n = 1) => { S.mag[k] = (S.mag[k] || 0) + n; if (S.mag[k] <= 0) delete S.mag[k]; };
  G.decMetti = (k, x, y) => { if (G.decNo(k, x, y)) return 'posto'; const d = G.DECO[k]; if (d.str && G.strIn(x, y) === k) return ''; if (!d.str && S.dec.length >= 400) return 'troppe'; if (!G.paga(G.costoDec(k))) return 'ris'; if (S.mag[k] > 0) via(k, -1); if (d.str) { const p = G.strIn(x, y); if (p) via(p); S.str[x + '_' + y] = k; } else S.dec.push({ k, x, y }); G.conta('deco'); G.salva(); return ''; };
  G.decTogli = d => { const i = S.dec.indexOf(d); if (i < 0) return; S.dec.splice(i, 1); via(d.k); G.salva(); }; G.strTogli = (x, y) => { const k = G.strIn(x, y); if (!k) return false; delete S.str[x + '_' + y]; via(k); G.salva(); return true; };

  /* ---------- il mare si rimescola a ogni ora: isole nuove per tutti, di ogni livello ---------- */
  G.oraMare = () => Math.floor(ora() / 36e5); G.fineMare = () => (G.oraMare() + 1) * 36e5;
  G.marea = () => { const h = G.oraMare(); if (S.mora === h) return false; S.mora = h; S.mth = G.th(); S.vseme = Math.imul(h, 7919) % 2147480000 + 1; if (S.vseme < 1) S.vseme += 2147480000; S.mare = {}; return true; };
  /* bauli nascosti nelle isole: al massimo quattro al giorno */
  G.bauliOggi = () => S.bau?.g === oggi() ? S.bau.n : 0; G.unBaule = () => { S.bau = { g: oggi(), n: G.bauliOggi() + 1 }; };

  /* ---------- costruire ---------- */
  G.cabe = (k, x, y, io = 0) => { const n = G.ED[k].l; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!G.libera(x + i, y + j)) return false; return !tocca(S.dec, G.DECO, x, y, n) && !strade(x, y, n) && !S.ed.some(e => { if (e.id === io) return false; const m = G.ED[e.k].l; return x < e.x + m && x + n > e.x && y < e.y + m && y + n > e.y; }); };
  G.massimo = k => { let n = G.ED[k].max[G.th() - 1]; for (const t in S.terre) n += G.TERRE[t].piu[k] || 0; for (const t in G.CRESCEPIU) n += (G.CRESCEPIU[t][k] || 0) * G.cresciuta(t); return n; }; G.sbloccoEd = k => { const n = di(k).length - G.massimo(k) + G.ED[k].max[G.th() - 1], i = G.ED[k].max.findIndex(v => v > n); return i + 1; };
  /* perché qui non ci sta: '' se va bene, altrimenti che cosa c'è sotto */
  G.ostacolo = (k, x, y, io = 0) => { const n = G.ED[k].l; for (const e of S.ed) { if (e.id === io) continue; const m = G.ED[e.k].l; if (x < e.x + m && x + n > e.x && y < e.y + m && y + n > e.y) return e.k; } if (tocca(S.dec, G.DECO, x, y, n)) return 'deco'; if (strade(x, y, n)) return 'strada'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!G.libera(x + i, y + j)) return G.albero((x + i) >> 1, (y + j) >> 1) ? 'albero' : 'mare'; return ''; };
  G.posa = (k, x, y) => { if (di(k).length >= G.massimo(k)) return 'max'; if (G.occupati() >= G.costruttori()) return 'occupati'; if (!G.cabe(k, x, y)) return 'posto'; const s1 = G.tempoNuovo(k); if (!G.paga(G.costoNuovo(k))) return 'ris'; const t = ora(), e = { id: S.nid++, k, x, y, l: 1, nuovo: 1, ini: t, fine: t + s1 * 1000, tb: t }; S.ed.push(e); G.salva(); return e; };
  G.miglioraOk = e => e.fine ? 'lavori' : e.l >= G.LIVMAX || G.ED[e.k].unico ? 'max' : e.k !== 'forno' && e.l >= G.th() ? 'forno' : '';
  G.migliora = e => { const m = G.miglioraOk(e); if (m) return m; if (G.occupati() >= G.costruttori()) return 'occupati'; if (!G.paga(G.costoEd(e.k, e.l + 1))) return 'ris'; if (G.ED[e.k].r) G.raccogli(e); const t = ora(); e.ini = t; e.fine = t + G.tempoEd(e.k, e.l + 1) * 1000; G.salva(); return ''; };
  G.raccogli = e => { const q = Math.floor(G.pronto(e)); if (q < 1) return 0; const k = G.ED[e.k].r, d = G.dai(k, q); e.tb = ora() - (q - d) / G.ritmo(e) * 36e5; if (d > 0) G.conta('racc', d); return d; };
  function finisci(e) { delete e.fine; delete e.ini; delete e.aiuti; if (e.nuovo) delete e.nuovo; else e.l++; e.tb = ora(); G.conta('ed'); avvisa('fatto', e); }
  function tagliato(t) { S.alb[t.bx + '_' + t.by] = 1; const k = G.tipoAlbero(t.bx, t.by), r = rng(t.bx * 99 + t.by * 7 + S.nato % 1000), q = 20 + 9 * Math.pow(S.tagli, 1.7); let b = 0; G.dai({ basilico: 'f', broccolo: 'f', olivo: 'f', pomodori: 'p', peperone: 'p', cipolla: 'p' }[k] || 'm', q); if (r() < .05) { b = 1; S.ris.b++; } G.conta('alberi'); avvisa('tagliato', { ...t, b, k }); }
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
    if (!S || mio) return; const t = ora(); S.ed.forEach(e => { if (e.fine && t >= e.fine) finisci(e); }); for (let i = S.taglio.length; i--;) if (t >= S.taglio[i].fine) tagliato(S.taglio.splice(i, 1)[0]); if (S.studio && t >= S.studio.fine) studiato();
    let n = 0; while (S.coda.length && n++ < 4000) { const c = S.coda[0], d = G.tempoTr(c.k) * 1000; if (t < S.codaT + d) break; S.codaT += d; S.tr[c.k] = (S.tr[c.k] || 0) + 1; G.conta('tr'); if (--c.n <= 0) S.coda.shift(); avvisa('truppa', c.k); } if (!S.coda.length) S.codaT = t; RP.Clan?.passa(t);
  };

  G.regalo = l => l >= 15 ? 5 : l >= 13 ? 4 : l >= 10 ? 3 : l >= 5 ? 2 : 1; // basilico d'oro al giorno dalla fontana

  /* ---------- comandante ---------- */
  G.xpPer = l => Math.round(80 * Math.pow(l, 1.55)); G.esperienza = n => { S.xp += Math.round(n); let su = 0; while (S.liv < 60 && S.xp >= G.xpPer(S.liv)) { S.xp -= G.xpPer(S.liv); S.liv++; su++; } if (su) G.appena = G.impara(); return su; };
  G.ogg = id => S.inv.find(o => o.id === id); G.indossati = () => Object.values(S.eq).map(G.ogg).filter(Boolean);
  G.potenza = () => { const e = G.eroe(); return Math.round(G.potDa(e) * (1 + .012 * Object.values(S.ab).reduce((a, l) => a + l - 1, 0))); };
  G.costoOgg = o => G.tutto() ? 0 : Math.round(14 * Math.pow(1.38, o.l - 1) * (1 + o.r * .55)); G.maxOgg = () => Math.max(2, liv('fucina') * 2 + 1); G.vendita = o => Math.round((10 + 12 * o.r) * (1 + o.l * .4));
  G.costoAb = l => G.tutto() ? 0 : Math.round(26 * Math.pow(1.52, l - 1));
  G.vinte = k => S.boss[k] || 0; G.bossAperto = (k, d = 0) => { const i = G.BO.indexOf(k); return G.tutto() || (d ? G.vinte(k) >= d : !i || G.vinte(k) > 0 || G.vinte(G.BO[i - 1]) >= 1); };

  /* ---------- obiettivi: uno alla volta, per imparare ---------- */
  const fatti = k => di(k).filter(e => !(e.fine && e.nuovo)).length, diff = n => G.BO.filter(k => G.vinte(k) >= n).length; // conta quando è finito, non quando si comincia
  G.MIS = [
    ['Costruisci un Mulino', () => fatti('mulino'), 1, { p: 120 }, 'costruisci', 'mulino'], ['Costruisci una Serra', () => fatti('serra'), 1, { f: 120 }, 'costruisci', 'serra'], ['Costruisci un Caseificio', () => fatti('caseificio'), 1, { f: 150 }, 'costruisci', 'caseificio'], ['Togli 1 albero', () => S.cont.alberi || 0, 1, { f: 150 }, 'base'], ['Costruisci la Caserma', () => fatti('caserma'), 1, { p: 250 }, 'costruisci', 'caserma'], ["Costruisci l'Accampamento", () => fatti('campo'), 1, { p: 250 }, 'costruisci', 'campo'],
    ['Addestra 8 truppe', () => S.cont.tr || 0, 8, { p: 300 }, 'truppe'], ["Vinci un attacco a un'isola", () => S.cont.vinti || 0, 1, { s: 20 }, 'mappa'], ['Costruisci la Fucina', () => fatti('fucina'), 1, { m: 250 }, 'costruisci', 'fucina'], ['Potenzia un oggetto', () => S.cont.pot || 0, 1, { s: 20 }, 'eroe'], ['Porta il Gran Forno al livello 2', () => G.th(), 2, { s: 30 }, 'base'],
    ['Porta il comandante al livello 4', () => S.liv, 4, { s: 40 }, 'mappa'], ['Costruisci il Portale dei boss', () => fatti('portale'), 1, { s: 40 }, 'costruisci', 'portale'], ['Sconfiggi il Ratto Mangiacrosta', () => S.boss.ratto || 0, 1, { s: 80 }, 'boss'],
    ['Costruisci la Fontana della fetta', () => fatti('fontana'), 1, { m: 800 }, 'costruisci', 'fontana'], ["Costruisci l'Accademia", () => fatti('accademia'), 1, { s: 50 }, 'costruisci', 'accademia'], ['Entra in un clan', () => S.clan ? 1 : 0, 1, { s: 50 }, 'clan'], ['Completa 2 ricerche', () => S.cont.ric || 0, 2, { s: 60 }, 'ricerca'], ['Compra una nuova terra', () => Object.keys(S.terre).length, 1, { s: 150 }, 'terre'],
    ['Porta il Gran Forno al livello 3', () => G.th(), 3, { s: 120 }, 'base'], ['Vinci 15 attacchi', () => S.cont.vinti || 0, 15, { s: 150 }, 'mappa'], ['Sconfiggi 3 boss diversi', () => diff(1), 3, { s: 250 }, 'boss'], ['Togli 15 alberi', () => S.cont.alberi || 0, 15, { s: 200 }, 'base'], ['Batti un boss a Difficile', () => diff(2), 1, { s: 300 }, 'boss'], ['Conquista 20 isole con 3 stelle', () => S.cont.perf || 0, 20, { s: 400 }, 'mappa'],
    ['Costruisci il Palco del Re', () => fatti('palcomat'), 1, { s: 250 }, 'costruisci', 'palcomat', 2], ['Allena un vice comandante', () => S.cont.vice || 0, 1, { s: 250 }, 'vice', '', 2], ['Prova la difesa del regno', () => S.cont.difese || 0, 1, { s: 200 }, 'vice', '', 2], ['Porta il Gran Forno al livello 5', () => G.th(), 5, { b: 2 }, 'base'], ['Sconfiggi 6 boss diversi', () => diff(1), 6, { s: 900 }, 'boss'], ['Batti un boss a Estremo', () => diff(3), 1, { s: 1200 }, 'boss'], ["Sconfiggi l'Imperatore Surgelato", () => S.boss.imperatore || 0, 1, { b: 3 }, 'boss'], ['Compra tutte le terre', () => Object.keys(S.terre).length, 4, { s: 4000 }, 'terre'],
    ['Togli tutti gli alberi', () => G.alberiIn() - G.alberiRestano(), 75, { b: 3 }, 'base'], ['Batti un boss a Incubo', () => diff(4), 1, { s: 5000 }, 'boss'], ['Porta il Gran Forno al livello 10', () => G.th(), 10, { b: 5 }, 'base'], ['Sconfiggi 12 boss diversi', () => diff(1), 12, { s: 9000 }, 'boss'], ["Allarga l'isola principale", () => G.cresciuta('casa'), 1, { b: 3 }, 'terre', '', 2], ['Porta un vice comandante al livello 30', () => Math.max(0, ...Object.values(S.vi || {}).map(v => v.l)), 30, { b: 5 }, 'vice', '', 2],
    ['Costruisci la Palestra di guerra', () => fatti('palestra'), 1, { s: 2000 }, 'costruisci', 'palestra'], ["Costruisci la Sala d'armi", () => fatti('sala'), 1, { s: 4000 }, 'costruisci', 'sala'], ['Costruisci il Mortaio di mozzarelle', () => fatti('mortaio'), 1, { b: 3 }, 'costruisci', 'mortaio'], ['Porta il Gran Forno al livello 12', () => G.th(), 12, { b: 8 }, 'base'], ['Porta la Caserma al livello 15', () => G.liv('caserma'), 15, { b: 10 }, 'truppe'], ['Porta il Gran Forno al livello 15', () => G.th(), 15, { b: 20 }, 'base'], ['Sconfiggi il Divoratore', () => S.boss.divoratore || 0, 1, { b: 5 }, 'boss'], ['Batti tutti i boss a Incubo', () => diff(4), 20, { b: 20 }, 'boss'], ['Allarga tutte le isole', () => Object.keys(S.terre).filter(k => G.cresciuta(k)).length, 4, { b: 10 }, 'terre', '', 2], ['Porta un vice comandante al livello 45', () => Math.max(0, ...Object.values(S.vi || {}).map(v => v.l)), 45, { b: 20 }, 'vice', '', 2]
  ];
  G.missione = () => { const m = G.MIS[S.mis]; if (!m) return null; const v = Math.min(m[2], m[1]()), [r, q] = Object.entries(m[3])[0]; return { t: T(m[0]), v, n: m[2], r, q, va: m[4], ok: v >= m[2] }; };
  const premia = o => { for (const r in o) 'fpm'.includes(r) ? G.dai(r, o[r]) : S.ris[r] += o[r]; avvisa('ris'); }; G.premia = premia;
  G.riscuoti = () => { const m = G.missione(); if (!m || !m.ok) return null; premia(G.MIS[S.mis][3]); S.mis++; G.salva(); return m; };

  /* ---------- ordini del giorno: tre, diversi ogni giorno, e un baule se li fai tutti ---------- */
  const ORD = { vinti: ['Vinci {n} attacchi', () => 2 + rnd(2)], stelle: ['Ottieni {n} stelle', () => 5 + rnd(4)], tr: ['Addestra {n} truppe', () => 15 + 5 * G.th()], racc: ['Raccogli {n} risorse', () => Math.round(G.capacita() * .35 / 100) * 100], sfide: ['Sfida {n} boss', () => 2], ed: ['Completa {n} lavori', () => 2], doni: ['Dona {n} volte al clan', () => 2] };
  G.ordini = () => { const g = oggi(); if (S.ord?.g !== g) { const K = shuffle(Object.keys(ORD).filter(k => (k !== 'doni' || S.clan) && (k !== 'sfide' || G.liv('portale')))).slice(0, 3); S.ord = { g, l: K.map(k => ({ k, n: ORD[k][1](), da: S.cont[k] || 0 })), ok: 0 }; G.salva(); } return S.ord.l.map(o => ({ ...o, t: T(ORD[o.k][0], { n: G.num(o.n) }), v: Math.min(o.n, (S.cont[o.k] || 0) - o.da), s: Math.round(14 * Math.pow(1.45, G.th() - 1)) })); };
  G.ORD = ORD; G.ritiraOrdine = i => { const o = G.ordini()[i]; if (!o || o.preso || o.v < o.n) return 0; S.ord.l[i].preso = 1; S.ris.s += o.s; avvisa('ris'); G.salva(); return o.s; };
  G.ordiniPronti = () => { if (!S) return 0; const L = G.ordini(); return L.filter(o => !o.preso && o.v >= o.n).length + (L.every(o => o.preso) && !S.ord.ok ? 1 : 0); };
})();
/* codice segreto: regno di prova con tutto il meglio, non viene salvato */
RP.sblocca = () => { if (!RP.carica()) RP.inizia('diavola'); const S = RP.S; S.ris = { f: 9e5, p: 9e5, m: 9e5, b: 9999, s: 99999 }; S.liv = Math.max(S.liv, 30); Object.keys(RP.OG).forEach(t => S.inv.push({ id: S.nog++, t, r: 3, l: 5 })); RP.abili().forEach(k => { S.ab[k] = Math.max(S.ab[k] || 0, 5); }); };
