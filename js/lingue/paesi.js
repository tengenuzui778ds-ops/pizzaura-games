/* Paesi per il quiz: codice|capitale it|capitale en|capitale es|continente. I nomi dei paesi li dà il telefono (Intl). */
const PAESI = `it|Roma|Rome|Roma|eu
fr|Parigi|Paris|París|eu
de|Berlino|Berlin|Berlín|eu
gb|Londra|London|Londres|eu
ie|Dublino|Dublin|Dublín|eu
be|Bruxelles|Brussels|Bruselas|eu
nl|Amsterdam|Amsterdam|Ámsterdam|eu
ch|Berna|Bern|Berna|eu
at|Vienna|Vienna|Viena|eu
pl|Varsavia|Warsaw|Varsovia|eu
cz|Praga|Prague|Praga|eu
hu|Budapest|Budapest|Budapest|eu
ro|Bucarest|Bucharest|Bucarest|eu
bg|Sofia|Sofia|Sofía|eu
gr|Atene|Athens|Atenas|eu
se|Stoccolma|Stockholm|Estocolmo|eu
no|Oslo|Oslo|Oslo|eu
dk|Copenaghen|Copenhagen|Copenhague|eu
fi|Helsinki|Helsinki|Helsinki|eu
is|Reykjavík|Reykjavik|Reikiavik|eu
ua|Kiev|Kyiv|Kiev|eu
ee|Tallinn|Tallinn|Tallin|eu
lv|Riga|Riga|Riga|eu
lt|Vilnius|Vilnius|Vilna|eu
al|Tirana|Tirana|Tirana|eu
jp|Tokyo|Tokyo|Tokio|as
cn|Pechino|Beijing|Pekín|as
kr|Seul|Seoul|Seúl|as
in|Nuova Delhi|New Delhi|Nueva Delhi|as
th|Bangkok|Bangkok|Bangkok|as
vn|Hanoi|Hanoi|Hanói|as
id|Giacarta|Jakarta|Yakarta|as
tr|Ankara|Ankara|Ankara|as
sg|Singapore|Singapore|Singapur|as
ph|Manila|Manila|Manila|as
qa|Doha|Doha|Doha|as
ae|Abu Dhabi|Abu Dhabi|Abu Dabi|as
eg|Il Cairo|Cairo|El Cairo|af
ma|Rabat|Rabat|Rabat|af
tn|Tunisi|Tunis|Túnez|af
ng|Abuja|Abuja|Abuya|af
ke|Nairobi|Nairobi|Nairobi|af
sn|Dakar|Dakar|Dakar|af
gh|Accra|Accra|Acra|af
et|Addis Abeba|Addis Ababa|Adís Abeba|af
us|Washington|Washington, D.C.|Washington D. C.|na
ca|Ottawa|Ottawa|Ottawa|na
cu|L'Avana|Havana|La Habana|na
jm|Kingston|Kingston|Kingston|na
pa|Panama|Panama City|Panamá|na
br|Brasilia|Brasília|Brasilia|sa
ar|Buenos Aires|Buenos Aires|Buenos Aires|sa
cl|Santiago|Santiago|Santiago|sa
co|Bogotá|Bogotá|Bogotá|sa
pe|Lima|Lima|Lima|sa
uy|Montevideo|Montevideo|Montevideo|sa
au|Canberra|Canberra|Canberra|oc
nz|Wellington|Wellington|Wellington|oc`.split('\n').map(r => { const [c, it, en, es, k] = r.split('|'); return { c, cap: { it, en, es }, k }; });
const CONT = { eu: 'Europa', as: 'Asia', af: 'Africa', na: 'America del Nord', sa: 'America del Sud', oc: 'Oceania' };
