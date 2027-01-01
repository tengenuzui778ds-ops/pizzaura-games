/* Traduzioni della versione 3.3: musica, giorni di fila, mare, chat. Italiano¦inglese¦spagnolo */
`
Scrivi¦Message¦Escribir
Invia¦Send¦Enviar
Mare¦Sea¦Mar
Chat¦Chat¦Chat
Solo gli amici che accetti possono scriverti e vedono la tua isola, la tua potenza e quando sei online. I messaggi si cancellano dopo 30 giorni.¦Only friends you accept can message you and see your island, your power and when you're online. Messages are deleted after 30 days.¦Solo los amigos que aceptas pueden escribirte y ven tu isla, tu poder y cuándo estás en línea. Los mensajes se borran a los 30 días.
Non vedrete più le vostre isole e la chat si cancella. Potete aggiungervi di nuovo con il codice.¦You won't see each other's islands and the chat is deleted. You can add each other again with the code.¦Dejaréis de ver vuestras islas y el chat se borra. Podéis volver a añadiros con el código.
Scegline fino a {n}: galleggiano intorno al tuo regno e li vede chi viene a trovarti.¦Pick up to {n}: they float around your kingdom and visitors see them too.¦Elige hasta {n}: flotan alrededor de tu reino y los ve quien te visita.
Nel mare¦In the sea¦En el mar
Metti in mare¦Put in the sea¦Poner en el mar
{n} giorni di fila¦{n} days in a row¦{n} días seguidos
Il clan aiuta a costruire una volta al giorno: torna domani¦The clan helps with building once a day: come back tomorrow¦El clan ayuda a construir una vez al día: vuelve mañana
Oggi¦Today¦Hoy
Ieri¦Yesterday¦Ayer
Apro la chat...¦Opening the chat...¦Abriendo el chat...
Ancora nessun messaggio: saluta tu!¦No messages yet: say hello!¦Aún no hay mensajes: ¡saluda tú!
Non inviato¦Not sent¦No enviado
Scrivi troppo in fretta: aspetta un momento¦You're typing too fast: wait a moment¦Escribes demasiado rápido: espera un momento
{n} ti ha mandato una faccina¦{n} sent you a face¦{n} te ha enviado una carita
Faccina¦Face¦Carita
Scrivi un messaggio¦Write a message¦Escribe un mensaje
Le strade non passano sopra edifici e decorazioni¦Paths can't go over buildings and decorations¦Los caminos no pasan por encima de edificios y decoraciones
Domani¦Tomorrow¦Mañana
Qui passa una strada¦There's a path here¦Aquí hay un camino
Si sblocca con {n} giorni di fila¦Unlocks with {n} days in a row¦Se desbloquea con {n} días seguidos
Ne hai già cinque: togline uno¦You already have five: remove one¦Ya tienes cinco: quita uno
Suoni e musica¦Sound and music¦Sonido y música
Musica di sottofondo¦Background music¦Música de fondo
Volume della musica¦Music volume¦Volumen de la música
Cornice¦Frame¦Marco
Il forno è acceso!¦The oven is lit!¦¡El horno está encendido!
Apri l'app ogni giorno: il premio cresce sempre. Se salti un giorno si riparte da capo.¦Open the app every day: the prize keeps growing. Skip a day and you start over.¦Abre la app cada día: el premio siempre crece. Si te saltas un día, empiezas de nuevo.
G. {n}¦Day {n}¦Día {n}
Nell'app¦In the app¦En la app
punti aura¦aura points¦puntos de aura
Prossimi traguardi¦Next milestones¦Próximas metas
{n} giorni¦{n} days¦{n} días
Ritira il premio¦Collect the prize¦Recoger el premio
Torna domani per il prossimo¦Come back tomorrow for the next¦Vuelve mañana a por el siguiente
+{a} punti aura e un carico per Rise of Pizza¦+{a} aura points and a shipment for Rise of Pizza¦+{a} puntos de aura y un cargamento para Rise of Pizza
{n} giorni di fila: hai sbloccato cose nuove!¦{n} days in a row: you unlocked new things!¦{n} días seguidos: ¡has desbloqueado cosas nuevas!
Si sbloccano con i giorni di fila. Il tuo massimo è {n}.¦They unlock with days in a row. Your best is {n}.¦Se desbloquean con días seguidos. Tu máximo es {n}.
Nessuna¦None¦Ninguno
Brace¦Embers¦Brasas
Lava¦Lava¦Lava
Foglie di basilico¦Basil leaves¦Hojas de albahaca
Fetta di pizza¦Pizza slice¦Porción de pizza
Salvagente¦Life ring¦Salvavidas
Cappello da chef¦Chef's hat¦Gorro de chef
Papera pizzaiola¦Pizza duck¦Pato pizzero
Messaggio in bottiglia¦Message in a bottle¦Mensaje en una botella
Zattera di grissini¦Breadstick raft¦Balsa de grisines
Barchetta di crosta¦Crust boat¦Barquita de masa
Forno galleggiante¦Floating oven¦Horno flotante
Balena melanzana¦Aubergine whale¦Ballena berenjena
Galeone pizzaiolo¦Pizza galleon¦Galeón pizzero
Ciao!¦Hi!¦¡Hola!
Andiamo dal boss?¦Shall we fight the boss?¦¿Vamos a por el jefe?
Bella isola!¦Nice island!¦¡Qué isla tan bonita!
Grazie del regalo!¦Thanks for the gift!¦¡Gracias por el regalo!
Ci sono¦I'm here¦Aquí estoy
A dopo!¦See you later!¦¡Hasta luego!
`.trim().split('\n').filter(Boolean).forEach(r => { const [it, en, es] = r.split('¦'); DIZ.en[it] = en; DIZ.es[it] = es; });
