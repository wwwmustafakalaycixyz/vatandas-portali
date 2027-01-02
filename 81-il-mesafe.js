const provinces=[
["01","Adana","322","Akdeniz",37.0,35.32,"Taş Köprü, Sabancı Camii, Varda Köprüsü","Adana kebabı, şalgam"],
["02","Adıyaman","416","Güneydoğu Anadolu",37.76,38.28,"Nemrut, Cendere Köprüsü","Çiğ köfte, Adıyaman tavası"],
["03","Afyonkarahisar","272","Ege",38.75,30.54,"Afyon Kalesi, Frig Vadisi","Sucuk, kaymak"],
["04","Ağrı","472","Doğu Anadolu",39.72,43.05,"İshak Paşa Sarayı, Ağrı Dağı","Abdigör köftesi"],
["05","Amasya","358","Karadeniz",40.65,35.83,"Kral Kaya Mezarları","Amasya elması"],
["06","Ankara","312","İç Anadolu",39.93,32.86,"Anıtkabir, Anadolu Medeniyetleri Müzesi","Ankara tavası"],
["07","Antalya","242","Akdeniz",36.88,30.70,"Kaleiçi, Aspendos","Piyaz, kabak tatlısı"],
["08","Artvin","466","Karadeniz",41.18,41.82,"Karagöl, Mençuna Şelalesi","Kuymak, bal"],
["09","Aydın","256","Ege",37.84,27.85,"Efeso, Didim","İncir, yuvarlama"],
["10","Balıkesir","266","Marmara",39.65,27.88,"Kaz Dağları, Cunda","Höşmerim, tost"],
["11","Bilecik","228","Marmara",40.14,29.98,"Söğüt, Harmankaya","Lokum, mantı"],
["12","Bingöl","426","Doğu Anadolu",38.88,40.50,"Yüzen Adalar","Bingöl balı"],
["13","Bitlis","434","Doğu Anadolu",38.40,42.11,"Ahlat, Nemrut Gölü","Büryan"],
["14","Bolu","374","Karadeniz",40.73,31.61,"Abant, Yedigöller","Mengen pilavı"],
["15","Burdur","248","Akdeniz",37.72,30.29,"Salda, Sagalassos","Burdur şiş"],
["16","Bursa","224","Marmara",40.18,29.06,"Uludağ, Cumalıkızık","İskender, kestane şekeri"],
["17","Çanakkale","286","Marmara",40.15,26.41,"Troya, Gelibolu","Ezine peyniri"],
["18","Çankırı","376","İç Anadolu",40.60,33.61,"Tuz Mağarası","Yaren güveci"],
["19","Çorum","364","Karadeniz",40.55,34.95,"Hattuşa, Alacahöyük","Leblebi"],
["20","Denizli","258","Ege",37.77,29.09,"Pamukkale","Denizli kebabı"],
["21","Diyarbakır","412","Güneydoğu Anadolu",37.91,40.23,"Sur, On Gözlü Köprü","Ciğer kebabı"],
["22","Edirne","284","Marmara",41.68,26.56,"Selimiye, Meriç Köprüsü","Tava ciğeri"],
["23","Elazığ","424","Doğu Anadolu",38.67,39.22,"Harput, Hazar Gölü","Harput köftesi"],
["24","Erzincan","446","Doğu Anadolu",39.75,39.49,"Girlevik, Kemaliye","Tulum peyniri"],
["25","Erzurum","442","Doğu Anadolu",39.90,41.27,"Çifte Minare, Palandöken","Cağ kebabı"],
["26","Eskişehir","222","İç Anadolu",39.77,30.52,"Odunpazarı","Çibörek"],
["27","Gaziantep","342","Güneydoğu Anadolu",37.06,37.38,"Zeugma, Kale","Baklava"],
["28","Giresun","454","Karadeniz",40.91,38.39,"Giresun Adası","Fındık"],
["29","Gümüşhane","456","Karadeniz",40.46,39.48,"Karaca Mağarası","Pestil"],
["30","Hakkâri","438","Doğu Anadolu",37.57,43.74,"Cilo Dağları","Otlu peynir"],
["31","Hatay","326","Akdeniz",36.20,36.16,"Antakya, Titus Tüneli","Künefe"],
["32","Isparta","246","Akdeniz",37.76,30.55,"Eğirdir Gölü","Gül ürünleri"],
["33","Mersin","324","Akdeniz",36.80,34.64,"Kızkalesi, Cennet-Cehennem","Tantuni"],
["34","İstanbul","212","Marmara",41.01,28.98,"Ayasofya, Topkapı","Balık ekmek"],
["35","İzmir","232","Ege",38.42,27.14,"Efes, Kemeraltı","Boyoz"],
["36","Kars","474","Doğu Anadolu",40.60,43.10,"Ani, Çıldır Gölü","Kars kaşarı"],
["37","Kastamonu","366","Karadeniz",41.39,33.78,"Valla Kanyonu","Etli ekmek"],
["38","Kayseri","352","İç Anadolu",38.73,35.48,"Erciyes, Kültepe","Mantı"],
["39","Kırklareli","288","Marmara",41.73,27.22,"İğneada","Hardaliye"],
["40","Kırşehir","386","İç Anadolu",39.15,34.16,"Cacabey Medresesi","Çullama"],
["41","Kocaeli","262","Marmara",40.76,29.94,"Kartepe","Pişmaniye"],
["42","Konya","332","İç Anadolu",37.87,32.48,"Mevlana, Çatalhöyük","Etli ekmek"],
["43","Kütahya","274","Ege",39.42,29.98,"Aizanoi","Cimcik"],
["44","Malatya","422","Doğu Anadolu",38.35,38.31,"Levent Vadisi","Kayısı"],
["45","Manisa","236","Ege",38.61,27.43,"Spil, Sardes","Mesir macunu"],
["46","Kahramanmaraş","344","Akdeniz",37.58,36.93,"Başkonuş, Kale","Dondurma"],
["47","Mardin","482","Güneydoğu Anadolu",37.31,40.73,"Eski Mardin, Dara","Kaburga"],
["48","Muğla","252","Ege",37.21,28.36,"Ölüdeniz, Bodrum","Çökertme kebabı"],
["49","Muş","436","Doğu Anadolu",38.74,41.49,"Malazgirt","Muş köftesi"],
["50","Nevşehir","384","İç Anadolu",38.62,34.71,"Göreme, Derinkuyu","Testi kebabı"],
["51","Niğde","388","İç Anadolu",37.97,34.68,"Aladağlar","Niğde tavası"],
["52","Ordu","452","Karadeniz",40.98,37.88,"Boztepe","Fındık"],
["53","Rize","464","Karadeniz",41.02,40.52,"Ayder, Zilkale","Muhlama"],
["54","Sakarya","264","Marmara",40.76,30.39,"Sapanca","Islama köfte"],
["55","Samsun","362","Karadeniz",41.29,36.33,"Bandırma, Amisos","Pideler"],
["56","Siirt","484","Güneydoğu Anadolu",37.93,41.94,"Botan Kanyonu","Perde pilavı"],
["57","Sinop","368","Karadeniz",42.03,35.15,"Cezaevi, Hamsilos","Mantı"],
["58","Sivas","346","İç Anadolu",39.75,37.01,"Divriği, Kongre Müzesi","Köfte"],
["59","Tekirdağ","282","Marmara",40.98,27.51,"Rakoczi, Şarköy","Köfte"],
["60","Tokat","356","Karadeniz",40.31,36.55,"Ballıca Mağarası","Tokat kebabı"],
["61","Trabzon","462","Karadeniz",41.00,39.72,"Sümela, Uzungöl","Hamsi"],
["62","Tunceli","428","Doğu Anadolu",39.11,39.55,"Munzur Vadisi","Gulik"],
["63","Şanlıurfa","414","Güneydoğu Anadolu",37.16,38.79,"Göbeklitepe, Balıklıgöl","Urfa kebabı"],
["64","Uşak","276","Ege",38.68,29.41,"Ulubey, Blaundus","Tarhana"],
["65","Van","432","Doğu Anadolu",38.50,43.38,"Akdamar, Van Kalesi","Van kahvaltısı"],
["66","Yozgat","354","İç Anadolu",39.82,34.81,"Çamlık","Testi kebabı"],
["67","Zonguldak","372","Karadeniz",41.45,31.79,"Gökgöl Mağarası","Mancar"],
["68","Aksaray","382","İç Anadolu",38.37,34.03,"Ihlara, Sultanhanı","Siron"],
["69","Bayburt","458","Karadeniz",40.26,40.22,"Baksı, Dede Korkut","Galacoş"],
["70","Karaman","338","İç Anadolu",37.18,33.22,"Karaman Kalesi","Batırık"],
["71","Kırıkkale","318","İç Anadolu",39.85,33.51,"Çeşnigir Köprüsü","Keskin tavası"],
["72","Batman","488","Güneydoğu Anadolu",37.88,41.13,"Hasankeyf","Perde pilavı"],
["73","Şırnak","486","Güneydoğu Anadolu",37.52,42.46,"Cizre, Cudi Dağı","Kutlık"],
["74","Bartın","378","Karadeniz",41.63,32.34,"Amasra","Amasra salatası"],
["75","Ardahan","478","Doğu Anadolu",41.11,42.70,"Çıldır Gölü","Kaz eti"],
["76","Iğdır","476","Doğu Anadolu",39.92,44.05,"Ağrı manzarası","Kayısı"],
["77","Yalova","226","Marmara",40.65,29.27,"Yürüyen Köşk","Yalova sütlüsü"],
["78","Karabük","370","Karadeniz",41.20,32.62,"Safranbolu","Lokum"],
["79","Kilis","348","Güneydoğu Anadolu",36.72,37.12,"Oylum Höyüğü","Kilis tava"],
["80","Osmaniye","328","Akdeniz",37.07,36.25,"Karatepe, Kastabala, Düziçi","Yer fıstığı, tirşik"],
["81","Düzce","380","Karadeniz",40.84,31.16,"Konuralp, Güzeldere","Düzce köftesi"]
];
const $=id=>document.getElementById(id);
const fmt=n=>Number(n||0).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})+" TL";
const options=provinces.map(p=>`<option value="${p[0]}">${p[0]} - ${p[1]}</option>`).join("");
$("fromCity").innerHTML=options;$("toCity").innerHTML=options;
$("fromCity").value="80";$("toCity").value="06";
function haversine(a,b,c,d){const R=6371,r=Math.PI/180,dl=(c-a)*r,dLon=(d-b)*r,x=Math.sin(dl/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
function calc(){
 const a=provinces.find(p=>p[0]===$("fromCity").value),b=provinces.find(p=>p[0]===$("toCity").value);
 const air=haversine(a[4],a[5],b[4],b[5]),road=a[0]==b[0]?0:Math.round(air*1.28),hours=road/85;
 const h=Math.floor(hours),m=Math.round((hours-h)*60),liters=road/100*(Number($("cons").value)||0),cost=liters*(Number($("price").value)||0);
 $("distKpis").innerHTML=`<div class="kpi"><span>Kuş uçuşu</span><strong>${Math.round(air)} km</strong></div><div class="kpi"><span>Tahmini karayolu</span><strong>${road} km</strong></div><div class="kpi"><span>Yaklaşık süre</span><strong>${h} sa ${m} dk</strong></div><div class="kpi"><span>Yakıt (${liters.toFixed(1)} Lt)</span><strong>${fmt(cost)}</strong></div>`;
}
function render(){
 const q=$("q").value.toLocaleLowerCase("tr").trim(),region=$("region").value;
 const rows=provinces.filter(p=>(!region||p[3]==region)&&(!q||p.join(" ").toLocaleLowerCase("tr").includes(q)));
 $("provinceRows").innerHTML=rows.map(p=>`<tr><td><strong>${p[0]}</strong></td><td><strong>${p[1]}</strong></td><td>0${p[2]}</td><td>${p[3]}</td><td>${p[6]}</td><td>${p[7]}</td></tr>`).join("")||`<tr><td colspan="6">Sonuç bulunamadı.</td></tr>`;
}
$("swap").addEventListener("click",()=>{const v=$("fromCity").value;$("fromCity").value=$("toCity").value;$("toCity").value=v;calc()});
["fromCity","toCity","cons","price"].forEach(id=>$(id).addEventListener("input",calc));
["q","region"].forEach(id=>$(id).addEventListener("input",render));
calc();render();
