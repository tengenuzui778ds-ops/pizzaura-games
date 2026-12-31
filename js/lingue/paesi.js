/* Paesi per il quiz: codice|capitale it|capitale en|capitale es|continente|difficoltà (0 facile, 1 media, 2 difficile).
   I nomi dei paesi li dà il telefono (Intl). Le bandiere (flag-icons, MIT) sono tutte in img/bandiere.webp, 12 per riga, nello stesso ordine. */
const PAESI = `it|Roma|Rome|Roma|eu|0
fr|Parigi|Paris|París|eu|0
de|Berlino|Berlin|Berlín|eu|0
gb|Londra|London|Londres|eu|0
ie|Dublino|Dublin|Dublín|eu|0
be|Bruxelles|Brussels|Bruselas|eu|0
nl|Amsterdam|Amsterdam|Ámsterdam|eu|0
ch|Berna|Bern|Berna|eu|0
at|Vienna|Vienna|Viena|eu|0
pl|Varsavia|Warsaw|Varsovia|eu|0
cz|Praga|Prague|Praga|eu|1
hu|Budapest|Budapest|Budapest|eu|1
ro|Bucarest|Bucharest|Bucarest|eu|1
bg|Sofia|Sofia|Sofía|eu|1
gr|Atene|Athens|Atenas|eu|0
se|Stoccolma|Stockholm|Estocolmo|eu|0
no|Oslo|Oslo|Oslo|eu|0
dk|Copenaghen|Copenhagen|Copenhague|eu|0
fi|Helsinki|Helsinki|Helsinki|eu|1
is|Reykjavík|Reykjavik|Reikiavik|eu|1
ua|Kiev|Kyiv|Kiev|eu|1
ee|Tallinn|Tallinn|Tallin|eu|2
lv|Riga|Riga|Riga|eu|2
lt|Vilnius|Vilnius|Vilna|eu|2
al|Tirana|Tirana|Tirana|eu|2
jp|Tokyo|Tokyo|Tokio|as|0
cn|Pechino|Beijing|Pekín|as|0
kr|Seul|Seoul|Seúl|as|0
in|Nuova Delhi|New Delhi|Nueva Delhi|as|0
th|Bangkok|Bangkok|Bangkok|as|1
vn|Hanoi|Hanoi|Hanói|as|1
id|Giacarta|Jakarta|Yakarta|as|1
tr|Ankara|Ankara|Ankara|as|0
sg|Singapore|Singapore|Singapur|as|1
ph|Manila|Manila|Manila|as|1
qa|Doha|Doha|Doha|as|1
ae|Abu Dhabi|Abu Dhabi|Abu Dabi|as|1
eg|Il Cairo|Cairo|El Cairo|af|0
ma|Rabat|Rabat|Rabat|af|0
tn|Tunisi|Tunis|Túnez|af|1
ng|Abuja|Abuja|Abuya|af|1
ke|Nairobi|Nairobi|Nairobi|af|1
sn|Dakar|Dakar|Dakar|af|1
gh|Accra|Accra|Acra|af|1
et|Addis Abeba|Addis Ababa|Adís Abeba|af|1
us|Washington|Washington, D.C.|Washington D. C.|na|0
ca|Ottawa|Ottawa|Ottawa|na|0
cu|L'Avana|Havana|La Habana|na|0
jm|Kingston|Kingston|Kingston|na|0
pa|Panama|Panama City|Panamá|na|1
br|Brasilia|Brasília|Brasilia|sa|0
ar|Buenos Aires|Buenos Aires|Buenos Aires|sa|0
cl|Santiago|Santiago|Santiago|sa|1
co|Bogotá|Bogotá|Bogotá|sa|1
pe|Lima|Lima|Lima|sa|1
uy|Montevideo|Montevideo|Montevideo|sa|1
au|Canberra|Canberra|Canberra|oc|0
nz|Wellington|Wellington|Wellington|oc|0
pt|Lisbona|Lisbon|Lisboa|eu|0
es|Madrid|Madrid|Madrid|eu|0
mx|Città del Messico|Mexico City|Ciudad de México|na|0
ru|Mosca|Moscow|Moscú|eu|0
hr|Zagabria|Zagreb|Zagreb|eu|1
rs|Belgrado|Belgrade|Belgrado|eu|1
lu|Lussemburgo|Luxembourg|Luxemburgo|eu|1
si|Lubiana|Ljubljana|Liubliana|eu|1
sk|Bratislava|Bratislava|Bratislava|eu|1
mk|Skopje|Skopje|Skopie|eu|2
by|Minsk|Minsk|Minsk|eu|2
mt|La Valletta|Valletta|La Valeta|eu|1
sa|Riad|Riyadh|Riad|as|1
pk|Islamabad|Islamabad|Islamabad|as|1
ir|Teheran|Tehran|Teherán|as|1
iq|Baghdad|Baghdad|Bagdad|as|1
kz|Astana|Astana|Astaná|as|2
mn|Ulan Bator|Ulaanbaatar|Ulán Bator|as|2
np|Kathmandu|Kathmandu|Katmandú|as|2
mm|Naypyidaw|Naypyidaw|Naipyidó|as|2
la|Vientiane|Vientiane|Vientián|as|2
kh|Phnom Penh|Phnom Penh|Nom Pen|as|2
bd|Dacca|Dhaka|Daca|as|2
ge|Tbilisi|Tbilisi|Tiflis|as|2
am|Yerevan|Yerevan|Ereván|as|2
az|Baku|Baku|Bakú|as|2
uz|Tashkent|Tashkent|Taskent|as|2
jo|Amman|Amman|Amán|as|2
lb|Beirut|Beirut|Beirut|as|2
om|Mascate|Muscat|Mascate|as|2
bh|Manama|Manama|Manama|as|2
dz|Algeri|Algiers|Argel|af|1
mz|Maputo|Maputo|Maputo|af|2
zm|Lusaka|Lusaka|Lusaka|af|2
zw|Harare|Harare|Harare|af|2
ug|Kampala|Kampala|Kampala|af|2
rw|Kigali|Kigali|Kigali|af|2
cd|Kinshasa|Kinshasa|Kinsasa|af|2
cm|Yaoundé|Yaoundé|Yaundé|af|2
ci|Yamoussoukro|Yamoussoukro|Yamusukro|af|2
ml|Bamako|Bamako|Bamako|af|2
mg|Antananarivo|Antananarivo|Antananarivo|af|2
bw|Gaborone|Gaborone|Gaborone|af|2
na|Windhoek|Windhoek|Windhoek|af|2
ga|Libreville|Libreville|Libreville|af|2
sc|Victoria|Victoria|Victoria|af|2
mu|Port Louis|Port Louis|Port Louis|af|2
ve|Caracas|Caracas|Caracas|sa|1
ec|Quito|Quito|Quito|sa|1
py|Asunción|Asunción|Asunción|sa|2
sr|Paramaribo|Paramaribo|Paramaribo|sa|2
gy|Georgetown|Georgetown|Georgetown|sa|2
cr|San José|San José|San José|na|1
do|Santo Domingo|Santo Domingo|Santo Domingo|na|1
hn|Tegucigalpa|Tegucigalpa|Tegucigalpa|na|2
tt|Port of Spain|Port of Spain|Puerto España|na|2
bs|Nassau|Nassau|Nasáu|na|2
bb|Bridgetown|Bridgetown|Bridgetown|na|2
fj|Suva|Suva|Suva|oc|2
ws|Apia|Apia|Apia|oc|2
to|Nuku'alofa|Nukuʻalofa|Nukualofa|oc|2
pg|Port Moresby|Port Moresby|Port Moresby|oc|2`.split('\n').map((r, i) => { const [c, it, en, es, k, d] = r.split('|'); return { c, cap: { it, en, es }, k, d: +d, x: i % 12, y: Math.floor(i / 12) }; });
const bandiera = (p, cls = '') => `<i class="bandiera ${cls}" style="--x:${p.x};--y:${p.y}"></i>`;
const CONT = { eu: 'Europa', as: 'Asia', af: 'Africa', na: 'America del Nord', sa: 'America del Sud', oc: 'Oceania' };
