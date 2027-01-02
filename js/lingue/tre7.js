/* Pizzaura Games - frasi della versione 4.5: boss nuovi, entrate in scena, regali di armature, comandante degli amici, piante grandi */
`
Moscone Bisunto¦Greasy Bluebottle¦Moscón Grasiento
Atterra su ogni pizza lasciata sola.¦Lands on every pizza left alone.¦Aterriza en cada pizza que dejas sola.
Barone Tartufo¦Baron Truffle¦Barón Trufa
Nobile, ricchissimo, e vive sottoterra.¦Noble, filthy rich, and lives underground.¦Noble, riquísimo, y vive bajo tierra.
Bufala Furiosa¦Raging Buffalo¦Búfala Furiosa
Tira mozzarelle e travolge i muri.¦Throws mozzarella and charges through walls.¦Lanza mozzarellas y derriba los muros.
Pizzaiolo Fantasma¦Phantom Pizza Chef¦Pizzero Fantasma
Inforna ancora, ogni notte, da cent'anni.¦Still baking, every night, for a hundred years.¦Sigue horneando, cada noche, desde hace cien años.
Granchio Pentolone¦Stockpot Crab¦Cangrejo Olla
Chi lo ha messo in pentola non è più tornato.¦Whoever put him in the pot never came back.¦Quien lo metió en la olla no ha vuelto.
Gorgone di Spaghetti¦Spaghetti Gorgon¦Gorgona de Espaguetis
Non guardarla negli occhi. E nemmeno nelle polpette.¦Don't look her in the eyes. Or in the meatballs.¦No la mires a los ojos. Ni a las albóndigas.
Conte Aglio¦Count Garlic¦Conde Ajo
Un vampiro che puzza di aglio: il colmo.¦A vampire that reeks of garlic. Go figure.¦Un vampiro que huele a ajo: el colmo.
Maestro Wasabi¦Master Wasabi¦Maestro Wasabi
Silenzioso, velocissimo, piccantissimo.¦Silent, lightning fast, painfully hot.¦Silencioso, rapidísimo, picantísimo.
Microonde X-9¦Microwave X-9¦Microondas X-9
Scalda la pizza in due minuti. E la rovina.¦Heats pizza in two minutes. And ruins it.¦Calienta la pizza en dos minutos. Y la arruina.
Faraone Pagnotta¦Pharaoh Loaf¦Faraón Hogaza
Lievita da quattromila anni.¦Has been rising for four thousand years.¦Lleva cuatro mil años fermentando.
Fenice Arrosto¦Roast Phoenix¦Fénix Asado
Ogni volta che la cuoci, rinasce.¦Every time you cook it, it is reborn.¦Cada vez que lo cocinas, renace.
Il Divoratore¦The Devourer¦El Devorador
Ha già mangiato tre pianeti. Ora vuole la pizza.¦Already ate three planets. Now it wants pizza.¦Ya se ha comido tres planetas. Ahora quiere pizza.
Sconfiggi 12 boss diversi¦Defeat 12 different bosses¦Derrota a 12 jefes distintos
Sconfiggi il Divoratore¦Defeat the Devourer¦Derrota al Devorador
Pietrificato!¦Turned to stone!¦¡Petrificado!
Tocca per saltare¦Tap to skip¦Toca para saltar
Cipressi¦Cypresses¦Cipreses
Campo di tulipani¦Tulip field¦Campo de tulipanes
Campo di carciofi¦Artichoke field¦Campo de alcachofas
Basilico gigante¦Giant basil¦Albahaca gigante
Arancio secolare¦Ancient orange tree¦Naranjo centenario
Salice piangente¦Weeping willow¦Sauce llorón
Magnolia¦Magnolia¦Magnolio
Quercia con la casetta¦Oak with a tree house¦Roble con casita
Labirinto di siepi¦Hedge maze¦Laberinto de setos
Il suo comandante¦Their commander¦Su comandante
Comandante di {n}¦{n}'s commander¦Comandante de {n}
Livello¦Level¦Nivel
Non indossa ancora niente.¦Not wearing anything yet.¦Todavía no lleva nada puesto.
{n} tra armi e armature¦{n} weapons and armour pieces¦{n} armas y armaduras
Armi e armature per te¦Weapons and armour for you¦Armas y armaduras para ti
Regala armi e armature¦Give weapons and armour¦Regalar armas y armaduras
Armi e armature¦Weapons and armour¦Armas y armaduras
Per te¦For you¦Para ti
Per {n}¦For {n}¦Para {n}
Rarità¦Rarity¦Rareza
Armi¦Weapons¦Armas
Elmi¦Helmets¦Cascos
Armature¦Armour¦Armaduras
Guanti¦Gloves¦Guantes
Stivali¦Boots¦Botas
Amuleti¦Amulets¦Amuletos
Completi interi¦Full sets¦Conjuntos enteros
Scegli almeno un pezzo¦Pick at least one piece¦Elige al menos una pieza
Tocca quello che vuoi regalare: puoi sceglierne più di uno.¦Tap what you want to give: you can pick more than one.¦Toca lo que quieras regalar: puedes elegir más de uno.
Al massimo 12 pezzi alla volta¦12 pieces at a time at most¦Como máximo 12 piezas a la vez
`.trim().split('\n').filter(Boolean).forEach(r => { const [it, en, es] = r.split('¦'); DIZ.en[it] = en; DIZ.es[it] = es; });
