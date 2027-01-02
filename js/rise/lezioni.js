/* Rise of Pizza - le lezioni degli edifici: la prima volta che ne finisci uno, Mastro Lievito ti dice a che cosa serve e te lo fa aprire.
   d: quello che racconta; r: il pulsante da toccare (# è il numero dell'edificio); t: che cosa dire sul pulsante; p: che cosa dire con la scheda aperta; racc: qui si raccoglie */
(() => {
  const G = RP, INFO = 'info:#', L = {
    mulino: { d: ['Il Mulino è pronto! Macina farina da solo, anche quando chiudi il gioco.'], racc: 1 },
    serra: { d: ['Ecco la Serra! I pomodori crescono anche mentre dormi.'], racc: 1 },
    caseificio: { d: ['Il Caseificio fila la mozzarella. Costa fatica, ma serve per gli edifici più belli.'], racc: 1 },
    dispensa: { d: ['Una Dispensa in più: adesso ci stanno più farina, pomodoro e mozzarella.'], r: INFO, t: 'Tocca Info e guarda quanto spazio hai.', p: 'Quando è tutto pieno gli edifici si fermano: se succede spesso, migliora la Dispensa.' },
    casa: { d: ['Con la Casa del pizzaiolo arriva un costruttore in più: due lavori insieme invece di uno!'], r: INFO, t: 'Tocca Info per vedere a che cosa serve.', p: 'Il martelletto in alto ti dice quanti costruttori sono liberi.' },
    campo: { d: ["Nell'Accampamento dormono le truppe. Più posti hai, più grande è l'esercito."], r: 'apri:truppe', t: 'Tocca Esercito.', p: 'La barra in alto sono i posti letto. Quando è piena, serve un altro Accampamento o uno più grande.' },
    caserma: { d: ['La Caserma è in piedi! Qui si addestrano i soldati, e migliorandola ne arrivano di nuovi.'], r: 'apri:truppe', t: 'Tocca Addestra.', p: 'Con i pulsanti verdi li addestri: fanti davanti, arcieri dietro. Quelli grigi si aprono migliorando la Caserma.' },
    fucina: { d: ['Senti che martellate? È la Fucina: rende più forti armi e armature del comandante.'], r: 'apri:comandante', t: 'Tocca Fucina.', p: "Questi sono i suoi oggetti. Ne tocchi uno, poi Potenzia: si paga in spezie, che si vincono sulle isole." },
    portale: { d: ['Il Portale dei boss! Da qui il comandante entra nelle arene, da solo o con gli amici.'], r: 'apri:boss', t: 'Tocca Boss.', p: 'Ogni boss ha quattro difficoltà, e si aprono una alla volta. Guarda sempre la potenza consigliata.' },
    torre: { d: ['La Torre delle olive difende il regno anche quando non ci sei.'], r: INFO, t: 'Tocca Info.', p: 'Il danno cresce a ogni livello. Mettila vicino al Gran Forno, così copre tutto.' },
    fontana: { d: ["La Fontana della fetta! Ogni giorno ti regala basilico d'oro."], r: 'fontana', t: 'Tocca Regalo: il primo è pronto.' },
    accademia: { d: ["L'Accademia studia ricette che migliorano tutto il regno, una alla volta."], r: 'apri:ricerca', t: 'Tocca Ricerca.', p: 'Scegli che cosa studiare: continua anche ad app chiusa. Migliorando l\'Accademia si va più avanti.' },
    circolo: { d: ['Il Circolo del clan: amici che ti aiutano a costruire e ti mandano rinforzi.'], r: 'apri:clan', t: 'Tocca Clan.', p: 'Entra in un clan quando vuoi: gli aiuti accorciano i lavori.' },
    cannone: { d: ['Il Cannone a calzoni spara in mezzo al gruppo: ottimo contro tante truppe vicine.'], r: INFO, t: 'Tocca Info.', p: 'È lento ma colpisce tutti insieme. Mettilo dietro alle torri.' },
    mercato: { d: ['Al Mercato scambi quello che ti avanza con quello che ti manca.'], r: 'apri:mercato', t: 'Tocca Scambia.', p: 'Scegli che cosa dai e che cosa vuoi. Più il Mercato è alto di livello, migliore è il cambio.' },
    lievito: { d: ['Nella Cella di lievitazione le truppe riposano al caldo e si addestrano più in fretta.'], r: INFO, t: 'Tocca Info.', p: "Il bonus vale sempre, non devi fare niente. Cresce a ogni livello." },
    infermeria: { d: ["L'Infermeria del fungo salva una parte delle truppe cadute dopo ogni attacco."], r: INFO, t: 'Tocca Info.', p: 'Più è alta di livello, più truppe tornano a casa.' },
    palestra: { d: ['La Palestra di guerra: più vita e colpi più forti per tutte le truppe.'], r: INFO, t: 'Tocca Info.', p: 'Il bonus vale in ogni attacco, da subito.' },
    granita: { d: ['La Torre della granita non fa tanto male, ma gela: chi attacca va a metà velocità.'], r: INFO, t: 'Tocca Info.', p: 'Mettila vicino ai cannoni: le truppe lente sono bersagli facili.' },
    faro: { d: ['Il Faro dei pirati guida le navi cariche: ogni isola vinta rende di più.'], r: INFO, t: 'Tocca Info.', p: 'Il bottino in più arriva da solo, a ogni vittoria.' },
    peperoncino: { d: ['La Torre del peperoncino sputa fuoco da vicino. Non vorrei essere nei loro panni!'], r: INFO, t: 'Tocca Info.', p: 'Ha poca portata: mettila dove passano tutti, davanti al Gran Forno.' },
    sala: { d: ["Nella Sala d'armi si allena il comandante: più vita e più attacco, anche contro i boss."], r: INFO, t: 'Tocca Info.', p: 'Se un boss ti sembra troppo duro, migliora questa.' },
    mortaio: { d: ['Il Mortaio di mozzarelle tira lontanissimo, ma non colpisce chi è già sotto.'], r: INFO, t: 'Tocca Info.', p: 'Tienilo al centro del regno, con le altre difese intorno.' }
  };
  for (const k of G.VK) L[G.VICE[k].p] = { d: [`v:${k}`, 'Difende il regno quando ti attaccano, e quando attacchi tu viene con te.'], r: 'apri:vice:' + k, t: 'Tocca Scheda.', p: 'Con Allena sale di livello, senza occupare i costruttori. Da qui provi anche la difesa del regno.' };
  G.LEZIONI = L;
  /* gli edifici che c'erano già prima di questa versione non si spiegano da capo */
  G.lezVecchie = S => { if (S.lez) return; S.lez = {}; S.ed.forEach(e => { if (!(e.fine && e.nuovo)) S.lez[e.k] = 1; }); };
  G.lezNuove = () => { const S = G.S; return S.lez ? S.ed.filter((e, i) => L[e.k] && !S.lez[e.k] && !(e.fine && e.nuovo) && S.ed.findIndex(x => x.k === e.k && !(x.fine && x.nuovo)) === i) : []; };
})();
