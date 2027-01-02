/* Traduzioni della versione 4.0: comandanti in 3D. Italiano¦inglese¦spagnolo */
`
Trascina per girarlo, toccalo per vederlo combattere¦Drag to turn, tap to see the attacks¦Arrastra para girarlo, tócalo para verlo combatir
`.trim().split('\n').filter(Boolean).forEach(r => { const [it, en, es] = r.split('¦'); DIZ.en[it] = en; DIZ.es[it] = es; });
