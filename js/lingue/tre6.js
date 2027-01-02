/* Traduzioni della versione 4.3: edifici, truppe e piante nuove. Italiano¦inglese¦spagnolo */
`
Cella di lievitazione¦Proving cellar¦Cámara de fermentación
L'impasto riposa al caldo: le truppe si addestrano più in fretta.¦The dough rests in the warm: troops train faster.¦La masa reposa al calor: las tropas se entrenan más rápido.
Infermeria del fungo¦Mushroom infirmary¦Enfermería de la seta
Dopo ogni attacco rimette in piedi una parte delle truppe cadute.¦After every attack it gets some of the fallen troops back on their feet.¦Después de cada ataque recupera una parte de las tropas caídas.
Palestra di guerra¦War gym¦Gimnasio de guerra
Le truppe si allenano ogni giorno: più vita e colpi più forti.¦Troops train every day: more health and harder hits.¦Las tropas se entrenan cada día: más vida y golpes más fuertes.
Torre della granita¦Slush tower¦Torre de granizado
Gela le truppe nemiche, che camminano e colpiscono a metà velocità.¦Freezes enemy troops, which walk and hit at half speed.¦Congela las tropas enemigas, que caminan y golpean a media velocidad.
Faro dei pirati¦Pirate lighthouse¦Faro de los piratas
Guida le navi cariche: ogni isola vinta rende di più.¦It guides the loaded ships: every island you beat pays more.¦Guía los barcos cargados: cada isla ganada da más botín.
Torre del peperoncino¦Chili tower¦Torre de la guindilla
Sputa fuoco da vicino e brucia tutto quello che passa.¦Spits fire at close range and burns whatever walks by.¦Escupe fuego de cerca y quema todo lo que pasa.
Sala d'armi¦Hall of arms¦Sala de armas
Qui il comandante si allena: più vita e più attacco, anche contro i boss.¦The commander trains here: more health and attack, against bosses too.¦Aquí entrena el comandante: más vida y más ataque, también contra los jefes.
Mortaio di mozzarelle¦Mozzarella mortar¦Mortero de mozzarella
Tira lontanissimo e colpisce larghi gruppi, ma non chi è già sotto.¦Shoots very far and hits big groups, but not those already close.¦Dispara muy lejos y golpea a grupos grandes, pero no a quien ya está debajo.
Cavaliere Peperone¦Bell Pepper Knight¦Caballero Pimiento
Il primo colpo su ogni edificio vale il triplo.¦Its first hit on every building counts triple.¦El primer golpe a cada edificio vale el triple.
Viverna Panzerotto¦Panzerotto Wyvern¦Guiverno Panzerotto
Vola sopra le mine e lascia tutto in fiamme.¦Flies over mines and leaves everything burning.¦Vuela sobre las minas y lo deja todo en llamas.
Gran Sacerdote Basilico¦Basil High Priest¦Gran Sacerdote Albahaca
Cura gruppi interi, molto più in fretta del Fungo.¦Heals whole groups, much faster than the Mushroom.¦Cura a grupos enteros, mucho más rápido que la Seta.
Samurai Melanzana¦Eggplant Samurai¦Samurái Berenjena
Velocissimo: ogni terzo colpo fa il triplo dei danni.¦Lightning fast: every third hit deals triple damage.¦Rapidísimo: cada tercer golpe hace el triple de daño.
Golem di Tartufo¦Truffle Golem¦Gólem de Trufa
Una montagna: attira i colpi e si ripara da solo.¦A mountain: draws the fire and repairs itself.¦Una montaña: atrae los golpes y se repara solo.
Titano Margherita¦Margherita Titan¦Titán Margarita
La truppa più forte di tutte: ogni martellata sbriciola un quartiere.¦The strongest troop of all: every hammer blow crumbles a whole block.¦La tropa más fuerte de todas: cada martillazo destroza un barrio.
Costruisci la Palestra di guerra¦Build the War gym¦Construye el Gimnasio de guerra
Costruisci la Sala d'armi¦Build the Hall of arms¦Construye la Sala de armas
Costruisci il Mortaio di mozzarelle¦Build the Mozzarella mortar¦Construye el Mortero de mozzarella
Porta il Gran Forno al livello 12¦Bring the Great Oven to level 12¦Lleva el Gran Horno al nivel 12
Porta la Caserma al livello 15¦Bring the Barracks to level 15¦Lleva el Cuartel al nivel 15
Porta il Gran Forno al livello 15¦Bring the Great Oven to level 15¦Lleva el Gran Horno al nivel 15
salvate in infermeria: {n}¦saved in the infirmary: {n}¦salvadas en la enfermería: {n}
Truppe salvate dopo un attacco¦Troops saved after an attack¦Tropas salvadas tras un ataque
Al livello {n} cambia aspetto¦At level {n} it changes look¦En el nivel {n} cambia de aspecto
Nuovo aspetto!¦New look!¦¡Nuevo aspecto!
Cespuglio di rose¦Rose bush¦Rosal
Lavanda¦Lavender¦Lavanda
Pomodorini rampicanti¦Climbing cherry tomatoes¦Tomatitos trepadores
Peperoncini ornamentali¦Ornamental chilies¦Guindillas ornamentales
Rosmarino in fiore¦Flowering rosemary¦Romero en flor
Funghetti rossi¦Red mushrooms¦Setas rojas
Zucche giganti¦Giant pumpkins¦Calabazas gigantes
Palma d'ananas¦Pineapple palm¦Palmera de piñas
Glicine viola¦Purple wisteria¦Glicina morada
Ciliegio in fiore¦Cherry blossom tree¦Cerezo en flor
Pergola d'uva¦Grape pergola¦Pérgola de uvas
Corona di Fly¦Fly's Crown¦Corona de Fly
`.trim().split('\n').filter(Boolean).forEach(r => { const [it, en, es] = r.split('¦'); DIZ.en[it] = en; DIZ.es[it] = es; });
