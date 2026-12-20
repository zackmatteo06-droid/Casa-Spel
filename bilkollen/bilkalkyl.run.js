
var __stub=function(){var f=function(){};return new Proxy(f,{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return ""};
 if(k==="value"||k==="textContent"||k==="innerHTML")return "";if(k==="length")return 0;if(k===Symbol.iterator)return function*(){};
 if(k==="then")return undefined;return __stub()},set:function(){return true},apply:function(){return __stub()},construct:function(){return __stub()}})};
var document=__stub(),window={},localStorage={getItem:function(){return null},setItem:function(){}},
 location={protocol:"file:",search:"",hostname:"",href:"",pathname:"/"},navigator={language:"sv-SE"},history={replaceState:function(){},pushState:function(){}};
var matchMedia=function(){return {matches:false,addEventListener:function(){}}},requestAnimationFrame=function(){},setTimeout=function(){},
 clearTimeout=function(){},MutationObserver=function(){this.observe=function(){}},fetch=function(){return new Promise(function(){})};
var URLSearchParams=function(){this.get=function(){return null}},URL=function(u){this.href=String(u);this.searchParams=new URLSearchParams()};
var __OUT=(function(){

/* ---------- Språk ---------- */
const LANG_DEFAULT="sv";
let LANG=LANG_DEFAULT;
/* Byggda sidor (bygg.py) har en JSON-ruta id="bk-page": sidans språk, adressen till sidan på det andra språket,
   bildmapp, länkar till modellsidorna och chattens adress. Utan den (fristående fil) gäller standardvärdena. */
const SITECFG=(()=>{try{const el=document.getElementById("bk-page");return el?JSON.parse(el.textContent):null}catch(e){return null}})();
(function(){
  if(SITECFG&&SITECFG.lang){LANG=SITECFG.lang;return}
  let h="";try{h=(location.hash||"").replace("#","").toLowerCase()}catch(e){}
  if(h==="en"||h==="sv"){LANG=h;return}
  try{const st=localStorage.getItem("bk-lang");if(st==="en"||st==="sv")LANG=st}catch(e){}
})();

const T={
sv:{
 langBtn:"EN",langAria:"Switch to English",
 searchPh:"Sök modell",searchPhS:"Sök",searchAria:"Sök bilmodell",searchList:"Sökförslag",
 h1:"Vad kostar bilen egentligen per månad?",
 intro:"Ange vad du vill lägga. Vi jämför nya och begagnade bilar med verkliga annonspriser och dagens bränslepriser, räknar med värdeminskning, drivmedel, skatt, försäkring och service och ger varje bil ett prisvärdhetsbetyg från A till E, där månadskostnaden vägs mot kvalitet, design, komfort, lyx och mer. All data är anpassad för den svenska marknaden: svenska annonser och nypriser, svenska skatter, bränslepriser, försäkrings- och servicekostnader.",
 proto:"Svensk marknad · annonsdata okt 2026",factsLink:n=>`Fakta, begagnatpriser och vanliga fel för ${n}`,
 panel:"Dina ramar",reset:"Återställ",
 yearsQ:"Hur länge äger du bilen?",y1:"1 år",y10:"10 år",
 maxPrice:"Max inköpspris",cur:"kr",maxMonth:"Max kostnad per månad",curMo:"kr/mån",maxMonthHint:"Allt inräknat: värdeminskning, drift och underhåll.",
 type:"Biltyp",typeHint:"Siffran visar hur många som passar dina ramar.",
 mkH:"Begagnatpriser i annonser",mkP:(n,src)=>`Underlag: ${n} annonser från bilhandlare och privatpersoner (${src}, aug–okt 2026).`,mkYear:"Årsmodell",mkYearS:"År",mkPriceS:"Pris",mkAdsS:"Antal",mkMed:"Medianpris",mkAvg:"Snittpris",mkTyp:"Typiskt pris",mkAds:"Annonser",mkMil:"Miltal",mkSel:"Valt",mkNoteUsed:v=>`Annonspriserna gäller alla utföranden och är utgångspriser, inte slutpriser. För utförandet du valt räknar vi med ${v}.`,mkNoteNew:(v,d)=>d?`Annonspriserna gäller alla utföranden och är utgångspriser, inte slutpriser. Nya bilar av modellen annonseras i snitt ${Math.abs(d)} % ${d<0?"under":"över"} listpriset, så som ny räknar vi med ${v}. Restvärdet räknas fram ur annonspriserna.`:`Annonspriserna gäller alla utföranden och är utgångspriser, inte slutpriser. Som ny räknar vi med listpriset ${v}, och restvärdet räknas fram ur annonspriserna.`,srcDk:"danska annonser omräknade till svensk prisnivå",srcFi:"finska annonser omräknade till svensk prisnivå",srcBl:"i första hand Blocket",srcAu:"AutoUncle",srcAuO:"andra svenska annonser på AutoUncle",mkNone:"Det finns för få annonser för den här modellen för att räkna på. Begagnatpris och restvärde är uppskattade.",milHint:"Snittet i Sverige är 1 243 mil per år (Trafikanalys 2025). Körsträckan påverkar också försäkringen, i steg om 500 mil.",
 luxQ:"Hur lyxig?",sportQ:"Hur sportig?",luxLo:"Enkel",spLo:"Lugn",luxHi:"Extremt lyxig",spHi:"Extremt sportig",anyLvl:"Spelar ingen roll",
 lvlHint:"Vi visar bilar som når nivån och väljer det billigaste utförandet av varje bil som gör det.",
 luxNames:["Enkel","Bekväm","Premium","Lyxig","Extremt lyxig"],spNames:["Lugn","Pigg","Sportig","Mycket sportig","Extremt sportig"],
 luxLbl:"Lyx",sportLbl:"Sport",rLux:"Lyxnivå",rSport:"Sportighet",lvlSub:(l,n,top)=>`${l}: ${n.toLowerCase()}${top?"":" eller mer"}`,
 wLux:"inte lyxig nog",wSport:"inte sportig nog",wBoth:"inget utförande når båda nivåerna",
 tLux:(lv,n)=>(lv===1?"Strunta i lyxnivån":`Sänk lyxnivån till ${T.sv.luxNames[lv-1].toLowerCase()}`)+(n?` (${n} ${n===1?"bil":"bilar"})`:""),
 tSport:(lv,n)=>(lv===1?"Strunta i sportnivån":`Sänk sportnivån till ${T.sv.spNames[lv-1].toLowerCase()}`)+(n?` (${n} ${n===1?"bil":"bilar"})`:""),
 cType:"biltypen",cFuel:"drivmedlet",cLux:"lyxnivån",cSport:"sportnivån",noRating:"Ingen uppgift",
 cond:"Ny eller begagnad",minYear:"Äldsta årsmodell",minYearHint:"Vi väljer den årsmodell som passar dig bäst för varje bil. Du kan byta inne på bilen.",
 fuel:"Drivmedel",fuelHint:"Välj inget för att visa alla.",
 adv:"Körsträcka, egna bränslepriser och ränta",pubL:"Elbil: andel publik laddning",pubHint:"Snabbladdning kostar cirka 6,10 kr/kWh utan abonnemang. Vi räknar med att 15 % av elen laddas publikt. Skriv 0 om du alltid laddar hemma.",ageL:"Förarens ålder (år)",ageHint:"Försäkringen räknas för en förare som är 31–65 år. Unga förare betalar mer: i snitt 2,1 gånger så mycket vid 18–20 år, 1,6 gånger vid 21–25 och 1,2 gånger vid 26–30. Över 65 år cirka 8 % mindre (Zmarta, 35 000 helförsäkringar 2023–2025).",covL:"Försäkring",covHel:"Helförsäkring",covHalv:"Halvförsäkring",covTraf:"Bara trafikförsäkring",covHint:"Vi räknar med helförsäkring, som också betalar skador på din egen bil. Halvförsäkring kostar cirka 57 % av en helförsäkring och trafikförsäkring cirka 29 % (BilKoll 2026), men aldrig mer än helförsäkringen för samma bil. Med halvförsäkring betalar du själv skador på bilen när du kört på något, med trafikförsäkring också stöld, brand och glas. Den risken ingår inte i kalkylen. Har du billån kräver långivaren oftast helförsäkring.",locL:"Bostadsort",locCity:"Stockholmsområdet",locAvg:"Sverige i snitt",locRural:"Mindre ort eller glesbygd",wheelL:"Hjulskifte (sommar/vinter)",wheelSelf:"Byter själv",wheelShop:"På verkstad, ca 800 kr/år",wheelHotel:"Däckhotell, ca 2 000 kr/år",wheelHint:"Byter du hjulen själv kostar det inget extra. Ett hjulskifte på verkstad kostar ofta 300–550 kr, två gånger om året. Däckhotell med hjulskifte kostar ofta 900–1 500 kr per säsong, och för SUV och sportbilar räknar vi med 25 % mer (BilKoll och hurbra.se, 2026).",sellL:"När du säljer bilen",sellPriv:"Säljer privat",sellTrade:"Byter in hos en bilhandlare",sellHint:"Säljer du privat räknar vi restvärdet med annonspriset. Byter du in bilen hos en bilhandlare får du ungefär 85 % av det, eftersom handlaren ska täcka sin marginal (uppskattning: handlarens påslag är ofta 15–19 %).",locHint:"Försäkringen räknas för Sverige i snitt. I Stockholmsområdet kostar den cirka 25 % mer och på mindre orter och i glesbygd cirka 32 % mindre (Compricer, snittpremie per kommun 2025).",zoneL:"Elområde",zoneHint:"Hemmaladdningen räknas med elpriset i ditt elområde. Spotpriset var de senaste 12 månaderna i snitt 47 öre/kWh lägre i SE1, 46 öre lägre i SE2 och 33 öre högre i SE4 än i SE3 (med moms, vägt efter hur mycket el bilen drar varje månad). I SE1 är också energiskatten 12 öre/kWh lägre (avdrag i norra Sverige). Elbilen drar också mer el i ett kallare klimat: cirka 10 % mer i SE1 och 7 % mer i SE2, och 3 % mindre i SE4, än i SE3 (uppskattning).",rateL:"Ränta på pengarna",rateHint:"0 % räknar inte med någon ränta. Har du billån: skriv låneräntan. Betalar du kontant: skriv vad pengarna annars hade gett, till exempel sparräntan.",lCap:"Ränta på pengarna",sCap:"ränta",dist:"Körsträcka per år",distU:"mil",petrol:"Bensin",diesel:"Diesel",curL:"kr/l",elec:"El, hemmaladdning",curKwh:"kr/kWh",
 sortBy:"Sortera efter",sValue:"Mest prisvärd",sMonth:"Lägst per månad",sPrice:"Lägst inköp",how:"Så räknar vi",
 howHtml:`<dl>
  <dt>Värdeminskning</dt><dd>Inköpspriset minus beräknat restvärde. Hur snabbt varje modell tappar i värde räknar vi fram ur vad bilarna kostar i annonser i dag, årsmodell för årsmodell. Första året tappar bilen mest, sedan avtar takten. Restvärdet beror också på hur långt du kör: för varje 1 000 mil som bilen har gått mer än en typisk bil i samma ålder när du säljer den blir den cirka 2 procent mindre värd, och tvärtom. Så mycket skiljer annonspriserna för samma modell och årsmodell. Vi har kontrollerat det på ett andra sätt: jämför man årsmodellernas medianpris och medianmiltal för samma modell (854 årsmodeller med minst 5 annonser, 1–12 år gamla) blir effekten 2,2–2,3 procent per 1 000 mil, ungefär lika för bensin, diesel och hybrider och något högre för el- och laddhybrider (cirka 3 procent, men med stor osäkerhet). Vi behåller 2 procent. I bilvyn ser du hur långt bilen har gått när du säljer den och hur mycket det ändrar restvärdet. Restvärdet är vad bilen kostar i annonserna, alltså ungefär vad du får om du säljer privat. Byter du in bilen hos en bilhandlare får du mindre, eftersom handlaren ska tjäna på att sälja den vidare: under Avancerade val kan du välja inbyte, och då räknar vi med 85 procent av annonspriset. Det är vår uppskattning utifrån att handlarens påslag ofta är 15–19 procent (<a href="https://carup.se/darfor-ar-inbytespriset-pa-din-bil-sa-mycket-lagre/" target="_blank" rel="noopener">CarUp</a>, sep 2025) och att handlare köper in för 75–90 procent av vad de säljer för (<a href="https://minbilkoll.se/guide/inbytesvarde-bil" target="_blank" rel="noopener">BilKoll</a>, aug 2026). Prutning räknar vi inte med, eftersom du troligen prutar ungefär lika mycket när du köper som köparen gör när du säljer. Laddhybridversioner av modeller som annars har bensin-, diesel- eller hybridmotor tappar mer de första åren: i annonserna ligger laddhybriden cirka 8 procent lägre än modellens andra motorer vid 1 år och cirka 11 procent lägre från 2 år (jämfört med varje motors eget nypris; 140 årsmodeller där båda har minst 3 annonser, kontrollerat dec 2026). Sedan växer skillnaden inte. Därför räknar vi med det extra tappet de två första åren och därefter samma takt som för modellen.</dd>
  <dt>Begagnade bilar</dt><dd>Begagnatpriserna bygger i första hand på annonser på <a href="https://www.blocket.se/mobility/search/car" target="_blank" rel="noopener">Blocket</a>. I oktober 2026 gick vi igenom cirka 41 700 svenska annonser för alla årsmodeller på <a href="https://www.autouncle.se" target="_blank" rel="noopener">AutoUncle</a>, som visar vilken sajt varje annons ligger på. Ungefär hälften, 20 900 annonser, ligger på Blocket. För varje årsmodell använder vi medianpriset i Blocket-annonserna när det finns minst fem, vilket gäller 73 procent av årsmodellerna. Annars använder vi övriga svenska annonser från bilhandlare och sajter som Bytbil och Wayke, eller priser från <a href="https://minbilkoll.se" target="_blank" rel="noopener">BilKoll</a> som vi hämtade i augusti–oktober 2026. Där det ändå finns för få svenska annonser för en årsmodell använder vi annonser från Finland, och för elbilar även från Danmark. Priserna räknas om till svensk prisnivå med hjälp av tolv modeller som säljs i alla tre länderna. Danska bensin- och dieselbilar används inte, eftersom registreringsskatten gör dem för dyra att jämföra. Inköpspriset för en begagnad bil utgår från annonserna för just den årsmodellen: vi jämför varje annons med nypriset för samma motor och utrustning och räknar om medianen till utförandet du väljer. Har årsmodellen få annonser vägs en värdeminskningskurva för hela modellen in, och Blocket-annonser väger tyngre än andra. Priset går aldrig under vad de billigare annonserna med samma eller högre miltal kostar (den billigaste femtedelen för motorn, eller tiondelen för hela årsmodellen), så det ska gå att hitta en bil till priset. Versioner som nästan inte finns i annonserna för en årsmodell väljs inte automatiskt. Miltalet är medianen i annonserna för årsmodellen. Har årsmodellen få annonser vägs det typiska miltalet för modellen och åldern in, och en äldre årsmodell har alltid gått längre än en nyare. Priset justeras efter skillnaden mot annonsbilarnas miltal. Annonspriser är utgångspriser och slutpriset kan bli lägre. Service och reparationer blir dyrare med åldern och när garantin har gått ut. Malusskatt betalas bara de år som är kvar av bilens tre första år. För modeller som inte tillverkas längre används senaste nypriset.</dd>
  <dt>Nya bilar</dt><dd>Nya bilar räknas med vad de annonseras för hos svenska bilhandlare. För varje modell jämför vi priset i annonserna för nya bilar i oktober 2026, i första hand på Blocket, med listpriset inklusive moms för samma version i <a href="https://www.skatteverket.se/privat/skatter/arbeteinkomst/formaner/bilarmm/foreskriftermednybilspriser.4.d5e04db14b6fef2c8695f6.html" target="_blank" rel="noopener">Skatteverkets nybilsprislista</a> från juni 2026. Annonserna väger tyngre än listpriset ju fler de är: med n annonser får annonsernas median vikten n/(n+4), så redan åtta annonser väger två tredjedelar. Det gäller för alla versioner av modellen. Med färre än tre annonser för nya bilar räknar vi med listpriset, och vi räknar aldrig med mer än listpriset, eftersom annonser över listpriset oftast gäller bilar med extrautrustning. En begagnad årsmodell räknas alltid som minst 3 procent billigare än en ny bil och minst 2 procent billigare per år än en nyare årsmodell. Restvärdet räknas fram ur annonspriserna, precis som för begagnade bilar.</dd>
  <dt>Drivmedel</dt><dd>Körsträcka × verklig förbrukning × pris. Standardvärdet 1 250 mil per år ligger nära snittet i Sverige, som var 1 243 mil år 2025 enligt Trafikanalys. Den officiella förbrukningen räknar vi om till verklig förbrukning. Bensin- och hybridbilar drar 21 procent och dieselbilar 17 procent mer än WLTP-värdet. Det är snittet för bilar registrerade 2022 i <a href="https://climate.ec.europa.eu/news-other-reads/news/publication-real-world-co2-emissions-and-fuel-consumption-cars-and-vans-collected-2022-2024-07-26_en" target="_blank" rel="noopener">EU-kommissionens data</a> från bilarnas egna förbrukningsmätare (bensin 21,1 och diesel 17,1 procent). Hybrider utan laddsladd räknas där som bensinbilar. För äldre bilar med NEDC-värden är skillnaden 9 till 40 procent beroende på årsmodell enligt <a href="https://theicct.org/series/from-lab-to-road" target="_blank" rel="noopener">ICCT</a>. Elbilar räknar vi med 25 procent över WLTP, räknat på elen från uttaget med laddförluster. I <a href="https://www.tno.nl/en/newsroom/insights/2025/12/how-far-battery-electric-car/" target="_blank" rel="noopener">TNO:s mätningar</a> av 45 000 elbilar i Nederländerna var skillnaden 22 procent år 2024, och den svenska vintern drar mer än den nederländska. De 25 procenten gäller klimatet i Stockholm (SE3). Väljer du ett annat elområde räknar vi också med klimatet där: i Luleå (SE1) drar elbilen cirka 10 procent mer el än i Stockholm, i Sundsvall (SE2) cirka 7 procent mer och i Malmö (SE4) cirka 3 procent mindre. Det är en uppskattning: vi har vägt ihop förbrukningen vid +20 till −15 °C i <a href="https://agronomy.emu.ee/wp-content/uploads/2025/07/Puusepp-1283-1302.pdf" target="_blank" rel="noopener">en estnisk mätning</a> (Puusepp m.fl. 2025, en Nissan Leaf med värmepump, snittet av kupévärme 16 och 25 °C) med månadsmedeltemperaturen 1991–2020 på varje ort enligt <a href="https://www.smhi.se/pd/klimat/pdf_stats/month/SMHI_vov_temperature_wind_jan24.pdf" target="_blank" rel="noopener">SMHI</a>. Laddhybrider räknar vi utan klimatpåslag. Dieselbilar från årsmodell 2019 behöver också AdBlue: tillverkarna anger ca 1–1,5 liter per 100 mil enligt <a href="https://www.tuev-nord.de/en/knowledge/advice-and-tips-mobility/adblue/" target="_blank" rel="noopener">TÜV NORD</a> och <a href="https://www.testkollen.se/adblue" target="_blank" rel="noopener">Testkollen</a>, och vi räknar med 1,25 liter för ca 25 kr/liter (en 10-litersdunk; priset är en uppskattning). Det blir ca 33 kr/mån vid 1 250 mil per år. Från september 2019 måste alla nya bilar klara utsläppskraven i verklig körning (Euro 6d-TEMP), och dieselbilar gör det typiskt med AdBlue. Många äldre dieselbilar har också AdBlue, men inte alla, så dem räknar vi utan. Laddhybrider drar i snitt 3,5 gånger så mycket bensin som i testet enligt EU-kommissionen, eftersom de laddas mer sällan än testet antar. Vi räknar med 2,5 gånger så mycket bensin och 20 procent mindre el än testet, för en bil som laddas hemma. Privatägda laddhybrider laddas oftare än tjänstebilar: i <a href="https://theicct.org/publication/real-world-usage-of-plug-in-hybrid-electric-vehicles-fuel-consumption-electric-driving-and-co2-emissions/" target="_blank" rel="noopener">ICCT:s och Fraunhofers studie</a> drog privata laddhybrider i Norge ungefär dubbelt så mycket som det officiella värdet och i Tyskland ungefär 2,5 gånger.</dd>
  <dt>Fordonsskatt</dt><dd>Räknas från koldioxidutsläppet. De tre första åren gäller malus: 107 kr per gram mellan 75 och 125 g/km och 132 kr per gram över 125 g/km, plus grundbeloppet 360 kr. Därefter 22 kr per gram över 111 g/km. Diesel får bränsletillägg (13,52 kr per gram) och miljötillägg (250 kr). För dieselbilar som togs i trafik före juli 2018 multipliceras i stället grundbelopp och koldioxidbelopp med 2,37, och miljötillägget är 500 kr för bilar från före 2008. Elbilar och laddhybrider betalar 360 kr. Bilar som beskattades första gången senast 2019 får skatt efter det lägsta av testvärdena WLTP och NEDC, oftast det äldre NEDC, och nyare bilar efter det högsta, oftast WLTP, enligt <a href="https://www.skatteverket.se/privat/skatter/bilochtrafik/fordonsskatt.4.18e1b10334ebe8bc80003864.html" target="_blank" rel="noopener">Skatteverket</a>. För årsmodell 2019 och äldre räknar vi därför om WLTP-värdet till NEDC: WLTP är cirka 18 procent högre för diesel och hybrider och 13 procent högre för bensin, enligt typgodkännanden som <a href="https://publications.jrc.ec.europa.eu/repository/handle/JRC121850" target="_blank" rel="noopener">EU:s forskningscenter JRC</a> har gått igenom (värdena för den lättaste versionen av varje bil). Det är en uppskattning, så skatten för en enskild bil kan skilja sig. Den exakta skatten ser du på bilens registreringsnummer hos Transportstyrelsen.</dd>
  <dt>Ränta på pengarna</dt><dd>Ingår inte om du inte väljer det. Under Avancerade val kan du skriva in en ränta. Då räknar vi med räntan på vad bilen är värd, år för år: varje år snittet av värdet i början och slutet av året gånger räntan. Har du billån är det ungefär räntan du betalar, om lånet följer bilens värde. Betalar du kontant är det vad pengarna hade kunnat ge på ett sparkonto eller i fonder. Ett exempel: en bil för 300 000 kr som är värd 180 000 kr efter tre år kostar med 4 procents ränta cirka 800 kr i månaden i ränta. Räntan ingår i drift och underhåll och i betyget. Jämförelsen leasa eller köpa räknar alltid med sin egen ränta.</dd>
  <dt>Försäkring</dt><dd>Uppskattad helförsäkring per modell för en förare som är 31–65 år. Dyrare utföranden kostar mer att försäkra, och premien sjunker när bilen tappar i värde. Men den sjunker aldrig under vad en halvförsäkring kostar (57 % av helförsäkringen för en ny bil av samma modell) så länge bilen är värd minst 40 000 kr. Under 20 000 kr räknar vi med ungefär en trafikförsäkring, och däremellan en jämn övergång. Det följer <a href="https://minbilkoll.se/guide/billigaste-bilforsakringen">BilKolls</a> råd (halvförsäkring för bilar värda 30 000–150 000 kr, bara trafikförsäkring under 30 000 kr) och deras exempel, där halvförsäkringen kostar 53–60 % av helförsäkringen i samma bilklass. Andelen är ett snitt och en uppskattning. Nivåerna stämmer ungefär med <a href="https://minbilkoll.se/guide/billigaste-bilforsakringen">BilKolls</a> exempel för en 35-åring med maxbonus (aug 2026), till exempel cirka 7 500 kr/år för en Golf eller V60 och 9 000 kr för en XC60 eller RAV4. Under <em>Avancerade val</em> kan du välja förarens ålder. Då räknar vi om premien med snittpremien per åldersgrupp i <a href="https://www.borskollen.se/nyheter/27/alderns-paverkan-pa-bilforsakringen-i-denna-alder-betalar-du-mest">Zmartas genomgång</a> av cirka 35 000 helförsäkringar (mars 2023–feb 2025): 18–20 år 2,07 gånger, 21–25 år 1,64, 26–30 år 1,21 och över 65 år 0,92 gånger premien för 31–65 år. Det är snitt för alla bilar i varje grupp. Unga kör ofta billigare bilar, så för samma bil kan skillnaden vara större. Under <em>Avancerade val</em> kan du också välja bostadsort. I <a href="https://www.borskollen.se/nyheter/27/stor-skillnad-mellan-kommuner-har-ar-bilforsakringarna-dyrast-och-billigast">Compricers genomgång</a> av helförsäkringar per kommun (2025) ligger alla de tio dyraste kommunerna i Stockholmsområdet, 7 537–8 711 kr/år, och de tio billigaste är mindre orter, 4 005–4 438 kr/år. Snittet för hela landet var cirka 6 250 kr (<a href="https://www.dagensps.se/privatekonomi/bilforsakringarna-blir-dyrare-har-betalar-du-minst/">Dagens PS</a>, feb 2026). Därför räknar vi med 1,25 gånger premien i Stockholmsområdet och 0,68 gånger på mindre orter och i glesbygd. Det är en uppskattning: snittet i en kommun beror också på vilka bilar och förare som bor där, och priset kan skilja mycket mellan bostadsområden i samma stad. Göteborg och Malmö har ingen egen siffra, så där passar <em>Sverige i snitt</em> bäst tills vidare. Premien följer också körsträckan. Försäkringsbolagen har körsträckeklasser i steg om 500 mil, hos <a href="https://www.if.se/privat/forsakringar/bilforsakring/korstracka" target="_blank" rel="noopener">If</a> upp till 1 000 mil, 1 001–1 500, 1 501–2 000, 2 001–2 500 och över 2 500 mil per år. Enligt <a href="https://minbilkoll.se/guide/billigaste-bilforsakringen" target="_blank" rel="noopener">BilKoll</a> (aug 2026) kan 1 000 mil per år i stället för 2 000 mil spara 10–20 procent. Ingen källa anger priset per klass, så vi uppskattar: premien ovan gäller 1 001–1 500 mil, och varje klass upp eller ned ändrar den med 7 procent (upp till 1 000 mil −7 %, 1 501–2 000 mil +7 %, 2 001–2 500 mil +14 %, över 2 500 mil +21 %). Ange din verkliga körsträcka hos försäkringsbolaget: kör du längre än du angett kan ersättningen sänkas vid en skada. Bonus och bolag påverkar också premien, men det räknar vi inte med. Under Avancerade val kan du välja halvförsäkring eller bara trafikförsäkring i stället för helförsäkring. Enligt <a href="https://minbilkoll.se/guide/billigaste-bilforsakringen" target="_blank" rel="noopener">BilKoll</a> (aug 2026) kostar halvförsäkring 53–60 procent och trafikförsäkring 25–33 procent av helförsäkringen för samma bilklass. Vi räknar med 57 och 29 procent av modellens helförsäkring som ny, men aldrig mer än helförsäkringen samma år. För en äldre bil blir det därför ingen skillnad med halvförsäkring, eftersom vi redan räknar dess helförsäkring som en halvförsäkring. Skador som försäkringen då inte betalar, till exempel på din egen bil när du kört på något, ingår inte i kalkylen. Jämförelsen leasa eller köpa räknar alltid med helförsäkring, som leasingavtalen kräver.</dd>
  <dt>Service och reparationer</dt><dd>Service är ett uppskattat belopp per år som ökar med 3 procent för varje år bilen blir äldre, upp till 15 års ålder. Beloppet motsvarar ungefär en service per år. Kör du fler mil per år än märkets serviceintervall blir det fler servicetillfällen, och då räknar vi upp servicen i samma takt som körsträckan (högst tre gånger så mycket). Intervallen för bensin, diesel och hybrider: Toyota 1 500 mil eller 1 år, Kia, Hyundai, Ford, Mazda och Nissan 2 000 mil eller 1 år, Peugeot och Mercedes-Benz 2 500 mil eller 1 år, Volvo, Renault och Dacia 3 000 mil eller 1 år, BMW och Volkswagen-koncernen (VW, Audi, Skoda, Seat, Cupra) 3 000 mil eller 2 år med flexibel service (LongLife), det som kommer först (<a href="https://www.ngsbilservice.se/blogg/serviceintervall-olika-bilmarken-guide" target="_blank" rel="noopener">NGS Bilservice</a>, augusti 2026, och <a href="https://serviceboken.com/guide/serviceintervall-bil/" target="_blank" rel="noopener">Serviceboken</a>, mars 2026). När källorna anger ett spann tar vi det längsta intervallet. Det är en uppskattning: hur mycket varje extra besök kostar beror på om det blir en liten eller stor service. Elbilar har oftast service vartannat år oavsett körsträcka, och för övriga märken har vi inte hittat intervallen, så där ändras inget. Volkswagen-koncernens elbilar (VW ID.3, ID.4, ID.5, ID.7 och ID. Buzz, Skoda Enyaq och Elroq, Cupra Born) räknar vi med cirka 1 200–1 500 kr per år i service. ID.4 och Enyaq kostar cirka 1 300 kr per år enligt både <a href="https://www.kvd.se/en/articles/guides/this-is-how-much-service-costs-for-18-popular-car-models" target="_blank" rel="noopener">KVD och Autoexperten</a> (maj 2026, bilar från 2021–2022) och <a href="https://www.vibilagare.se/nyheter/billigaste-och-dyraste-bilarna-att-serva-siffror-19-marken" target="_blank" rel="noopener">Vi Bilägares nybilstester</a> (januari 2024, tre år eller 6 000 mil). För de andra modellerna är det en uppskattning. Volvos elbilar EX40 och EX30 har service var 24:e månad eller 3 000 mil (<a href="https://minbilkoll.se/service-kostnader/volvo/ex40/" target="_blank" rel="noopener">BilKoll</a>, september 2026). Vi räknar med 1 800 kr per år för EX40, nära KVD:s 1 702 kr för XC40 P6 Recharge, och 1 700 kr för EX30 (en uppskattning). Toyota Aygo X kostar enligt KVD 3 765 kr per år, ungefär som Corolla, så vi räknar med 3 500 kr som för Corolla. Samma 3 500 kr gäller Yaris och Yaris Cross, eftersom Toyotas pris per besök är ungefär lika för små och mellanstora modeller. <a href="https://minbilkoll.se/service-kostnader/toyota/" target="_blank" rel="noopener">BilKoll</a> (augusti 2026) anger ännu högre belopp hos Toyota, ca 3 200–5 200 kr per år för Yaris och Yaris Cross, men sidorna går delvis isär, så vi håller samma nivå som för Corolla (en uppskattning). Volkswagen T-Cross räknar vi med 3 900 kr per år som ny. <a href="https://www.kvd.se/artiklar/guider/kostnad-service-populara-bilmodeller" target="_blank" rel="noopener">KVD</a> anger 4 651 kr per år för en bil från 2021–2022 de närmaste tre åren, och med vår uppräkning på 3 procent per år blir det cirka 3 900 kr som ny. <a href="https://minbilkoll.se/service-kostnader/volkswagen/t-cross/" target="_blank" rel="noopener">BilKoll</a> (2026) ger ungefär samma nivå på fri verkstad, cirka 4 650 kr per år med liten och stor service varannan gång. Däck ingår: en uppsättning till en vanlig familjebil kostar cirka 7 000 kr med montering och håller cirka 4 500 mil, alltså runt 1,5 kr per mil. Det stämmer med <a href="https://minbilkoll.se/guide/kopa-dack/" target="_blank" rel="noopener">BilKolls däckguide</a> (2026): 600–2 800 kr per däck i 16–18 tum beroende på märke, montering 200–400 kr per däck, fyra Michelin 205/55 R16 med montering cirka 8 000–8 800 kr, och livslängd 4 000–6 000 mil för vinterdäck och 6 000–8 000 mil för sommardäck. Större och dyrare bilar har dyrare däck (SUV cirka 20 procent mer, sportbilar 45 procent), elbilar sliter däcken cirka 25 procent fortare, och även den som kör lite byter sommar- och vinterdäcken minst vart 10:e år. Hjulskiftet mellan sommar- och vinterdäck räknas inte med som standard, eftersom många byter själva. Under Avancerade val kan du välja hjulskifte på verkstad (vi räknar med 400 kr per byte, 800 kr per år: 299–549 kr för fyra kompletta hjul enligt BilKoll, juni 2026, och 350–495 kr hos verkstäder i hurbra.se:s genomgång, nov 2026) eller däckhotell (1 000 kr per säsong, 2 000 kr per år, och 25 procent mer för SUV och sportbilar eftersom flera däckhotell tar mer för stora hjul; ofta 900–1 500 kr per säsong enligt hurbra.se och 800–1 600 kr enligt BilKoll). Det är uppskattningar, priserna skiljer sig mellan orter. Kontrollbesiktningen ingår också: vid 3 och 5 år och sedan var 14:e månad, cirka 450 kr plus en efterkontroll för de cirka 23 procent som underkänns. För Kia bygger beloppet på Kias egna priser för serviceavtal (oktober 2026, <a href="https://www.kia.com/se/aga/service-oversikt/serviceavtal/" target="_blank" rel="noopener">kia.com</a>). Till det kommer väntade reparationer efter att garantin gått ut. Garantin slutar efter modellens antal år eller när bilen passerat märkets miltak, det som kommer först, till exempel 7 år eller 15 000 mil för Kia och MG, 6 år eller 15 000 mil för BYD och Toyota Relax till 10 år eller 20 000 mil om bilen servas hos Toyota (<a href="https://minbilkoll.se/guide/nybilsgaranti/" target="_blank" rel="noopener">BilKoll</a>, november 2026). Tesla har 4 år eller 8 000 mil (<a href="https://www.tesla.com/sv_se/support/vehicle-warranty" target="_blank" rel="noopener">Tesla</a>), Lexus Relax samma som Toyota (<a href="https://www.lexus.se/content/dam/lexus/tme/buy-and-offers/pre-owned/Lexus_Relax_garantivillkor_251128.pdf" target="_blank" rel="noopener">Lexus</a>) och Volvos elbilar 3 år eller 10 000 mil (<a href="https://www.volvocars.com/se/l/garantier/" target="_blank" rel="noopener">Volvo</a>). Batterigarantin för Tesla Model S och X är 8 år eller 24 000 mil. Kör du långt slutar garantin alltså tidigare. Dels märkets genomsnittliga reparationskostnad enligt <a href="https://repairpal.com/reliability" target="_blank" rel="noopener">RepairPal</a>, som ökar med bilens ålder i samma takt som andelen bilar med fel i TÜV-rapporten och med hur långt du kör: för varje procent längre än det typiska (cirka 1 475 mil per år i annonserna) ökar de med cirka 0,68 procent, enligt en studie av reparationsutgifter där körsträcka och ålder skiljs åt (<a href="https://mpra.ub.uni-muenchen.de/70820/1/MPRA_paper_70820.pdf" target="_blank" rel="noopener">Bitros 2016</a>, enkät från 1986, så det är en uppskattning). 1 250 mil per år ger cirka 11 procent lägre och 2 500 mil cirka 43 procent högre kostnad för övriga reparationer. Dels kända fel för just den modellen och motorn, främst från <a href="https://minbilkoll.se" target="_blank" rel="noopener">BilKolls köpguider</a>, till exempel kamremmen på PureTech-motorer, DSG-lådor och vinkelväxeln på äldre fyrhjulsdrivna Volvo. Varje fel räknas som risken att det inträffar under din ägartid gånger vad reparationen kostar, utjämnat per månad. Riskerna är våra uppskattningar. Elbilar får hälften så mycket övriga reparationer, eftersom de går sönder mer sällan enligt <a href="https://www.autozeitung.de/adac-pannenstatistik-198310.html" target="_blank" rel="noopener">ADAC:s pannstatistik</a>, men vi räknar med risken för fel på laddsystemet och för att batteriet måste repareras eller bytas (se Batteriåldring).</dd>
  <dt>När slutar bilen bli billigare?</dt><dd><div class="agecurve"></div></dd>
  <dt>Batteriåldring</dt><dd>Batteriet i en elbil eller laddhybrid tappar kapacitet med åldern och körsträckan. En elbil med vätskekylt batteri har enligt vår beräkning cirka 85 procent kvar efter 8 år och 12 000 mil. Det stämmer med snittet på knappt 2 procent per år i <a href="https://www.geotab.com/blog/ev-battery-health/" target="_blank" rel="noopener">Geotabs mätningar</a> av över 10 000 elbilar. Batterier utan vätskekylning, som i Nissan Leaf, VW e-Golf, Renault Zoe och Dacia Spring, åldras 1,3–1,7 gånger så fort. Tesla och BYD:s LFP-batterier åldras något långsammare. Räckvidden minskar i samma takt som kapaciteten, och ett slitet batteri drar lite mer el. För en begagnad bil visar vi uppskattad räckvidd i dag, både enligt WLTP och i verkligheten, där den är cirka 20 procent kortare. Äldre årsmodeller räknas med det batteri de hade då, till exempel 22 eller 41 kWh i en äldre Renault Zoe. I kostnaden ingår risken att batteriet måste repareras eller bytas när batterigarantin har gått ut. Garantin gäller oftast 8 år eller 16 000 mil och täcker också kapacitet under omkring 70 procent. Risken för byte ökar när kapaciteten sjunker under 80 procent, och risken för reparation ökar med åldern. Ett byte kostar cirka 2 500 kr per kWh plus arbete, för en Nissan Leaf med 40 kWh alltså cirka 110 000 kr. En laddhybrid med äldre batteri kör en mindre del på el och drar mer bensin. Riskerna är våra uppskattningar.</dd>
  <dt>Prisvärdhetsbetyg</dt><dd>Betyget A–E väger månadskostnaden mot det du får. Bilen får 0–5 poäng vardera för kvalitet, design, komfort, lyx, säkerhet, utrymme och prestanda, alltså högst 35 poäng. Månadskostnaden ger ett minuspoäng för varje 10 procent den ligger över 1 600 kr. Det du får minus månadskostnadens poäng ger betyget, och A är mest prisvärt. Kvalitet bygger på driftsäkerheten i <a href="https://www.adac.de/news/tuev-report-2026/" target="_blank" rel="noopener">TÜV-rapporten 2026</a> och <a href="https://www.autozeitung.de/adac-pannenstatistik-198310.html" target="_blank" rel="noopener">ADAC:s pannstatistik 2025</a> där modellen finns med, annars på vår uppskattning. Den sjunker med bilens ålder, eftersom andelen bilar med allvarliga fel vid besiktning ökar från omkring 10 procent vid 5 år till 33 procent vid 15 år enligt TÜV-rapporten. Säkerhet är stjärnorna i Euro NCAP (3 poäng om bilen inte är testad), minus ett poäng för bilar från före 2016 och två poäng för bilar från före 2010, som saknar moderna säkerhetssystem. Lyx är samma nivå som i reglaget. Design och komfort är vår bedömning utifrån biltester, och bilar som vunnit <a href="https://en.wikipedia.org/wiki/World_Car_Awards" target="_blank" rel="noopener">World Car Design of the Year</a> får högsta poäng för design. Sportversioner får lägre komfort men högre prestanda. Utrymme räknas på bagaget och prestanda på accelerationen. Sorteringen Mest prisvärd följer poängen.</dd>
  <dt>Lyx och sportighet</dt><dd>Varje utförande får en lyxnivå och en sportighet från 1 till 5. Lyxnivån bygger på märke, modell och utrustningsnivå, mätt mot dagens bilar: efter tre år sjunker den en tiondels steg per år, som mest ett och ett halvt steg, eftersom utrustning och teknik åldras. Sportigheten bygger på acceleration, karosstyp och märke, och sportversioner som GTI, AMG, M och RS ger lite extra. Extremt sportig kräver i praktiken en riktig sportbil eller en av de allra snabbaste versionerna, medan heta halvkombi som Golf GTI och BMW M135 räknas som mycket sportiga. När du väljer en nivå visar vi bilarna som når den och räknar på det billigaste utförandet av varje bil som gör det. Bilar som inte når nivån i något utförande visas inte.</dd>
  <dt>Bränslepriser</dt><dd>Bensin och diesel är de stora kedjornas listpris. Den tillfälligt sänkta koldioxidskatten på bensin och diesel, 2,40 kr per liter utan moms eller cirka 3 kr med moms, gällde 1 juli–30 november 2026 enligt <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/nyheterinompunktskatter/2026/nyheterinompunktskatter/tillfalligtsanktkoldioxidskattpabensinochdiesel.5.3129d65419ef1497c06893.html" target="_blank" rel="noopener">Skatteverket</a>, och budgeten för 2027 förlänger den inte. Ett pris från före 1 december är därför cirka 3 kr lägre per liter än vad du betalar under nästan hela ägandet. Vi visar dagens pris men räknar med dagens pris plus 3 kr per liter. Den 1 januari 2027 räknas skatten dessutom upp med inflationen: för bensin från 4,79 till 4,89 kr per liter utan moms och för diesel från 3,96 till 4,05 kr enligt <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpabransle.4.15532c7b1442f256bae5e56.html" target="_blank" rel="noopener">Skatteverket</a>, alltså cirka 13 öre per liter för bensin och 11 öre för diesel med moms. Den nivån gäller under nästan hela ägandet, så vi lägger till den på priser från före 1 januari 2027. Senare års uppräkningar är inte beslutade och ingår inte. Bensin- och dieselpriset är Circle K:s och Preems listpris efter att skattesänkningen upphört: 18,39 kr per liter för bensin och 22,89 kr för diesel från 18 december 2026, samma hos OKQ8 (<a href="https://www.oskarshamns-nytt.se/hojda-priser-pa-bensin-och-diesel-sa-mycket-kostar-det-att-tanka/" target="_blank" rel="noopener">ON365</a>). Tidigare i december låg priset på 17,94–18,59 kr för bensin och 22,09–23,79 kr för diesel. Där räknar vi bara med uppräkningen i januari. Priser du skriver in själv räknar vi med som de är. Elpriset för hemmaladdning räknar vi som ett snitt för ägandet, eftersom bilen laddas hela året och spotpriset skiftar mycket mellan månaderna. I SE3 blir det 2,02 kr/kWh med moms: spotpriset 107,7 öre/kWh i snitt för december 2025–november 2026 (november 2026 var årets dyraste månad, 231,5 öre) (<a href="https://boio.se/el/elpris-historik" target="_blank" rel="noopener">boio.se</a>), vägt efter hur mycket el bilen drar varje månad. En elbil drar mer el när det är kallt, och då är elen ofta dyrare. Vi räknar med samma körsträcka varje månad och förbrukningen efter månadens normaltemperatur (<a href="https://www.smhi.se/pd/klimat/pdf_stats/month/SMHI_vov_temperature_wind_jan24.pdf" target="_blank" rel="noopener">SMHI</a>, 1991–2020) och utetemperatur (<a href="https://agronomy.emu.ee/wp-content/uploads/2025/07/Puusepp-1283-1302.pdf" target="_blank" rel="noopener">Puusepp m.fl. 2025</a>). Det gör spotpriset 2,0 öre/kWh högre än ett enkelt snitt av månaderna (105,7 öre) i SE3, 2,9 öre i SE1, 2,4 öre i SE2 och 0,6 öre i SE4. Det är en uppskattning: vi vet inte vilken tid på dygnet du laddar, och nattel är ofta billigare. Till spotpriset kommer elhandelspåslag ca 14 öre (rörligt pris, typiskt 10–16 öre enligt <a href="https://boio.se/el/elavtal/stockholm" target="_blank" rel="noopener">boio.se</a>), nätets rörliga överföringsavgift ca 35 öre (snittet av <a href="https://www.ellevio.se/globalassets/content/priserabonnemang-pdf/2026/sakring/sakringsabonnemang-16-63a_260601.pdf" target="_blank" rel="noopener">Ellevio</a>, 26 öre, och Vattenfall Eldistribution, 44,5 öre) och energiskatt 45 öre (<a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/nyheterinompunktskatter/2025/nyheterinompunktskatter/sanktskattpael1januari2026.5.1522bf3f19aea8075ba96f.html" target="_blank" rel="noopener">Skatteverket</a>). Påslaget och nätavgiften är uppskattningar och skiljer sig mellan bolag. Fasta avgifter räknas inte, eftersom de inte ändras av att du laddar, och inte heller effektavgift, som de flesta stora elnätsbolag har tagit bort eller pausat 2026. Priserna uppdateras automatiskt en gång per dag. Bor du i ett annat elområde kan du välja det under Avancerade val. Då lägger vi till skillnaden i spotpris mot SE3, i snitt för december 2025–november 2026 med moms enligt <a href="https://boio.se/el/elpris-historik" target="_blank" rel="noopener">boio.se</a> och vägt efter förbrukningen på samma sätt i varje område: 47 öre/kWh lägre i SE1, 46 öre lägre i SE2 och 33 öre högre i SE4. I SE1 drar vi också av 12 öre/kWh (9,6 öre utan moms) från energiskatten, eftersom hushållen i Norrbottens, Västerbottens och Jämtlands län och några kommuner till får det avdraget enligt <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael" target="_blank" rel="noopener">Skatteverket</a>. SE2 är blandat (Umeå och Östersund har avdraget, Sundsvall inte), så där räknar vi inte med det. Nätavgiften skiljer sig mer mellan elnätsbolag än mellan områden, så den räknar vi som lika. Du kan skriva in egna priser under Ändra priser. Elbilar laddas inte bara hemma: 87 procent av elbilsägarna laddar oftast hemma enligt <a href="https://via.tt.se/pressmeddelande/4587944/m-sverige-slapper-resultatet-fran-stora-elbilsenkaten-2026?lang=sv" target="_blank" rel="noopener">M Sveriges Stora elbilsenkäten 2026</a>, men även de snabbladdar på längre resor. Vi uppskattar att 15 procent av elen laddas publikt, för cirka 6,10 kr/kWh utan abonnemang. De åtta stora laddnäten tar 5,10–6,69 kr/kWh, i median 6,14 kr (till exempel OKQ8 5,69, Ionity 6,09, Recharge 6,49 och Circle K 6,69 kr), enligt <a href="https://elbilskoll.se/laddpriser/" target="_blank" rel="noopener">elbilskoll.se</a>, kontrollerat 7 december 2026. I augusti var det 5,49–6,09 kr (<a href="https://hurbra.se/basta-laddnatverk-sverige-2026/" target="_blank" rel="noopener">hurbra.se</a>). Med abonnemang blir det billigare, ofta 3,50–4,50 kr/kWh, men det räknar vi inte med. Andelen kan du ändra under Avancerade val. Laddhybrider räknar vi som hemmaladdade.</dd>
  <dt>Leasa eller köpa</dt><dd>För bilar som är vanliga att privatleasa jämför vi märkets eget privatleasingerbjudande med att köpa samma version ny och sälja den när avtalet går ut, oftast efter 36 månader. Leasing: avgiften vid din körsträcka (märkets pris för fler mil när det finns, annars en uppskattning), uppläggnings- och aviavgift och eventuell förhöjd första hyra utslagna per månad, och service om den inte ingår. Köpa: värdeminskningen från listpriset för samma version (eller vad nya bilar annonseras för, om det är lägre) till restvärdet enligt annonserna, ränta på pengarna (5 procent om du inte ändrar den) och service. Restvärdet justeras med 2 procent per 1 000 mil som du kör mer eller mindre än vad modellen typiskt går under samma år; så mycket skiljer annonspriserna för samma modell och årsmodell i oktober 2026. Bortom den äldsta årsmodellen i annonserna förlängs kurvan med minst 8 procents årlig värdeminskning, eftersom äldre bilar i annonserna tappar 35–40 procent på fyra år. Drivmedel och skatt är desamma, och försäkringen också om inte leasingbolaget kräver en egen försäkring, som Peugeot. Erbjudandena lästes av på märkenas webbplatser den 26–27 oktober 2026 och kan ha ändrats sedan dess. Hyundais erbjudanden (<a href="https://www.hyundai.com/se/sv/kop/kop/kampanjer-och-erbjudanden.html" target="_blank" rel="noopener">hyundai.com</a>, gäller till 31 december 2026), BMW X1 (<a href="https://www.bmw.se/sv/alla-modeller/x-serie/x1/bmw-x1.html" target="_blank" rel="noopener">bmw.se</a>, till 28 februari 2027) och fyra av Volkswagens (<a href="https://www.volkswagen.se/sv/kop-en-vw/erbjudanden.html" target="_blank" rel="noopener">volkswagen.se</a>: Golf, T-Roc, ID.3 och ID.7 Tourer, samma pris som i oktober) lästes av på nytt 10–11 december 2026. När ett erbjudandes sista giltighetsdag har passerat står det vid erbjudandet att du bör kontrollera priset hos märket.</dd>
  <dt>Bilder</dt><dd>Fotona visar rätt modell och generation och kommer från <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikimedia Commons</a>, där de är fritt licensierade. Fotograf och licens står på bilden när du öppnar en modell. Utrustning, färg och årsmodell kan skilja sig från versionen i kalkylen. Saknas ett fritt foto visas en datorgenererad bild.</dd>
 </dl>`,
 lDep:"Värdeminskning",lFuel:"Drivmedel",lSvc:"Service och reparationer",lIns:"Försäkring",lTax:"Fordonsskatt",lRun:"Drift och underhåll",
 foot1:"CarDep är en oberoende jämförelsetjänst. Begagnatpriser och värdeminskning bygger på annonsdata från augusti–oktober 2026, men verkliga priser varierar med miltal, skick och utrustning. Nypriser, försäkring, service och risken för fel är uppskattningar, inte offerter, och design och komfort är vår bedömning. Alla årsmodeller räknas med dagens skatteregler. Ränta på billån ingår inte.",
 foot2:"Fotona kommer från Wikimedia Commons och är fritt licensierade. Fotograf och licens står vid varje foto och på sidan Bildkällor.",
 fbTitle:"Bränslepriser",fbB:"Bensin 95",fbD:"Diesel",fbE:"El, hemma",liveToday:"Live · i dag",liveAt:d=>`Live · ${d}`,snapAt:d=>`Priser från ${d}`,srcFuel:c=>`Listpris ${c}`,srcEl:z=>`el: årssnitt för spotpris ${z}, vägt efter förbrukningen per månad, + påslag, nät, skatt och moms`,taxBackN:"Den tillfälligt sänkta skatten på bensin och diesel upphör 1 december 2026, och 1 januari 2027 räknas skatten upp. Då blir literpriset cirka 3,10 kr högre, och det räknar vi med för de år du äger bilen.",taxIdxN:"Skatten på bensin och diesel räknas upp 1 januari 2027, med cirka 13 öre per liter för bensin och 11 öre för diesel. Det räknar vi med för de år du äger bilen.",and:" och ",fbEdit:"Ändra priser",fbReset:"Använd dagens priser",ownPrice:"eget pris",
 minGrade:"Lägsta betyg",minGradeHint:"Betyget A–E visar hur mycket bil du får för pengarna.",gAll:"Alla betyg",gOnly:L=>`Bara ${L}`,gOrBetter:L=>`${L} eller bättre`,wGrade:L=>`betyg ${L}`,tGrade:"Visa alla betyg",
 gradeLbl:"Prisvärdhet",gradeAria:L=>`Prisvärdhetsbetyg ${L}`,gradeShort:L=>`betyg ${L}`,gradeWord:"Betyg",grH:"Så fick bilen sitt betyg",grP:"Vi väger månadskostnaden mot det du får: kvalitet, design, komfort, lyx, säkerhet, utrymme och prestanda.",
 ftH:"Vanliga fel och reparationer",ftP:(a,b,c,d,e)=>`Det här ingår i Service och reparationer, ${a}: service ${b}${e?` (fler servicetillfällen per år, eftersom du kör fler mil per år än märkets serviceintervall på ${nf.format(e[0])} mil)`:""}, däck och besiktning ${d} och väntade reparationer ${c}.`,ftGen:"Övriga reparationer, snitt för märket",ftGenD:"ökar med bilens ålder",ftGenW:"täcks av garantin under din ägartid",ftMil:(a,b)=>`oftast vid ${nf.format(a)}–${nf.format(b)} mil`,ftAge:(a,b)=>`oftast vid ${a}–${b} års ålder`,ftAfter:y=>`efter ${y} år`,ftBatt:(y,d)=>`risken ökar med ålder, miltal och kapacitetsförlust · batterigaranti ${y} år/${d}`,ftBattW:"täcks av batterigarantin",ftCost:c=>`reparation ${c}`,ftRisk:p=>`${p} % risk`,ftWar:"täcks av garantin",ftExt:y=>`förlängd garanti ${y} år`,ftLater:"inte under din ägartid",ftNone:"Inga kända större fel för just den här motorn, så vi räknar med märkets genomsnitt.",ftNote:"Risken är sannolikheten att felet inträffar under din ägartid efter garantin. Reparationskostnaden gånger risken fördelas per månad. Vilka fel som är vanliga och vad de kostar kommer främst från BilKolls köpguider, märkets reparationsnivå från RepairPal och hur felen ökar med åldern från TÜV-rapporten. Riskerna är våra uppskattningar.",consReal:v=>`${v} i verkligheten`,consOff:(v,c)=>`${v} enligt ${c}`,rSvcMo:"Service och reparationer per månad",grNeg:"Det som kostar",grPos:"Det du får",gMonth:"Månadskostnad",gEnergy:"Energikostnad",gQual:"Kvalitet",gDesign:"Design",gComf:"Komfort",gLux:"Lyx",gSafety:"Säkerhet",gSpace:"Utrymme",gPerf:"Prestanda",qualNames:["Mycket låg","Låg","Under snittet","Medel","God","Mycket god"],designNames:["Enkel","Alldaglig","Stilren","Snygg","Mycket snygg"],comfNames:["Hård","Enkel","Bra","Bekväm","Mycket bekväm"],yrsOld:v=>`${v} år`,notTested:"Ej testad",oldCar:v=>`äldre bil −${v}`,orMore:" eller mer",orLess:" eller mindre",grNegNote:"Ett minuspoäng för varje 10 procent som månadskostnaden ligger över 1 600 kr. Månadskostnaden innehåller värdeminskning, bränsle, försäkring, skatt, service, däck och besiktning.",
 pctYear:v=>`${v} % per år`,energyU:v=>`${v} kr/mil`,negPts:"för månadskostnaden",posPts:"för det du får",ptsWord:"poäng",gScale:x=>`Betygsgränser: ${x}`,to:" till ",
 yearsN:n=>`${n} år`,
 headline:n=>n?`${n} ${n===1?"bil passar":"bilar passar"} dina ramar`:"Ingen bil passar dina ramar",
 jump:n=>n?`Visa ${n} ${n===1?"bil":"bilar"}`:"Visa förslag",
 allFuels:"Alla drivmedel",allTypes:"Alla biltyper",onlyNew:"Bara nya",usedFrom:y=>`Begagnade från ${y}`,bothFrom:y=>`Nya och begagnade från ${y}`,perYear:d=>`${d} per år`,
 mfMore:"Avancerade val",mfLess:"Dölj avancerade val",mfSel:n=>` (${n} ${n===1?"ändrat":"ändrade"})`,
 or:" eller ",
 wFuel:f=>`valt drivmedel: ${f}`,wUsed:"begagnad",wNew:"ny bil",wOlder:y=>`äldre än ${y}`,wPrice:v=>`${v} över maxpris`,wBudget:v=>`${v}/mån över budget`,
 hType:x=>`annan biltyp (${x})`,hFuel:f=>`finns inte som ${f}`,hNoUsed:"finns inte begagnad i ditt urval",hNoNew:"finns inte som ny",hOld:y=>`finns bara till årsmodell ${y}`,hThin:"för få annonser för att räkna säkert",nearH:"Närmast dina ramar",qNear:"Menade du någon av de här?",minRange:"Minsta räckvidd för elbilen",kmU:"km",minRangeHint:"Räckvidden i dag enligt WLTP: en äldre elbil har kortare räckvidd eftersom batteriet tappar kapacitet med ålder och körsträcka. Vi väljer den billigaste version och årsmodell som räcker.",awdOnly:"Bara fyrhjulsdrift",awdHint:"Bra på vinterväglag. Vi väljer den billigaste versionen med fyrhjulsdrift.",wRange:v=>`räckvidd under ${v}`,wAwd:"ingen fyrhjulsdrift",hAwd:"finns inte med fyrhjulsdrift",lvlSubRange:v=>`minst ${v} räckvidd`,lvlSubAwd:"fyrhjulsdrift",ageTot:"Totalt per månad",ageAxis:"bilens ålder, år",ageAria:a=>`Månadskostnad, värdeminskning och reparationer efter bilens ålder. Reparationerna kostar mer än värdeminskningen från ${a} år.`,
 ageP:(a,d,r,tot,old,n,oa)=>`I snitt slutar en bil bli billigare att äga när den är ungefär ${a} år. Då kostar reparationer och service (${r} i månaden) mer än vad bilen tappar i värde (${d}), och totalkostnaden ligger sedan nästan still, runt ${tot} i månaden och ${old} vid ${oa} år: det du sparar på lägre värdeminskning äter de ökande reparationerna upp. Bilen blir alltså inte dyrare per månad i snitt, men inte heller billigare. Medianen för ${n} modeller som säljs nya, köpta nya och körda 1 250 mil per år.`,thinA:"Osäkert pris: för få annonser",thinNote:y=>`Det finns färre än fem annonser för årsmodell ${y} att räkna på, så priset och restvärdet är osäkra.`,showOld:(n,y)=>`Visa även äldre bilar (${n} ${n===1?"modell":"modeller"} ner till ${y})`,
 moreAbout:n=>`Visa mer om ${n}`,modelYear:y=>`Årsmodell ${y}`,custom:"Anpassad",totalPerMonth:"total kostnad per månad",awd:"Fyrhjulsdrift",awdLow:", fyrhjulsdrift",range:v=>`${v} räckvidd`,rangeUsed:(a,b)=>`ca ${a} räckvidd (${b} som ny)`,
 sohL:"Batterikapacitet kvar",sohV:p=>`ca ${p} %`,bwL:"Batterigaranti",bwV:(y,d,on)=>on?`${y} år/${d}`:"har gått ut",rNowL:"Räckvidd nu, WLTP",rRealL:"Räckvidd i verkligheten",approx:v=>`ca ${v}`,
 battNoteE:(p,r)=>`Batteriet tappar kapacitet med ålder och körsträcka. Vi räknar med att det har ca ${p} % kvar, så räckvidden är kortare än de ${r} bilen hade som ny och förbrukningen något högre. Med vinter och motorvägskörning räcker en laddning ungefär 20 % kortare än enligt WLTP.`,
 battNoteP:p=>`Batteriet tappar kapacitet med ålder och körsträcka. Vi räknar med att det har ca ${p} % kvar, så bilen kör en mindre del på el och drar något mer bensin.`,
 value:"Prisvärdhet",valueOf:v=>`Prisvärdhet ${v} av 100`,buyUsed:"Inköp, begagnad",buyNew:"Inköp, ny",residAfter:n=>`Restvärde efter ${n} år`,adbL:"AdBlue (ingår i drivmedel)",adbV:a=>`ca ${a}/mån`,milEndL:"Miltal när du säljer",milEndV:(a,b,f)=>`ca ${a} (typiskt ${b})`+(Math.abs(f-1)<.005?"":`, restvärdet ${f>1?"+":"−"}${Math.round(Math.abs(f-1)*100)} %`),totalN:n=>`Total kostnad ${n} år`,mo:"/mån",
 variants:(a,b)=>`${a} utföranden · ${b} årsmodeller`,more:"Visa mer",moreCars:(n,r)=>`Visa ${n} till (${r} kvar)`,costSplit:"Kostnadsfördelning",
 sDep:"värdeminskning",sFuel:"drivmedel",sSvc:"service och reparationer",sIns:"försäkring",sTax:"skatt",
 usedApprox:d=>`Begagnad · ca ${d}`,newCar:"Ny bil",usedS:"Begagnad",newS:"Ny",usedOnly:"Bara begagnad",
 outTitle:"Utanför dina ramar",fewer:"Visa färre",showAll:n=>`Visa alla ${n}`,
 tAllTypes:"Visa alla biltyper",tAllFuels:"Visa alla drivmedel",noCombo:"Kombinationen finns inte i urvalet",noComboP:x=>`Det finns ingen modell som matchar ${x} du valt.`,noComboP0:"Det finns ingen modell som matchar dina val.",
 tUsed:"Visa även begagnade bilar",tMonth:(v,n)=>`Höj månadsbudgeten till ${v} (${n} ${n===1?"bil":"bilar"})`,tPrice:(v,n)=>`Höj maxpriset till ${v} (${n} ${n===1?"bil":"bilar"})`,
 tYears:(y,c)=>`Äg bilen i ${y} år (${c} ${c===1?"bil passar":"bilar passar"})`,tCheap:n=>`Visa billigaste alternativet, ${n}`,
 noFit:"Ingen bil klarar dina ramar",noFitP:"Ingen modell håller sig under både maxpriset och månadsbudgeten. Så här kan du justera:",
 stNot:h=>`Inte med i din lista: ${h}`,stOut:w=>`Utanför dina ramar: ${w}`,stPlace:(p,n)=>`Plats ${p} av ${n} i din lista`,
 yearGrp:"Årsmodell",yUsed:(d,w)=>`Begagnad, ca ${d} · ${w}`,warLeft:n=>n?`${n} års garanti kvar`:"ingen garanti kvar",yNew:(w,c)=>`Ny bil · ${w} års garanti${c?" eller "+distTxt(c):""}`,newTag:" · Ny",
 sel:"Valt",outSel:"Utanför ditt urval",fromYear:y=>`Finns från årsmodell ${y}`,toYear:y=>`Såldes ny till och med årsmodell ${y}`,outFuel:"Utanför ditt drivmedelsval",
 taxSame:v=>`Fordonsskatt ${v} per år.`,taxDiff:(a,b)=>`Fordonsskatt ${a} per år de tre första åren, därefter ${b} per år.`,taxLeft:(a,n,b)=>`Fordonsskatt ${a} per år ${n===1?"det år":"de två år"} som är kvar av bilens tre första, därefter ${b} per år.`,
 close:"Stäng",monthIf:n=>`total kostnad per månad om du äger bilen i ${n} år`,
 newToday:v=>`Nypris i dag ${v}`,newEquiv:v=>`Jämförbart nypris i dag ${v}`,lastNew:v=>`Senaste nypris ${v}`,made:(a,b)=>`Tillverkades ${a}–${b}`,
 priceUsed:"Inköpspris, begagnad",priceNew:"Inköpspris, ny",totalOn:n=>`Total kostnad på ${n} år`,depMo:"Värdeminskning per månad",runMo:"Drift och underhåll per månad",
 cfgH:"Välj utförande",cfgP:"Priset, månadskostnaden och rankingen uppdateras direkt.",cfgReset:"Återställ grundutförande",
 brkH:"Vad kostar bilen per månad?",totMo:"Totalt per månad",runNote:"Drift och underhåll är drivmedel, service och reparationer, försäkring och skatt.",capNote:r=>`Ränta på pengarna (${r} %) räknas på vad bilen är värd under året och ingår i drift och underhåll.`,
 chH:"Månadskostnad efter ägartid",chNote:"Ju längre du äger bilen, desto mer sprids värdeminskningen ut. Markerad stapel är din ägartid.",chDesc:l=>`Månadskostnad vid 1 till 10 års ägande. ${l}.`,yrAxis:"år",
 cmpH:"Vad skiljer dem åt?",cmpWith:"Jämför med",inList:"I din lista",others:"Övriga modeller",pro:"Fördel",con:"Nackdel",proCon:"Fördelar och nackdelar",illus:n=>`Illustration av ${n}`,photoOf:n=>`Foto av ${n}`,photoBy:"Foto",photoEdit:"bakgrund borttagen",picNote:"Datorgenererad bild utifrån modellens mått, inte en exakt avbildning.",
 cmp:"Jämförelse",diff:"Skillnad",same:"Lika",rYear:"Årsmodell",usedL:"begagnad",newL:"ny",rMil:"Miltal vid köp",rMonth:"Kostnad per månad",rPrice:"Inköpspris",rResid:n=>`Restvärde efter ${n} år`,
 rDep:"Värdeminskning per månad",rRun:"Drift och underhåll per månad",rFuelMo:"Drivmedel per månad",rTax:"Fordonsskatt år 1–3",perYr:"/år",rFuel:"Drivmedel",rCons:"Förbrukning",rRange:"Räckvidd",
 rTrunk:"Bagageutrymme",rHp:"Effekt",hp:"hk",rAcc:"0–100 km/h",of5:v=>`${v} av 5`,stars:v=>`${v} ${v===1?"stjärna":"stjärnor"}`,steps:v=>`${v} steg`,rWar:"Garanti kvar",yrs:v=>`${v} år`,rValue:"Prisvärdhet",pts:v=>`${v} p`,
 accTxt:v=>`0–100 på ${v} s`,
 qPlace:p=>`Plats ${p}`,qNotSel:"Ej i ditt urval",qOut:"Utanför ramar",qNewFrom:v=>`ny från ${v}`,qShown:y=>`visas som ${y}`,qUsedOnly:(a,b)=>`bara begagnad, ${a}–${b}`,qNone:q=>`Ingen modell matchar ”${q}”`,
 leaseH:"Leasa eller köpa ny?",
 leaseP:(v,f,n,d)=>`${v}: privatleasing från ${f} i månaden i ${n} månader och ${d} per år, jämfört med att köpa samma bil ny och sälja den efter ${n} månader.`,
 leaseRate:"Ränta på köpet",leaseRateAria:"Ränta på köpet, procent",
 lsCol:"Per månad",lsLease:"Leasa",lsBuy:"Köpa",
 lsFee:d=>`Leasingavgift, ${d} per år`,lsFees:"Uppläggnings- och aviavgift",lsFeesFirst:"Avgifter och förhöjd första hyra",
 lsRent:r=>`Ränta på pengarna, ${r} %`,lsIncl:"ingår",lsTotN:n=>`Totalt på ${n} månader`,
 lsWinL:"Leasa är billigast",lsWinB:"Köpa är billigast",lsWinS:"Ungefär lika",
 lsDiff:(a,b,n)=>`${a} mindre per månad, ${b} på ${n} månader`,lsSame:"Skillnaden är under 100 kr i månaden.",
 lsOffer:(n,v,mo,d,first,svc,fix)=>`${n}: ${v}, ${mo} månader, ${d} per år${first?`, ${first} i förhöjd första hyra`:""}, ${svc?"service ingår":"service ingår inte"}, ${fix?"fast avgift":"rörlig avgift som följer räntan"}.`,
 lsFeesTxt:(a,b,est)=>`Uppläggningsavgift ${a} och aviavgift ${b} i månaden${est?" (uppskattat, beloppen står inte i erbjudandet)":""}.`,
 lsSrc:(a,d,u,x)=>`Källa: ${a}, avläst ${d}${u?x?`. Erbjudandet gällde till och med ${u} och kan ha ändrats, så kontrollera priset hos märket`:`, gäller till och med ${u}`:""}.`,
 lsMilUp:(d,x,own)=>`Du kör ${d} mer per år än erbjudandet räknar med. ${own?"Märkets":"Uppskattat"} pris för fler mil: ${x} i månaden.`,
 lsMilDown:d=>`Erbjudandet gäller ${d} per år. Kör du mindre blir leasingavgiften densamma.`,
 lsBuyTxt:(p,r,y,d,typ)=>`Köpa: ${p} för en ny bil i samma version, och ${r} tillbaka när du säljer den efter ${y} år. Restvärdet bygger på annonspriserna för ${y} år gamla bilar, justerat för att du kör ${d} på ${y} år i stället för typiska ${typ}. Räntan är vad pengarna kostar: ränta på ett billån, eller räntan du går miste om på sparade pengar.`,
 lsSameTxt:"Drivmedel, försäkring och skatt är desamma. Övermil och onormalt slitage betalas när leasingbilen lämnas tillbaka, och byter du in en köpt bil hos en handlare får du oftast mindre än annonspriset.",
 lsSameIns:a=>`Försäkringen måste tecknas genom leasingbolaget för ${a} i månaden; köper du räknar vi med vår uppskattning för helförsäkring. Drivmedel och skatt är desamma. Övermil och onormalt slitage betalas när leasingbilen lämnas tillbaka, och byter du in en köpt bil hos en handlare får du oftast mindre än annonspriset.`,
 leaseChip:v=>`Privatleasing från ${v}`
},
en:{
 langBtn:"SV",langAria:"Byt till svenska",
 searchPh:"Search model",searchPhS:"Search",searchAria:"Search car model",searchList:"Search suggestions",
 h1:"What does the car really cost per month?",
 intro:"Tell us what you want to spend. We compare new and used cars using real ad prices and today's fuel prices, count depreciation, fuel, tax, insurance and servicing, and give every car a value grade from A to E that weighs the monthly cost against quality, design, comfort, luxury and more. All data is adapted to the Swedish market: Swedish ads and new prices, Swedish taxes, fuel prices, insurance and servicing costs.",
 proto:"Swedish market · ad data Oct 2026",factsLink:n=>`Facts, used prices and common faults for ${n}`,
 panel:"Your limits",reset:"Reset",
 yearsQ:"How long will you keep the car?",y1:"1 year",y10:"10 years",
 maxPrice:"Max purchase price",cur:"SEK",maxMonth:"Max cost per month",curMo:"SEK/mo",maxMonthHint:"Everything included: depreciation, running costs and upkeep.",
 type:"Body type",typeHint:"The number shows how many cars fit your limits.",
 mkH:"Used prices in ads",mkP:(n,src)=>`Based on ${n} ads from dealers and private sellers (${src}, Aug–Oct 2026).`,mkYear:"Model year",mkYearS:"Year",mkPriceS:"Price",mkAdsS:"Ads",mkMed:"Median price",mkAvg:"Average price",mkTyp:"Typical price",mkAds:"Ads",mkMil:"Mileage",mkSel:"Selected",mkNoteUsed:v=>`The ad prices cover all versions and are asking prices, not final prices. For the version you chose we use ${v}.`,mkNoteNew:(v,d)=>d?`The ad prices cover all versions and are asking prices, not final prices. New cars of this model are advertised on average ${Math.abs(d)} % ${d<0?"below":"above"} the list price, so as a new car we use ${v}. The residual value is worked out from the ad prices.`:`The ad prices cover all versions and are asking prices, not final prices. As a new car we use the list price of ${v}, and the residual value is worked out from the ad prices.`,srcDk:"Danish ads converted to the Swedish price level",srcFi:"Finnish ads converted to the Swedish price level",srcBl:"mainly Blocket",srcAu:"AutoUncle",srcAuO:"other Swedish ads on AutoUncle",mkNone:"There are too few ads for this model to calculate from. The used price and residual value are estimates.",milHint:"The Swedish average is 12,430 km per year (Trafikanalys 2025). Distance also affects the insurance, in steps of 5,000 km.",
 luxQ:"How luxurious?",sportQ:"How sporty?",luxLo:"Basic",spLo:"Relaxed",luxHi:"Extremely luxurious",spHi:"Extremely sporty",anyLvl:"Doesn't matter",
 lvlHint:"We show cars that reach the level and pick the cheapest version of each car that does.",
 luxNames:["Basic","Comfortable","Premium","Luxurious","Extremely luxurious"],spNames:["Relaxed","Lively","Sporty","Very sporty","Extremely sporty"],
 luxLbl:"Luxury",sportLbl:"Sport",rLux:"Luxury level",rSport:"Sportiness",lvlSub:(l,n,top)=>`${l}: ${n.toLowerCase()}${top?"":" or more"}`,
 wLux:"not luxurious enough",wSport:"not sporty enough",wBoth:"no version reaches both levels",
 tLux:(lv,n)=>(lv===1?"Ignore the luxury level":`Lower the luxury level to ${T.en.luxNames[lv-1].toLowerCase()}`)+(n?` (${n} ${n===1?"car":"cars"})`:""),
 tSport:(lv,n)=>(lv===1?"Ignore the sport level":`Lower the sport level to ${T.en.spNames[lv-1].toLowerCase()}`)+(n?` (${n} ${n===1?"car":"cars"})`:""),
 cType:"body type",cFuel:"fuel",cLux:"luxury level",cSport:"sport level",noRating:"No rating",
 cond:"New or used",minYear:"Oldest model year",minYearHint:"We pick the model year that suits you best for each car. You can change it on the car's page.",
 fuel:"Fuel",fuelHint:"Select none to show all.",
 adv:"Distance, your own fuel prices and interest",pubL:"EV: share of public charging",pubHint:"Fast charging costs about SEK 6.10 per kWh without a subscription. We assume 15 % of the electricity is charged in public. Enter 0 if you always charge at home.",ageL:"Driver's age (years)",ageHint:"Insurance is priced for a driver aged 31–65. Young drivers pay more: on average 2.1 times as much at 18–20, 1.6 times at 21–25 and 1.2 times at 26–30. Over 65 about 8 % less (Zmarta, 35,000 comprehensive policies 2023–2025).",covL:"Insurance",covHel:"Comprehensive",covHalv:"Part-comprehensive",covTraf:"Third-party only",covHint:"We assume comprehensive insurance, which also pays for damage to your own car. Part-comprehensive costs about 57 % of comprehensive and third-party about 29 % (BilKoll 2026), but never more than comprehensive for the same car. With part-comprehensive you pay for damage to the car yourself if you hit something, with third-party also theft, fire and glass. That risk is not included in the calculation. With a car loan the lender usually requires comprehensive insurance.",locL:"Where you live",locCity:"Stockholm area",locAvg:"Sweden on average",locRural:"Small town or countryside",wheelL:"Seasonal wheel change",wheelSelf:"I do it myself",wheelShop:"At a garage, about SEK 800/year",wheelHotel:"Tyre hotel, about SEK 2,000/year",wheelHint:"If you swap the wheels yourself it costs nothing extra. A wheel change at a garage often costs SEK 300–550, twice a year. A tyre hotel with wheel changes often costs SEK 900–1,500 per season, and for SUVs and sports cars we assume 25 % more (BilKoll and hurbra.se, 2026).",sellL:"When you sell the car",sellPriv:"Sell it privately",sellTrade:"Trade it in at a dealer",sellHint:"If you sell privately, the residual value is the ad price. If you trade the car in at a dealer you get about 85 % of that, because the dealer has to cover its margin (estimate: dealers often mark up 15–19 %).",locHint:"Insurance is priced for Sweden on average. In the Stockholm area it costs about 25 % more, and in small towns and the countryside about 32 % less (Compricer, average premium per municipality 2025).",zoneL:"Electricity area",zoneHint:"Home charging uses the electricity price in your area. Over the last 12 months the spot price averaged 47 öre/kWh less in SE1, 46 öre less in SE2 and 33 öre more in SE4 than in SE3 (incl. VAT, weighted by how much electricity the car uses each month). In SE1 the energy tax is also 12 öre/kWh lower (deduction in northern Sweden). An electric car also uses more electricity in a colder climate: about 10 % more in SE1 and 7 % more in SE2, and 3 % less in SE4, than in SE3 (estimate).",rateL:"Interest on the money",rateHint:"0 % leaves interest out. With a car loan: enter the loan rate. Paying cash: enter what the money would otherwise earn, for example your savings rate.",lCap:"Interest on the money",sCap:"interest",dist:"Distance per year",distU:"km",petrol:"Petrol",diesel:"Diesel",curL:"SEK/l",elec:"Electricity, home charging",curKwh:"SEK/kWh",
 sortBy:"Sort by",sValue:"Best value",sMonth:"Lowest monthly",sPrice:"Lowest price",how:"How we calculate",
 howHtml:`<dl>
  <dt>Depreciation</dt><dd>Purchase price minus the estimated residual value. How fast each model loses value is worked out from what the cars cost in ads today, model year by model year. The first year has the biggest drop, then the rate slows. The residual value also depends on how far you drive: for every 10,000 km more than a typical car of the same age when you sell, the car is worth about 2 percent less, and the other way round. That is how much ad prices differ for the same model and model year. We checked this a second way: comparing the median price and median mileage of model years of the same model (854 model years with at least 5 ads, 1–12 years old) gives 2.2–2.3 percent per 10,000 km, about the same for petrol, diesel and hybrids and somewhat higher for electric cars and plug-in hybrids (about 3 percent, but with wide uncertainty). We keep 2 percent. The car view shows how far the car has gone when you sell it and how much that changes the residual value. The residual value is what the car costs in ads, roughly what you get if you sell privately. If you trade the car in at a dealer you get less, because the dealer has to make money selling it on: under Advanced options you can choose trade-in, and we then count 85 percent of the ad price. That is our estimate, based on dealers often marking up 15–19 percent (<a href="https://carup.se/darfor-ar-inbytespriset-pa-din-bil-sa-mycket-lagre/" target="_blank" rel="noopener">CarUp</a>, Sep 2025) and buying in for 75–90 percent of what they sell for (<a href="https://minbilkoll.se/guide/inbytesvarde-bil" target="_blank" rel="noopener">BilKoll</a>, Aug 2026). We do not count haggling, since you probably haggle about as much when you buy as the buyer does when you sell. Plug-in hybrid versions of models that otherwise have petrol, diesel or hybrid engines lose more in the first years: in the ads the plug-in hybrid sits about 8 percent lower than the model's other engines at 1 year and about 11 percent lower from 2 years (compared with each engine's own new price; 140 model years where both have at least 3 ads, checked Dec 2026). After that the gap does not grow. So we count the extra drop in the first two years and then the same rate as for the model.</dd>
  <dt>Used cars</dt><dd>Used prices are based mainly on ads on <a href="https://www.blocket.se/mobility/search/car" target="_blank" rel="noopener">Blocket</a>, Sweden's largest marketplace. In October 2026 we went through about 41,700 Swedish ads for every model year on <a href="https://www.autouncle.se" target="_blank" rel="noopener">AutoUncle</a>, which shows which site each ad is on. About half, 20,900 ads, are on Blocket. For each model year we use the median price of the Blocket ads when there are at least five, which is the case for 73 percent of the model years. Otherwise we use the other Swedish ads from dealers and sites such as Bytbil and Wayke, or prices from <a href="https://minbilkoll.se" target="_blank" rel="noopener">BilKoll</a> collected in August–October 2026. Where a model year still has too few Swedish ads, we use ads from Finland, and for electric cars also from Denmark. Their prices are converted to the Swedish price level using twelve models sold in all three countries. Danish petrol and diesel cars are left out, because the registration tax makes them too expensive to compare. The purchase price of a used car starts from the ads for that model year: we compare each ad with the new price of the same engine and trim and convert the median to the version you choose. Where a model year has few ads, a depreciation curve for the whole model is weighed in, and Blocket ads count for more than others. The price never goes below what the cheaper ads with the same or more mileage cost (the cheapest fifth for the engine, or tenth for the whole model year), so you should be able to find a car at that price. Versions that hardly appear in a model year's ads are not picked automatically. Mileage is the median in the ads for that model year. Where a model year has few ads, the typical mileage for the model and age is weighed in, and an older model year always has covered more than a newer one. The price is adjusted for the difference from the advertised cars' mileage. Ad prices are asking prices, and the final price may be lower. Servicing and repairs get more expensive with age and once the warranty has run out. Malus tax is only paid for the years left of the car's first three. For models no longer made, we use the last new price.</dd>
  <dt>New cars</dt><dd>New cars use what Swedish dealers advertise them for. For each model we compare the price in ads for new cars in October 2026, mainly on Blocket, with the list price including VAT of the same version in the <a href="https://www.skatteverket.se/privat/skatter/arbeteinkomst/formaner/bilarmm/foreskriftermednybilspriser.4.d5e04db14b6fef2c8695f6.html" target="_blank" rel="noopener">Swedish Tax Agency's new car price list</a> of June 2026. The more ads there are, the more they weigh against the list price: with n ads the median of the ads gets the weight n/(n+4), so eight ads already count for two thirds. This applies to every version of the model. With fewer than three ads for new cars, we use the list price, and we never use more than the list price, since ads above it usually carry extra equipment. A used model year always costs at least 3 percent less than a new car and at least 2 percent less per year than a newer model year. The residual value is worked out from the ad prices, just as for used cars.</dd>
  <dt>Fuel</dt><dd>Distance × real-world consumption × price. The default of 12,500 km per year is close to the Swedish average, which was 12,430 km in 2025 according to Trafikanalys. We convert the official consumption to real-world consumption. Petrol and hybrid cars use 21 percent and diesel cars 17 percent more than the WLTP figure. That is the average for cars registered in 2022 in <a href="https://climate.ec.europa.eu/news-other-reads/news/publication-real-world-co2-emissions-and-fuel-consumption-cars-and-vans-collected-2022-2024-07-26_en" target="_blank" rel="noopener">European Commission data</a> from the cars' own fuel consumption meters (petrol 21.1 and diesel 17.1 percent). Hybrids without a charging cable are counted as petrol cars there. For older cars with NEDC figures the gap is 9 to 40 percent depending on model year according to <a href="https://theicct.org/series/from-lab-to-road" target="_blank" rel="noopener">the ICCT</a>. For electric cars we add 25 percent to WLTP, counting the electricity from the socket including charging losses. In <a href="https://www.tno.nl/en/newsroom/insights/2025/12/how-far-battery-electric-car/" target="_blank" rel="noopener">TNO's measurements</a> of 45,000 electric cars in the Netherlands the gap was 22 percent in 2024, and a Swedish winter uses more than a Dutch one. The 25 percent applies to the Stockholm climate (SE3). If you pick another electricity area we also account for the climate there: in Luleå (SE1) an electric car uses about 10 percent more electricity than in Stockholm, in Sundsvall (SE2) about 7 percent more and in Malmö (SE4) about 3 percent less. This is an estimate: we combined the consumption at +20 to −15 °C in <a href="https://agronomy.emu.ee/wp-content/uploads/2025/07/Puusepp-1283-1302.pdf" target="_blank" rel="noopener">an Estonian measurement</a> (Puusepp et al. 2025, a Nissan Leaf with a heat pump, the average of cabin heating at 16 and 25 °C) with the monthly mean temperature 1991–2020 in each city according to <a href="https://www.smhi.se/pd/klimat/pdf_stats/month/SMHI_vov_temperature_wind_jan24.pdf" target="_blank" rel="noopener">SMHI</a>. Plug-in hybrids are counted without a climate adjustment. Diesel cars from model year 2019 also need AdBlue: manufacturers state about 1–1.5 litres per 1,000 km according to <a href="https://www.tuev-nord.de/en/knowledge/advice-and-tips-mobility/adblue/" target="_blank" rel="noopener">TÜV NORD</a> and <a href="https://www.testkollen.se/adblue" target="_blank" rel="noopener">Testkollen</a>, and we use 1.25 litres at about SEK 25 per litre (a 10-litre can; the price is an estimate). That is about SEK 33 a month at 12,500 km a year. Since September 2019 all new cars must meet the emission limits in real driving (Euro 6d-TEMP), and diesel cars typically do so with AdBlue. Many older diesel cars also use AdBlue, but not all, so we leave it out for them. Plug-in hybrids use on average 3.5 times as much petrol as in the test according to the European Commission, because they are charged less often than the test assumes. We use 2.5 times as much petrol and 20 percent less electricity than the test, for a car charged at home. Privately owned plug-in hybrids are charged more often than company cars: in <a href="https://theicct.org/publication/real-world-usage-of-plug-in-hybrid-electric-vehicles-fuel-consumption-electric-driving-and-co2-emissions/" target="_blank" rel="noopener">the ICCT and Fraunhofer study</a> private plug-in hybrids in Norway used about twice the official figure and in Germany about 2.5 times.</dd>
  <dt>Vehicle tax</dt><dd>Swedish vehicle tax, based on CO₂ emissions. For the first three years a malus applies: SEK 107 per gram between 75 and 125 g/km and SEK 132 per gram above 125 g/km, plus a base amount of SEK 360. After that, SEK 22 per gram above 111 g/km. Diesel cars pay a fuel surcharge (SEK 13.52 per gram) and an environmental surcharge (SEK 250). For diesel cars first registered before July 2018, the base amount and CO₂ amount are instead multiplied by 2.37, and the environmental surcharge is SEK 500 for cars from before 2008. Electric cars and plug-in hybrids pay SEK 360. Cars first taxed in 2019 or earlier are taxed on the lower of the WLTP and NEDC test values, usually the older NEDC, and newer cars on the higher, usually WLTP, according to the <a href="https://www.skatteverket.se/privat/skatter/bilochtrafik/fordonsskatt.4.18e1b10334ebe8bc80003864.html" target="_blank" rel="noopener">Swedish Tax Agency</a>. For model year 2019 and older we therefore convert the WLTP value to NEDC: WLTP is about 18 percent higher for diesel and hybrids and 13 percent higher for petrol, according to type approvals reviewed by the <a href="https://publications.jrc.ec.europa.eu/repository/handle/JRC121850" target="_blank" rel="noopener">EU Joint Research Centre</a> (values for the lightest version of each car). This is an estimate, so the tax on an individual car can differ. You can look up the exact tax by registration number at the Swedish Transport Agency.</dd>
  <dt>Interest on the money</dt><dd>Left out unless you choose it. Under Advanced options you can enter an interest rate. We then charge interest on what the car is worth, year by year: each year the average of its value at the start and end of the year times the rate. With a car loan this is roughly the interest you pay, if the loan follows the car's value. Paying cash, it is what the money could have earned in a savings account or in funds. An example: a car bought for SEK 300,000 that is worth SEK 180,000 after three years costs about SEK 800 a month in interest at 4 percent. Interest is included in running costs and in the grade. The lease-or-buy comparison always uses its own interest rate.</dd>
  <dt>Insurance</dt><dd>Estimated comprehensive insurance per model for a driver aged 31–65. Pricier versions cost more to insure, and the premium drops as the car loses value. But it never drops below the cost of a part-comprehensive policy (57 % of the comprehensive premium for a new car of the same model) as long as the car is worth at least SEK 40,000. Below SEK 20,000 we assume roughly third-party only, with a smooth transition in between. This follows <a href="https://minbilkoll.se/guide/billigaste-bilforsakringen">BilKoll's</a> advice (part-comprehensive for cars worth SEK 30,000–150,000, third-party only below SEK 30,000) and their examples, where part-comprehensive costs 53–60 % of comprehensive in the same class. The share is an average and an estimate. The levels roughly match <a href="https://minbilkoll.se/guide/billigaste-bilforsakringen">BilKoll's</a> examples for a 35-year-old with maximum no-claims bonus (Aug 2026), for example about SEK 7,500 a year for a Golf or V60 and SEK 9,000 for an XC60 or RAV4. Under <em>Advanced options</em> you can choose the driver's age. We then scale the premium by the average premium per age group in <a href="https://www.borskollen.se/nyheter/27/alderns-paverkan-pa-bilforsakringen-i-denna-alder-betalar-du-mest">Zmarta's review</a> of about 35,000 comprehensive policies (Mar 2023–Feb 2025): 18–20 years 2.07 times, 21–25 years 1.64, 26–30 years 1.21 and over 65 0.92 times the premium for 31–65. These are averages across all cars in each group. Young drivers often drive cheaper cars, so for the same car the difference may be larger. Under <em>Advanced options</em> you can also choose where you live. In <a href="https://www.borskollen.se/nyheter/27/stor-skillnad-mellan-kommuner-har-ar-bilforsakringarna-dyrast-och-billigast">Compricer's review</a> of comprehensive policies per municipality (2025), all of the ten most expensive municipalities are in the Stockholm area, SEK 7,537–8,711 a year, and the ten cheapest are small towns, SEK 4,005–4,438 a year. The national average was about SEK 6,250 (<a href="https://www.dagensps.se/privatekonomi/bilforsakringarna-blir-dyrare-har-betalar-du-minst/">Dagens PS</a>, Feb 2026). So we use 1.25 times the premium in the Stockholm area and 0.68 times in small towns and the countryside. This is an estimate: the average in a municipality also depends on which cars and drivers live there, and prices can differ a lot between neighbourhoods in the same city. Gothenburg and Malmö have no figure of their own, so <em>Sweden on average</em> fits best there for now. The premium also follows how far you drive. Insurers use mileage classes in steps of 5,000 km, at <a href="https://www.if.se/privat/forsakringar/bilforsakring/korstracka" target="_blank" rel="noopener">If</a> up to 10,000 km, 10,010–15,000, 15,010–20,000, 20,010–25,000 and over 25,000 km a year. According to <a href="https://minbilkoll.se/guide/billigaste-bilforsakringen" target="_blank" rel="noopener">BilKoll</a> (Aug 2026), declaring 10,000 km a year instead of 20,000 km can save 10–20 percent. No source gives the price per class, so this is our estimate: the premium above applies to 10,010–15,000 km, and each class up or down changes it by 7 percent (up to 10,000 km −7 %, 15,010–20,000 km +7 %, 20,010–25,000 km +14 %, over 25,000 km +21 %). Declare your real mileage to the insurer: if you drive further than declared, the payout after damage can be reduced. Your bonus and the insurer also affect the premium, but we leave those out. Under Advanced options you can choose part-comprehensive or third-party-only insurance instead of comprehensive. According to <a href="https://minbilkoll.se/guide/billigaste-bilforsakringen" target="_blank" rel="noopener">BilKoll</a> (Aug 2026), part-comprehensive costs 53–60 percent and third-party 25–33 percent of comprehensive insurance for the same class of car. We use 57 and 29 percent of the model's comprehensive premium as new, but never more than comprehensive in the same year. For an older car part-comprehensive therefore makes no difference, because we already price its comprehensive insurance as part-comprehensive. Damage the insurance then does not pay for, such as to your own car if you hit something, is not included in the calculation. The lease-or-buy comparison always uses comprehensive insurance, which lease contracts require.</dd>
  <dt>Servicing and repairs</dt><dd>Servicing is an estimated yearly amount that rises 3 percent for each year the car gets older, up to 15 years of age. The amount is roughly one service a year. If you drive further in a year than the brand's service interval, the car needs more services, so we scale servicing up in step with the distance (at most three times as much). The intervals for petrol, diesel and hybrids: Toyota 15,000 km or 1 year, Kia, Hyundai, Ford, Mazda and Nissan 20,000 km or 1 year, Peugeot and Mercedes-Benz 25,000 km or 1 year, Volvo, Renault and Dacia 30,000 km or 1 year, BMW and the Volkswagen group (VW, Audi, Skoda, Seat, Cupra) 30,000 km or 2 years with flexible servicing (LongLife), whichever comes first (<a href="https://www.ngsbilservice.se/blogg/serviceintervall-olika-bilmarken-guide" target="_blank" rel="noopener">NGS Bilservice</a>, August 2026, and <a href="https://serviceboken.com/guide/serviceintervall-bil/" target="_blank" rel="noopener">Serviceboken</a>, March 2026). Where the sources give a range we use the longest interval. It is an estimate: what each extra visit costs depends on whether it is a minor or a major service. Electric cars are usually serviced every other year whatever the distance, and for other brands we have not found the intervals, so nothing changes there. For the Volkswagen Group's electric cars (VW ID.3, ID.4, ID.5, ID.7 and ID. Buzz, Skoda Enyaq and Elroq, Cupra Born) we assume about SEK 1,200–1,500 a year for servicing. The ID.4 and Enyaq cost about SEK 1,300 a year according to both <a href="https://www.kvd.se/en/articles/guides/this-is-how-much-service-costs-for-18-popular-car-models" target="_blank" rel="noopener">KVD and Autoexperten</a> (May 2026, cars from 2021–2022) and <a href="https://www.vibilagare.se/nyheter/billigaste-och-dyraste-bilarna-att-serva-siffror-19-marken" target="_blank" rel="noopener">Vi Bilägare's new-car tests</a> (January 2024, three years or 60,000 km). For the other models it is an estimate. Volvo's electric EX40 and EX30 are serviced every 24 months or 30,000 km (<a href="https://minbilkoll.se/service-kostnader/volvo/ex40/" target="_blank" rel="noopener">BilKoll</a>, September 2026). We assume SEK 1,800 a year for the EX40, close to KVD's SEK 1,702 for the XC40 P6 Recharge, and SEK 1,700 for the EX30 (an estimate). According to KVD the Toyota Aygo X costs SEK 3,765 a year, about the same as the Corolla, so we assume SEK 3,500 as for the Corolla. The same SEK 3,500 applies to the Yaris and Yaris Cross, since Toyota charges about the same per visit for small and mid-size models. <a href="https://minbilkoll.se/service-kostnader/toyota/" target="_blank" rel="noopener">BilKoll</a> (August 2026) gives even higher amounts at Toyota dealers, about SEK 3,200–5,200 a year for the Yaris and Yaris Cross, but its pages partly disagree, so we keep the Corolla level (an estimate). For the Volkswagen T-Cross we assume SEK 3,900 a year when new. <a href="https://www.kvd.se/en/articles/guides/this-is-how-much-service-costs-for-18-popular-car-models" target="_blank" rel="noopener">KVD</a> gives SEK 4,651 a year over the next three years for a 2021–2022 car, which with our 3 percent rise per year is about SEK 3,900 when new. <a href="https://minbilkoll.se/service-kostnader/volkswagen/t-cross/" target="_blank" rel="noopener">BilKoll</a> (2026) gives about the same level at independent garages, about SEK 4,650 a year with minor and major services alternating. Tyres are included: a set for an ordinary family car costs about SEK 7,000 fitted and lasts about 45,000 km, roughly SEK 0.15 per km. That matches <a href="https://minbilkoll.se/guide/kopa-dack/" target="_blank" rel="noopener">BilKoll's tyre guide</a> (2026): SEK 600–2,800 per tyre in 16–18 inch depending on brand, fitting SEK 200–400 per tyre, four Michelin 205/55 R16 fitted for about SEK 8,000–8,800, and a life of 40,000–60,000 km for winter tyres and 60,000–80,000 km for summer tyres. Bigger and more expensive cars have dearer tyres (SUVs about 20 percent more, sports cars 45 percent), electric cars wear tyres about 25 percent faster, and even low-mileage drivers replace their summer and winter sets at least every 10 years. The seasonal change between summer and winter wheels is not included by default, because many people do it themselves. Under Advanced options you can choose a garage wheel change (we assume SEK 400 per change, SEK 800 a year: SEK 299–549 for four complete wheels according to BilKoll, June 2026, and SEK 350–495 at the garages in hurbra.se's survey, November 2026) or a tyre hotel (SEK 1,000 per season, SEK 2,000 a year, and 25 percent more for SUVs and sports cars because several tyre hotels charge more for big wheels; often SEK 900–1,500 per season according to hurbra.se and SEK 800–1,600 according to BilKoll). These are estimates, and prices vary between towns. The roadworthiness test is included too: at 3 and 5 years and then every 14 months, about SEK 450 plus a re-test for the roughly 23 percent that fail. For Kia the amount is based on Kia's own service agreement prices (October 2026, <a href="https://www.kia.com/se/aga/service-oversikt/serviceavtal/" target="_blank" rel="noopener">kia.com</a>). On top of that come expected repairs once the warranty has run out. The warranty ends after the model's number of years or once the car passes the brand's mileage limit, whichever comes first, for example 7 years or 150,000 km for Kia and MG, 6 years or 150,000 km for BYD, and Toyota Relax up to 10 years or 200,000 km if the car is serviced at Toyota (<a href="https://minbilkoll.se/guide/nybilsgaranti/" target="_blank" rel="noopener">BilKoll</a>, November 2026). Tesla gives 4 years or 80,000 km (<a href="https://www.tesla.com/sv_se/support/vehicle-warranty" target="_blank" rel="noopener">Tesla</a>), Lexus Relax works like Toyota's (<a href="https://www.lexus.se/content/dam/lexus/tme/buy-and-offers/pre-owned/Lexus_Relax_garantivillkor_251128.pdf" target="_blank" rel="noopener">Lexus</a>) and Volvo's electric cars get 3 years or 100,000 km (<a href="https://www.volvocars.com/se/l/garantier/" target="_blank" rel="noopener">Volvo</a>). The battery warranty for Tesla Model S and X is 8 years or 240,000 km. So if you drive a lot, the warranty ends sooner. First, the brand's average repair cost according to <a href="https://repairpal.com/reliability" target="_blank" rel="noopener">RepairPal</a>, rising with the car's age at the same rate as the share of cars with faults in the TÜV Report, and with how far you drive: for every percent beyond the typical distance (about 14,750 km a year in the ads) they rise by about 0.68 percent, according to a study of repair spending that separates distance from age (<a href="https://mpra.ub.uni-muenchen.de/70820/1/MPRA_paper_70820.pdf" target="_blank" rel="noopener">Bitros 2016</a>, survey from 1986, so this is an estimate). 12,500 km a year gives about 11 percent lower and 25,000 km about 43 percent higher costs for other repairs. Second, known faults for that specific model and engine, mainly from <a href="https://minbilkoll.se" target="_blank" rel="noopener">BilKoll's buying guides</a>, such as the timing belt on PureTech engines, DSG gearboxes and the angle gear on older all-wheel-drive Volvos. Each fault counts as the risk that it happens while you own the car times what the repair costs, spread out per month. The risks are our estimates. Electric cars get half as much in other repairs, since they break down less often according to <a href="https://www.autozeitung.de/adac-pannenstatistik-198310.html" target="_blank" rel="noopener">the ADAC breakdown statistics</a>, but we add the risk of charging faults and of the battery needing repair or replacement (see Battery ageing).</dd>
  <dt>When does a car stop getting cheaper?</dt><dd><div class="agecurve"></div></dd>
  <dt>Battery ageing</dt><dd>The battery in an electric car or plug-in hybrid loses capacity with age and mileage. By our calculation an electric car with a liquid-cooled battery has about 85 percent left after 8 years and 120,000 km. That matches the average of just under 2 percent a year in <a href="https://www.geotab.com/blog/ev-battery-health/" target="_blank" rel="noopener">Geotab's measurements</a> of more than 10,000 electric cars. Batteries without liquid cooling, as in the Nissan Leaf, VW e-Golf, Renault Zoe and Dacia Spring, age 1.3–1.7 times as fast. Tesla batteries and BYD's LFP batteries age a little more slowly. The range drops at the same rate as the capacity, and a worn battery uses a little more electricity. For a used car we show the estimated range today, both by WLTP and in real-world driving, where it is about 20 percent shorter. Older model years are calculated with the battery they had then, for example 22 or 41 kWh in an older Renault Zoe. The cost includes the risk that the battery needs repair or replacement once the battery warranty has run out. The warranty usually covers 8 years or 160,000 km and also covers capacity below about 70 percent. The risk of replacement rises when the capacity drops below 80 percent, and the risk of repair rises with age. A replacement costs about SEK 2,500 per kWh plus labour, so about SEK 110,000 for a 40 kWh Nissan Leaf. A plug-in hybrid with an older battery covers less of its driving on electricity and uses more petrol. The risks are our estimates.</dd>
  <dt>Value grade</dt><dd>The A–E grade weighs the monthly cost against what you get. A car gets 0–5 points each for quality, design, comfort, luxury, safety, space and performance, so at most 35 points. The monthly cost gives one cost point for every 10 percent it is above SEK 1,600. What you get minus the cost points gives the grade, and A is the best value. Quality is based on reliability in the <a href="https://www.adac.de/news/tuev-report-2026/" target="_blank" rel="noopener">TÜV Report 2026</a> and the <a href="https://www.autozeitung.de/adac-pannenstatistik-198310.html" target="_blank" rel="noopener">ADAC breakdown statistics 2025</a> where the model is included, otherwise on our estimate. It drops as the car gets older, since the share of cars with major defects at inspection rises from about 10 percent at 5 years to 33 percent at 15 years according to the TÜV Report. Safety is the Euro NCAP star rating (3 points if the car has not been tested), minus one point for cars from before 2016 and two points for cars from before 2010, which lack modern safety systems. Luxury is the same level as on the slider. Design and comfort are our judgement based on car reviews, and winners of <a href="https://en.wikipedia.org/wiki/World_Car_Awards" target="_blank" rel="noopener">World Car Design of the Year</a> get top marks for design. Sporty versions get lower comfort but higher performance. Space is based on boot volume and performance on acceleration. The Best value sort follows the points.</dd>
  <dt>Luxury and sportiness</dt><dd>Every version gets a luxury level and a sportiness level from 1 to 5. The luxury level is based on brand, model and trim level, measured against today's cars: after three years it drops a tenth of a step a year, at most one and a half steps, since equipment and technology age. Sportiness is based on acceleration, body type and brand, with a little extra for sporty versions such as GTI, AMG, M and RS. Extremely sporty in practice takes a real sports car or one of the very fastest versions, while hot hatches such as the Golf GTI and BMW M135 count as very sporty. When you choose a level, we show the cars that reach it and calculate with the cheapest version of each car that does. Cars that don't reach the level in any version aren't shown.</dd>
  <dt>Fuel prices</dt><dd>Petrol and diesel are the big chains' list prices. The temporary cut in the carbon dioxide tax on petrol and diesel, SEK 2.40 per litre before VAT or about SEK 3 with VAT, applied from 1 July to 30 November 2026 according to <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/nyheterinompunktskatter/2026/nyheterinompunktskatter/tillfalligtsanktkoldioxidskattpabensinochdiesel.5.3129d65419ef1497c06893.html" target="_blank" rel="noopener">the Swedish Tax Agency</a>, and the 2027 budget does not extend it. A price from before 1 December is therefore about SEK 3 per litre lower than what you will pay for almost all of the time you own the car. We show today's price but calculate with today's price plus SEK 3 per litre. On 1 January 2027 the tax is also indexed to inflation: for petrol from SEK 4.79 to 4.89 per litre before VAT and for diesel from SEK 3.96 to 4.05 according to <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpabransle.4.15532c7b1442f256bae5e56.html" target="_blank" rel="noopener">the Swedish Tax Agency</a>, about 13 öre per litre for petrol and 11 öre for diesel with VAT. That level applies for almost all of the time you own the car, so we add it to prices from before 1 January 2027. Later years' indexing has not been decided and is not included. The petrol and diesel prices are the list prices at Circle K and Preem after the tax cut ended: SEK 18.39 per litre for petrol and SEK 22.89 for diesel from 18 December 2026, the same at OKQ8 (<a href="https://www.oskarshamns-nytt.se/hojda-priser-pa-bensin-och-diesel-sa-mycket-kostar-det-att-tanka/" target="_blank" rel="noopener">ON365</a>). Earlier in December the price was SEK 17.94–18.59 for petrol and SEK 22.09–23.79 for diesel. For those we only add the January indexing. Prices you enter yourself are used as they are. We calculate the home-charging price as an average over the ownership, because the car is charged all year and the spot price varies a lot between months. In SE3 that is SEK 2.02/kWh incl. VAT: the spot price averaged 107.7 öre/kWh over December 2025–November 2026 (November 2026 was the most expensive month of the year, 231.5 öre) (<a href="https://boio.se/el/elpris-historik" target="_blank" rel="noopener">boio.se</a>), weighted by how much electricity the car uses each month. An electric car uses more electricity when it is cold, and electricity is often more expensive then. We assume the same distance every month and consumption by the month's normal temperature (<a href="https://www.smhi.se/pd/klimat/pdf_stats/month/SMHI_vov_temperature_wind_jan24.pdf" target="_blank" rel="noopener">SMHI</a>, 1991–2020) and outdoor temperature (<a href="https://agronomy.emu.ee/wp-content/uploads/2025/07/Puusepp-1283-1302.pdf" target="_blank" rel="noopener">Puusepp et al. 2025</a>). That makes the spot price 2.0 öre/kWh higher than a simple average of the months (105.7 öre) in SE3, 2.9 öre in SE1, 2.4 öre in SE2 and 0.6 öre in SE4. It is an estimate: we do not know what time of day you charge, and night-time electricity is often cheaper. On top of the spot price come the retailer's margin about 14 öre (variable price, typically 10–16 öre according to <a href="https://boio.se/el/elavtal/stockholm" target="_blank" rel="noopener">boio.se</a>), the grid's variable transmission fee about 35 öre (the average of <a href="https://www.ellevio.se/globalassets/content/priserabonnemang-pdf/2026/sakring/sakringsabonnemang-16-63a_260601.pdf" target="_blank" rel="noopener">Ellevio</a>, 26 öre, and Vattenfall Eldistribution, 44.5 öre) and energy tax 45 öre (<a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/nyheterinompunktskatter/2025/nyheterinompunktskatter/sanktskattpael1januari2026.5.1522bf3f19aea8075ba96f.html" target="_blank" rel="noopener">Skatteverket</a>). The margin and grid fee are estimates and differ between companies. Fixed fees are left out, since charging does not change them, and so is a power-based fee, which most large grid companies removed or paused in 2026. Prices update automatically once a day. If you live in another electricity area you can pick it under Advanced options. We then add the difference in spot price compared with SE3, averaged over December 2025–November 2026 incl. VAT according to <a href="https://boio.se/el/elpris-historik" target="_blank" rel="noopener">boio.se</a> and weighted by consumption the same way in each area: 47 öre/kWh less in SE1, 46 öre less in SE2 and 33 öre more in SE4. In SE1 we also deduct 12 öre/kWh (9.6 öre before VAT) from the energy tax, because households in the counties of Norrbotten, Västerbotten and Jämtland and a few more municipalities get that deduction according to <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael" target="_blank" rel="noopener">Skatteverket</a>. SE2 is mixed (Umeå and Östersund get the deduction, Sundsvall does not), so we leave it out there. Grid fees differ more between grid companies than between areas, so we treat them as equal. You can enter your own prices under Change prices. Electric cars are not only charged at home: 87 percent of EV owners mostly charge at home according to <a href="https://via.tt.se/pressmeddelande/4587944/m-sverige-slapper-resultatet-fran-stora-elbilsenkaten-2026?lang=sv" target="_blank" rel="noopener">M Sverige's big EV survey 2026</a>, but they too fast-charge on longer trips. We estimate that 15 percent of the electricity is charged in public, at about SEK 6.10 per kWh without a subscription. The eight big charging networks charge SEK 5.10–6.69 per kWh, median SEK 6.14 (for example OKQ8 5.69, Ionity 6.09, Recharge 6.49 and Circle K 6.69), according to <a href="https://elbilskoll.se/laddpriser/" target="_blank" rel="noopener">elbilskoll.se</a>, checked 7 December 2026. In August it was SEK 5.49–6.09 (<a href="https://hurbra.se/basta-laddnatverk-sverige-2026/" target="_blank" rel="noopener">hurbra.se</a>). A subscription makes it cheaper, often SEK 3.50–4.50 per kWh, but we do not count that. You can change the share under Advanced options. Plug-in hybrids are counted as charged at home.</dd>
  <dt>Lease or buy</dt><dd>For cars that are commonly leased privately in Sweden we compare the brand's own private lease offer with buying the same version new and selling it when the lease ends, usually after 36 months. Leasing: the payment at your distance (the brand's price for more distance where given, otherwise an estimate), set-up and invoice fees and any higher first payment spread per month, and servicing if it isn't included. Buying: the depreciation from the list price of the same version (or the ad price for new cars, if lower) to the residual value in ads, interest on the money (5 percent unless you change it) and servicing. The residual value is adjusted by 2 percent per 10,000 km you drive more or less than the model typically covers over the same years; that is how much ad prices for the same model and model year differed in October 2026. Beyond the oldest model year in the ads, the curve is extended with at least 8 percent depreciation a year, since older cars in the ads lose 35–40 percent over four years. Fuel and tax are the same, and so is insurance unless the leasing company requires its own, like Peugeot. The offers were read on the brands' websites on 26–27 October 2026 and may have changed since. Hyundai's offers (<a href="https://www.hyundai.com/se/sv/kop/kop/kampanjer-och-erbjudanden.html" target="_blank" rel="noopener">hyundai.com</a>, valid until 31 December 2026), the BMW X1 (<a href="https://www.bmw.se/sv/alla-modeller/x-serie/x1/bmw-x1.html" target="_blank" rel="noopener">bmw.se</a>, until 28 February 2027) and four of Volkswagen's (<a href="https://www.volkswagen.se/sv/kop-en-vw/erbjudanden.html" target="_blank" rel="noopener">volkswagen.se</a>: Golf, T-Roc, ID.3 and ID.7 Tourer, same price as in October) were read again on 10–11 December 2026. When an offer's last valid date has passed, the offer says so and suggests checking the price with the brand.</dd>
  <dt>Images</dt><dd>The photos show the right model and generation and come from <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikimedia Commons</a>, where they are freely licensed. The photographer and licence are shown on the image when you open a model. Trim, colour and model year can differ from the version in the calculation. Where there is no free photo, a computer-generated image is shown.</dd>
 </dl>`,
 lDep:"Depreciation",lFuel:"Fuel",lSvc:"Servicing and repairs",lIns:"Insurance",lTax:"Vehicle tax",lRun:"Running costs",
 foot1:"CarDep is an independent comparison service for the Swedish market. Used prices and depreciation are based on ad data from August–October 2026, but real prices vary with mileage, condition and equipment. New prices, insurance, servicing and fault risks are estimates in Swedish kronor (SEK), not quotes, and design and comfort are our judgement. All model years use today's tax rules. Car-loan interest is not included.",
 foot2:"The photos come from Wikimedia Commons and are freely licensed. The photographer and licence are shown with each photo and on the Image credits page.",
 fbTitle:"Fuel prices",fbB:"Petrol 95",fbD:"Diesel",fbE:"Home charging",liveToday:"Live · today",liveAt:d=>`Live · ${d}`,snapAt:d=>`Prices from ${d}`,srcFuel:c=>`List price at ${c}`,srcEl:z=>`electricity: 12-month average ${z} spot price, weighted by monthly consumption, + margin, grid fee, tax and VAT`,taxBackN:"The temporary tax cut on petrol and diesel ends on 1 December 2026, and the tax is indexed up on 1 January 2027. Pump prices then rise by about SEK 3.10 per litre, and that is what we use for the years you own the car.",taxIdxN:"The tax on petrol and diesel is indexed up on 1 January 2027, by about 13 öre per litre for petrol and 11 öre for diesel. That is what we use for the years you own the car.",and:" and ",fbEdit:"Change prices",fbReset:"Use today's prices",ownPrice:"your price",
 minGrade:"Minimum grade",minGradeHint:"The A–E grade shows how much car you get for the money.",gAll:"All grades",gOnly:L=>`${L} only`,gOrBetter:L=>`${L} or better`,wGrade:L=>`grade ${L}`,tGrade:"Show all grades",
 gradeLbl:"Value grade",gradeAria:L=>`Value grade ${L}`,gradeShort:L=>`grade ${L}`,gradeWord:"Grade",grH:"How the car got its grade",grP:"We weigh the monthly cost against what you get: quality, design, comfort, luxury, safety, space and performance.",
 ftH:"Common faults and repairs",ftP:(a,b,c,d,e)=>`This is included in Servicing and repairs, ${a}: servicing ${b}${e?` (more services a year, because you drive further in a year than the brand's service interval of ${nf.format(e[0]*10)} km)`:""}, tyres and inspections ${d} and expected repairs ${c}.`,ftGen:"Other repairs, brand average",ftGenD:"rises with the car's age",ftGenW:"covered by the warranty while you own it",ftMil:(a,b)=>`usually at ${nf.format(a*10)}–${nf.format(b*10)} km`,ftAge:(a,b)=>`usually at ${a}–${b} years of age`,ftAfter:y=>`after ${y} years`,ftBatt:(y,d)=>`risk rises with age, mileage and capacity loss · battery warranty ${y} years/${d}`,ftBattW:"covered by the battery warranty",ftCost:c=>`repair ${c}`,ftRisk:p=>`${p}% risk`,ftWar:"covered by warranty",ftExt:y=>`extended warranty ${y} years`,ftLater:"not while you own it",ftNone:"No known major faults for this engine, so we use the brand average.",ftNote:"The risk is the probability that the fault happens while you own the car, after the warranty. The repair cost times the risk is spread out per month. Which faults are common and what they cost comes mainly from BilKoll's buying guides, the brand's repair level from RepairPal and how faults increase with age from the TÜV Report. The risks are our estimates.",consReal:v=>`${v} real-world`,consOff:(v,c)=>`${v} per ${c}`,rSvcMo:"Servicing and repairs per month",grNeg:"What it costs",grPos:"What you get",gMonth:"Monthly cost",gEnergy:"Energy cost",gQual:"Quality",gDesign:"Design",gComf:"Comfort",gLux:"Luxury",gSafety:"Safety",gSpace:"Space",gPerf:"Performance",qualNames:["Very low","Low","Below average","Average","Good","Very good"],designNames:["Plain","Ordinary","Clean","Good-looking","Stunning"],comfNames:["Harsh","Basic","Decent","Comfortable","Very comfortable"],yrsOld:v=>`${v} ${v===1?"year":"years"} old`,notTested:"Not tested",oldCar:v=>`older car −${v}`,orMore:" or more",orLess:" or less",grNegNote:"One cost point for every 10 percent the monthly cost is above SEK 1,600. The monthly cost includes depreciation, fuel, insurance, tax, servicing, tyres and inspections.",
 pctYear:v=>`${v}% per year`,energyU:v=>`SEK ${v}/100 km`,negPts:"for the monthly cost",posPts:"for what you get",ptsWord:"points",gScale:x=>`Grade limits: ${x}`,to:" to ",
 yearsN:n=>`${n} ${n===1?"year":"years"}`,
 headline:n=>n?`${n} ${n===1?"car fits":"cars fit"} your limits`:"No car fits your limits",
 jump:n=>n?`Show ${n} ${n===1?"car":"cars"}`:"Show suggestions",
 allFuels:"All fuels",allTypes:"All body types",onlyNew:"New only",usedFrom:y=>`Used from ${y}`,bothFrom:y=>`New and used from ${y}`,perYear:d=>`${d} per year`,
 mfMore:"Advanced options",mfLess:"Hide advanced options",mfSel:n=>` (${n} changed)`,
 or:" or ",
 wFuel:f=>`selected fuel: ${f}`,wUsed:"used",wNew:"new car",wOlder:y=>`older than ${y}`,wPrice:v=>`${v} over max price`,wBudget:v=>`${v}/mo over budget`,
 hType:x=>`different body type (${x})`,hFuel:f=>`not available as ${f}`,hNoUsed:"no used ones in your selection",hNoNew:"not available new",hOld:y=>`only available up to model year ${y}`,hThin:"too few ads to calculate reliably",nearH:"Closest to your limits",qNear:"Did you mean one of these?",minRange:"Minimum range for the EV",kmU:"km",minRangeHint:"Today's WLTP range: an older EV has less range because the battery loses capacity with age and mileage. We pick the cheapest version and model year that is enough.",awdOnly:"All-wheel drive only",awdHint:"Good on winter roads. We pick the cheapest version with all-wheel drive.",wRange:v=>`range under ${v}`,wAwd:"no all-wheel drive",hAwd:"not available with all-wheel drive",lvlSubRange:v=>`at least ${v} range`,lvlSubAwd:"all-wheel drive",ageTot:"Total per month",ageAxis:"car age, years",ageAria:a=>`Monthly cost, depreciation and repairs by car age. Repairs cost more than depreciation from ${a} years.`,
 ageP:(a,d,r,tot,old,n,oa)=>`On average a car stops getting cheaper to own at about ${a} years. From then on repairs and servicing (${r} a month) cost more than the car loses in value (${d}), and the total cost barely moves, around ${tot} a month and ${old} at ${oa} years: what you save on lower depreciation, the rising repairs eat up. So on average the car does not get more expensive per month, but it no longer gets cheaper either. Median of ${n} models sold new, bought new and driven 12,500 km a year.`,thinA:"Uncertain price: too few ads",thinNote:y=>`There are fewer than five ads for model year ${y} to go on, so the price and residual value are uncertain.`,showOld:(n,y)=>`Show older cars too (${n} ${n===1?"model":"models"} back to ${y})`,
 moreAbout:n=>`Show more about ${n}`,modelYear:y=>`Model year ${y}`,custom:"Customised",totalPerMonth:"total cost per month",awd:"All-wheel drive",awdLow:", all-wheel drive",range:v=>`${v} range`,rangeUsed:(a,b)=>`approx. ${a} range (${b} when new)`,
 sohL:"Battery capacity left",sohV:p=>`approx. ${p}%`,bwL:"Battery warranty",bwV:(y,d,on)=>on?`${y} yrs/${d}`:"expired",rNowL:"Range now, WLTP",rRealL:"Real-world range",approx:v=>`approx. ${v}`,
 battNoteE:(p,r)=>`The battery loses capacity with age and mileage. We assume about ${p}% is left, so the range is shorter than the ${r} the car had when new and energy use is slightly higher. In winter and on the motorway a charge lasts about 20% less than WLTP says.`,
 battNoteP:p=>`The battery loses capacity with age and mileage. We assume about ${p}% is left, so the car covers less of its driving on electricity and uses a little more petrol.`,
 value:"Value",valueOf:v=>`Value ${v} out of 100`,buyUsed:"Price, used",buyNew:"Price, new",residAfter:n=>`Residual value after ${n} ${n===1?"year":"years"}`,adbL:"AdBlue (included in fuel)",adbV:a=>`about ${a}/month`,milEndL:"Distance when you sell",milEndV:(a,b,f)=>`about ${a} (typical ${b})`+(Math.abs(f-1)<.005?"":`, residual value ${f>1?"+":"−"}${Math.round(Math.abs(f-1)*100)} %`),totalN:n=>`Total cost, ${n} ${n===1?"year":"years"}`,mo:"/mo",
 variants:(a,b)=>`${a} versions · ${b} model years`,more:"Show more",moreCars:(n,r)=>`Show ${n} more (${r} left)`,costSplit:"Cost breakdown",
 sDep:"depreciation",sFuel:"fuel",sSvc:"servicing and repairs",sIns:"insurance",sTax:"tax",
 usedApprox:d=>`Used · approx. ${d}`,newCar:"New car",usedS:"Used",newS:"New",usedOnly:"Used only",
 outTitle:"Outside your limits",fewer:"Show fewer",showAll:n=>`Show all ${n}`,
 tAllTypes:"Show all body types",tAllFuels:"Show all fuels",noCombo:"That combination isn't in the selection",noComboP:x=>`No model matches the ${x} you picked.`,noComboP0:"No model matches your choices.",
 tUsed:"Include used cars",tMonth:(v,n)=>`Raise monthly budget to ${v} (${n} ${n===1?"car":"cars"})`,tPrice:(v,n)=>`Raise max price to ${v} (${n} ${n===1?"car":"cars"})`,
 tYears:(y,c)=>`Keep the car ${y} years (${c} ${c===1?"car fits":"cars fit"})`,tCheap:n=>`Show the cheapest option, ${n}`,
 noFit:"No car fits your limits",noFitP:"No model stays under both your max price and your monthly budget. Here's how you can adjust:",
 stNot:h=>`Not in your list: ${h}`,stOut:w=>`Outside your limits: ${w}`,stPlace:(p,n)=>`Number ${p} of ${n} in your list`,
 yearGrp:"Model year",yUsed:(d,w)=>`Used, approx. ${d} · ${w}`,warLeft:n=>n?`${n} ${n===1?"year":"years"} of warranty left`:"no warranty left",yNew:(w,c)=>`New car · ${w}-year warranty${c?" or "+distTxt(c):""}`,newTag:" · New",
 sel:"Selected",outSel:"Outside your selection",fromYear:y=>`Available from model year ${y}`,toYear:y=>`Sold new up to model year ${y}`,outFuel:"Outside your fuel choice",
 taxSame:v=>`Vehicle tax ${v} per year.`,taxDiff:(a,b)=>`Vehicle tax ${a} per year for the first three years, then ${b} per year.`,taxLeft:(a,n,b)=>`Vehicle tax ${a} per year for the ${n===1?"year":"two years"} left of the car's first three, then ${b} per year.`,
 close:"Close",monthIf:n=>`total cost per month if you keep the car for ${n} ${n===1?"year":"years"}`,
 newToday:v=>`New price today ${v}`,newEquiv:v=>`Comparable new price today ${v}`,lastNew:v=>`Last new price ${v}`,made:(a,b)=>`Made ${a}–${b}`,
 priceUsed:"Purchase price, used",priceNew:"Purchase price, new",totalOn:n=>`Total cost over ${n} ${n===1?"year":"years"}`,depMo:"Depreciation per month",runMo:"Running costs per month",
 cfgH:"Choose version",cfgP:"The price, monthly cost and ranking update instantly.",cfgReset:"Reset to base version",
 brkH:"What does the car cost per month?",totMo:"Total per month",runNote:"Running costs are fuel, servicing and repairs, insurance and tax.",capNote:r=>`Interest on the money (${r} %) is charged on what the car is worth during the year and is included in running costs.`,
 chH:"Monthly cost by ownership period",chNote:"The longer you keep the car, the more the depreciation is spread out. The highlighted bar is your ownership period.",chDesc:l=>`Monthly cost for 1 to 10 years of ownership. ${l}.`,yrAxis:"yrs",
 cmpH:"What's the difference?",cmpWith:"Compare with",inList:"In your list",others:"Other models",pro:"Pro",con:"Con",proCon:"Pros and cons",illus:n=>`Illustration of ${n}`,photoOf:n=>`Photo of ${n}`,photoBy:"Photo",photoEdit:"background removed",picNote:"Computer-generated image based on the model's dimensions, not an exact likeness.",
 cmp:"Comparison",diff:"Difference",same:"Same",rYear:"Model year",usedL:"used",newL:"new",rMil:"Mileage at purchase",rMonth:"Cost per month",rPrice:"Purchase price",rResid:n=>`Residual value after ${n} ${n===1?"year":"years"}`,
 rDep:"Depreciation per month",rRun:"Running costs per month",rFuelMo:"Fuel per month",rTax:"Vehicle tax, years 1–3",perYr:"/yr",rFuel:"Fuel",rCons:"Consumption",rRange:"Range",
 rTrunk:"Boot space",rHp:"Power",hp:"hp",rAcc:"0–100 km/h",of5:v=>`${v} of 5`,stars:v=>`${v} ${v===1?"star":"stars"}`,steps:v=>`${v} ${v===1?"step":"steps"}`,rWar:"Warranty left",yrs:v=>`${v} ${v===1?"year":"years"}`,rValue:"Value",pts:v=>`${v} pts`,
 accTxt:v=>`0–100 in ${v} s`,
 qPlace:p=>`No. ${p}`,qNotSel:"Not in your selection",qOut:"Outside limits",qNewFrom:v=>`new from ${v}`,qShown:y=>`shown as ${y}`,qUsedOnly:(a,b)=>`used only, ${a}–${b}`,qNone:q=>`No model matches “${q}”`,
 leaseH:"Lease or buy new?",
 leaseP:(v,f,n,d)=>`${v}: private lease from ${f} a month for ${n} months and ${d} a year, compared with buying the same car new and selling it after ${n} months.`,
 leaseRate:"Interest on buying",leaseRateAria:"Interest on buying, percent",
 lsCol:"Per month",lsLease:"Lease",lsBuy:"Buy",
 lsFee:d=>`Lease payment, ${d} a year`,lsFees:"Set-up and invoice fees",lsFeesFirst:"Fees and higher first payment",
 lsRent:r=>`Interest on the money, ${r}%`,lsIncl:"included",lsTotN:n=>`Total over ${n} months`,
 lsWinL:"Leasing is cheaper",lsWinB:"Buying is cheaper",lsWinS:"About the same",
 lsDiff:(a,b,n)=>`${a} less a month, ${b} over ${n} months`,lsSame:"The difference is under SEK 100 a month.",
 lsOffer:(n,v,mo,d,first,svc,fix)=>`${n}: ${v}, ${mo} months, ${d} a year${first?`, ${first} higher first payment`:""}, ${svc?"servicing included":"servicing not included"}, ${fix?"fixed payment":"variable payment that follows interest rates"}.`,
 lsFeesTxt:(a,b,est)=>`Set-up fee ${a} and invoice fee ${b} a month${est?" (estimated, the offer doesn't state them)":""}.`,
 lsSrc:(a,d,u,x)=>`Source: ${a}, read on ${d}${u?x?`. The offer was valid until ${u} and may have changed, so check the price with the brand`:`, valid until ${u}`:""}.`,
 lsMilUp:(d,x,own)=>`You drive ${d} more per year than the offer assumes. ${own?"The brand's":"Estimated"} price for the extra distance: ${x} a month.`,
 lsMilDown:d=>`The offer is for ${d} a year. Driving less doesn't lower the payment.`,
 lsBuyTxt:(p,r,y,d,typ)=>`Buying: ${p} for a new car in the same version, and ${r} back when you sell it after ${y} years. The residual value is based on ad prices for ${y}-year-old cars, adjusted because you drive ${d} in ${y} years instead of the typical ${typ}. The interest is what the money costs: interest on a car loan, or the interest you miss on savings.`,
 lsSameTxt:"Fuel, insurance and tax are the same either way. Excess mileage and abnormal wear are charged when you hand back a leased car, and trading in a car you own at a dealer usually gets you less than the ad price.",
 lsSameIns:a=>`Insurance must be taken out through the leasing company for ${a} a month; if you buy, we use our estimate for comprehensive insurance. Fuel and tax are the same. Excess mileage and abnormal wear are charged when you hand back a leased car, and trading in a car you own at a dealer usually gets you less than the ad price.`,
 leaseChip:v=>`Private lease from ${v}`
}};
const t=(k,...a)=>{const d=T[LANG]&&T[LANG][k]!==undefined?T[LANG][k]:T.sv[k];return typeof d==="function"?d(...a):d};

const TYPES=["Alla","SUV","Kombi","Sedan","Halvkombi","Sportbil"];
const TYPE_L={sv:{Alla:"Alla",SUV:"SUV",Kombi:"Kombi",Sedan:"Sedan",Halvkombi:"Halvkombi",Sportbil:"Sportbil"},en:{Alla:"All",SUV:"SUV",Kombi:"Estate",Sedan:"Sedan",Halvkombi:"Hatchback",Sportbil:"Sports car"}};
const FUEL_L={sv:{E:"El",P:"Laddhybrid",H:"Hybrid",B:"Bensin",D:"Diesel"},en:{E:"Electric",P:"Plug-in hybrid",H:"Hybrid",B:"Petrol",D:"Diesel"}};
const FUEL_ORDER=["E","P","H","B","D"];
const COND=["alla","ny","beg"];
const COND_L={sv:{alla:"Alla",ny:"Ny",beg:"Begagnad"},en:{alla:"All",ny:"New",beg:"Used"}};
const BADGE_L={sv:{value:"Mest prisvärd",month:"Lägst månadskostnad",price:"Lägst inköpspris"},en:{value:"Best value",month:"Lowest monthly cost",price:"Lowest price"}};
const GK_EN={"Motor":"Powertrain","Utrustning":"Trim","Batteri och motor":"Battery and motor","Fälgar":"Wheels","Säten":"Seats"};
const typeL=x=>TYPE_L[LANG][x]||x, fuelL=f=>FUEL_L[LANG][f], condL=c=>COND_L[LANG][c], badgeL=s=>BADGE_L[LANG][s];
const grpL=k=>LANG==="en"?(GK_EN[k]||k):k;

/* Utrustning på engelska: varje kommaseparerad del slås upp här */
const FEAT={
 "backkamera":"reversing camera","farthållare":"cruise control","adaptiv farthållare":"adaptive cruise control","navigation":"navigation","nyckelfritt":"keyless entry",
 "led-ljus":"LED headlights","matrix-led":"matrix LED headlights","dubbla 12,3-tumsskärmar":"dual 12.3-inch screens","elstol":"power seat","elstolar":"power seats",
 "panoramatak":"panoramic roof","glastak":"glass roof","smart glastak":"smart glass roof","harman kardon":"Harman Kardon","läder":"leather","konstläder":"faux leather",
 "elbaklucka":"power tailgate","jbl-ljud":"JBL sound","bose-ljud":"Bose sound","canton-ljud":"Canton sound","bowers & wilkins":"Bowers & Wilkins","360-kamera":"360° camera",
 "google-system":"Google built-in","standardfälg":"standard wheels","längst räckvidd":"longest range","snyggare men något kortare räckvidd":"sharper look but slightly shorter range",
 "sportigare men något kortare räckvidd":"sportier but slightly shorter range","aerofälg":"aero wheels","värmepump":"heat pump","sportstolar":"sport seats",
 "störst bagageutrymme":"largest boot","tredje sätesraden fälls ned i golvet":"third row folds into the floor","head-up-display":"head-up display",
 "eluppvärmd ratt":"heated steering wheel","sportpaket":"sport package","massagestol":"massage seat","massagestolar":"massage seats","m-paket":"M Sport package",
 "amg-paket":"AMG package","adaptiv fjädring":"adaptive suspension","luftfjädring":"air suspension","radio":"radio","pekskärm":"touchscreen","högre markfrigång":"higher ground clearance",
 "takreling":"roof rails","ambientljus":"ambient lighting","sju säten":"seven seats","ventilerade säten":"ventilated seats","trådlös laddning":"wireless charging",
 "3d-instrument":"3D instrument display","rund oled-skärm":"round OLED screen",
 "meridian-ljud":"Meridian sound","b&o-ljud":"B&O sound","mbux-skärmar":"MBUX screens","burmester-ljud":"Burmester sound",
 "panoramaskärm":"panoramic screen","focal-ljud":"Focal sound","tredje sätesraden kan lyftas ur":"third row can be removed",
 "mark levinson-ljud":"Mark Levinson sound","nappaläder":"nappa leather","sportchrono-paket":"Sport Chrono package","dynaudio-ljud":"Dynaudio sound",
 "beats-ljud":"Beats sound","sportavgassystem":"sport exhaust","tygtak":"soft top","fällbart hårdtak":"folding hardtop","kolfibertak":"carbon roof",
 "klimatanläggning":"climate control","xenonljus":"xenon headlights"
};
function trFeat(d){
  return d.split(", ").map((x,i)=>{
    const k=x.toLowerCase();let v=FEAT[k];
    if(v==null){const mm=k.match(/^(\d+)-tumsfälg$/);v=mm?`${mm[1]}-inch wheels`:x}
    return i===0?v.charAt(0).toUpperCase()+v.slice(1):v;
  }).join(", ");
}
const optName=o=>LANG!=="en"?o.n:o.n.replace(/\bLaddhybrid\b/g,"Plug-in hybrid").replace(/\bladdhybrid\b/g,"plug-in hybrid").replace(/\bmanuell\b/g,"manual").replace(/\bautomat\b/g,"automatic").replace(/(\d+) säten/g,"$1 seats").replace(/(\d+) tum\b/g,"$1-inch").replace(/(\d),(\d)/g,"$1.$2");
const mName=m=>LANG==="en"&&m.ne?m.ne:m.n;
const fullName=m=>{const n=mName(m);return n.startsWith(m.b)?n:m.b+" "+n};
const proTxt=m=>LANG==="en"?m.pe:m.pro, conTxt=m=>LANG==="en"?m.ce:m.con;

/* ---------- Data ----------
   Motoralternativ: f = B bensin, D diesel, H hybrid, P laddhybrid, E el; y = finns från årsmodell, to = säljs inte ny efter årsmodell
   c = l/100 km, e = kWh/100 km (laddhybrider: blandad körning), hp = hk, acc = 0–100 km/h (s), r = räckvidd WLTP (km)
   Priser: Skatteverkets nybilsprislista (juni 2026, listpris inkl. moms). p = grundversionen, p i ett alternativ = tillägget.
   Utgångna modeller har senaste nypris. Versioner som inte längre säljs nya har prissteget mot en såld version samma år.
   Modellnivå: p = nypris, dep = årlig värdeminskning, ins = helförsäkring kr/år,
   svc = service och reparationer kr/år, trunk = bagage (l), ncap = Euro NCAP-stjärnor, rel = driftsäkerhet 1–5, war = garanti (år),
   from/to = årsmodeller för nuvarande generation (to saknas om den säljs ny), sp = extra sportighet för en version */
const MODELS=[
 /* ---- SUV ---- */
 {id:"dacia-duster",b:"Dacia",n:"Duster",t:"SUV",from:2024,p:269900,col:"#b8732e",dep:.12,ins:6200,svc:3200,trunk:472,ncap:3,rel:2.5,war:3,
  pro:"Lägst inköpspris bland SUV:arna och billig att laga.",con:"Enkel interiör och bara tre stjärnor i Euro NCAP.",
  pe:"Lowest price among the SUVs and cheap to repair.",ce:"Basic interior and only three stars in Euro NCAP.",
  g:[{k:"Motor",o:[{n:"TCe 130",f:"B",c:5.7,hp:130,acc:10.2},{n:"Hybrid 140",p:43700,f:"H",c:5.0,hp:140,acc:10.1},{n:"TCe 130 4x4",p:61200,f:"B",c:6.0,hp:130,acc:10.4,awd:1}]},
     {k:"Utrustning",o:[{n:"Expression",d:"Backkamera, farthållare, 17-tumsfälg"},{n:"Journey",p:17600,d:"Navigation, nyckelfritt, 18-tumsfälg"}]}]},
 {id:"kia-sportage",b:"Kia",n:"Sportage",t:"SUV",from:2022,p:359900,col:"#5a6b78",dep:.13,ins:7100,svc:4100,trunk:587,ncap:5,rel:4,war:7,
  pro:"Sju års garanti och stort bagage.",con:"Hybriden drar mer än Toyotas på landsväg.",
  pe:"Seven-year warranty and a large boot.",ce:"The hybrid uses more fuel than Toyota's on country roads.",
  g:[{k:"Motor",o:[{n:"1.6 T-GDI 150",f:"B",c:6.6,hp:150,acc:10.0},{n:"Hybrid 230",p:82800,to:2024,f:"H",c:5.9,hp:230,acc:8.0},{n:"Laddhybrid 252 AWD",p:147200,f:"P",c:2.2,e:12,hp:252,acc:8.2,awd:1,trunk:540}]},
     {k:"Utrustning",o:[{n:"Action",d:"Backkamera, LED-ljus, 17-tumsfälg"},{n:"Advance",p:38300,d:"Dubbla 12,3-tumsskärmar, elstol"},{n:"GT-Line",p:71700,d:"Panoramatak, Harman Kardon, 19-tumsfälg"}]}]},
 {id:"hyundai-tucson",b:"Hyundai",n:"Tucson",t:"SUV",from:2021,p:369900,col:"#7d8b84",dep:.13,ins:7200,svc:3800,trunk:616,ncap:5,rel:4,war:5,
  pro:"Störst bagage i klassen och mycket utrustning.",con:"Kortare garanti än systermodellen från Kia.",
  pe:"Largest boot in its class and lots of equipment.",ce:"Shorter warranty than its Kia sibling.",
  g:[{k:"Motor",o:[{n:"1.6 T-GDI 160",f:"B",c:6.8,hp:160,acc:9.8},{n:"Hybrid 239",p:30000,f:"H",c:5.9,hp:239,acc:7.9},{n:"Laddhybrid 253 4WD",p:110000,f:"P",c:2.3,e:13,hp:253,acc:8.2,awd:1,trunk:558}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Backkamera, 17-tumsfälg"},{n:"Advanced",p:35000,d:"Navigation, elstol, 18-tumsfälg"},{n:"Premium",p:60000,d:"Läder, panoramatak, 19-tumsfälg"}]}]},
 {id:"toyota-rav4",b:"Toyota",n:"RAV4",t:"SUV",from:2019,p:439100,col:"#a8251f",dep:.11,ins:7800,svc:3900,trunk:580,ncap:5,rel:4,war:10,
  pro:"Toppbetyg i driftsäkerhet och högt andrahandsvärde.",con:"Bullrig motor vid full acceleration.",
  pe:"Top reliability ratings and strong resale value.",ce:"Noisy engine under full acceleration.",
  g:[{k:"Motor",o:[{n:"Hybrid 218",to:2020,f:"H",c:5.6,hp:218,acc:8.4},{n:"Hybrid 222 AWD-i",p:20000,f:"H",c:5.8,hp:222,acc:8.1,awd:1},{n:"Laddhybrid 306 AWD-i",p:87700,f:"P",c:1.9,e:13,hp:306,acc:6.0,awd:1,trunk:520,y:2021}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:42900,d:"Elbaklucka, navigation, 18-tumsfälg"},{n:"Executive",p:98300,d:"Läder, JBL-ljud, 360-kamera"}]}]},
 {id:"toyota-chr",b:"Toyota",n:"C-HR",t:"SUV",from:2024,p:350900,col:"#b23a3a",dep:.11,ins:6700,svc:3500,trunk:388,ncap:5,rel:4,war:10,
  pro:"Mycket driftsäker och snål hybrid.",con:"Litet bagage och trångt baksäte.",
  pe:"Very reliable and frugal hybrid.",ce:"Small boot and a cramped rear seat.",
  g:[{k:"Motor",o:[{n:"Hybrid 140",f:"H",c:4.8,hp:140,acc:9.9},{n:"Hybrid 200",p:48300,f:"H",c:5.0,hp:197,acc:8.1},{n:"Laddhybrid 223",p:75900,f:"P",c:2.0,e:12,hp:223,acc:7.4,trunk:310}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:27800,d:"Navigation, elbaklucka, 18-tumsfälg"},{n:"GR Sport",p:88300,d:"Sportstolar, JBL-ljud, 20-tumsfälg"}]}]},
 {id:"volvo-xc40",b:"Volvo",n:"XC40",t:"SUV",from:2020,p:430000,col:"#2f4a63",dep:.14,ins:8300,svc:4600,trunk:452,ncap:5,rel:4,war:3,
  pro:"Premiumkänsla och bra säkerhet.",con:"Hög malusskatt och dyr service.",
  pe:"Premium feel and strong safety.",ce:"High malus tax and expensive servicing.",
  g:[{k:"Motor",o:[{n:"B3 163",f:"B",c:7.0,hp:163,acc:8.6},{n:"B4 197",p:30000,f:"B",c:7.2,hp:197,acc:8.4},{n:"B4 AWD 197",p:57000,to:2023,f:"B",c:7.7,hp:197,acc:8.2,awd:1}]},
     {k:"Utrustning",o:[{n:"Core",d:"Google-system, backkamera"},{n:"Plus",p:26000,d:"Läder, Harman Kardon, elbaklucka"},{n:"Ultra",p:58000,d:"Panoramatak, 360-kamera, 20-tumsfälg"}]}]},
 {id:"volvo-ex40",b:"Volvo",n:"EX40",t:"SUV",from:2020,p:559000,col:"#6a7d74",dep:.18,ins:9700,svc:1800,trunk:404,ncap:5,rel:3,war:3,
  pro:"Kompakt premium-elbil med bra säkerhet.",con:"Tappar mycket i värde och laddar långsammare än nyare elbilar.",
  pe:"Compact premium EV with strong safety.",ce:"Loses a lot of value and charges slower than newer EVs.",
  g:[{k:"Batteri och motor",o:[{n:"Single Motor 69 kWh",f:"E",e:17.5,hp:238,acc:7.3,r:476},{n:"Single Motor Extended Range 82 kWh",p:30000,f:"E",e:17.2,hp:252,acc:7.4,r:570,y:2023},{n:"Twin Motor 408",p:75000,f:"E",e:19.5,hp:408,acc:4.8,r:535,awd:1}]},
     {k:"Utrustning",o:[{n:"Core",d:"Google-system, värmepump"},{n:"Plus",p:19000,d:"Harman Kardon, glastak"},{n:"Ultra",p:56000,d:"360-kamera, 20-tumsfälg"}]}]},
 {id:"volvo-ex30",b:"Volvo",n:"EX30",t:"SUV",from:2024,p:429000,col:"#3d7a8c",dep:.17,ins:9100,svc:1700,trunk:318,ncap:5,rel:3,war:3,
  pro:"Snabb, billig att köra och låg skatt.",con:"Litet bagage och snabb värdeminskning.",
  pe:"Quick, cheap to run and low tax.",ce:"Small boot and fast depreciation.",
  g:[{k:"Batteri och motor",o:[{n:"Single Motor 51 kWh",f:"E",e:16.5,hp:272,acc:5.7,r:344},{n:"Extended Range 69 kWh",p:56800,f:"E",e:17,hp:272,acc:5.3,r:476},{n:"Twin Motor Performance",p:87700,f:"E",e:18.2,hp:428,acc:3.6,r:450,awd:1,y:2025}]},
     {k:"Utrustning",o:[{n:"Core",d:"Google-system, adaptiv farthållare"},{n:"Plus",p:29800,d:"Harman Kardon, glastak"},{n:"Ultra",p:72700,d:"360-kamera, elstolar, 20-tumsfälg"}]}]},
 {id:"volvo-xc60",b:"Volvo",n:"XC60",t:"SUV",from:2018,p:528000,col:"#4b5560",dep:.14,ins:9400,svc:5000,trunk:483,ncap:5,rel:3,war:3,
  pro:"Rymlig premium-SUV som håller värdet bra.",con:"Dyr i inköp och hög malusskatt med bensinmotorn.",
  pe:"Roomy premium SUV that holds its value well.",ce:"Expensive to buy, and high malus tax with the petrol engine.",
  g:[{k:"Motor",o:[{n:"B4 197",to:2022,f:"B",c:7.0,hp:197,acc:8.0},{n:"B5 AWD 250",p:58000,to:2024,f:"B",c:7.6,hp:250,acc:6.9,awd:1},{n:"T6 AWD laddhybrid 350",p:145000,f:"P",c:2.0,e:14,hp:350,acc:5.7,awd:1,trunk:468,y:2020},{n:"T8 AWD laddhybrid 455",p:195000,f:"P",c:2.0,e:15,hp:455,acc:4.9,awd:1,trunk:468}]},
     {k:"Utrustning",o:[{n:"Core",d:"Google-system, backkamera"},{n:"Plus",p:45000,d:"Läder, Harman Kardon, elbaklucka"},{n:"Ultra",p:100000,d:"Bowers & Wilkins, 360-kamera, luftfjädring"}]}]},
 {id:"volvo-xc90",b:"Volvo",n:"XC90",t:"SUV",from:2016,p:771000,col:"#2b2f33",dep:.15,ins:12300,svc:5800,trunk:680,ncap:5,rel:3,war:3,
  pro:"Sju säten, hög komfort och mycket säkerhetsutrustning.",con:"Dyrast i urvalet att äga.",
  pe:"Seven seats, high comfort and lots of safety equipment.",ce:"The most expensive car in the selection to own.",
  g:[{k:"Motor",o:[{n:"B5 AWD 250",to:2024,f:"B",c:8.4,hp:250,acc:7.7,awd:1},{n:"T8 AWD laddhybrid 455",p:130000,f:"P",c:2.0,e:18,hp:455,acc:5.4,awd:1,trunk:640}]},
     {k:"Utrustning",o:[{n:"Core",to:2019,d:"Google-system, sju säten"},{n:"Plus",p:54000,to:2024,d:"Läder, Harman Kardon, 360-kamera"},{n:"Ultra",p:93000,d:"Bowers & Wilkins, luftfjädring"}]}]},
 {id:"tesla-model-y",b:"Tesla",n:"Model Y",t:"SUV",from:2021,p:499900,col:"#e5e7e6",dep:.16,ins:10100,svc:2200,trunk:854,ncap:5,rel:2,war:4,
  pro:"Enormt bagage och eget snabbladdningsnät.",con:"Hög försäkringspremie och hård fjädring.",
  pe:"Huge boot and its own fast-charging network.",ce:"High insurance premium and firm suspension.",
  g:[{k:"Batteri och motor",o:[{n:"RWD",f:"E",e:15,hp:299,acc:5.9,r:500,y:2022},{n:"Long Range AWD",p:149800,f:"E",e:15.6,hp:378,acc:4.8,r:568,awd:1},{n:"Performance",p:219800,f:"E",e:16.8,hp:625,acc:3.5,r:514,awd:1}]},
     {k:"Fälgar",o:[{n:"19 tum",d:"Standardfälg, längst räckvidd"},{n:"20 tum",p:21000,d:"Snyggare men något kortare räckvidd",add:{e:.6,r:-25}}]}]},
 {id:"vw-id4",b:"Volkswagen",n:"ID.4",t:"SUV",from:2021,p:499500,col:"#3b5f8f",dep:.18,ins:9300,svc:1300,trunk:543,ncap:5,rel:4,war:3,
  pro:"Rymlig och bekväm på långresor.",con:"Tappar mycket i värde de första åren.",
  pe:"Roomy and comfortable on long trips.",ce:"Loses a lot of value in the first years.",
  g:[{k:"Batteri och motor",o:[{n:"Pure 52 kWh",f:"E",e:16.5,hp:170,acc:8.5,r:360},{n:"Pro 77 kWh",p:30300,f:"E",e:16.8,hp:286,acc:6.7,r:550},{n:"GTX 4MOTION",p:133500,f:"E",e:17.9,hp:340,acc:5.4,r:500,awd:1}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, värmepump"},{n:"Business",p:40000,to:2021,d:"Adaptiv farthållare, elbaklucka"},{n:"Style",p:58100,d:"Matrix-LED, panoramatak"}]}]},
 {id:"skoda-kodiaq",b:"Skoda",n:"Kodiaq",t:"SUV",from:2024,p:434900,col:"#4a5a3f",dep:.14,ins:8000,svc:4500,trunk:910,ncap:5,rel:4,war:3,
  pro:"Mest plats för pengarna och finns med sju säten.",con:"Hög drivmedels- och skattekostnad med bensin och diesel.",
  pe:"Most space for the money, and available with seven seats.",ce:"High fuel and tax costs with petrol and diesel.",
  g:[{k:"Motor",o:[{n:"1.5 eTSI 150",f:"B",c:6.6,hp:150,acc:9.7},{n:"Laddhybrid 1.5 iV 204",p:109600,f:"P",c:2.4,e:13,hp:204,acc:8.4,trunk:745},{n:"2.0 TDI 193 4x4",p:67700,f:"D",c:6.0,hp:193,acc:7.8,awd:1}]},
     {k:"Utrustning",o:[{n:"Selection",d:"Navigation, backkamera"},{n:"Sportline",p:33800,d:"Sportstolar, 19-tumsfälg"},{n:"Laurin & Klement",p:80000,d:"Läder, Matrix-LED, Canton-ljud"}]},
     {k:"Säten",o:[{n:"5 säten",d:"Störst bagageutrymme"},{n:"7 säten",p:15000,d:"Tredje sätesraden fälls ned i golvet"}]}]},
 {id:"skoda-enyaq",b:"Skoda",n:"Enyaq",t:"SUV",from:2021,p:449900,col:"#3f5a4f",dep:.16,ins:8300,svc:1300,trunk:585,ncap:5,rel:3.5,war:3,
  pro:"Stort bagage och bra räckvidd för pengarna.",con:"Förbrukningen ökar mycket i kyla.",
  pe:"Big boot and good range for the money.",ce:"Energy use rises a lot in cold weather.",
  g:[{k:"Batteri och motor",o:[{n:"60 (62 kWh)",to:2023,f:"E",e:16.6,hp:180,acc:8.7,r:412},{n:"80 (82 kWh)",p:129800,to:2023,f:"E",e:16.4,hp:204,acc:8.5,r:534},{n:"80x AWD",p:155100,to:2023,f:"E",e:17.6,hp:265,acc:6.9,r:500,awd:1},{n:"85 (82 kWh)",p:120000,y:2024,f:"E",e:16,hp:286,acc:6.7,r:580},{n:"85x AWD",p:155100,y:2024,f:"E",e:17.4,hp:286,acc:6.7,r:540,awd:1},{n:"RS AWD 299",p:179300,y:2022,to:2023,f:"E",e:17.2,hp:299,acc:6.5,r:520,awd:1},{n:"RS AWD 340",p:215000,y:2024,f:"E",e:17,hp:340,acc:5.5,r:546,awd:1}]},
     {k:"Utrustning",o:[{n:"Selection",d:"Navigation, värmepump"},{n:"Sportline",p:49000,d:"Sportstolar, 20-tumsfälg"},{n:"Laurin & Klement",p:94900,d:"Läder, Matrix-LED, Canton-ljud"}]}]},
 {id:"skoda-elroq",b:"Skoda",n:"Elroq",t:"SUV",from:2025,p:424900,col:"#5d8a6a",dep:.17,ins:8200,svc:1200,trunk:470,ncap:5,rel:4,war:3,
  pro:"Prisvärd och praktisk elbil i kompaktklassen.",con:"Ny modell, så det finns få begagnade.",
  pe:"Affordable, practical compact EV.",ce:"New model, so few used ones are available.",
  g:[{k:"Batteri och motor",o:[{n:"50 (55 kWh)",f:"E",e:15.7,hp:170,acc:9.0,r:375},{n:"60 (63 kWh)",p:54900,f:"E",e:15.2,hp:204,acc:8.0,r:410},{n:"85 (82 kWh)",p:109900,f:"E",e:15.4,hp:286,acc:6.6,r:571}]},
     {k:"Utrustning",o:[{n:"Selection",d:"Navigation, värmepump"},{n:"Sportline",p:20100,d:"Sportstolar, 20-tumsfälg"}]}]},
 {id:"kia-ev3",b:"Kia",n:"EV3",t:"SUV",from:2025,p:429900,col:"#7a8b6e",dep:.17,ins:7400,svc:2100,trunk:460,ncap:5,rel:4,war:7,
  pro:"Lång räckvidd för priset och sju års garanti.",con:"Ny modell, så det finns få begagnade.",
  pe:"Long range for the price and a seven-year warranty.",ce:"New model, so few used ones are available.",
  g:[{k:"Batteri och motor",o:[{n:"Standard Range 58 kWh",f:"E",e:14.9,hp:204,acc:7.5,r:436},{n:"Long Range 81 kWh",p:78400,f:"E",e:15,hp:204,acc:7.9,r:605}]},
     {k:"Utrustning",o:[{n:"Action",d:"Navigation, värmepump"},{n:"Plus",p:32000,d:"Elstolar, Harman Kardon"},{n:"GT-Line",p:82000,d:"Head-up-display, 19-tumsfälg"}]}]},
 {id:"nissan-qashqai",b:"Nissan",n:"Qashqai",t:"SUV",from:2021,p:322000,col:"#8c9196",dep:.14,ins:6600,svc:3700,trunk:504,ncap:5,rel:3,war:3,
  pro:"Bekväm och rymlig familje-SUV.",con:"e-Power-versionen drar mer på motorväg.",
  pe:"Comfortable, roomy family SUV.",ce:"The e-Power version uses more fuel on the motorway.",
  g:[{k:"Motor",o:[{n:"1.3 mild hybrid 140 manuell",f:"B",c:6.0,hp:140,acc:10.2},{n:"1.3 mild hybrid 158 automat",p:26000,f:"B",c:6.3,hp:158,acc:9.2},{n:"e-Power 190",p:68300,f:"H",c:5.3,hp:190,acc:7.9,y:2022}]},
     {k:"Utrustning",o:[{n:"Acenta",d:"Backkamera, adaptiv farthållare"},{n:"N-Connecta",p:21500,d:"Navigation, 360-kamera"},{n:"Tekna",p:46200,d:"Head-up-display, Bose-ljud, panoramatak"}]}]},
 {id:"bmw-x1",b:"BMW",n:"X1 / iX1",t:"SUV",from:2023,p:451500,col:"#4a6fa5",dep:.15,ins:8900,svc:4800,trunk:540,ncap:5,rel:4,war:3,
  pro:"Finns som bensin, laddhybrid och el i samma kaross.",con:"Dyr service och försäkring.",
  pe:"Available as petrol, plug-in hybrid and electric in the same body.",ce:"Expensive servicing and insurance.",
  g:[{k:"Motor",o:[{n:"sDrive18i 136",f:"B",c:6.4,hp:136,acc:9.2},{n:"xDrive25e laddhybrid 245",p:161600,f:"P",c:1.8,e:15,hp:245,acc:6.8,awd:1,trunk:490},{n:"iX1 eDrive20",p:155600,f:"E",e:15.6,hp:204,acc:8.6,r:475,trunk:490,y:2024},{n:"iX1 xDrive30",p:197100,f:"E",e:16.8,hp:313,acc:5.6,r:440,awd:1,trunk:490}]},
     {k:"Utrustning",o:[{n:"Sport",d:"Sportstolar, navigation"},{n:"M Sport",p:40000,d:"M-paket, adaptiv fjädring"}]}]},
 {id:"hyundai-kona",b:"Hyundai",n:"Kona",t:"SUV",from:2023,p:312900,col:"#d0a63a",dep:.14,ins:6800,svc:3300,trunk:466,ncap:4,rel:4.5,war:5,
  pro:"Finns med bensin, hybrid och el, och har bra bagage för storleken.",con:"Stötig fjädring på dåliga vägar.",
  pe:"Available as petrol, hybrid and electric, with a good boot for its size.",ce:"Bumpy ride on poor roads.",
  g:[{k:"Motor",o:[{n:"1.0 T-GDI 120",f:"B",c:6.0,hp:120,acc:11.8},{n:"Hybrid 141",p:39400,f:"H",c:4.8,hp:141,acc:11.2},{n:"Electric 48 kWh",p:116900,f:"E",e:14.7,hp:156,acc:8.8,r:377},{n:"Electric 65 kWh",p:174400,f:"E",e:14.9,hp:218,acc:7.8,r:514}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Backkamera, navigation"},{n:"Advanced",p:30100,d:"Elstol, eluppvärmd ratt, 18-tumsfälg"}]}]},
 {id:"byd-atto3",b:"BYD",n:"Atto 3",t:"SUV",from:2022,p:474900,col:"#3a6c9c",dep:.21,ins:9300,svc:2300,trunk:440,ncap:5,rel:3,war:6,
  pro:"Mycket utrustning för pengarna och sex års garanti.",con:"Tappar mycket i värde och märket är nytt i Sverige.",
  pe:"Lots of equipment for the money and a six-year warranty.",ce:"Loses a lot of value, and the brand is new in Sweden.",
  g:[{k:"Batteri och motor",o:[{n:"60 kWh",f:"E",e:15.6,hp:204,acc:7.3,r:420}]},
     {k:"Utrustning",o:[{n:"Comfort",d:"Glastak, 360-kamera"},{n:"Design",p:20000,d:"Ventilerade säten, trådlös laddning"}]}]},
 {id:"audi-q4",b:"Audi",n:"Q4 e-tron",t:"SUV",from:2021,p:640000,col:"#5a5f66",dep:.17,ins:11000,svc:2900,trunk:520,ncap:5,rel:4.5,war:3,
  pro:"Premiumkänsla och tyst på motorväg.",con:"Högt inköpspris och snabb värdeminskning.",
  pe:"Premium feel and quiet on the motorway.",ce:"High price and fast depreciation.",
  g:[{k:"Batteri och motor",o:[{n:"45 e-tron 286",f:"E",e:16.6,hp:286,acc:6.7,r:560},{n:"55 e-tron quattro 340",p:95000,f:"E",e:17.8,hp:340,acc:5.4,r:520,awd:1}]},
     {k:"Utrustning",o:[{n:"Proline",d:"Navigation, värmepump"},{n:"S line",p:36000,d:"Sportstolar, Matrix-LED, 20-tumsfälg"}]}]},

 {id:"hyundai-ioniq5",b:"Hyundai",n:"Ioniq 5",t:"SUV",from:2021,p:549900,col:"#9aa39a",dep:.18,ins:9700,svc:2500,trunk:527,ncap:5,rel:2.5,war:5,
  pro:"Mycket snabb laddning och rymlig kupé.",con:"Snabb värdeminskning och hög förbrukning i motorvägsfart.",
  pe:"Very fast charging and a roomy cabin.",ce:"Fast depreciation and high energy use at motorway speeds.",
  g:[{k:"Batteri och motor",o:[{n:"Standard Range 63 kWh",f:"E",e:17,hp:170,acc:8.5,r:440},{n:"Long Range 84 kWh",p:40000,f:"E",e:17.3,hp:229,acc:7.5,r:570},{n:"Long Range AWD 84 kWh",p:75000,f:"E",e:18.5,hp:325,acc:5.3,r:520,awd:1},{n:"N 650 AWD",p:285200,sp:.5,f:"E",e:22,hp:650,acc:3.5,r:440,awd:1,y:2024,sp:.5}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Navigation, värmepump"},{n:"Advanced",p:40000,d:"Elstolar, head-up-display, Bose-ljud"}]}]},
 {id:"kia-ev6",b:"Kia",n:"EV6",t:"SUV",from:2021,p:596400,col:"#4a5560",dep:.18,ins:10200,svc:2000,trunk:490,ncap:5,rel:3,war:7,
  pro:"Sportig elbil med snabb laddning och sju års garanti.",con:"Lågt tak bak och snabb värdeminskning.",
  pe:"Sporty EV with fast charging and a seven-year warranty.",ce:"Low rear roofline and fast depreciation.",
  g:[{k:"Batteri och motor",o:[{n:"RWD 84 kWh",f:"E",e:16.7,hp:229,acc:7.3,r:580},{n:"AWD 84 kWh",p:35100,f:"E",e:18,hp:325,acc:5.3,r:530,awd:1},{n:"GT AWD 585",p:175100,sp:.4,f:"E",e:21,hp:585,acc:3.5,r:420,awd:1,y:2022,sp:.25}]},
     {k:"Utrustning",o:[{n:"Action",d:"Navigation, värmepump"},{n:"GT-Line",p:79900,d:"Sportstolar, Meridian-ljud, 20-tumsfälg"}]}]},
 {id:"vw-tiguan",b:"Volkswagen",n:"Tiguan",t:"SUV",from:2024,p:409900,col:"#556b7a",dep:.14,ins:7600,svc:4300,trunk:652,ncap:5,rel:4,war:3,
  pro:"Rymlig och välbyggd allround-SUV.",con:"Dyrare än konkurrenterna med samma utrustning.",
  pe:"Roomy, well-built all-round SUV.",ce:"Pricier than rivals with the same equipment.",
  g:[{k:"Motor",o:[{n:"1.5 eTSI 150 DSG",f:"B",c:6.2,hp:150,acc:9.1},{n:"eHybrid 204",p:123100,f:"P",c:1.8,e:13,hp:204,acc:7.9,trunk:490},{n:"2.0 TDI 193 4MOTION",p:19400,f:"D",c:5.9,hp:193,acc:7.6,awd:1}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, backkamera"},{n:"Elegance",p:52700,d:"Matrix-LED, massagestolar"},{n:"R-Line",p:90500,d:"Sportpaket, 19-tumsfälg"}]}]},
 {id:"vw-t-roc",b:"Volkswagen",n:"T-Roc",t:"SUV",from:2022,p:347400,col:"#c8a23a",dep:.13,ins:6900,svc:3800,trunk:445,ncap:5,rel:5,war:3,
  pro:"Kompakt SUV med bra andrahandsvärde.",con:"Hårda plaster i kupén och litet baksäte.",
  pe:"Compact SUV with good resale value.",ce:"Hard plastics inside and a small rear seat.",
  g:[{k:"Motor",o:[{n:"1.0 TSI 115 manuell",to:2024,f:"B",c:5.9,hp:115,acc:10.1},{n:"1.5 TSI 150 DSG",p:42500,f:"B",c:6.3,hp:150,acc:8.5},{n:"2.0 TSI 190 4MOTION",p:43600,f:"B",c:7.6,hp:190,acc:7.2,awd:1}]},
     {k:"Utrustning",o:[{n:"Life",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:25000,d:"Navigation, LED-ljus"},{n:"R-Line",p:41900,d:"Sportpaket, 18-tumsfälg"}]}]},
 {id:"toyota-yaris-cross",b:"Toyota",n:"Yaris Cross",t:"SUV",from:2021,p:294900,col:"#a0743a",dep:.11,ins:6000,svc:3500,trunk:397,ncap:4,rel:4,war:10,
  pro:"Snål och driftsäker liten SUV.",con:"Bullrig vid acceleration och enkel interiör.",
  pe:"Frugal and reliable small SUV.",ce:"Noisy under acceleration and a basic interior.",
  g:[{k:"Motor",o:[{n:"Hybrid 116",f:"H",c:4.5,hp:116,acc:11.2},{n:"Hybrid 130",p:8900,f:"H",c:4.6,hp:130,acc:10.7,y:2024},{n:"Hybrid 116 AWD-i",p:28800,f:"H",c:5.0,hp:116,acc:11.8,awd:1}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:62100,d:"Navigation, elbaklucka, 18-tumsfälg"}]}]},
 {id:"toyota-corolla-cross",b:"Toyota",n:"Corolla Cross",t:"SUV",from:2023,p:361900,col:"#6e7f8c",dep:.11,ins:6900,svc:3500,trunk:433,ncap:5,rel:5,war:10,
  pro:"Rymligare än C-HR och lika driftsäker.",con:"Inte särskilt rolig att köra.",
  pe:"Roomier than the C-HR and just as reliable.",ce:"Not much fun to drive.",
  g:[{k:"Motor",o:[{n:"Hybrid 140",f:"H",c:5.0,hp:140,acc:9.9},{n:"Hybrid 197",p:30000,f:"H",c:5.2,hp:197,acc:8.1},{n:"Hybrid 197 AWD-i",p:42000,f:"H",c:5.4,hp:197,acc:7.6,awd:1}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:28000,d:"Navigation, elbaklucka, 18-tumsfälg"},{n:"Executive",p:54000,d:"Läder, JBL-ljud, panoramatak"}]}]},
 {id:"toyota-bz4x",b:"Toyota",n:"bZ4X",t:"SUV",from:2022,p:479900,col:"#d4d7d8",dep:.19,ins:8700,svc:2400,trunk:452,ncap:5,rel:4,war:10,
  pro:"Tio års garanti och bra komfort.",con:"Långsam snabbladdning och snabb värdeminskning.",
  pe:"Ten-year warranty and good comfort.",ce:"Slow fast-charging and fast depreciation.",
  g:[{k:"Batteri och motor",o:[{n:"FWD 71 kWh",f:"E",e:16.5,hp:204,acc:8.4,r:500},{n:"AWD 71 kWh",p:15100,f:"E",e:17.5,hp:218,acc:6.9,r:460,awd:1}]},
     {k:"Utrustning",o:[{n:"Active",d:"Navigation, värmepump"},{n:"Executive",p:90000,d:"Läder, JBL-ljud, panoramatak"}]}]},
 {id:"ford-kuga",b:"Ford",n:"Kuga",t:"SUV",from:2020,p:368900,col:"#3e5872",dep:.15,ins:6900,svc:3900,trunk:475,ncap:5,rel:2.5,war:3,
  pro:"Laddhybriden går långt på el och kör bra.",con:"Kort garanti och tappar i värde.",
  pe:"The plug-in hybrid goes far on electricity and drives well.",ce:"Short warranty and loses value.",
  g:[{k:"Motor",o:[{n:"1.5 EcoBoost 186",to:2024,f:"B",c:6.8,hp:186,acc:9.0},{n:"Hybrid 183 AWD",p:62300,to:2024,f:"H",c:5.6,hp:183,acc:9.1,awd:1},{n:"Laddhybrid 243",p:65000,f:"P",c:2.0,e:14,hp:243,acc:7.3,trunk:411}]},
     {k:"Utrustning",o:[{n:"Titanium",to:2025,d:"Navigation, backkamera"},{n:"ST-Line X",p:10500,to:2024,d:"Sportstolar, B&O-ljud, 19-tumsfälg"},{n:"ST-Line X Black Edition",p:56100,y:2025,d:"Sportstolar, B&O-ljud, 19-tumsfälg"}]}]},
 {id:"ford-puma",b:"Ford",n:"Puma",t:"SUV",from:2020,p:299000,col:"#7d9a8a",dep:.14,ins:6500,svc:3400,trunk:456,ncap:5,rel:3,war:3,
  pro:"Rolig att köra och smart bagage med extra utrymme under golvet.",con:"Trångt baksäte.",
  pe:"Fun to drive, with a clever boot that has extra space under the floor.",ce:"Cramped rear seat.",
  g:[{k:"Motor",o:[{n:"1.0 EcoBoost mild hybrid 125",f:"B",c:5.6,hp:125,acc:9.8},{n:"1.0 EcoBoost mild hybrid 155 automat",p:16000,to:2020,f:"B",c:6.0,hp:155,acc:9.0},{n:"Gen-E 168",p:80000,f:"E",e:13.1,hp:168,acc:8.0,r:376,trunk:523,y:2025}]},
     {k:"Utrustning",o:[{n:"Titanium",d:"Navigation, backkamera"},{n:"ST-Line",p:10000,d:"Sportstolar, 18-tumsfälg"}]}]},
 {id:"ford-mach-e",b:"Ford",n:"Mustang Mach-E",t:"SUV",from:2021,p:589000,col:"#2f5aa8",dep:.19,ins:10600,svc:2600,trunk:402,ncap:5,rel:3,war:3,
  pro:"Rolig att köra och lång räckvidd med stort batteri.",con:"Snabb värdeminskning och begränsad sikt bakåt.",
  pe:"Fun to drive, with long range on the big battery.",ce:"Fast depreciation and limited rear visibility.",
  g:[{k:"Batteri och motor",o:[{n:"RWD 73 kWh",f:"E",e:17,hp:269,acc:6.3,r:440},{n:"RWD Extended Range 91 kWh",p:40000,f:"E",e:16.9,hp:294,acc:6.1,r:600},{n:"AWD Extended Range 91 kWh",p:70000,f:"E",e:18.8,hp:351,acc:5.1,r:550,awd:1},{n:"GT AWD 487",p:285900,to:2022,f:"E",e:20.5,hp:487,acc:3.7,r:490,awd:1,y:2022}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Navigation, värmepump"},{n:"Premium",p:20000,d:"B&O-ljud, panoramatak, 19-tumsfälg"}]}]},
 {id:"mercedes-glc",b:"Mercedes-Benz",n:"GLC",t:"SUV",from:2023,p:619000,col:"#5c6166",dep:.15,ins:10800,svc:5800,trunk:620,ncap:5,rel:4.5,war:3,
  pro:"Mycket bekväm, och laddhybriden går över 100 km på el.",con:"Dyr att köpa och att serva.",
  pe:"Very comfortable, and the plug-in hybrid does over 100 km on electricity.",ce:"Expensive to buy and to service.",
  g:[{k:"Motor",o:[{n:"GLC 220 d 4MATIC",f:"D",c:5.8,hp:197,acc:8.0,awd:1},{n:"GLC 300 4MATIC",p:30000,f:"B",c:7.8,hp:258,acc:6.2,awd:1},{n:"GLC 300 e 4MATIC laddhybrid",p:60000,f:"P",c:1.8,e:17,hp:313,acc:6.7,awd:1,trunk:470},{n:"GLC 300 4MATIC el",p:100000,y:2026,f:"E",e:16,r:613,hp:421,acc:4.7,awd:1}]},
     {k:"Utrustning",o:[{n:"Progressive",d:"MBUX-skärmar, backkamera"},{n:"AMG Line",p:45000,d:"AMG-paket, 20-tumsfälg"},{n:"AMG Line Premium",p:85000,d:"Burmester-ljud, luftfjädring, panoramatak"}]}]},
 {id:"mercedes-eqa",b:"Mercedes-Benz",n:"EQA",t:"SUV",from:2021,p:529000,col:"#7d8288",dep:.19,ins:9400,svc:2900,trunk:340,ncap:5,rel:4,war:3,
  pro:"Premiumkänsla i ett kompakt format.",con:"Litet bagage och kort räckvidd för priset.",
  pe:"Premium feel in a compact size.",ce:"Small boot and short range for the price.",
  g:[{k:"Batteri och motor",o:[{n:"EQA 250+",f:"E",e:16.5,hp:190,acc:8.6,r:520},{n:"EQA 300 4MATIC",p:20000,f:"E",e:18,hp:228,acc:7.7,r:450,awd:1},{n:"EQA 350 4MATIC",p:50000,to:2023,f:"E",e:18.2,hp:292,acc:6.0,r:440,awd:1}]},
     {k:"Utrustning",o:[{n:"Progressive",d:"MBUX-skärmar, backkamera"},{n:"AMG Line",p:35000,d:"AMG-paket, 19-tumsfälg"}]}]},
 {id:"audi-q3",b:"Audi",n:"Q3",t:"SUV",from:2019,p:487800,col:"#6b7378",dep:.14,ins:9000,svc:4600,trunk:530,ncap:5,rel:4.5,war:3,
  pro:"Välbyggd premium-SUV med bra baksäte.",con:"Dyr extrautrustning och service.",
  pe:"Well-built premium SUV with a good rear seat.",ce:"Expensive options and servicing.",
  g:[{k:"Motor",o:[{n:"35 TFSI 150 S tronic",f:"B",c:6.8,hp:150,acc:9.2},{n:"40 TDI quattro 193",p:82800,f:"D",c:6.2,hp:193,acc:7.6,awd:1},{n:"45 TFSI e laddhybrid 245",p:160000,to:2024,f:"P",c:1.9,e:15,hp:245,acc:7.3,trunk:380,y:2021}]},
     {k:"Utrustning",o:[{n:"Proline",d:"Navigation, backkamera"},{n:"S line",p:44000,d:"Sportstolar, Matrix-LED, 19-tumsfälg"}]}]},
 {id:"mazda-cx30",b:"Mazda",n:"CX-30",t:"SUV",from:2020,p:362000,col:"#8f1d24",dep:.13,ins:7300,svc:3600,trunk:430,ncap:5,rel:4,war:3,
  pro:"Elegant, välbyggd och mycket driftsäker.",con:"Trångt baksäte.",
  pe:"Elegant, well-built and very reliable.",ce:"Cramped rear seat.",
  g:[{k:"Motor",o:[{n:"e-Skyactiv G 140 manuell",f:"B",c:6.2,hp:140,acc:10.1},{n:"e-Skyactiv G 140 automat",p:20000,f:"B",c:6.4,hp:140,acc:10.5},{n:"e-Skyactiv X 186 AWD",p:65800,f:"B",c:6.5,hp:186,acc:8.8,awd:1}]},
     {k:"Utrustning",o:[{n:"Exclusive-Line",d:"Navigation, backkamera"},{n:"Homura",p:-22200,d:"Bose-ljud, 18-tumsfälg"}]}]},
 {id:"mazda-cx5",b:"Mazda",n:"CX-5",t:"SUV",from:2018,p:389900,col:"#5d6a73",dep:.13,ins:7400,svc:3900,trunk:510,ncap:5,rel:5,war:3,
  pro:"Bra köregenskaper och mycket driftsäker.",con:"Högre förbrukning än hybriderna.",
  pe:"Good handling and very reliable.",ce:"Higher fuel use than the hybrids.",
  g:[{k:"Motor",o:[{n:"2.0 Skyactiv-G 165",f:"B",c:7.0,hp:165,acc:10.4},{n:"2.5 Skyactiv-G 194 AWD automat",p:23000,f:"B",c:7.8,hp:194,acc:9.2,awd:1}]},
     {k:"Utrustning",o:[{n:"Exclusive-Line",d:"Navigation, backkamera"},{n:"Takumi",p:32800,to:2024,d:"Läder, Bose-ljud, 360-kamera"}]}]},
 {id:"skoda-karoq",b:"Skoda",n:"Karoq",t:"SUV",from:2018,p:394500,col:"#6b6f4f",dep:.13,ins:7500,svc:3900,trunk:521,ncap:5,rel:4,war:3,
  pro:"Praktisk och rymlig med flexibla baksäten.",con:"Börjar kännas gammal jämfört med nyare modeller.",
  pe:"Practical and roomy with flexible rear seats.",ce:"Starting to feel dated next to newer models.",
  g:[{k:"Motor",o:[{n:"1.5 TSI 150 DSG",f:"B",c:6.4,hp:150,acc:8.9},{n:"2.0 TDI 150 DSG 4x4",p:54000,f:"D",c:5.6,hp:150,acc:9.3,awd:1}]},
     {k:"Utrustning",o:[{n:"Selection",d:"Navigation, backkamera"},{n:"Sportline",p:28000,d:"Sportstolar, 19-tumsfälg"}]}]},
 {id:"skoda-kamiq",b:"Skoda",n:"Kamiq",t:"SUV",from:2020,p:322000,col:"#8a9aa3",dep:.13,ins:6800,svc:3500,trunk:400,ncap:5,rel:4,war:3,
  pro:"Rymlig för sin storlek och prisvärd.",con:"Svag basmotor med full last.",
  pe:"Roomy for its size and good value.",ce:"Weak base engine when fully loaded.",
  g:[{k:"Motor",o:[{n:"1.0 TSI 115 manuell",f:"B",c:5.6,hp:115,acc:10.1},{n:"1.5 TSI 150 DSG",p:16500,f:"B",c:5.9,hp:150,acc:8.4}]},
     {k:"Utrustning",o:[{n:"Essence",to:2024,d:"LED-ljus, backkamera"},{n:"Selection",p:5500,d:"Navigation, adaptiv farthållare"},{n:"Monte Carlo",p:31400,d:"Sportstolar, glastak, 18-tumsfälg"}]}]},
 {id:"renault-captur",b:"Renault",n:"Captur",t:"SUV",from:2020,p:269900,col:"#d4813a",dep:.14,ins:6100,svc:3400,trunk:422,ncap:5,rel:3,war:3,
  pro:"Flyttbart baksäte och snål hybrid.",con:"Hybriden är ryckig i låga farter.",
  pe:"Sliding rear seat and a frugal hybrid.",ce:"The hybrid is jerky at low speeds.",
  g:[{k:"Motor",o:[{n:"TCe 90 manuell",f:"B",c:5.6,hp:90,acc:13.7},{n:"Mild hybrid 160 automat",p:35000,f:"B",c:6.2,hp:158,acc:8.8},{n:"E-Tech full hybrid 145",p:80000,to:2024,f:"H",c:4.7,hp:145,acc:10.6,trunk:326}]},
     {k:"Utrustning",o:[{n:"Evolution",d:"Pekskärm, backkamera"},{n:"Techno",p:25000,d:"Google-system, adaptiv farthållare"},{n:"Esprit Alpine",p:40000,d:"Sportstolar, Harman Kardon"}]}]},
 {id:"peugeot-2008",b:"Peugeot",n:"2008",t:"SUV",from:2020,p:299800,col:"#3d6f8f",dep:.14,ins:6600,svc:3500,trunk:434,ncap:4,rel:3,war:3,
  pro:"Snygg och finns med bensin, hybrid och el.",con:"Den lilla ratten kan skymma instrumenten.",
  pe:"Stylish, and available as petrol, hybrid and electric.",ce:"The small steering wheel can block the instruments.",
  g:[{k:"Motor",o:[{n:"PureTech 100 manuell",f:"B",c:5.6,hp:100,acc:10.9},{n:"Hybrid 136",p:30000,f:"H",c:5.0,hp:136,acc:9.1,y:2024},{n:"e-2008 156",p:70100,f:"E",e:15.6,hp:156,acc:9.0,r:405}]},
     {k:"Utrustning",o:[{n:"Active",d:"Pekskärm, backkamera"},{n:"Allure",p:20100,d:"Navigation, adaptiv farthållare"},{n:"GT",p:40100,to:2024,d:"Matrix-LED, 3D-instrument"}]}]},
 {id:"peugeot-3008",b:"Peugeot",n:"3008",t:"SUV",from:2024,p:354900,col:"#4c5a6e",dep:.15,ins:6900,svc:3600,trunk:520,ncap:4,rel:3,war:3,
  pro:"Futuristisk interiör och lång räckvidd som elbil.",con:"Tappar mycket i värde.",
  pe:"Futuristic interior and long range as an EV.",ce:"Loses a lot of value.",
  g:[{k:"Motor",o:[{n:"Hybrid 136",f:"H",c:5.3,hp:136,acc:10.2},{n:"Laddhybrid 195",p:79900,f:"P",c:2.0,e:14,hp:195,acc:7.8,trunk:470},{n:"E-3008 73 kWh",p:100000,f:"E",e:17,hp:213,acc:8.8,r:525},{n:"E-3008 Long Range 97 kWh",p:174900,f:"E",e:17.4,hp:230,acc:8.8,r:700}]},
     {k:"Utrustning",o:[{n:"Allure",d:"Panoramaskärm, adaptiv farthållare"},{n:"GT",p:50000,to:2024,d:"Matrix-LED, Focal-ljud"}]}]},
 {id:"dacia-bigster",b:"Dacia",n:"Bigster",t:"SUV",from:2025,p:299900,col:"#6f7d5a",dep:.12,ins:6500,svc:3300,trunk:667,ncap:3,rel:3,war:3,
  pro:"Mycket utrymme för pengarna.",con:"Enkel interiör och få avancerade förarstöd.",
  pe:"Lots of space for the money.",ce:"Basic interior and few advanced driver aids.",
  g:[{k:"Motor",o:[{n:"Mild hybrid 140",f:"B",c:5.8,hp:140,acc:10.4},{n:"Hybrid 155",p:26700,f:"H",c:5.0,hp:155,acc:9.7},{n:"Mild hybrid 140 4x4",p:41700,f:"B",c:6.1,hp:140,acc:10.8,awd:1}]},
     {k:"Utrustning",o:[{n:"Expression",d:"Backkamera, adaptiv farthållare"},{n:"Journey",p:33300,d:"Navigation, elbaklucka, 19-tumsfälg"}]}]},
 {id:"lynk-01",b:"Lynk & Co",n:"01",t:"SUV",from:2021,p:475000,col:"#1f2328",dep:.17,ins:9300,svc:3800,trunk:466,ncap:5,rel:3,war:4,
  pro:"Laddhybrid med mycket utrustning och Volvo-teknik.",con:"Kort elräckvidd och snabb värdeminskning.",
  pe:"Well-equipped plug-in hybrid built on Volvo tech.",ce:"Short electric range and fast depreciation.",
  g:[{k:"Motor",o:[{n:"Laddhybrid 261",to:2024,f:"P",c:2.4,e:14,hp:261,acc:7.5},{n:"Laddhybrid 276 Long Range",p:-25100,f:"P",c:1.9,e:15,hp:276,acc:7.0,y:2024}]}]},
 {id:"volvo-ex90",b:"Volvo",n:"EX90",t:"SUV",from:2025,p:981000,col:"#3a3f44",dep:.19,ins:14800,svc:3200,trunk:655,ncap:5,rel:3,war:3,
  pro:"Sju säten, lång räckvidd och mycket säkerhetsteknik.",con:"Mycket dyr och har haft mjukvaruproblem.",
  pe:"Seven seats, long range and lots of safety tech.",ce:"Very expensive, and it has had software problems.",
  g:[{k:"Batteri och motor",o:[{n:"Twin Motor 408",f:"E",e:20.5,hp:408,acc:5.9,r:600,awd:1},{n:"Twin Motor Performance 517",p:54000,f:"E",e:21,hp:517,acc:4.9,r:580,awd:1}]},
     {k:"Utrustning",o:[{n:"Plus",d:"Google-system, sju säten"},{n:"Ultra",p:108900,d:"Bowers & Wilkins, luftfjädring"}]}]},
 {id:"polestar-4",b:"Polestar",n:"Polestar 4",t:"SUV",from:2024,p:700000,col:"#5b6168",dep:.20,ins:12200,svc:2600,trunk:526,ncap:5,rel:3,war:3,
  pro:"Rymligt baksäte och lång räckvidd.",con:"Ingen bakruta, du ser bakåt via en kamera.",
  pe:"Roomy rear seat and long range.",ce:"No rear window, so you look back through a camera.",
  g:[{k:"Batteri och motor",o:[{n:"Long Range Single Motor",f:"E",e:17.2,hp:272,acc:7.1,r:610},{n:"Long Range Dual Motor",p:60000,f:"E",e:18.8,hp:544,acc:3.8,r:580,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Google-system, värmepump"},{n:"Plus",p:38000,d:"Harman Kardon, elstolar"}]}]},
 {id:"kia-ev9",b:"Kia",n:"EV9",t:"SUV",from:2023,p:701900,col:"#4d5a52",dep:.19,ins:11500,svc:2100,trunk:828,ncap:5,rel:3,war:7,
  pro:"Stor elbil med sju säten och sju års garanti.",con:"Mycket dyr och tung.",
  pe:"Large seven-seat EV with a seven-year warranty.",ce:"Very expensive and heavy.",
  g:[{k:"Batteri och motor",o:[{n:"RWD 99,8 kWh",f:"E",e:20.2,hp:204,acc:9.4,r:563},{n:"AWD 99,8 kWh",p:117900,f:"E",e:22.8,hp:385,acc:6.0,r:505,awd:1}]},
     {k:"Utrustning",o:[{n:"Advance",d:"Sju säten, värmepump"},{n:"GT-Line",p:70100,d:"Meridian-ljud, elstolar, 21-tumsfälg"}]}]},
 {id:"byd-seal-u",b:"BYD",n:"Seal U",t:"SUV",from:2024,p:499900,col:"#55636f",dep:.22,ins:9300,svc:2500,trunk:552,ncap:5,rel:3,war:6,
  pro:"Lång elräckvidd för en laddhybrid och mycket utrustning.",con:"Kraftig värdeminskning och få verkstäder.",
  pe:"Long electric range for a plug-in hybrid, and lots of equipment.",ce:"Steep depreciation and few workshops.",
  g:[{k:"Motor",o:[{n:"DM-i laddhybrid 218",f:"P",c:1.8,e:14,hp:218,acc:8.9,trunk:425},{n:"EV 87 kWh",p:25100,f:"E",e:18,hp:218,acc:9.6,r:500},{n:"DM-i laddhybrid 324 AWD",f:"P",c:2.0,e:15,hp:324,acc:5.9,awd:1,trunk:425}]},
     {k:"Utrustning",o:[{n:"Comfort",d:"Glastak, 360-kamera"},{n:"Design",p:30000,d:"Ventilerade säten, head-up-display"}]}]},

 {id:"audi-q5",b:"Audi",n:"Q5",t:"SUV",from:2018,p:599000,col:"#5b6670",dep:.14,ins:9600,svc:5200,trunk:520,ncap:5,rel:4,war:3,
  pro:"Välbyggd och bekväm premium-SUV med bra andrahandsvärde.",con:"Dyr service och dyra tillval.",
  pe:"Well-built, comfortable premium SUV with good resale value.",ce:"Expensive servicing and options.",
  g:[{k:"Motor",o:[{n:"40 TDI quattro 204",f:"D",c:6.0,hp:204,acc:7.6,awd:1},{n:"50 TFSI e quattro laddhybrid 299",p:60000,f:"P",c:1.9,e:17,hp:299,acc:6.1,awd:1,trunk:465,y:2020},{n:"SQ5 TFSI 367",p:239700,to:2023,f:"B",c:9.4,hp:367,acc:5.1,awd:1}]},
     {k:"Utrustning",o:[{n:"Proline",d:"Navigation, backkamera"},{n:"S line",p:35500,d:"Sportstolar, Matrix-LED, 20-tumsfälg"}]}]},
 {id:"audi-q8-etron",b:"Audi",n:"Q8 e-tron",t:"SUV",from:2019,to:2025,p:799900,col:"#3f474f",dep:.22,ins:11600,svc:3200,trunk:569,ncap:5,rel:3.5,war:3,
  pro:"Mycket tyst och bekväm, och billig begagnad i förhållande till nypriset.",con:"Tappar mycket i värde och har ganska hög förbrukning.",
  pe:"Very quiet and comfortable, and cheap used compared with its new price.",ce:"Loses a lot of value, and energy use is fairly high.",
  g:[{k:"Batteri och motor",o:[{n:"50 quattro 340",f:"E",e:22,hp:340,acc:6.0,r:430,awd:1},{n:"55 quattro 408",p:94300,f:"E",e:22.5,hp:408,acc:5.6,r:500,awd:1},{n:"SQ8 e-tron 503",p:213600,f:"E",e:25,hp:503,acc:4.5,r:450,awd:1,y:2023}]},
     {k:"Utrustning",o:[{n:"Proline",d:"Navigation, luftfjädring"},{n:"S line",p:39300,d:"Sportstolar, Matrix-LED, 21-tumsfälg"}]}]},
 {id:"bmw-x3",b:"BMW",n:"X3",t:"SUV",from:2018,p:605200,col:"#45607e",dep:.14,ins:10100,svc:5000,trunk:550,ncap:5,rel:4,war:3,
  pro:"Rolig att köra för en SUV och finns som laddhybrid.",con:"Dyr service och försäkring.",
  pe:"Fun to drive for an SUV, and available as a plug-in hybrid.",ce:"Expensive servicing and insurance.",
  g:[{k:"Motor",o:[{n:"xDrive20d 197",to:2024,f:"D",c:5.9,hp:197,acc:7.7,awd:1},{n:"xDrive30e laddhybrid 299",p:122000,f:"P",c:1.9,e:17,hp:299,acc:6.2,awd:1,trunk:460},{n:"M50 xDrive 398",p:336000,f:"B",c:8.4,hp:398,acc:4.6,awd:1}]},
     {k:"Utrustning",o:[{n:"xLine",d:"Navigation, elbaklucka"},{n:"M Sport",p:45000,d:"M-paket, adaptiv fjädring"}]}]},
 {id:"bmw-x5",b:"BMW",n:"X5",t:"SUV",from:2019,p:897400,col:"#2e3a46",dep:.15,ins:13800,svc:6600,trunk:650,ncap:5,rel:4,war:3,
  pro:"Mycket komfortabel stor SUV med stark laddhybrid.",con:"Mycket dyr i inköp och försäkring.",
  pe:"Very comfortable large SUV with a strong plug-in hybrid.",ce:"Very expensive to buy and insure.",
  g:[{k:"Motor",o:[{n:"xDrive30d 298",f:"D",c:7.2,hp:298,acc:6.1,awd:1},{n:"xDrive50e laddhybrid 489",p:133400,f:"P",c:1.8,e:22,hp:489,acc:4.8,awd:1,trunk:500,y:2023},{n:"M60i xDrive 530",p:228200,f:"B",c:11.2,hp:530,acc:4.3,awd:1}]},
     {k:"Utrustning",o:[{n:"xLine",d:"Läder, luftfjädring, panoramatak"},{n:"M Sport",p:60000,d:"M-paket, Harman Kardon, 22-tumsfälg"}]}]},
 {id:"bmw-ix",b:"BMW",n:"iX",t:"SUV",from:2022,p:949000,col:"#5a6e80",dep:.21,ins:14300,svc:3400,trunk:500,ncap:5,rel:3,war:3,
  pro:"Lyxig och mycket tyst elbil med lång räckvidd.",con:"Kraftig värdeminskning och omdiskuterad design.",
  pe:"Luxurious, very quiet EV with long range.",ce:"Steep depreciation and a divisive design.",
  g:[{k:"Batteri och motor",o:[{n:"xDrive40",f:"E",e:20,hp:326,acc:6.1,r:420,awd:1},{n:"xDrive50",p:50300,f:"E",e:21,hp:523,acc:4.6,r:630,awd:1},{n:"M60",p:250400,f:"E",e:23,hp:619,acc:3.8,r:560,awd:1}]},
     {k:"Utrustning",o:[{n:"Sport",d:"Läder, Harman Kardon, luftfjädring"},{n:"M Sport",p:60000,d:"M-paket, Bowers & Wilkins"}]}]},
 {id:"mercedes-gle",b:"Mercedes-Benz",n:"GLE",t:"SUV",from:2019,p:979000,col:"#4b4f55",dep:.16,ins:14900,svc:7000,trunk:630,ncap:5,rel:4,war:3,
  pro:"Mycket bekväm, och laddhybriden går långt på el.",con:"Mycket dyr att köpa och serva.",
  pe:"Very comfortable, and the plug-in hybrid goes far on electricity.",ce:"Very expensive to buy and service.",
  g:[{k:"Motor",o:[{n:"GLE 300 d 4MATIC",f:"D",c:7.2,hp:269,acc:7.2,awd:1},{n:"GLE 400 e 4MATIC laddhybrid",p:-49800,f:"P",c:1.8,e:22,hp:381,acc:6.1,awd:1,trunk:490,y:2023},{n:"AMG GLE 53 4MATIC+",p:156500,f:"B",c:11,hp:435,acc:5.3,awd:1}]},
     {k:"Utrustning",o:[{n:"AMG Line",d:"AMG-paket, MBUX-skärmar"},{n:"AMG Line Premium",p:70000,d:"Burmester-ljud, luftfjädring, panoramatak"}]}]},
 {id:"lexus-nx",b:"Lexus",n:"NX",t:"SUV",from:2022,p:481700,col:"#6b5d4f",dep:.12,ins:8000,svc:4200,trunk:520,ncap:5,rel:5,war:10,
  pro:"Mycket driftsäker och tyst premiumhybrid.",con:"Krånglig pekskärm och mindre bagage än konkurrenterna.",
  pe:"Very reliable, quiet premium hybrid.",ce:"Fiddly touchscreen and a smaller boot than rivals.",
  g:[{k:"Motor",o:[{n:"350h 244",f:"H",c:5.8,hp:244,acc:8.7},{n:"350h AWD 244",p:30000,f:"H",c:6.0,hp:244,acc:7.7,awd:1},{n:"450h+ laddhybrid 309",p:123700,f:"P",c:1.8,e:16,hp:309,acc:6.3,awd:1}]},
     {k:"Utrustning",o:[{n:"Comfort",d:"Navigation, adaptiv farthållare"},{n:"Executive",p:50000,d:"Läder, head-up-display, Mark Levinson-ljud"}]}]},
 {id:"lexus-rx",b:"Lexus",n:"RX",t:"SUV",from:2023,p:761000,col:"#3d3a36",dep:.13,ins:11400,svc:4800,trunk:612,ncap:null,rel:5,war:10,
  pro:"Lyxig, tyst och mycket driftsäker.",con:"Dyr, och sportversionen drar mycket bränsle.",
  pe:"Luxurious, quiet and very reliable.",ce:"Expensive, and the sporty version uses a lot of fuel.",
  g:[{k:"Motor",o:[{n:"350h AWD 250",f:"H",c:6.4,hp:250,acc:7.9,awd:1},{n:"450h+ laddhybrid 309",p:62900,f:"P",c:1.8,e:18,hp:309,acc:6.5,awd:1},{n:"500h F Sport 371",p:247800,f:"H",c:8.8,hp:371,acc:6.2,awd:1}]},
     {k:"Utrustning",o:[{n:"Executive",d:"Läder, head-up-display, 360-kamera"},{n:"Luxury",p:70000,d:"Nappaläder, Mark Levinson-ljud, massagestolar"}]}]},
 {id:"polestar-3",b:"Polestar",n:"Polestar 3",t:"SUV",from:2024,p:960000,col:"#4a5157",dep:.21,ins:13500,svc:3000,trunk:484,ncap:5,rel:3,war:3,
  pro:"Stor svensk elbil med bra köregenskaper och lång räckvidd.",con:"Dyr och tappar mycket i värde.",
  pe:"Large Swedish EV with good handling and long range.",ce:"Expensive and loses a lot of value.",
  g:[{k:"Batteri och motor",o:[{n:"Long Range Dual Motor 489",f:"E",e:21,hp:489,acc:5.0,r:630,awd:1},{n:"Performance 517",p:70000,f:"E",e:21.5,hp:517,acc:4.7,r:560,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Google-system, luftfjädring"},{n:"Plus",p:22100,to:2024,d:"Bowers & Wilkins, nappaläder"}]}]},
 {id:"porsche-macan",b:"Porsche",n:"Macan",t:"SUV",from:2024,p:1010000,col:"#2a5a7a",dep:.18,ins:16900,svc:3800,trunk:540,ncap:null,rel:3,war:3,
  pro:"Elbil med sportbilskänsla och snabb laddning.",con:"Mycket dyr, både att köpa och att utrusta.",
  pe:"EV with a sports-car feel and fast charging.",ce:"Very expensive to buy and to equip.",
  g:[{k:"Batteri och motor",o:[{n:"Macan 4",f:"E",e:19.5,hp:408,acc:5.2,r:600,awd:1},{n:"Macan 4S",p:70200,f:"E",e:20,hp:516,acc:4.1,r:590,awd:1,y:2025},{n:"Macan Turbo",p:310400,f:"E",e:20.5,hp:639,acc:3.3,r:590,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Läder, navigation"},{n:"Sport Chrono",p:60000,d:"Sportchrono-paket, luftfjädring"}]}]},
 {id:"porsche-cayenne",b:"Porsche",n:"Cayenne",t:"SUV",from:2018,p:1250000,col:"#1f2a33",dep:.15,ins:19800,svc:9000,trunk:527,ncap:null,rel:3,war:3,
  pro:"Sportbil i SUV-format med lyxig interiör.",con:"Mycket dyr att köpa, försäkra och serva.",
  pe:"A sports car in SUV form with a luxurious interior.",ce:"Very expensive to buy, insure and service.",
  g:[{k:"Motor",o:[{n:"E-Hybrid 470",f:"P",c:2.0,e:22,hp:470,acc:4.9,awd:1},{n:"S E-Hybrid 519",p:120200,f:"P",c:2.0,e:23,hp:519,acc:4.7,awd:1},{n:"Turbo E-Hybrid 739",p:730500,f:"P",c:2.3,e:25,hp:739,acc:3.7,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Läder, luftfjädring"},{n:"Sport Chrono",p:70000,d:"Sportchrono-paket, Bose-ljud"}]}]},
 {id:"lr-rr-sport",b:"Land Rover",n:"Range Rover Sport",t:"SUV",from:2022,p:1145900,col:"#2d3532",dep:.17,ins:17400,svc:8200,trunk:647,ncap:5,rel:2,war:3,
  pro:"Lyxig och mycket komfortabel, även i terräng.",con:"Svag driftsäkerhet och mycket dyr att äga.",
  pe:"Luxurious and very comfortable, even off-road.",ce:"Weak reliability and very expensive to own.",
  g:[{k:"Motor",o:[{n:"D300 mild hybrid",f:"D",c:7.9,hp:300,acc:6.6,awd:1},{n:"P460e laddhybrid",p:110000,f:"P",c:1.8,e:22,hp:460,acc:5.4,awd:1,trunk:546},{n:"P530 V8",p:386100,f:"B",c:11.8,hp:530,acc:4.5,awd:1}]},
     {k:"Utrustning",o:[{n:"Dynamic SE",d:"Läder, luftfjädring, Meridian-ljud"},{n:"Autobiography",p:116100,d:"Nappaläder, massagestolar, 23-tumsfälg"}]}]},
 {id:"lr-evoque",b:"Land Rover",n:"Range Rover Evoque",t:"SUV",from:2019,p:539900,col:"#8a7f73",dep:.16,ins:9600,svc:5200,trunk:472,ncap:5,rel:2,war:3,
  pro:"Snygg kompakt premium-SUV.",con:"Svag driftsäkerhet och trångt baksäte.",
  pe:"Stylish compact premium SUV.",ce:"Weak reliability and a cramped rear seat.",
  g:[{k:"Motor",o:[{n:"D165 mild hybrid AWD",f:"D",c:6.0,hp:163,acc:9.9,awd:1},{n:"P300e laddhybrid AWD",p:209800,f:"P",c:2.0,e:16,hp:309,acc:6.4,awd:1,trunk:409,y:2021}]},
     {k:"Utrustning",o:[{n:"S",d:"Läder, navigation"},{n:"Dynamic SE",p:103100,d:"Matrix-LED, Meridian-ljud, 20-tumsfälg"}]}]},
 {id:"lr-defender",b:"Land Rover",n:"Defender",t:"SUV",from:2020,p:887900,col:"#5a6a4e",dep:.12,ins:13600,svc:7600,trunk:786,ncap:5,rel:2,war:3,
  pro:"Mycket kapabel i terräng och håller värdet bra.",con:"Hög förbrukning och svag driftsäkerhet.",
  pe:"Very capable off-road and holds its value well.",ce:"High fuel use and weak reliability.",
  g:[{k:"Motor",o:[{n:"110 D250 mild hybrid",f:"D",c:8.6,hp:249,acc:8.3,awd:1},{n:"110 P400e laddhybrid",p:55000,f:"P",c:2.2,e:26,hp:404,acc:5.6,awd:1}]},
     {k:"Utrustning",o:[{n:"S",d:"Läder, navigation"},{n:"X-Dynamic HSE",p:211700,d:"Meridian-ljud, luftfjädring, panoramatak"}]},
     {k:"Säten",o:[{n:"5 säten",d:"Störst bagageutrymme"},{n:"7 säten",p:30000,d:"Tredje sätesraden fälls ned i golvet"}]}]},
 {id:"jeep-wrangler",b:"Jeep",n:"Wrangler Rubicon",t:"SUV",from:2019,p:694900,col:"#4f5d3a",dep:.11,ins:14200,svc:5800,trunk:533,ncap:1,rel:2,war:3,
  pro:"Bäst i terräng i klassen: låsbara differentialer, frånkopplingsbar krängningshämmare och avtagbart tak.",con:"Bullrig och studsig på väg, en stjärna i Euro NCAP och svag driftsäkerhet.",
  pe:"Best off-road in its class: locking differentials, a disconnecting anti-roll bar and a removable roof.",ce:"Noisy and bouncy on the road, one star in Euro NCAP and weak reliability.",
  g:[{k:"Motor",o:[{n:"2.0 turbo 272 automat",to:2021,f:"B",c:11.0,hp:272,acc:7.6,awd:1},{n:"2.2 CRD 200 automat",to:2021,f:"D",c:9.0,hp:200,acc:9.6,awd:1},{n:"4xe 380 laddhybrid",p:255000,y:2022,f:"P",c:3.8,e:25,hp:380,acc:6.4,awd:1}]},
     {k:"Utrustning",o:[{n:"Rubicon",d:"Låsbara differentialer, lågväxel 4:1, terrängdäck, avtagbart tak"}]}]},
 {id:"vw-touareg",b:"Volkswagen",n:"Touareg",t:"SUV",from:2018,p:774900,col:"#35404a",dep:.15,ins:11900,svc:6200,trunk:810,ncap:5,rel:4.5,war:3,
  pro:"Stor och bekväm dragbil med hög komfort.",con:"Dyr och hög förbrukning med diesel.",
  pe:"Large, comfortable tow car with high comfort.",ce:"Expensive, with high fuel use as a diesel.",
  g:[{k:"Motor",o:[{n:"V6 TDI 286 4MOTION",f:"D",c:7.9,hp:286,acc:6.1,awd:1},{n:"eHybrid 381",p:60000,f:"P",c:2.6,e:24,hp:381,acc:5.9,awd:1,trunk:655,y:2021},{n:"R eHybrid 462",p:260000,f:"P",c:2.6,e:25,hp:462,acc:5.1,awd:1,trunk:655,y:2021}]},
     {k:"Utrustning",o:[{n:"Elegance",d:"Läder, luftfjädring"},{n:"R-Line",p:40000,d:"Sportpaket, Dynaudio-ljud, 21-tumsfälg"}]}]},
 {id:"toyota-land-cruiser",b:"Toyota",n:"Land Cruiser",t:"SUV",from:2024,p:859900,col:"#7a6f5a",dep:.09,ins:11900,svc:5200,trunk:742,ncap:null,rel:5,war:10,
  pro:"Extremt tålig, drar tungt och håller värdet mycket bra.",con:"Hög förbrukning och mycket hög malusskatt.",
  pe:"Extremely tough, tows heavy loads and holds its value very well.",ce:"High fuel use and a very high malus tax.",
  g:[{k:"Motor",o:[{n:"2.8 D-4D 204 automat",f:"D",c:9.6,hp:204,acc:11.1,awd:1}]},
     {k:"Utrustning",o:[{n:"Active",d:"Adaptiv farthållare, 360-kamera"},{n:"Executive",p:90000,d:"Läder, JBL-ljud, sju säten"}]}]},
 {id:"kia-sorento",b:"Kia",n:"Sorento",t:"SUV",from:2021,p:659900,col:"#4e5b52",dep:.14,ins:10000,svc:4500,trunk:813,ncap:null,rel:4,war:7,
  pro:"Sju säten, mycket utrymme och sju års garanti.",con:"Laddhybriden har kort elräckvidd.",
  pe:"Seven seats, lots of space and a seven-year warranty.",ce:"The plug-in hybrid has a short electric range.",
  g:[{k:"Motor",o:[{n:"Laddhybrid 265 AWD",f:"P",c:2.4,e:18,hp:265,acc:8.7,awd:1,trunk:809}]},
     {k:"Utrustning",o:[{n:"Advance",d:"Sju säten, 360-kamera"},{n:"Advance Plus",p:33100,d:"Läder, Bose-ljud, panoramatak"}]}]},
 {id:"hyundai-santa-fe",b:"Hyundai",n:"Santa Fe",t:"SUV",from:2024,p:549900,col:"#6c7562",dep:.14,ins:8600,svc:4200,trunk:725,ncap:null,rel:4,war:5,
  pro:"Rymlig och kantig, med gott om plats även i tredje raden.",con:"Laddhybriden har kort elräckvidd.",
  pe:"Roomy and boxy, with plenty of space even in the third row.",ce:"The plug-in hybrid has a short electric range.",
  g:[{k:"Motor",o:[{n:"Hybrid 215 AWD",to:2024,f:"H",c:6.6,hp:215,acc:9.0,awd:1},{n:"Laddhybrid 253 AWD",p:100000,f:"P",c:2.4,e:18,hp:253,acc:9.3,awd:1}]},
     {k:"Utrustning",o:[{n:"Essential",to:2024,d:"Sju säten, adaptiv farthållare"},{n:"Advanced",p:40000,d:"Läder, Bose-ljud, panoramatak"}]}]},
 {id:"mazda-cx60",b:"Mazda",n:"CX-60",t:"SUV",from:2022,p:544700,col:"#7d1c25",dep:.15,ins:9000,svc:4300,trunk:570,ncap:5,rel:3,war:3,
  pro:"Stark laddhybrid med premiumkänsla till lägre pris.",con:"Stötig fjädring och ryckig växellåda.",
  pe:"Strong plug-in hybrid with a premium feel at a lower price.",ce:"Firm ride and a jerky gearbox.",
  g:[{k:"Motor",o:[{n:"e-Skyactiv PHEV 327 AWD",f:"P",c:1.9,e:18,hp:327,acc:5.8,awd:1},{n:"e-Skyactiv D 254 AWD",p:-24000,f:"D",c:5.2,hp:254,acc:7.4,awd:1,y:2023}]},
     {k:"Utrustning",o:[{n:"Exclusive-Line",d:"Navigation, backkamera"},{n:"Takumi",p:74200,d:"Nappaläder, Bose-ljud, panoramatak"}]}]},
 {id:"nissan-x-trail",b:"Nissan",n:"X-Trail",t:"SUV",from:2023,p:458400,col:"#6a7276",dep:.15,ins:7700,svc:3900,trunk:585,ncap:5,rel:3,war:3,
  pro:"Tyst e-Power-drift och plats för sju.",con:"Högre förbrukning än vanliga hybrider på motorväg.",
  pe:"Quiet e-Power drive and room for seven.",ce:"Higher fuel use than regular hybrids on the motorway.",
  g:[{k:"Motor",o:[{n:"e-Power 204",f:"H",c:6.1,hp:204,acc:8.0},{n:"e-Power e-4ORCE 213",p:25000,f:"H",c:6.6,hp:213,acc:7.0,awd:1}]},
     {k:"Utrustning",o:[{n:"N-Connecta",d:"Navigation, 360-kamera"},{n:"Tekna",p:38500,d:"Head-up-display, Bose-ljud, panoramatak"}]},
     {k:"Säten",o:[{n:"5 säten",d:"Störst bagageutrymme"},{n:"7 säten",p:15000,d:"Tredje sätesraden fälls ned i golvet"}]}]},
 {id:"cupra-formentor",b:"Cupra",n:"Formentor",t:"SUV",from:2021,p:429900,col:"#5e5248",dep:.15,ins:8600,svc:4100,trunk:450,ncap:5,rel:4,war:3,
  pro:"Sportig och snygg crossover med starka motorer.",con:"Stötig fjädring och dyr försäkring för VZ.",
  pe:"Sporty, stylish crossover with strong engines.",ce:"Firm ride and expensive insurance for the VZ.",
  g:[{k:"Motor",o:[{n:"1.5 eTSI 150 DSG",f:"B",c:6.3,hp:150,acc:8.9},{n:"e-Hybrid 272",p:102300,f:"P",c:1.8,e:14,hp:272,acc:7.0,trunk:345},{n:"VZ 2.0 TSI 333 4Drive",p:171400,f:"B",c:8.4,hp:333,acc:4.9,awd:1}]},
     {k:"Utrustning",o:[{n:"V",d:"Navigation, LED-ljus"},{n:"VZ",p:38700,d:"Sportstolar, Beats-ljud, 19-tumsfälg"}]}]},
 {id:"mitsubishi-outlander-phev",b:"Mitsubishi",n:"Outlander PHEV",t:"SUV",from:2013,to:2021,p:419900,col:"#9aa0a3",dep:.15,ins:7100,svc:4200,trunk:463,ncap:5,rel:3,war:5,
  pro:"Klassisk laddhybrid med fyrhjulsdrift som är billig begagnad.",con:"Kort elräckvidd och hög bensinförbrukning på långresor.",
  pe:"Classic all-wheel-drive plug-in hybrid that's cheap used.",ce:"Short electric range and high petrol use on long trips.",
  g:[{k:"Motor",o:[{n:"2.4 PHEV 224 4WD",f:"P",c:2.6,e:18,hp:224,acc:10.5,awd:1}]},
     {k:"Utrustning",o:[{n:"Business",d:"Navigation, backkamera"},{n:"Business Plus",p:30000,d:"Läder, 360-kamera"}]}]},
 {id:"vw-tiguan-2",b:"Volkswagen",n:"Tiguan II",t:"SUV",from:2016,to:2023,p:323900,col:"#4f5e69",dep:.14,ins:6300,svc:4300,trunk:615,ncap:5,rel:4,war:3,
  pro:"En av Sveriges vanligaste SUV:ar, rymlig och lätt att sälja vidare.",con:"Tillverkas inte längre i den här generationen.",
  pe:"One of Sweden's most common SUVs, roomy and easy to resell.",ce:"This generation is no longer made.",
  g:[{k:"Motor",o:[{n:"1.5 TSI 150 DSG",f:"B",c:6.6,hp:150,acc:9.2},{n:"2.0 TDI 150 4MOTION DSG",p:56000,f:"D",c:5.6,hp:150,acc:9.3,awd:1},{n:"eHybrid 245",p:187000,f:"P",c:2.0,e:15,hp:245,acc:7.5,trunk:476,y:2021}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, backkamera"},{n:"R-Line",p:35000,d:"Sportpaket, 19-tumsfälg"}]}]},
 {id:"volvo-xc90-1",b:"Volvo",n:"XC90 I",t:"SUV",from:2005,to:2014,p:399900,col:"#3a4248",dep:.14,ins:6600,svc:5400,trunk:615,ncap:null,rel:3,war:3,
  pro:"Stor och trygg sjusitsig SUV som är billig begagnad.",con:"Hög förbrukning och dyrare reparationer med åldern.",
  pe:"Large, safe seven-seat SUV that's cheap used.",ce:"High fuel use and pricier repairs as it ages.",
  g:[{k:"Motor",o:[{n:"D5 AWD 200",f:"D",c:8.5,hp:200,acc:10.3,awd:1},{n:"3.2 AWD 243",p:22000,f:"B",c:11.6,hp:243,acc:9.0,awd:1},{n:"V8 AWD 315",p:120000,f:"B",c:13.5,hp:315,acc:7.3,awd:1}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Sju säten, farthållare"},{n:"Summum",p:30000,d:"Läder, navigation"}]}]},
 {id:"volvo-xc60-1",b:"Volvo",n:"XC60 I",t:"SUV",from:2009,to:2017,p:372000,col:"#5d666e",dep:.14,ins:6600,svc:4800,trunk:495,ncap:5,rel:3,war:3,
  pro:"Populär och trygg SUV som är billigare begagnad än nya XC60.",con:"Äldre teknik och högre förbrukning än nya generationen.",
  pe:"Popular, safe SUV that's cheaper used than the new XC60.",ce:"Older tech and higher fuel use than the new generation.",
  g:[{k:"Motor",o:[{n:"D4 181",f:"D",c:5.4,hp:181,acc:8.4},{n:"D5 AWD 220",p:40000,f:"D",c:6.4,hp:220,acc:7.8,awd:1},{n:"T6 AWD 304",p:62900,f:"B",c:10.2,hp:304,acc:6.9,awd:1}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Navigation, farthållare"},{n:"Summum",p:30000,d:"Läder, elbaklucka"}]}]},
 /* ---- Kombi ---- */
 {id:"skoda-octavia",b:"Skoda",n:"Octavia Kombi",ne:"Octavia Estate",t:"Kombi",from:2020,p:344000,col:"#6d8a9c",dep:.13,ins:7100,svc:3800,trunk:640,ncap:5,rel:4,war:3,
  pro:"Stort bagage till lågt pris.",con:"Enklare material än dyrare kombibilar.",
  pe:"Big boot at a low price.",ce:"Simpler materials than pricier estates.",
  g:[{k:"Motor",o:[{n:"1.5 TSI 115 manuell",f:"B",c:5.5,hp:115,acc:10.1},{n:"1.5 eTSI 150 DSG",p:54700,f:"B",c:5.6,hp:150,acc:8.5},{n:"2.0 TDI 150 DSG",p:59500,f:"D",c:4.6,hp:150,acc:8.9},{n:"RS 2.0 TSI 265 DSG",p:115300,f:"B",c:6.9,hp:265,acc:6.4}]},
     {k:"Utrustning",o:[{n:"Essence",to:2024,d:"LED-ljus, backkamera"},{n:"Selection",p:17600,d:"Navigation, elbaklucka"},{n:"Sportline",p:49000,d:"Sportstolar, 18-tumsfälg"}]}]},
 {id:"toyota-corolla-ts",b:"Toyota",n:"Corolla Touring Sports",t:"Kombi",from:2019,p:334900,col:"#c9ccc8",dep:.11,ins:6800,svc:3600,trunk:596,ncap:5,rel:5,war:10,
  pro:"Låg förbrukning och mycket driftsäker.",con:"Basmotorn känns svag med full last.",
  pe:"Low fuel use and very reliable.",ce:"The base engine feels weak when fully loaded.",
  g:[{k:"Motor",o:[{n:"Hybrid 140",f:"H",c:4.5,hp:140,acc:9.2},{n:"Hybrid 196",p:20600,f:"H",c:4.7,hp:196,acc:8.1}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:42200,d:"Navigation, 17-tumsfälg"},{n:"Executive",p:66700,d:"Läder, JBL-ljud, head-up-display"}]}]},
 {id:"kia-ceed-sw",b:"Kia",n:"Ceed SW",t:"Kombi",from:2019,p:262900,col:"#8a2e38",dep:.13,ins:6000,svc:4000,trunk:625,ncap:4,rel:4,war:7,
  pro:"Billig kombi med sju års garanti.",con:"Högre förbrukning än hybriderna.",
  pe:"Affordable estate with a seven-year warranty.",ce:"Higher fuel use than the hybrids.",
  g:[{k:"Motor",o:[{n:"1.0 T-GDI 100 manuell",to:2021,f:"B",c:5.8,hp:100,acc:12.1},{n:"1.5 T-GDI 140 DCT",p:37000,f:"B",c:6.1,hp:140,acc:9.6}]},
     {k:"Utrustning",o:[{n:"Action",d:"Backkamera, 16-tumsfälg"},{n:"Advance",p:39900,d:"Navigation, eluppvärmd ratt"},{n:"GT-Line",p:69900,to:2023,d:"Sportpaket, 17-tumsfälg"}]}]},
 {id:"mg5",b:"MG",n:"MG5 Electric",t:"Kombi",from:2021,to:2024,p:404200,col:"#5b6370",dep:.19,ins:9100,svc:2400,trunk:479,ncap:5,rel:3,war:7,
  pro:"Billigaste elkombin och lång garanti.",con:"Snabb värdeminskning.",
  pe:"Cheapest electric estate, with a long warranty.",ce:"Fast depreciation.",
  g:[{k:"Batteri och motor",o:[{n:"Standard Range 50 kWh",f:"E",e:17,hp:177,acc:7.7,r:320},{n:"Long Range 61 kWh",p:17800,f:"E",e:17.5,hp:156,acc:7.7,r:400}]},
     {k:"Utrustning",o:[{n:"Comfort",d:"Navigation, backkamera"},{n:"Luxury",p:21400,d:"Konstläder, 360-kamera"}]}]},
 {id:"peugeot-308sw",b:"Peugeot",n:"308 SW",t:"Kombi",from:2022,p:324900,col:"#5f6f84",dep:.15,ins:6800,svc:3700,trunk:608,ncap:4,rel:3,war:3,
  pro:"Stort bagage och snygg interiör.",con:"Den lilla ratten passar inte alla förare.",
  pe:"Big boot and a stylish interior.",ce:"The small steering wheel doesn't suit every driver.",
  g:[{k:"Motor",o:[{n:"PureTech 130 automat",to:2024,f:"B",c:5.8,hp:130,acc:10.2},{n:"Hybrid 136",p:-5000,f:"H",c:5.1,hp:136,acc:10.2,y:2024},{n:"Laddhybrid 180",p:115000,f:"P",c:2.0,e:13.5,hp:180,acc:7.6,trunk:548},{n:"E-308 SW 156",p:100000,f:"E",e:15.6,hp:156,acc:9.8,r:410,y:2023}]},
     {k:"Utrustning",o:[{n:"Active",d:"Pekskärm, backkamera"},{n:"Allure",p:25000,d:"Navigation, adaptiv farthållare"},{n:"GT",p:45000,d:"Matrix-LED, sportstolar, 18-tumsfälg"}]}]},
 {id:"cupra-leon-st",b:"Cupra",n:"Leon Sportstourer",t:"Kombi",from:2020,p:407900,col:"#7a6a55",dep:.15,ins:8000,svc:4000,trunk:620,ncap:5,rel:4,war:3,
  pro:"Sportig kombi med stort bagage.",con:"Stötig fjädring och dyrare försäkring.",
  pe:"Sporty estate with a big boot.",ce:"Firm ride and pricier insurance.",
  g:[{k:"Motor",o:[{n:"1.5 eTSI 150 DSG",f:"B",c:5.8,hp:150,acc:8.9},{n:"e-Hybrid 204",p:51000,f:"P",c:1.8,e:12.5,hp:204,acc:7.0,trunk:470},{n:"2.0 TSI 300 4Drive",p:122000,f:"B",c:7.4,hp:300,acc:4.9,awd:1}]},
     {k:"Utrustning",o:[{n:"V",d:"Navigation, LED-ljus"},{n:"VZ",p:32000,d:"Sportstolar, 19-tumsfälg"}]}]},
 {id:"skoda-superb",b:"Skoda",n:"Superb Kombi",ne:"Superb Estate",t:"Kombi",from:2024,p:473900,col:"#2a2f33",dep:.13,ins:8100,svc:4300,trunk:690,ncap:5,rel:4,war:3,
  pro:"Enormt baksäte och snål diesel.",con:"Dieseln har höga tillägg i fordonsskatten.",
  pe:"Huge rear seat and a frugal diesel.",ce:"The diesel carries high surcharges in vehicle tax.",
  g:[{k:"Motor",o:[{n:"1.5 eTSI 150 DSG",f:"B",c:6.0,hp:150,acc:9.2},{n:"2.0 TDI 150 DSG",p:20000,f:"D",c:5.0,hp:150,acc:9.1},{n:"Laddhybrid 1.5 iV 204",p:72200,f:"P",c:2.0,e:13,hp:204,acc:8.1,trunk:510},{n:"2.0 TDI 193 4x4",p:34500,f:"D",c:5.8,hp:193,acc:7.7,awd:1}]},
     {k:"Utrustning",o:[{n:"Selection",d:"Navigation, backkamera"},{n:"Sportline",p:40600,d:"Sportstolar, 19-tumsfälg"},{n:"Laurin & Klement",p:62300,d:"Läder, Matrix-LED, Canton-ljud"}]}]},
 {id:"vw-passat",b:"Volkswagen",n:"Passat",t:"Kombi",from:2024,p:472900,col:"#71777c",dep:.14,ins:8000,svc:4500,trunk:690,ncap:5,rel:4,war:3,
  pro:"Bekväm långfärdsbil. Laddhybriden går över 100 km på el.",con:"Dyrare än Superb för samma utrymme.",
  pe:"Comfortable long-distance car. The plug-in hybrid does over 100 km on electricity.",ce:"Pricier than the Superb for the same space.",
  g:[{k:"Motor",o:[{n:"1.5 eTSI 150 DSG",f:"B",c:6.0,hp:150,acc:9.2},{n:"2.0 TDI 150 DSG",p:25000,f:"D",c:4.9,hp:150,acc:9.1},{n:"eHybrid 204",p:70000,f:"P",c:1.8,e:12.5,hp:204,acc:8.4,trunk:510},{n:"2.0 TDI 193 4MOTION",p:28700,f:"D",c:5.8,hp:193,acc:7.6,awd:1}]},
     {k:"Utrustning",o:[{n:"Business",d:"Navigation, adaptiv farthållare"},{n:"Elegance",p:34000,d:"Massagestol, Matrix-LED"},{n:"R-Line",p:57600,d:"Sportpaket, 18-tumsfälg"}]}]},
 {id:"volvo-v60",b:"Volvo",n:"V60",t:"Kombi",from:2019,p:489000,col:"#1f3347",dep:.14,ins:8500,svc:4600,trunk:519,ncap:5,rel:3,war:3,
  pro:"Snygg premiumkombi med bra säkerhet.",con:"Mindre bagage än konkurrenterna.",
  pe:"Stylish premium estate with strong safety.",ce:"Smaller boot than its rivals.",
  g:[{k:"Motor",o:[{n:"B4 197",to:2024,f:"B",c:6.5,hp:197,acc:7.4},{n:"T6 AWD laddhybrid 350",p:95000,f:"P",c:2.4,e:14,hp:350,acc:5.4,awd:1}]},
     {k:"Utrustning",o:[{n:"Core",to:2024,d:"Google-system, backkamera"},{n:"Plus",p:51100,d:"Läder, Harman Kardon"},{n:"Ultra",p:102000,d:"Bowers & Wilkins, 360-kamera"}]}]},
 {id:"vw-id7-tourer",b:"Volkswagen",n:"ID.7 Tourer",t:"Kombi",from:2024,p:669900,col:"#4f5b66",dep:.17,ins:10300,svc:1300,trunk:605,ncap:5,rel:3,war:3,
  pro:"Störst bagage bland elkombierna och lång räckvidd.",con:"Högt inköpspris.",
  pe:"Largest boot among the electric estates, and long range.",ce:"High purchase price.",
  g:[{k:"Batteri och motor",o:[{n:"Pro 77 kWh",f:"E",e:15.3,hp:286,acc:6.7,r:606},{n:"Pro S 86 kWh",p:14100,f:"E",e:15.5,hp:286,acc:6.7,r:685},{n:"GTX 4MOTION",p:50100,f:"E",e:16.9,hp:340,acc:5.4,r:580,awd:1}]},
     {k:"Utrustning",o:[{n:"Business",d:"Navigation, värmepump"},{n:"Style",p:40000,d:"Massagestolar, smart glastak"}]}]},
 {id:"ford-focus-kombi",b:"Ford",n:"Focus Kombi",ne:"Focus Estate",t:"Kombi",from:2018,to:2025,p:315900,col:"#3c5c86",dep:.14,ins:6700,svc:3800,trunk:608,ncap:5,rel:3,war:3,
  pro:"Rolig att köra och stort bagage, och billig att köpa begagnad.",con:"Tillverkas inte längre, så den finns bara begagnad.",
  pe:"Fun to drive with a big boot, and cheap to buy used.",ce:"No longer made, so it's only available used.",
  g:[{k:"Motor",o:[{n:"1.0 EcoBoost 125",f:"B",c:5.7,hp:125,acc:10.5},{n:"1.5 EcoBlue 120 diesel",p:20000,f:"D",c:4.6,hp:120,acc:10.8}]},
     {k:"Utrustning",o:[{n:"Titanium",d:"Navigation, backkamera"},{n:"ST-Line",p:6000,d:"Sportstolar, 18-tumsfälg"}]}]},

 {id:"subaru-outback",b:"Subaru",n:"Outback",t:"Kombi",from:2021,p:429900,col:"#4f6a52",dep:.13,ins:7400,svc:4300,trunk:561,ncap:5,rel:4,war:3,
  pro:"Fyrhjulsdrift som standard och hög markfrigång.",con:"Hög förbrukning och hög malusskatt.",
  pe:"All-wheel drive as standard and high ground clearance.",ce:"High fuel use and high malus tax.",
  g:[{k:"Motor",o:[{n:"2.5i Boxer 169 AWD",f:"B",c:8.7,hp:169,acc:10.2,awd:1}]},
     {k:"Utrustning",o:[{n:"Active",d:"Adaptiv farthållare, backkamera"},{n:"Touring",p:58900,d:"Läder, Harman Kardon, glastak"}]}]},
 {id:"mercedes-e-kombi",b:"Mercedes-Benz",n:"E-klass Kombi",ne:"E-Class Estate",t:"Kombi",from:2024,p:629900,col:"#3b4046",dep:.15,ins:11200,svc:6000,trunk:615,ncap:5,rel:4,war:3,
  pro:"Mycket bekväm långfärdsbil med stort bagage.",con:"Dyr att köpa och att serva.",
  pe:"Very comfortable long-distance car with a big boot.",ce:"Expensive to buy and to service.",
  g:[{k:"Motor",o:[{n:"E 220 d",to:2024,f:"D",c:5.1,hp:197,acc:7.7},{n:"E 220 d 4MATIC",p:10000,f:"D",c:5.4,hp:197,acc:7.8,awd:1},{n:"E 300 e laddhybrid",p:3100,f:"P",c:1.8,e:17,hp:313,acc:6.5,trunk:460}]},
     {k:"Utrustning",o:[{n:"Avantgarde",to:2024,d:"MBUX-skärmar, backkamera"},{n:"AMG Line",p:-900,d:"AMG-paket, 19-tumsfälg"},{n:"AMG Line Premium",p:90000,d:"Burmester-ljud, luftfjädring, panoramatak"}]}]},
 {id:"dacia-jogger",b:"Dacia",n:"Jogger",t:"Kombi",from:2022,p:258000,col:"#8a7a5a",dep:.12,ins:5800,svc:3200,trunk:708,ncap:1,rel:3.5,war:3,
  pro:"Sju säten till ett mycket lågt pris.",con:"Bara en stjärna i Euro NCAP.",
  pe:"Seven seats at a very low price.",ce:"Only one star in Euro NCAP.",
  g:[{k:"Motor",o:[{n:"TCe 110 manuell",f:"B",c:5.8,hp:110,acc:11.2},{n:"Hybrid 140",p:69800,f:"H",c:4.9,hp:140,acc:10.1,y:2023}]},
     {k:"Utrustning",o:[{n:"Expression",to:2023,d:"Pekskärm, backkamera"},{n:"Extreme",p:12000,d:"Navigation, takreling"}]},
     {k:"Säten",o:[{n:"5 säten",d:"Störst bagageutrymme"},{n:"7 säten",p:10000,d:"Tredje sätesraden kan lyftas ur"}]}]},
 {id:"volvo-v90",b:"Volvo",n:"V90",t:"Kombi",from:2016,to:2025,p:490000,col:"#3a4652",dep:.16,ins:8700,svc:5200,trunk:560,ncap:5,rel:3,war:3,
  pro:"Stor och bekväm långfärdskombi som är prisvärd begagnad.",con:"Tillverkas inte längre och har dyr service.",
  pe:"Large, comfortable long-distance estate that's good value used.",ce:"No longer made, and servicing is expensive.",
  g:[{k:"Motor",o:[{n:"B4 197",f:"B",c:6.6,hp:197,acc:8.2},{n:"B5 AWD 250",p:65100,f:"B",c:7.6,hp:250,acc:6.8,awd:1},{n:"T6 AWD laddhybrid 350",p:149100,f:"P",c:2.0,e:15,hp:350,acc:5.5,awd:1,trunk:500,y:2020}]},
     {k:"Utrustning",o:[{n:"Momentum",d:"Navigation, backkamera"},{n:"Inscription",p:57300,d:"Läder, Harman Kardon, 360-kamera"}]}]},
 {id:"audi-a4-avant",b:"Audi",n:"A4 Avant",t:"Kombi",from:2015,to:2024,p:364900,col:"#4a525a",dep:.14,ins:7100,svc:4800,trunk:495,ncap:5,rel:4.5,war:3,
  pro:"Välbyggd premiumkombi som är prisvärd begagnad.",con:"Tillverkas inte längre och har dyr service.",
  pe:"Well-built premium estate that's good value used.",ce:"No longer made, and servicing is expensive.",
  g:[{k:"Motor",o:[{n:"35 TFSI 150 S tronic",f:"B",c:6.4,hp:150,acc:8.9},{n:"40 TFSI quattro 204",p:79400,f:"B",c:7.0,hp:204,acc:7.2,awd:1},{n:"40 TDI quattro 204",p:77300,f:"D",c:5.3,hp:204,acc:7.2,awd:1}]},
     {k:"Utrustning",o:[{n:"Proline",d:"Navigation, backkamera"},{n:"S line",p:26500,d:"Sportstolar, Matrix-LED, 18-tumsfälg"}]}]},

 {id:"audi-a6-avant",b:"Audi",n:"A6 Avant",t:"Kombi",from:2018,p:629000,col:"#3c444c",dep:.15,ins:10400,svc:5600,trunk:565,ncap:5,rel:4.5,war:3,
  pro:"Elegant och tyst premiumkombi, vanlig som tjänstebil.",con:"Dyr att köpa och serva.",
  pe:"Elegant, quiet premium estate, common as a company car.",ce:"Expensive to buy and service.",
  g:[{k:"Motor",o:[{n:"40 TDI quattro 204",f:"D",c:5.6,hp:204,acc:7.7,awd:1},{n:"50 TFSI e quattro laddhybrid 299",p:133300,f:"P",c:1.9,e:18,hp:299,acc:6.1,awd:1,trunk:405,y:2020},{n:"RS 6 Avant 630",p:740100,sp:.6,f:"B",c:12.1,hp:630,acc:3.4,awd:1}]},
     {k:"Utrustning",o:[{n:"Proline",d:"Navigation, backkamera"},{n:"S line",p:30000,d:"Sportstolar, Matrix-LED, 20-tumsfälg"}]}]},
 {id:"vw-passat-b8",b:"Volkswagen",n:"Passat B8",t:"Kombi",from:2015,to:2023,p:386900,col:"#5b6168",dep:.14,ins:6700,svc:4400,trunk:650,ncap:5,rel:4,war:3,
  pro:"En av Sveriges vanligaste kombibilar, rymlig och billig begagnad.",con:"Tillverkas inte längre.",
  pe:"One of Sweden's most common estates, roomy and cheap used.",ce:"No longer made.",
  g:[{k:"Motor",o:[{n:"2.0 TDI 150 DSG",f:"D",c:4.8,hp:150,acc:8.9},{n:"GTE laddhybrid 218",p:40000,f:"P",c:2.2,e:14,hp:218,acc:7.6,trunk:483},{n:"2.0 TDI 190 4MOTION",p:45000,f:"D",c:5.5,hp:190,acc:7.7,awd:1}]},
     {k:"Utrustning",o:[{n:"Business",d:"Navigation, adaptiv farthållare"},{n:"Executive",p:30000,d:"Läder, elbaklucka"}]}]},
 {id:"skoda-octavia-3",b:"Skoda",n:"Octavia Kombi III",ne:"Octavia Estate III",t:"Kombi",from:2013,to:2020,p:242200,col:"#7c8a93",dep:.13,ins:5300,svc:3700,trunk:610,ncap:5,rel:4,war:3,
  pro:"Rymlig och pålitlig kombi som är billig begagnad.",con:"Tillverkas inte längre.",
  pe:"Roomy, dependable estate that's cheap used.",ce:"No longer made.",
  g:[{k:"Motor",o:[{n:"1.4 TSI 150",f:"B",c:5.3,hp:150,acc:8.3},{n:"2.0 TDI 150 DSG",p:20000,f:"D",c:4.4,hp:150,acc:8.7},{n:"2.0 TDI 184 4x4",p:51700,f:"D",c:5.0,hp:184,acc:7.6,awd:1}]},
     {k:"Utrustning",o:[{n:"Style",d:"Navigation, farthållare"},{n:"L&K",p:35000,d:"Läder, Canton-ljud"}]}]},
 {id:"toyota-auris-ts",b:"Toyota",n:"Auris Touring Sports",t:"Kombi",from:2013,to:2018,p:229900,col:"#b9bdbf",dep:.11,ins:4700,svc:3300,trunk:530,ncap:5,rel:5,war:10,
  pro:"Mycket driftsäker hybridkombi, populär som taxi.",con:"Seg acceleration och tillverkas inte längre.",
  pe:"Very reliable hybrid estate, popular as a taxi.",ce:"Sluggish acceleration, and no longer made.",
  g:[{k:"Motor",o:[{n:"Hybrid 136",f:"H",c:3.9,hp:136,acc:11.2}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, farthållare"},{n:"Executive",p:24000,d:"Navigation, glastak"}]}]},
 {id:"volvo-v70",b:"Volvo",n:"V70",t:"Kombi",from:2008,to:2016,p:335000,col:"#5c6a76",dep:.14,ins:5700,svc:4600,trunk:575,ncap:5,rel:4,war:3,
  pro:"Sveriges klassiska familjekombi, stor och billig begagnad.",con:"Äldre konstruktion med högre förbrukning, och tillverkas inte längre.",
  pe:"Sweden's classic family estate, large and cheap used.",ce:"Older design with higher fuel use, and no longer made.",
  g:[{k:"Motor",o:[{n:"D4 181",f:"D",c:4.5,hp:181,acc:8.5},{n:"T4 190",p:-43600,f:"B",c:6.4,hp:190,acc:8.4}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Navigation, farthållare"},{n:"Summum",p:40400,d:"Läder, eluppvärmd ratt"}]}]},
 {id:"vw-id-buzz",b:"Volkswagen",n:"ID. Buzz",t:"Kombi",from:2022,p:647000,col:"#e2a73c",dep:.17,ins:9400,svc:1500,trunk:1121,ncap:5,rel:3,war:3,
  pro:"Enormt utrymme och mycket charm.",con:"Dyr och hög förbrukning för en elbil.",
  pe:"Huge space and lots of charm.",ce:"Expensive, with high energy use for an EV.",
  g:[{k:"Batteri och motor",o:[{n:"Pro 77 kWh 204",to:2024,f:"E",e:20.5,hp:204,acc:10.2,r:420},{n:"Pro 86 kWh 286",f:"E",e:20.5,hp:286,acc:7.9,r:470,y:2024},{n:"GTX 4MOTION 340",p:102800,f:"E",e:22,hp:340,acc:6.5,r:440,awd:1,y:2025}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, värmepump"},{n:"Style",p:40000,d:"Matrix-LED, panoramatak"}]},
     {k:"Säten",o:[{n:"5 säten",d:"Störst bagageutrymme"},{n:"7 säten",p:35000,d:"Tredje sätesraden kan lyftas ur"}]}]},
 {id:"skoda-superb-3",b:"Skoda",n:"Superb Kombi III",ne:"Superb Estate III",t:"Kombi",from:2015,to:2023,p:427800,col:"#3e464c",dep:.13,ins:7400,svc:4300,trunk:660,ncap:5,rel:4,war:3,
  pro:"Enormt baksäte och bagage, vanlig som taxi och tjänstebil.",con:"Tillverkas inte längre i den här generationen.",
  pe:"Huge rear seat and boot, common as a taxi and company car.",ce:"This generation is no longer made.",
  g:[{k:"Motor",o:[{n:"2.0 TDI 150 DSG",f:"D",c:4.9,hp:150,acc:8.9},{n:"iV laddhybrid 218",p:30000,f:"P",c:1.6,e:14,hp:218,acc:7.8,trunk:510,y:2020},{n:"2.0 TDI 200 4x4",p:16000,f:"D",c:5.6,hp:200,acc:7.0,awd:1,y:2020}]},
     {k:"Utrustning",o:[{n:"Style",d:"Navigation, adaptiv farthållare"},{n:"L&K",p:23900,d:"Läder, Canton-ljud, elbaklucka"}]}]},
 {id:"bmw-5-touring",b:"BMW",n:"5-serie Touring",ne:"5 Series Touring",t:"Kombi",from:2017,to:2023,p:554800,col:"#30465e",dep:.16,ins:9400,svc:5600,trunk:570,ncap:5,rel:3,war:3,
  pro:"Bekväm och rolig att köra, med stark laddhybrid.",con:"Dyr service, och tillverkas inte längre i den här generationen.",
  pe:"Comfortable and fun to drive, with a strong plug-in hybrid.",ce:"Expensive servicing, and this generation is no longer made.",
  g:[{k:"Motor",o:[{n:"520d xDrive 190",f:"D",c:5.4,hp:190,acc:7.8,awd:1},{n:"530e laddhybrid 292",p:73500,f:"P",c:2.0,e:16,hp:292,acc:6.0,trunk:430,y:2021},{n:"540i xDrive 340",p:109000,f:"B",c:7.6,hp:340,acc:5.1,awd:1}]},
     {k:"Utrustning",o:[{n:"Sport Line",d:"Navigation, sportstolar"},{n:"M Sport",p:50000,d:"M-paket, adaptiv fjädring"}]}]},
 {id:"mercedes-e-kombi-w213",b:"Mercedes-Benz",n:"E-klass Kombi W213",ne:"E-Class Estate W213",t:"Kombi",from:2016,to:2023,p:512900,col:"#555b61",dep:.16,ins:9000,svc:6000,trunk:640,ncap:5,rel:4,war:3,
  pro:"Mycket bekväm och rymlig, och billigare begagnad än nya E-klass.",con:"Dyr service, och tillverkas inte längre i den här generationen.",
  pe:"Very comfortable and roomy, and cheaper used than the new E-Class.",ce:"Expensive servicing, and this generation is no longer made.",
  g:[{k:"Motor",o:[{n:"E 220 d 4MATIC",f:"D",c:5.6,hp:194,acc:7.8,awd:1},{n:"E 300 e laddhybrid 320",p:40000,f:"P",c:1.8,e:18,hp:320,acc:6.3,trunk:480,y:2021},{n:"AMG E 53 4MATIC+",p:300000,f:"B",c:9.2,hp:435,acc:4.6,awd:1}]},
     {k:"Utrustning",o:[{n:"Avantgarde",d:"Navigation, LED-ljus"},{n:"AMG Line",p:40000,d:"AMG-paket, 19-tumsfälg"}]}]},
 {id:"volvo-v70-2",b:"Volvo",n:"V70 II",t:"Kombi",from:2005,to:2007,p:299000,col:"#596775",dep:.14,ins:6000,svc:4300,trunk:485,ncap:4,rel:3,war:3,
  pro:"Klassisk och slitstark familjekombi som är mycket billig att köpa.",con:"Hög förbrukning med bensinmotor och dyrare reparationer med åldern.",
  pe:"Classic, hard-wearing family estate that's very cheap to buy.",ce:"High fuel use with the petrol engine and pricier repairs as it ages.",
  g:[{k:"Motor",o:[{n:"2.4 140",f:"B",c:9.4,hp:140,acc:9.8},{n:"D5 185",p:30000,f:"D",c:7.3,hp:185,acc:8.5},{n:"2.5T AWD 210",p:45000,f:"B",c:10.5,hp:210,acc:8.2,awd:1}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Klimatanläggning, farthållare"},{n:"Summum",p:30000,d:"Läder, navigation"}]}]},
 {id:"volvo-xc70",b:"Volvo",n:"XC70",t:"Kombi",from:2008,to:2016,p:353000,col:"#6b6358",dep:.13,ins:6600,svc:4800,trunk:555,ncap:5,rel:3,war:3,
  pro:"Rymlig kombi med fyrhjulsdrift och högre markfrigång, bra för svenska vintrar.",con:"Högre förbrukning än en vanlig V70.",
  pe:"Roomy all-wheel-drive estate with extra ground clearance, good for Swedish winters.",ce:"Higher fuel use than a regular V70.",
  g:[{k:"Motor",o:[{n:"D4 AWD 181",f:"D",c:5.8,hp:181,acc:9.0,awd:1},{n:"D5 AWD 220",p:40900,f:"D",c:6.2,hp:220,acc:8.1,awd:1},{n:"T6 AWD 304",p:130900,f:"B",c:10.3,hp:304,acc:6.9,awd:1}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Navigation, farthållare"},{n:"Summum",p:30000,d:"Läder, eluppvärmd ratt"}]}]},
 {id:"volvo-v60-1",b:"Volvo",n:"V60 I",t:"Kombi",from:2011,to:2018,p:322000,col:"#46525e",dep:.14,ins:6100,svc:4400,trunk:430,ncap:5,rel:3,war:3,
  pro:"Snygg kombi som är billig begagnad och även finns som laddhybrid.",con:"Mindre bagage än en V70.",
  pe:"Stylish estate that's cheap used, also available as a plug-in hybrid.",ce:"Smaller boot than a V70.",
  g:[{k:"Motor",o:[{n:"D4 181",f:"D",c:4.6,hp:181,acc:7.9},{n:"T4 190",p:-36000,f:"B",c:6.6,hp:190,acc:7.9},{n:"D6 AWD laddhybrid 283",p:199000,f:"P",c:1.9,e:16,hp:283,acc:6.1,awd:1,trunk:305,y:2013}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Navigation, farthållare"},{n:"Summum",p:17800,d:"Läder, elstolar"}]}]},
 {id:"volvo-v50",b:"Volvo",n:"V50",t:"Kombi",from:2005,to:2012,p:242900,col:"#6d7a84",dep:.14,ins:5400,svc:3800,trunk:417,ncap:5,rel:3,war:3,
  pro:"Smidig och billig kombi med bra säkerhet.",con:"Litet bagage för en kombi.",
  pe:"Nimble, cheap estate with good safety.",ce:"Small boot for an estate.",
  g:[{k:"Motor",o:[{n:"1.8 125",f:"B",c:7.4,hp:125,acc:10.8},{n:"2.0D 136",p:15000,f:"D",c:5.9,hp:136,acc:9.9},{n:"T5 230",p:49900,f:"B",c:9.0,hp:230,acc:6.9}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Klimatanläggning, farthållare"},{n:"Summum",p:24900,d:"Läder, xenonljus"}]}]},
 {id:"saab-93-sc",b:"Saab",n:"9-3 SportCombi",t:"Kombi",from:2005,to:2011,p:247900,col:"#55606a",dep:.13,ins:5400,svc:3800,trunk:419,ncap:5,rel:3,war:3,
  pro:"Praktisk svensk kombi med bra säkerhet som är mycket billig begagnad.",con:"Märket finns inte längre, så vissa reservdelar kan vara svåra att få tag på.",
  pe:"Practical Swedish estate with good safety that's very cheap used.",ce:"The brand no longer exists, so some spare parts can be hard to find.",
  g:[{k:"Motor",o:[{n:"1.8t 150",f:"B",c:8.3,hp:150,acc:9.7},{n:"1.9 TiD 150",p:2000,f:"D",c:6.3,hp:150,acc:9.7},{n:"2.8 V6 Turbo Aero 255",p:108000,f:"B",c:11.0,hp:255,acc:7.1}]},
     {k:"Utrustning",o:[{n:"Linear",d:"Klimatanläggning, farthållare"},{n:"Vector",p:20000,d:"Läder, sportstolar, 17-tumsfälg"}]}]},
 {id:"saab-95-sc",b:"Saab",n:"9-5 SportCombi",t:"Kombi",from:2005,to:2010,p:254900,col:"#4a5560",dep:.13,ins:5500,svc:4200,trunk:450,ncap:4,rel:3,war:3,
  pro:"Rymlig och bekväm svensk kombi som kostar väldigt lite att köpa.",con:"Hög förbrukning med bensinmotor och märket finns inte längre.",
  pe:"Roomy, comfortable Swedish estate that costs very little to buy.",ce:"High fuel use with the petrol engine, and the brand no longer exists.",
  g:[{k:"Motor",o:[{n:"2.3t 185",f:"B",c:9.7,hp:185,acc:9.0},{n:"1.9 TiD 150",p:15000,f:"D",c:7.0,hp:150,acc:10.4},{n:"2.3T Aero 260",p:60000,f:"B",c:10.7,hp:260,acc:7.1}]},
     {k:"Utrustning",o:[{n:"Linear",d:"Klimatanläggning, farthållare"},{n:"Vector",p:20000,d:"Läder, xenonljus"}]}]},
 /* ---- Sedan ---- */
 {id:"tesla-model-3",b:"Tesla",n:"Model 3",t:"Sedan",from:2019,p:449900,col:"#b3202a",dep:.15,ins:9300,svc:2100,trunk:594,ncap:5,rel:2.5,war:4,
  pro:"Lägst energiförbrukning i urvalet och snabb.",con:"Dyr att försäkra och reparera.",
  pe:"Lowest energy use in the selection, and quick.",ce:"Expensive to insure and repair.",
  g:[{k:"Batteri och motor",o:[{n:"RWD",f:"E",e:13.2,hp:283,acc:6.1,r:554},{n:"Long Range AWD",p:134800,f:"E",e:14,hp:498,acc:4.4,r:629,awd:1},{n:"Performance",p:211000,f:"E",e:15.5,hp:625,acc:3.1,r:528,awd:1}]},
     {k:"Fälgar",o:[{n:"18 tum",d:"Aerofälg, längst räckvidd"},{n:"19 tum",p:17000,d:"Sportigare men något kortare räckvidd",add:{e:.5,r:-30}}]}]},
 {id:"polestar-2",b:"Polestar",n:"Polestar 2",t:"Sedan",from:2020,p:559000,col:"#8a8f93",dep:.19,ins:10600,svc:2400,trunk:405,ncap:5,rel:3,war:3,
  pro:"Svensk elbil med bra köregenskaper.",con:"Snabb värdeminskning och trångt baksäte.",
  pe:"Swedish EV with good handling.",ce:"Fast depreciation and a tight rear seat.",
  g:[{k:"Batteri och motor",o:[{n:"Standard Range Single Motor",f:"E",e:15.5,hp:272,acc:6.4,r:532},{n:"Long Range Single Motor",p:46300,f:"E",e:16,hp:299,acc:6.2,r:655},{n:"Long Range Dual Motor",p:86300,f:"E",e:17.5,hp:421,acc:4.5,r:590,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Google-system, värmepump"},{n:"Plus",p:29900,d:"Harman Kardon, glastak, elstolar"}]}]},
 {id:"byd-seal",b:"BYD",n:"Seal",t:"Sedan",from:2023,p:579900,col:"#2d4a6b",dep:.22,ins:11000,svc:2300,trunk:400,ncap:5,rel:3,war:6,
  pro:"Mycket prestanda och utrustning för pengarna.",con:"Kraftig värdeminskning och få verkstäder.",
  pe:"Lots of performance and equipment for the money.",ce:"Steep depreciation and few workshops.",
  g:[{k:"Batteri och motor",o:[{n:"Design RWD 82,5 kWh",f:"E",e:16.6,hp:313,acc:5.9,r:570},{n:"Excellence AWD 82,5 kWh",p:20100,f:"E",e:18.1,hp:530,acc:3.8,r:520,awd:1}]}]},
 {id:"toyota-camry",b:"Toyota",n:"Camry",t:"Sedan",from:2019,to:2024,p:380900,col:"#d6d3cc",dep:.12,ins:7100,svc:3800,trunk:500,ncap:5,rel:5,war:10,
  pro:"Snål stor sedan med lång garanti.",con:"Inte särskilt rolig att köra.",
  pe:"Frugal large sedan with a long warranty.",ce:"Not much fun to drive.",
  g:[{k:"Motor",o:[{n:"Hybrid 230",f:"H",c:4.4,hp:230,acc:8.3},{n:"Hybrid 233 AWD-i",p:30000,f:"H",c:4.8,hp:233,acc:8.0,awd:1}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:30000,d:"Navigation, 18-tumsfälg"},{n:"Executive",p:21100,d:"Läder, JBL-ljud, 360-kamera"}]}]},
 {id:"hyundai-ioniq6",b:"Hyundai",n:"Ioniq 6",t:"Sedan",from:2023,p:519900,col:"#4e6b5e",dep:.18,ins:9500,svc:2500,trunk:401,ncap:5,rel:3,war:5,
  pro:"Lång räckvidd och mycket snabb laddning.",con:"Litet bagage och snabb värdeminskning.",
  pe:"Long range and very fast charging.",ce:"Small boot and fast depreciation.",
  g:[{k:"Batteri och motor",o:[{n:"Standard Range 53 kWh",f:"E",e:14,hp:151,acc:8.8,r:429},{n:"Long Range 77 kWh",p:35100,f:"E",e:14.3,hp:229,acc:7.4,r:614},{n:"Long Range AWD",p:70000,f:"E",e:16,hp:325,acc:5.1,r:519,awd:1}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Navigation, värmepump"},{n:"Advanced",p:39900,d:"Elstolar, glastak, Bose-ljud"}]}]},
 {id:"bmw-3",b:"BMW",n:"3-serie",ne:"3 Series",t:"Sedan",from:2019,p:509600,col:"#1d3d73",dep:.15,ins:9900,svc:5200,trunk:480,ncap:5,rel:4,war:3,
  pro:"Mycket bra köregenskaper.",con:"Dyr försäkring och service.",
  pe:"Excellent handling.",ce:"Expensive insurance and servicing.",
  g:[{k:"Motor",o:[{n:"320i 184",to:2024,f:"B",c:6.1,hp:184,acc:7.4},{n:"330e laddhybrid 292",p:86000,f:"P",c:2.3,e:13.5,hp:292,acc:5.8,trunk:375},{n:"320d xDrive 190",p:35100,to:2024,f:"D",c:5.0,hp:190,acc:7.0,awd:1},{n:"M340i xDrive 374",p:281000,f:"B",c:7.6,hp:374,acc:4.4,awd:1}]},
     {k:"Utrustning",o:[{n:"Sport",d:"Sportstolar, navigation"},{n:"M Sport",p:45000,d:"M-paket, adaptiv fjädring"}]}]},
 {id:"bmw-i4",b:"BMW",n:"i4",t:"Sedan",from:2022,p:650700,col:"#2e4d7a",dep:.17,ins:11600,svc:3000,trunk:470,ncap:4,rel:4,war:3,
  pro:"Bekväm och rolig att köra, med stor baklucka.",con:"Dyr att köpa och försäkra.",
  pe:"Comfortable and fun to drive, with a large hatch.",ce:"Expensive to buy and insure.",
  g:[{k:"Batteri och motor",o:[{n:"eDrive40",f:"E",e:16,hp:340,acc:5.7,r:590},{n:"M50 xDrive",p:109000,f:"E",e:19,hp:544,acc:3.9,r:520,awd:1}]},
     {k:"Utrustning",o:[{n:"Sport",d:"Sportstolar, navigation"},{n:"M Sport",p:40000,d:"M-paket, adaptiv fjädring"}]}]},
 {id:"vw-id7",b:"Volkswagen",n:"ID.7",t:"Sedan",from:2024,p:664900,col:"#556574",dep:.17,ins:10300,svc:1300,trunk:532,ncap:5,rel:3,war:3,
  pro:"Lång räckvidd och mycket plats.",con:"Högt inköpspris.",
  pe:"Long range and lots of space.",ce:"High purchase price.",
  g:[{k:"Batteri och motor",o:[{n:"Pro 77 kWh",f:"E",e:14.7,hp:286,acc:6.5,r:621},{n:"Pro S 86 kWh",p:14100,f:"E",e:14.9,hp:286,acc:6.5,r:709},{n:"GTX 4MOTION",p:50100,f:"E",e:16.5,hp:340,acc:5.5,r:595,awd:1}]},
     {k:"Utrustning",o:[{n:"Business",d:"Navigation, värmepump"},{n:"Style",p:40000,d:"Massagestolar, smart glastak"}]}]},
 {id:"mercedes-c",b:"Mercedes-Benz",n:"C-klass",ne:"C-Class",t:"Sedan",from:2021,p:489900,col:"#9aa0a4",dep:.15,ins:9500,svc:5600,trunk:455,ncap:5,rel:4.5,war:3,
  pro:"Lyxig interiör och tyst gång.",con:"Dyrast att äga i sin klass.",
  pe:"Luxurious interior and a quiet ride.",ce:"Most expensive to own in its class.",
  g:[{k:"Motor",o:[{n:"C 200",to:2024,f:"B",c:6.4,hp:204,acc:7.3},{n:"C 220 d",p:21000,f:"D",c:5.0,hp:200,acc:7.3},{n:"C 300 e laddhybrid",p:74000,f:"P",c:2.2,e:14,hp:313,acc:6.1,trunk:360},{n:"AMG C 43 4MATIC 408",p:307100,f:"B",c:9.1,hp:408,acc:4.6,awd:1},{n:"C 300 4MATIC el",p:159100,y:2026,f:"E",e:14.3,r:681,hp:421,acc:4.5,awd:1}]},
     {k:"Utrustning",o:[{n:"Avantgarde",d:"Navigation, LED-ljus"},{n:"AMG Line",p:40000,d:"AMG-paket, 18-tumsfälg"}]}]},

 {id:"bmw-5",b:"BMW",n:"5-serie / i5",ne:"5 Series / i5",t:"Sedan",from:2024,p:614000,col:"#2a3b55",dep:.16,ins:11200,svc:5600,trunk:520,ncap:5,rel:3,war:3,
  pro:"Mycket komfortabel och finns även som elbil.",con:"Dyr att köpa och försäkra.",
  pe:"Very comfortable, and also available as an EV.",ce:"Expensive to buy and insure.",
  g:[{k:"Motor",o:[{n:"520d xDrive",f:"D",c:5.4,hp:197,acc:7.3,awd:1},{n:"530e laddhybrid",p:69900,f:"P",c:1.8,e:17,hp:299,acc:6.3,trunk:410},{n:"i5 eDrive40",p:200800,f:"E",e:16.5,hp:340,acc:6.0,r:580,trunk:490}]},
     {k:"Utrustning",o:[{n:"Sport",d:"Navigation, backkamera"},{n:"M Sport",p:45000,d:"M-paket, adaptiv fjädring"}]}]},
 {id:"volvo-s60",b:"Volvo",n:"S60",t:"Sedan",from:2019,to:2024,p:460000,col:"#1f3a52",dep:.15,ins:8200,svc:4600,trunk:442,ncap:5,rel:3,war:3,
  pro:"Snygg premiumsedan som är prisvärd begagnad.",con:"Tillverkas inte längre och har mindre bagage än V60.",
  pe:"Stylish premium sedan that's good value used.",ce:"No longer made, and a smaller boot than the V60.",
  g:[{k:"Motor",o:[{n:"B4 197",f:"B",c:6.6,hp:197,acc:7.3},{n:"T6 AWD laddhybrid 350",p:90000,f:"P",c:2.4,e:14,hp:350,acc:5.4,awd:1,trunk:392}]},
     {k:"Utrustning",o:[{n:"Momentum",d:"Navigation, backkamera"},{n:"Inscription",p:45000,d:"Läder, Harman Kardon"}]}]},

 {id:"porsche-taycan",b:"Porsche",n:"Taycan",t:"Sedan",from:2020,p:1240000,col:"#2a3f5f",dep:.21,ins:22900,svc:4200,trunk:407,ncap:null,rel:3,war:3,
  pro:"Fantastiska köregenskaper och mycket snabb laddning.",con:"Mycket dyr och tappar mycket i värde.",
  pe:"Fantastic handling and very fast charging.",ce:"Very expensive and loses a lot of value.",
  g:[{k:"Batteri och motor",o:[{n:"Taycan RWD 408",f:"E",e:19,hp:408,acc:4.8,r:590,y:2021},{n:"Taycan 4S 598",p:190200,f:"E",e:20,hp:598,acc:3.7,r:550,awd:1},{n:"Taycan Turbo 884",p:810200,f:"E",e:20.5,hp:884,acc:2.7,r:560,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Läder, navigation"},{n:"Sport Chrono",p:60000,d:"Sportchrono-paket, Bose-ljud, luftfjädring"}]}]},
 {id:"volvo-s60-2",b:"Volvo",n:"S60 II",t:"Sedan",from:2011,to:2018,p:312000,col:"#2f4458",dep:.15,ins:6000,svc:4300,trunk:380,ncap:5,rel:3,war:3,
  pro:"Sportig och trygg sedan som är billig begagnad.",con:"Trångt baksäte och litet bagage.",
  pe:"Sporty, safe sedan that's cheap used.",ce:"Tight rear seat and a small boot.",
  g:[{k:"Motor",o:[{n:"D4 181",f:"D",c:4.5,hp:181,acc:7.6},{n:"T4 190",p:-35900,f:"B",c:6.4,hp:190,acc:7.3},{n:"T6 306",p:40100,f:"B",c:7.6,hp:306,acc:5.9}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Navigation, farthållare"},{n:"Summum",p:32800,d:"Läder, elstolar"}]}]},
 {id:"volvo-s80",b:"Volvo",n:"S80",t:"Sedan",from:2007,to:2016,p:353000,col:"#3d3f44",dep:.16,ins:6600,svc:4700,trunk:480,ncap:5,rel:3,war:3,
  pro:"Bekväm och tyst sedan för långa resor som är billig begagnad.",con:"Tappade mycket i värde som ny och har dyr service.",
  pe:"Comfortable, quiet sedan for long trips that's cheap used.",ce:"Lost a lot of value when new, and servicing is expensive.",
  g:[{k:"Motor",o:[{n:"D4 181",f:"D",c:4.8,hp:181,acc:8.4},{n:"D5 215",p:33900,f:"D",c:5.6,hp:215,acc:7.6},{n:"T6 AWD 304",p:90100,f:"B",c:10.5,hp:304,acc:6.9,awd:1}]},
     {k:"Utrustning",o:[{n:"Momentum",d:"Navigation, farthållare"},{n:"Summum",p:14900,d:"Läder, ventilerade säten"}]}]},
 {id:"volvo-s40",b:"Volvo",n:"S40",t:"Sedan",from:2005,to:2012,p:232900,col:"#384b5c",dep:.14,ins:5200,svc:3700,trunk:404,ncap:5,rel:3,war:3,
  pro:"Billig och trygg sedan som är enkel att äga.",con:"Trångt baksäte och litet bagage.",
  pe:"Cheap, safe sedan that's easy to own.",ce:"Tight rear seat and a small boot.",
  g:[{k:"Motor",o:[{n:"1.8 125",f:"B",c:7.3,hp:125,acc:10.6},{n:"2.0D 136",p:15000,f:"D",c:5.8,hp:136,acc:9.7},{n:"T5 230",p:49900,f:"B",c:8.9,hp:230,acc:6.8}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Klimatanläggning, farthållare"},{n:"Summum",p:24900,d:"Läder, xenonljus"}]}]},
 {id:"saab-93",b:"Saab",n:"9-3 Sport Sedan",t:"Sedan",from:2005,to:2011,p:239900,col:"#3b4652",dep:.13,ins:5400,svc:3800,trunk:425,ncap:5,rel:3,war:3,
  pro:"Klassisk svensk sedan med bra säkerhet och mycket lågt inköpspris.",con:"Märket finns inte längre, så vissa reservdelar kan vara svåra att få tag på.",
  pe:"Classic Swedish sedan with good safety and a very low purchase price.",ce:"The brand no longer exists, so some spare parts can be hard to find.",
  g:[{k:"Motor",o:[{n:"1.8t 150",f:"B",c:8.2,hp:150,acc:9.5},{n:"1.9 TiD 150",p:2000,f:"D",c:6.2,hp:150,acc:9.5},{n:"2.8 V6 Turbo Aero 255",p:108000,f:"B",c:10.9,hp:255,acc:6.9}]},
     {k:"Utrustning",o:[{n:"Linear",d:"Klimatanläggning, farthållare"},{n:"Vector",p:20000,d:"Läder, sportstolar, 17-tumsfälg"}]}]},
 {id:"saab-95",b:"Saab",n:"9-5 Sedan",t:"Sedan",from:2005,to:2009,p:244900,col:"#2e3338",dep:.13,ins:5500,svc:4200,trunk:500,ncap:4,rel:3,war:3,
  pro:"Bekväm och rymlig svensk sedan som är mycket billig att köpa.",con:"Hög förbrukning med bensinmotor och märket finns inte längre.",
  pe:"Comfortable, roomy Swedish sedan that's very cheap to buy.",ce:"High fuel use with the petrol engine, and the brand no longer exists.",
  g:[{k:"Motor",o:[{n:"2.3t 185",f:"B",c:9.6,hp:185,acc:8.9},{n:"1.9 TiD 150",p:15000,f:"D",c:6.9,hp:150,acc:10.2},{n:"2.3T Aero 260",p:60000,f:"B",c:10.6,hp:260,acc:6.9}]},
     {k:"Utrustning",o:[{n:"Linear",d:"Klimatanläggning, farthållare"},{n:"Vector",p:20000,d:"Läder, xenonljus"}]}]},
 /* ---- Halvkombi ---- */
 {id:"dacia-sandero",b:"Dacia",n:"Sandero",t:"Halvkombi",from:2021,p:199900,col:"#c26a3a",dep:.12,ins:5400,svc:2900,trunk:328,ncap:2,rel:3.5,war:3,
  pro:"Billigaste nya bilen i urvalet.",con:"Svag säkerhet med två stjärnor i Euro NCAP.",
  pe:"Cheapest new car in the selection.",ce:"Weak safety, with two stars in Euro NCAP.",
  g:[{k:"Motor",o:[{n:"TCe 90 manuell",f:"B",c:5.4,hp:90,acc:12.2},{n:"TCe 90 automat",p:9000,f:"B",c:5.8,hp:90,acc:13.0}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Farthållare, radio"},{n:"Expression",p:11000,d:"Pekskärm, backkamera"},{n:"Stepway",p:59900,d:"Högre markfrigång, takreling"}]}]},
 {id:"toyota-aygo-x",b:"Toyota",n:"Aygo X",t:"Halvkombi",from:2022,p:193900,col:"#b0322e",dep:.11,ins:4500,svc:3500,trunk:231,ncap:4,rel:5,war:10,
  pro:"Billigaste Toyotan, med tio års garanti.",con:"Liten och svag på motorväg.",
  pe:"The cheapest Toyota, with a ten-year warranty.",ce:"Small and underpowered on the motorway.",
  g:[{k:"Motor",o:[{n:"1.0 72 manuell",f:"B",c:4.9,hp:72,acc:14.9},{n:"1.0 72 automat",p:25900,f:"B",c:5.2,hp:72,acc:15.6},{n:"Hybrid 116",p:45000,f:"H",c:3.9,hp:116,acc:9.5,y:2025}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:25900,d:"Navigation, 18-tumsfälg"}]}]},
 {id:"renault-clio",b:"Renault",n:"Clio",t:"Halvkombi",from:2020,p:229900,col:"#2c5aa0",dep:.13,ins:5700,svc:3100,trunk:391,ncap:5,rel:3.5,war:3,
  pro:"Billig, smidig och stort bagage för storleken.",con:"Basmotorn är seg på motorväg.",
  pe:"Cheap, nimble and a big boot for its size.",ce:"The base engine is sluggish on the motorway.",
  g:[{k:"Motor",o:[{n:"TCe 90",f:"B",c:5.4,hp:90,acc:12.2},{n:"E-Tech hybrid 145",p:84800,f:"H",c:4.2,hp:145,acc:9.3,trunk:301}]},
     {k:"Utrustning",o:[{n:"Evolution",d:"Pekskärm, LED-ljus"},{n:"Techno",p:-800,to:2024,d:"Navigation, backkamera"},{n:"Esprit Alpine",p:25200,d:"Sportstolar, 17-tumsfälg"}]}]},
 {id:"peugeot-208",b:"Peugeot",n:"208",t:"Halvkombi",from:2020,p:251500,col:"#d8b23e",dep:.14,ins:6000,svc:3200,trunk:352,ncap:4,rel:3,war:3,
  pro:"Snygg och finns med bensin, hybrid och el.",con:"Trångt baksäte.",
  pe:"Stylish and available as petrol, hybrid and electric.",ce:"Cramped rear seat.",
  g:[{k:"Motor",o:[{n:"PureTech 100 manuell",f:"B",c:5.3,hp:100,acc:10.2},{n:"Hybrid 110",p:40000,f:"H",c:4.6,hp:110,acc:9.7,y:2024},{n:"e-208 156",p:98500,f:"E",e:14.8,hp:156,acc:8.1,r:410}]},
     {k:"Utrustning",o:[{n:"Active",d:"Pekskärm, backkamera"},{n:"Allure",p:28400,d:"Navigation, 17-tumsfälg"},{n:"GT",p:48400,to:2024,d:"Sportstolar, 3D-instrument"}]}]},
 {id:"toyota-yaris",b:"Toyota",n:"Yaris",t:"Halvkombi",from:2020,p:254900,col:"#d4b23a",dep:.11,ins:5900,svc:3500,trunk:286,ncap:5,rel:4,war:10,
  pro:"Mycket låg förbrukning.",con:"Trångt baksäte och litet bagage.",
  pe:"Very low fuel use.",ce:"Cramped rear seat and a small boot.",
  g:[{k:"Motor",o:[{n:"Hybrid 116",f:"H",c:4.0,hp:116,acc:9.7},{n:"Hybrid 130",p:29400,f:"H",c:4.1,hp:130,acc:9.2}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:39400,d:"Navigation, 17-tumsfälg"}]}]},
 {id:"vw-polo",b:"Volkswagen",n:"Polo",t:"Halvkombi",from:2018,to:2020,p:169900,col:"#b33a3a",dep:.12,ins:4300,svc:3300,trunk:351,ncap:5,rel:4,war:3,
  pro:"Känns som en mindre Golf och har bra andrahandsvärde.",con:"Dyr jämfört med andra småbilar.",
  pe:"Feels like a smaller Golf and has good resale value.",ce:"Expensive compared to other small cars.",
  g:[{k:"Motor",o:[{n:"1.0 TSI 95 manuell",f:"B",c:5.4,hp:95,acc:10.8},{n:"1.0 TSI 115 DSG",p:15500,f:"B",c:5.6,hp:115,acc:9.8}]},
     {k:"Utrustning",o:[{n:"Life",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:25000,d:"Matrix-LED, navigation"},{n:"R-Line",p:30000,d:"Sportpaket, 17-tumsfälg"}]}]},
 {id:"mini-cooper",b:"Mini",n:"Cooper",t:"Halvkombi",from:2024,p:335000,col:"#2f5d50",dep:.14,ins:7100,svc:3600,trunk:210,ncap:4,rel:4.5,war:3,
  pro:"Rolig att köra och håller värdet bra.",con:"Mycket litet bagage och trångt bak.",
  pe:"Fun to drive and holds its value well.",ce:"Very small boot and tight in the back.",
  g:[{k:"Motor",o:[{n:"Cooper C 156",f:"B",c:6.0,hp:156,acc:7.7},{n:"Cooper E 184",p:51900,f:"E",e:14.5,hp:184,acc:7.3,r:305},{n:"Cooper S 204",p:47600,f:"B",c:6.4,hp:204,acc:6.6},{n:"Cooper SE 218",p:98800,f:"E",e:14.7,hp:218,acc:6.7,r:402},{n:"John Cooper Works 231",p:90000,f:"B",c:6.9,hp:231,acc:6.1,y:2025}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Rund OLED-skärm, LED-ljus"},{n:"Classic",p:14200,d:"Navigation, backkamera"},{n:"Favoured",p:30200,d:"Harman Kardon, head-up-display"}]}]},
 {id:"vw-golf",b:"Volkswagen",n:"Golf",t:"Halvkombi",from:2020,p:329900,col:"#3e4a52",dep:.13,ins:6800,svc:3900,trunk:381,ncap:5,rel:4.5,war:3,
  pro:"Välbyggd allroundbil med bra andrahandsvärde.",con:"Dyrare än konkurrenterna i samma storlek.",
  pe:"Well-built all-rounder with good resale value.",ce:"Pricier than rivals of the same size.",
  g:[{k:"Motor",o:[{n:"1.5 TSI 116 manuell",f:"B",c:5.6,hp:116,acc:10.2},{n:"1.5 eTSI 150 DSG",p:21000,f:"B",c:5.6,hp:150,acc:8.5},{n:"eHybrid 204",p:159800,f:"P",c:1.8,e:12,hp:204,acc:7.6,trunk:273,y:2021},{n:"GTI 265",p:92100,f:"B",c:7.2,hp:265,acc:5.9},{n:"Golf R 333 4MOTION",p:232000,f:"B",c:7.9,hp:333,acc:4.6,awd:1}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, backkamera"},{n:"Style",p:27200,d:"Matrix-LED, ambientljus"},{n:"R-Line",p:30000,d:"Sportpaket, 18-tumsfälg"}]}]},
 {id:"renault-5",b:"Renault",n:"5 E-Tech",t:"Halvkombi",from:2025,p:349900,col:"#e2c23b",dep:.17,ins:6900,svc:2200,trunk:326,ncap:4,rel:3,war:3,
  pro:"Prisvärd och charmig elbil som är lätt att parkera.",con:"Litet baksäte och kortare räckvidd än större elbilar.",
  pe:"Affordable, charming EV that's easy to park.",ce:"Small rear seat and shorter range than larger EVs.",
  g:[{k:"Batteri och motor",o:[{n:"40 kWh 120",f:"E",e:14.8,hp:120,acc:9.0,r:312},{n:"52 kWh 150",p:25000,f:"E",e:15.1,hp:150,acc:8.0,r:410}]},
     {k:"Utrustning",o:[{n:"Evolution",d:"Google-system, backkamera"},{n:"Techno",p:25000,d:"Elstol, trådlös laddning"},{n:"Iconic Cinq",p:35000,d:"Harman Kardon, 18-tumsfälg"}]}]},
 {id:"mg4",b:"MG",n:"MG4",t:"Halvkombi",from:2023,to:2024,p:364900,col:"#4d8a8a",dep:.20,ins:8300,svc:2300,trunk:363,ncap:5,rel:3,war:7,
  pro:"Billig elbil med bakhjulsdrift och sju års garanti.",con:"Snabb värdeminskning och enkel interiör.",
  pe:"Cheap rear-wheel-drive EV with a seven-year warranty.",ce:"Fast depreciation and a basic interior.",
  g:[{k:"Batteri och motor",o:[{n:"Standard 51 kWh",f:"E",e:16,hp:170,acc:7.7,r:350},{n:"Long Range 64 kWh",p:30000,f:"E",e:16.5,hp:204,acc:7.9,r:435},{n:"Extended Range 77 kWh",p:83900,f:"E",e:16.8,hp:245,acc:6.5,r:520,y:2024}]},
     {k:"Utrustning",o:[{n:"Comfort",d:"Navigation, adaptiv farthållare"},{n:"Luxury",p:30100,d:"360-kamera, eluppvärmd ratt"}]}]},
 {id:"cupra-born",b:"Cupra",n:"Born",t:"Halvkombi",from:2022,p:466900,col:"#5a6670",dep:.18,ins:8600,svc:1200,trunk:385,ncap:5,rel:4,war:3,
  pro:"Sportig elbil med bra köregenskaper.",con:"Snabb värdeminskning.",
  pe:"Sporty EV with good handling.",ce:"Fast depreciation.",
  g:[{k:"Batteri och motor",o:[{n:"58 kWh 204",f:"E",e:15.5,hp:204,acc:7.3,r:424},{n:"79 kWh 231",p:62000,f:"E",e:15.7,hp:231,acc:7.0,r:570},{n:"VZ 79 kWh 326",p:129900,f:"E",e:16.1,hp:326,acc:5.7,r:560,y:2025}]},
     {k:"Utrustning",o:[{n:"V",d:"Navigation, värmepump"},{n:"V2",p:25000,d:"Head-up-display, elstolar"}]}]},
 {id:"vw-id3",b:"Volkswagen",n:"ID.3",t:"Halvkombi",from:2020,p:451900,col:"#c7cfd4",dep:.18,ins:8700,svc:1200,trunk:385,ncap:5,rel:4,war:3,
  pro:"Rymlig kupé för sin storlek.",con:"Hög värdeminskning.",
  pe:"Roomy cabin for its size.",ce:"High depreciation.",
  g:[{k:"Batteri och motor",o:[{n:"Pure 52 kWh",f:"E",e:15.3,hp:170,acc:8.2,r:388},{n:"Pro 59 kWh",p:30000,f:"E",e:15.4,hp:204,acc:7.3,r:426},{n:"Pro S 79 kWh",p:86000,f:"E",e:15.8,hp:231,acc:7.9,r:559}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, värmepump"},{n:"Style",p:30000,d:"Matrix-LED, panoramatak"}]}]},
 {id:"kia-niro",b:"Kia",n:"Niro",t:"Halvkombi",from:2022,p:351400,col:"#3f6e5a",dep:.13,ins:7200,svc:3800,trunk:451,ncap:4,rel:4,war:7,
  pro:"Finns som hybrid, laddhybrid och elbil, med sju års garanti.",con:"Elversionen laddar långsammare än Ioniq 6.",
  pe:"Available as hybrid, plug-in hybrid and EV, with a seven-year warranty.",ce:"The EV charges slower than the Ioniq 6.",
  g:[{k:"Motor",o:[{n:"Hybrid 141",f:"H",c:4.4,hp:141,acc:10.8},{n:"Laddhybrid 183",p:79700,f:"P",c:2.0,e:12,hp:183,acc:9.4,trunk:348},{n:"EV 64,8 kWh",p:191300,to:2023,f:"E",e:16.2,hp:204,acc:7.8,r:460,trunk:475}]},
     {k:"Utrustning",o:[{n:"Action",d:"Backkamera, navigation"},{n:"Advance",p:30300,d:"Elstol, Harman Kardon"}]}]},
 {id:"ford-fiesta",b:"Ford",n:"Fiesta",t:"Halvkombi",from:2017,to:2023,p:179900,col:"#5c7da8",dep:.14,ins:4500,svc:3200,trunk:292,ncap:5,rel:3,war:3,
  pro:"Rolig att köra och billig att köpa begagnad.",con:"Tillverkas inte längre och har trångt baksäte.",
  pe:"Fun to drive and cheap to buy used.",ce:"No longer made, and the rear seat is cramped.",
  g:[{k:"Motor",o:[{n:"1.0 EcoBoost 100 manuell",f:"B",c:5.2,hp:100,acc:10.5},{n:"1.0 EcoBoost mild hybrid 125",p:43400,f:"B",c:5.3,hp:125,acc:10.0}]},
     {k:"Utrustning",o:[{n:"Trend",d:"Pekskärm, farthållare"},{n:"ST-Line",p:20000,d:"Sportstolar, 17-tumsfälg"}]}]},
 {id:"hyundai-ioniq",b:"Hyundai",n:"Ioniq",t:"Halvkombi",from:2016,to:2022,p:286900,col:"#6f7a80",dep:.13,ins:5400,svc:3200,trunk:443,ncap:5,rel:4,war:5,
  pro:"Mycket snål och driftsäker, och billig begagnad.",con:"Tillverkas inte längre och elversionen har kort räckvidd.",
  pe:"Very frugal and reliable, and cheap used.",ce:"No longer made, and the EV version has a short range.",
  g:[{k:"Motor",o:[{n:"Hybrid 141",f:"H",c:3.9,hp:141,acc:10.8},{n:"Laddhybrid 141",p:53000,f:"P",c:2.0,e:11.5,hp:141,acc:10.6,trunk:341},{n:"Electric 38 kWh",p:105000,f:"E",e:13.8,hp:136,acc:9.7,r:311,trunk:357}]},
     {k:"Utrustning",o:[{n:"Comfort",d:"Navigation, backkamera"},{n:"Premium",p:18000,d:"Läder, eluppvärmd ratt"}]}]},
 {id:"bmw-i3",b:"BMW",n:"i3",t:"Halvkombi",from:2013,to:2022,p:419000,col:"#2f6f8f",dep:.17,ins:6900,svc:2600,trunk:260,ncap:4,rel:5,war:3,
  pro:"Smidig stadsbil som är billig att köpa begagnad.",con:"Kort räckvidd och bara fyra säten.",
  pe:"Nimble city car that's cheap to buy used.",ce:"Short range and only four seats.",
  g:[{k:"Batteri och motor",o:[{n:"i3 120Ah",f:"E",e:15.3,hp:170,acc:7.3,r:310,y:2019},{n:"i3s 120Ah",p:20000,f:"E",e:16.3,hp:184,acc:6.9,r:285,y:2019},{n:"i3 94Ah",p:-47500,f:"E",e:15.6,hp:170,acc:7.3,r:235,y:2016,to:2018},{n:"i3 60Ah",p:-79100,f:"E",e:16,hp:170,acc:7.2,r:130,to:2017}]}]},
 {id:"toyota-corolla",b:"Toyota",n:"Corolla",t:"Halvkombi",from:2019,p:324900,col:"#7a1f2b",dep:.11,ins:6700,svc:3500,trunk:361,ncap:5,rel:5,war:10,
  pro:"Mycket driftsäker och snål.",con:"Mindre bagage än kombiversionen.",
  pe:"Very reliable and frugal.",ce:"Smaller boot than the estate version.",
  g:[{k:"Motor",o:[{n:"Hybrid 140",f:"H",c:4.4,hp:140,acc:9.1},{n:"Hybrid 196",p:20000,to:2024,f:"H",c:4.6,hp:196,acc:7.5}]},
     {k:"Utrustning",o:[{n:"Active",d:"Backkamera, adaptiv farthållare"},{n:"Style",p:37000,d:"Navigation, 17-tumsfälg"},{n:"GR Sport",p:48000,d:"Sportstolar, 18-tumsfälg"}]}]},
 {id:"toyota-prius",b:"Toyota",n:"Prius",t:"Halvkombi",from:2023,p:469000,col:"#e6e6e3",dep:.12,ins:8000,svc:3500,trunk:284,ncap:5,rel:5,war:10,
  pro:"Laddhybrid med mycket låg förbrukning och lång garanti.",con:"Litet bagage och låg takhöjd bak.",
  pe:"Plug-in hybrid with very low fuel use and a long warranty.",ce:"Small boot and low rear headroom.",
  g:[{k:"Motor",o:[{n:"Laddhybrid 223",f:"P",c:1.8,e:11.5,hp:223,acc:6.8}]}]},
 {id:"hyundai-i10",b:"Hyundai",n:"i10",t:"Halvkombi",from:2020,p:179900,col:"#c43c3c",dep:.12,ins:4500,svc:2600,trunk:252,ncap:3,rel:4,war:5,
  pro:"Billig, smidig och lång garanti.",con:"Liten och svag på motorväg.",
  pe:"Cheap, nimble and a long warranty.",ce:"Small and underpowered on the motorway.",
  g:[{k:"Motor",o:[{n:"1.0 67 manuell",f:"B",c:5.0,hp:67,acc:14.6},{n:"1.0 67 automat",p:10000,f:"B",c:5.4,hp:67,acc:16.6},{n:"1.0 T-GDi 100 N Line",p:32000,f:"B",c:5.4,hp:100,acc:10.5}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Farthållare, pekskärm"},{n:"Advanced",p:12000,d:"Backkamera, navigation"}]}]},
 {id:"kia-picanto",b:"Kia",n:"Picanto",t:"Halvkombi",from:2018,p:198300,col:"#e2a03a",dep:.12,ins:4800,svc:3700,trunk:255,ncap:3,rel:4,war:7,
  pro:"Billig småbil med sju års garanti.",con:"Trång och svag på motorväg.",
  pe:"Cheap small car with a seven-year warranty.",ce:"Cramped and underpowered on the motorway.",
  g:[{k:"Motor",o:[{n:"1.0 67 manuell",f:"B",c:4.8,hp:67,acc:14.3},{n:"1.0 67 automat",p:8000,f:"B",c:5.4,hp:67,acc:16.6}]},
     {k:"Utrustning",o:[{n:"Action",d:"Pekskärm, backkamera"},{n:"GT-Line",p:25000,d:"Sportpaket, 16-tumsfälg"}]}]},
 {id:"hyundai-i20",b:"Hyundai",n:"i20",t:"Halvkombi",from:2021,p:226500,col:"#4a7ab0",dep:.13,ins:5400,svc:3000,trunk:352,ncap:4,rel:4,war:5,
  pro:"Rymlig småbil med fem års garanti.",con:"Enkel interiör och ganska högljudd på motorväg.",
  pe:"Roomy small car with a five-year warranty.",ce:"Basic interior and fairly noisy on the motorway.",
  g:[{k:"Motor",o:[{n:"1.2 MPi 79 manuell",f:"B",c:5.3,hp:79,acc:13.1},{n:"1.0 T-GDi 100 DCT",p:40000,f:"B",c:5.5,hp:100,acc:11.0}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Pekskärm, backkamera"},{n:"Advanced",p:15000,d:"Navigation, adaptiv farthållare"}]}]},
 {id:"skoda-fabia",b:"Skoda",n:"Fabia",t:"Halvkombi",from:2022,p:214300,col:"#b85a2b",dep:.12,ins:5100,svc:3100,trunk:380,ncap:5,rel:4,war:3,
  pro:"Stort bagage för en småbil och prisvärd.",con:"Basmotorn är svag.",
  pe:"Big boot for a small car, and good value.",ce:"The base engine is weak.",
  g:[{k:"Motor",o:[{n:"1.0 MPI 80 manuell",f:"B",c:5.2,hp:80,acc:15.5},{n:"1.0 TSI 116 DSG",p:39600,f:"B",c:5.4,hp:116,acc:9.7}]},
     {k:"Utrustning",o:[{n:"Essence",to:2023,d:"LED-ljus, pekskärm"},{n:"Selection",p:25000,d:"Navigation, backkamera"},{n:"Monte Carlo",p:39600,d:"Sportstolar, glastak, 18-tumsfälg"}]}]},
 {id:"skoda-scala",b:"Skoda",n:"Scala",t:"Halvkombi",from:2019,to:2023,p:238900,col:"#5e7480",dep:.13,ins:5300,svc:3500,trunk:467,ncap:5,rel:4,war:3,
  pro:"Mycket plats för en kompakt halvkombi.",con:"Inte lika förfinad som Golf.",
  pe:"Lots of space for a compact hatchback.",ce:"Not as refined as the Golf.",
  g:[{k:"Motor",o:[{n:"1.0 TSI 115 manuell",f:"B",c:5.4,hp:115,acc:9.8},{n:"1.5 TSI 150 DSG",p:36200,f:"B",c:5.8,hp:150,acc:8.2}]},
     {k:"Utrustning",o:[{n:"Essence",d:"LED-ljus, backkamera"},{n:"Selection",p:15000,d:"Navigation, adaptiv farthållare"},{n:"Monte Carlo",p:38000,d:"Sportstolar, glastak, 18-tumsfälg"}]}]},
 {id:"opel-corsa",b:"Opel",n:"Corsa",t:"Halvkombi",from:2020,p:234900,col:"#c9a227",dep:.14,ins:5500,svc:3100,trunk:309,ncap:4,rel:3,war:3,
  pro:"Finns med bensin, hybrid och el till bra pris.",con:"Trångt baksäte.",
  pe:"Available as petrol, hybrid and electric at a good price.",ce:"Cramped rear seat.",
  g:[{k:"Motor",o:[{n:"1.2 75 manuell",to:2023,f:"B",c:5.3,hp:75,acc:13.2},{n:"Hybrid 100",p:55000,f:"H",c:4.6,hp:100,acc:10.7,y:2024},{n:"Electric 156",p:85000,f:"E",e:15.4,hp:156,acc:8.2,r:400}]},
     {k:"Utrustning",o:[{n:"Edition",d:"Pekskärm, farthållare"},{n:"GS",p:10000,d:"Sportstolar, backkamera, 17-tumsfälg"}]}]},
 {id:"fiat-500e",b:"Fiat",n:"500e",t:"Halvkombi",from:2021,p:299900,col:"#7fb5a8",dep:.19,ins:6000,svc:2200,trunk:185,ncap:4,rel:4,war:3,
  pro:"Charmig och smidig elbil för stan.",con:"Mycket litet bagage och baksäte.",
  pe:"Charming, nimble city EV.",ce:"Very small boot and rear seat.",
  g:[{k:"Batteri och motor",o:[{n:"24 kWh 95",to:2023,f:"E",e:13,hp:95,acc:9.5,r:190},{n:"42 kWh 118",p:55000,f:"E",e:14,hp:118,acc:9.0,r:320}]},
     {k:"Utrustning",o:[{n:"Red",d:"Navigation, backkamera"},{n:"La Prima",p:35000,d:"Konstläder, JBL-ljud, glastak"}]}]},
 {id:"mercedes-a",b:"Mercedes-Benz",n:"A-klass",ne:"A-Class",t:"Halvkombi",from:2018,p:276000,col:"#9aa3ab",dep:.15,ins:6300,svc:4500,trunk:370,ncap:5,rel:4,war:3,
  pro:"Lyxig interiör för en kompakt halvkombi.",con:"Dyr extrautrustning och trångt bak.",
  pe:"Luxurious interior for a compact hatchback.",ce:"Expensive options and tight in the back.",
  g:[{k:"Motor",o:[{n:"A 180",to:2022,f:"B",c:6.0,hp:136,acc:9.2},{n:"A 200 d",p:30000,to:2024,f:"D",c:4.6,hp:150,acc:8.3},{n:"A 250 e laddhybrid",p:118000,f:"P",c:2.0,e:15,hp:218,acc:6.6,trunk:310,y:2020}]},
     {k:"Utrustning",o:[{n:"Progressive",to:2024,d:"MBUX-skärmar, backkamera"},{n:"AMG Line",p:35000,d:"AMG-paket, 18-tumsfälg"}]}]},
 {id:"audi-a3",b:"Audi",n:"A3 Sportback",t:"Halvkombi",from:2020,p:332200,col:"#3d4a57",dep:.14,ins:7000,svc:4300,trunk:380,ncap:5,rel:4.5,war:3,
  pro:"Välbyggd och tyst premium-halvkombi.",con:"Dyr extrautrustning.",
  pe:"Well-built, quiet premium hatchback.",ce:"Expensive options.",
  g:[{k:"Motor",o:[{n:"30 TFSI 116",f:"B",c:5.6,hp:116,acc:10.6},{n:"35 TFSI 150 S tronic",p:27100,f:"B",c:5.9,hp:150,acc:8.4},{n:"45 TFSI e laddhybrid 272",p:177400,f:"P",c:1.8,e:13,hp:272,acc:6.8,trunk:280},{n:"S3 quattro 333",p:229100,to:2023,f:"B",c:7.7,hp:333,acc:4.7,awd:1}]},
     {k:"Utrustning",o:[{n:"Proline",d:"Navigation, backkamera"},{n:"S line",p:28400,d:"Sportstolar, Matrix-LED, 18-tumsfälg"}]}]},
 {id:"bmw-1",b:"BMW",n:"1-serie",ne:"1 Series",t:"Halvkombi",from:2020,p:387700,col:"#2b4c7e",dep:.15,ins:8200,svc:4400,trunk:380,ncap:5,rel:5,war:3,
  pro:"Sportig premium-halvkombi med bra köregenskaper.",con:"Dyr service och försäkring.",
  pe:"Sporty premium hatchback with good handling.",ce:"Expensive servicing and insurance.",
  g:[{k:"Motor",o:[{n:"120 170",y:2024,f:"B",c:5.5,hp:170,acc:7.8},{n:"118i 136",p:-49800,to:2024,f:"B",c:6.0,hp:136,acc:8.5},{n:"118d 150",p:-23700,to:2022,f:"D",c:4.7,hp:150,acc:8.4},{n:"120i 178",p:4000,to:2022,f:"B",c:6.3,hp:178,acc:7.1},{n:"120d 190",p:23100,to:2024,f:"D",c:4.8,hp:190,acc:7.1},{n:"120d xDrive 190",p:40300,to:2024,f:"D",c:4.9,hp:190,acc:7.0,awd:1},{n:"128ti 265",p:66000,to:2022,f:"B",c:6.8,hp:265,acc:6.1},{n:"M135i xDrive 306",p:145900,to:2024,f:"B",c:7.8,hp:306,acc:4.8,awd:1},{n:"M135 xDrive 300",p:189000,y:2024,f:"B",c:7.5,hp:300,acc:4.9,awd:1},{n:"118 156",p:-20000,y:2025,f:"B",c:6.4,hp:156,acc:8.5}]},
     {k:"Utrustning",o:[{n:"Sport",d:"Sportstolar, navigation"},{n:"M Sport",p:35000,d:"M-paket, adaptiv fjädring"}]}]},
 {id:"seat-ibiza",b:"Seat",n:"Ibiza",t:"Halvkombi",from:2018,p:232900,col:"#a8323a",dep:.13,ins:5500,svc:3100,trunk:355,ncap:5,rel:3.5,war:3,
  pro:"Rymlig och rolig att köra för en småbil.",con:"Hård fjädring och enkla material.",
  pe:"Roomy and fun to drive for a small car.",ce:"Firm suspension and basic materials.",
  g:[{k:"Motor",o:[{n:"1.0 TSI 95 manuell",f:"B",c:5.3,hp:95,acc:10.8},{n:"1.0 TSI 115 DSG",p:50900,f:"B",c:5.5,hp:115,acc:9.6}]},
     {k:"Utrustning",o:[{n:"Style",d:"Pekskärm, backkamera"},{n:"FR",p:25000,d:"Sportpaket, 17-tumsfälg"}]}]},
 {id:"suzuki-swift",b:"Suzuki",n:"Swift",t:"Halvkombi",from:2024,p:244900,col:"#2f6fb0",dep:.12,ins:5500,svc:2800,trunk:265,ncap:3,rel:5,war:3,
  pro:"Snål, lätt och mycket driftsäker.",con:"Litet bagage och tre stjärnor i Euro NCAP.",
  pe:"Frugal, light and very reliable.",ce:"Small boot and three stars in Euro NCAP.",
  g:[{k:"Motor",o:[{n:"1.2 mild hybrid 83 manuell",f:"B",c:4.4,hp:83,acc:12.5},{n:"1.2 mild hybrid 83 AllGrip",p:25000,f:"B",c:4.8,hp:83,acc:13.0,awd:1}]},
     {k:"Utrustning",o:[{n:"Select",d:"Backkamera, adaptiv farthållare"},{n:"Inclusive",p:15000,d:"Navigation, 16-tumsfälg"}]}]},
 {id:"honda-jazz",b:"Honda",n:"Jazz",t:"Halvkombi",from:2020,p:278900,col:"#c7c9c4",dep:.12,ins:5700,svc:3200,trunk:304,ncap:5,rel:5,war:3,
  pro:"Smarta fällbara baksäten och mycket driftsäker hybrid.",con:"Dyr för en småbil.",
  pe:"Clever folding rear seats and a very reliable hybrid.",ce:"Expensive for a small car.",
  g:[{k:"Motor",o:[{n:"e:HEV 122",f:"H",c:4.5,hp:122,acc:9.6},{n:"e:HEV 122 Crosstar",p:14000,f:"H",c:4.8,hp:122,acc:9.9}]},
     {k:"Utrustning",o:[{n:"Elegance",d:"Backkamera, adaptiv farthållare"},{n:"Advance",p:15000,d:"Navigation, eluppvärmd ratt"}]}]},
 {id:"byd-dolphin",b:"BYD",n:"Dolphin",t:"Halvkombi",from:2023,p:359900,col:"#7b9fb5",dep:.21,ins:7200,svc:2200,trunk:345,ncap:5,rel:3,war:6,
  pro:"Mycket utrustning och bra räckvidd för pengarna.",con:"Kraftig värdeminskning och få verkstäder.",
  pe:"Lots of equipment and good range for the money.",ce:"Steep depreciation and few workshops.",
  g:[{k:"Batteri och motor",o:[{n:"Active 45 kWh",to:2024,f:"E",e:15,hp:95,acc:12.3,r:340},{n:"Comfort 60 kWh",p:69900,f:"E",e:15.9,hp:204,acc:7.0,r:427}]}]},
 {id:"dacia-spring",b:"Dacia",n:"Spring",t:"Halvkombi",from:2021,p:169000,col:"#9ab0a0",dep:.20,ins:4300,svc:1900,trunk:308,ncap:1,rel:2.5,war:3,
  pro:"Billigaste elbilen i urvalet.",con:"Bara en stjärna i Euro NCAP och kort räckvidd.",
  pe:"The cheapest EV in the selection.",ce:"Only one star in Euro NCAP and a short range.",
  g:[{k:"Batteri och motor",o:[{n:"Electric 45",f:"E",e:13,hp:45,acc:19.1,r:225},{n:"Electric 65",p:15000,f:"E",e:13,hp:65,acc:13.7,r:225,y:2023}]},
     {k:"Utrustning",o:[{n:"Expression",d:"Pekskärm, farthållare"},{n:"Extreme",p:15000,d:"Backkamera, navigation"}]}]},
 {id:"nissan-leaf",b:"Nissan",n:"Leaf",t:"Halvkombi",from:2018,to:2024,p:410500,col:"#d9dcde",dep:.19,ins:6500,svc:2200,trunk:435,ncap:5,rel:4,war:3,
  pro:"Billig begagnad elbil med stort bagage.",con:"Långsam snabbladdning och tillverkas inte längre.",
  pe:"Cheap used EV with a big boot.",ce:"Slow fast-charging, and no longer made.",
  g:[{k:"Batteri och motor",o:[{n:"40 kWh 150",f:"E",e:17.1,hp:150,acc:7.9,r:270},{n:"e+ 62 kWh 217",p:50700,f:"E",e:18,hp:217,acc:7.3,r:385,y:2019}]},
     {k:"Utrustning",o:[{n:"N-Connecta",d:"Navigation, backkamera"},{n:"Tekna",p:27300,d:"Bose-ljud, 360-kamera"}]}]},
 /* första generationens Leaf: nypriserna är ungefärliga (2016–2017), begagnatpriset utgår från annonserna */
 {id:"nissan-leaf-1",b:"Nissan",n:"Leaf (2011–2017)",t:"Halvkombi",from:2011,to:2017,p:289900,col:"#c9d3da",dep:.2,ins:4600,svc:1800,trunk:370,ncap:5,rel:3,war:3,
  pro:"En av de billigaste elbilarna att köpa och äga begagnad.",con:"Kort räckvidd, särskilt på äldre batterier, och långsam snabbladdning.",
  pe:"One of the cheapest EVs to buy and own used.",ce:"Short range, especially with older batteries, and slow fast-charging.",
  g:[{k:"Batteri och motor",o:[{n:"24 kWh 109",f:"E",e:15,hp:109,acc:11.5,r:150},{n:"30 kWh 109",p:30000,f:"E",e:15,hp:109,acc:11.5,r:200,y:2016}]},
     {k:"Utrustning",o:[{n:"Visia",d:"Klimatanläggning, farthållare"},{n:"Acenta",p:25000,d:"Navigation, backkamera, värmepump"},{n:"Tekna",p:50000,d:"Läder, 360-kamera, Bose-ljud"}]}]},
 {id:"renault-zoe",b:"Renault",n:"Zoe",t:"Halvkombi",from:2012,to:2024,p:366900,col:"#4b8fb0",dep:.19,ins:5800,svc:2100,trunk:338,ncap:0,rel:3.5,war:3,
  pro:"Billig begagnad elbil med bra räckvidd för storleken.",con:"Noll stjärnor i Euro NCAP och tillverkas inte längre.",
  pe:"Cheap used EV with good range for its size.",ce:"Zero stars in Euro NCAP, and no longer made.",
  g:[{k:"Batteri och motor",o:[{n:"R110 52 kWh",f:"E",e:17.2,hp:108,acc:11.4,r:395,y:2019},{n:"R135 52 kWh",p:15000,f:"E",e:17.7,hp:135,acc:9.5,r:385,y:2020},{n:"Z.E. 40 41 kWh",p:-23000,f:"E",e:17.2,hp:92,acc:13.2,r:300,y:2017,to:2020},{n:"R240 22 kWh",p:-48000,f:"E",e:16.8,hp:88,acc:13.5,r:160,to:2018}]},
     {k:"Utrustning",o:[{n:"Zen",d:"Navigation, farthållare"},{n:"Intens",p:20000,d:"Backkamera, 16-tumsfälg"}]}]},
 {id:"vw-e-golf",b:"Volkswagen",n:"e-Golf",t:"Halvkombi",from:2014,to:2020,p:403900,col:"#e8eaeb",dep:.19,ins:6900,svc:2400,trunk:341,ncap:5,rel:4,war:3,
  pro:"Känns som en vanlig Golf och är billig begagnad.",con:"Kort räckvidd jämfört med nyare elbilar.",
  pe:"Feels like a regular Golf and is cheap used.",ce:"Short range compared with newer EVs.",
  g:[{k:"Batteri och motor",o:[{n:"35,8 kWh 136",f:"E",e:14.1,hp:136,acc:9.6,r:230,y:2017},{n:"24,2 kWh 115",p:-24000,f:"E",e:14.5,hp:115,acc:10.4,r:135,to:2016}]}]},
 {id:"volvo-v40",b:"Volvo",n:"V40",t:"Halvkombi",from:2012,to:2019,p:236000,col:"#3a5068",dep:.13,ins:5000,svc:3900,trunk:335,ncap:5,rel:4,war:3,
  pro:"Billig begagnad Volvo med bra säkerhet.",con:"Litet bagage och tillverkas inte längre.",
  pe:"Cheap used Volvo with strong safety.",ce:"Small boot, and no longer made.",
  g:[{k:"Motor",o:[{n:"T3 152 automat",f:"B",c:5.9,hp:152,acc:8.4},{n:"D2 120",p:3600,f:"D",c:4.0,hp:120,acc:10.5}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Navigation, farthållare"},{n:"R-Design",p:33600,d:"Sportstolar, 18-tumsfälg"}]}]},
 {id:"vw-golf-7",b:"Volkswagen",n:"Golf 7",t:"Halvkombi",from:2013,to:2019,p:221900,col:"#41505c",dep:.13,ins:5200,svc:3700,trunk:380,ncap:5,rel:4,war:3,
  pro:"En av Sveriges vanligaste begagnade bilar, välbyggd och lätt att sälja vidare.",con:"Tillverkas inte längre.",
  pe:"One of Sweden's most common used cars, well-built and easy to resell.",ce:"No longer made.",
  g:[{k:"Motor",o:[{n:"1.4 TSI 125",f:"B",c:5.2,hp:125,acc:9.1},{n:"GTE laddhybrid 204",p:183000,f:"P",c:2.0,e:13,hp:204,acc:7.6,trunk:272},{n:"GTI 245",p:98000,f:"B",c:6.4,hp:245,acc:6.2}]},
     {k:"Utrustning",o:[{n:"Style",d:"Navigation, farthållare"},{n:"GT",p:17000,d:"Sportstolar, 17-tumsfälg"}]}]},
 {id:"mazda-3",b:"Mazda",n:"Mazda3",t:"Halvkombi",from:2019,p:345200,col:"#8b1e2a",dep:.13,ins:7100,svc:3500,trunk:351,ncap:5,rel:4,war:3,
  pro:"Elegant, välbyggd och mycket driftsäker.",con:"Dålig sikt bakåt och trångt baksäte.",
  pe:"Elegant, well-built and very reliable.",ce:"Poor rear visibility and a cramped rear seat.",
  g:[{k:"Motor",o:[{n:"e-Skyactiv G 140 manuell",f:"B",c:5.9,hp:140,acc:10.4},{n:"e-Skyactiv X 186",p:22600,f:"B",c:5.6,hp:186,acc:8.1}]},
     {k:"Utrustning",o:[{n:"Exclusive-Line",d:"Navigation, backkamera"},{n:"Homura",p:-24200,d:"Bose-ljud, 18-tumsfälg"}]}]},
 {id:"volvo-c30",b:"Volvo",n:"C30",t:"Halvkombi",from:2007,to:2013,p:209300,col:"#b05a2e",dep:.15,ins:5100,svc:3600,trunk:233,ncap:null,rel:3,war:3,
  pro:"Personlig design med glaslucka bak och lågt inköpspris.",con:"Litet bagage och bara fyra säten.",
  pe:"Distinctive design with a glass tailgate and a low price.",ce:"Small boot and only four seats.",
  g:[{k:"Motor",o:[{n:"1.6 100",f:"B",c:7.0,hp:100,acc:11.9},{n:"D2 115",p:9100,f:"D",c:4.1,hp:115,acc:11.6,y:2011},{n:"T5 230",p:57000,f:"B",c:9.0,hp:230,acc:6.7}]},
     {k:"Utrustning",o:[{n:"Kinetic",d:"Klimatanläggning, farthållare"},{n:"R-Design",p:21000,d:"Sportstolar, 17-tumsfälg"}]}]},
 /* ---- Sportbil ---- */
 {id:"porsche-911",b:"Porsche",n:"911",t:"Sportbil",from:2019,p:1480000,col:"#c7c3b8",dep:.08,ins:24400,svc:9500,trunk:132,ncap:null,rel:4,war:3,
  pro:"Ikonisk sportbil som håller värdet ovanligt bra.",con:"Mycket dyr att köpa och försäkra, och liten.",
  pe:"Iconic sports car that holds its value unusually well.",ce:"Very expensive to buy and insure, and small.",
  g:[{k:"Motor",o:[{n:"Carrera 394",f:"B",c:10.4,hp:394,acc:4.1},{n:"Carrera S 480",p:210100,f:"B",c:10.7,hp:480,acc:3.5},{n:"Turbo S 650",p:1509900,f:"B",c:12.3,hp:650,acc:2.7,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Läder, navigation"},{n:"Sport Chrono",p:40000,d:"Sportchrono-paket, sportavgassystem"}]}]},
 {id:"mazda-mx5",b:"Mazda",n:"MX-5",t:"Sportbil",from:2015,p:352900,col:"#a51f2c",dep:.10,ins:6200,svc:3200,trunk:130,ncap:4,rel:5,war:3,
  pro:"Lätt, rolig och mycket driftsäker roadster som håller värdet.",con:"Bara två säten och mycket litet bagage.",
  pe:"Light, fun and very reliable roadster that holds its value.",ce:"Only two seats and a tiny boot.",
  g:[{k:"Motor",o:[{n:"1.5 Skyactiv-G 132",f:"B",c:6.2,hp:132,acc:8.3},{n:"2.0 Skyactiv-G 184",p:28000,to:2024,f:"B",c:6.9,hp:184,acc:6.5,y:2018}]},
     {k:"Utrustning",o:[{n:"Exclusive-Line",d:"Tygtak, navigation"},{n:"Homura RF",p:60600,d:"Fällbart hårdtak, Bose-ljud, sportstolar"}]}]},
 {id:"bmw-z4",b:"BMW",n:"Z4",t:"Sportbil",from:2019,p:554900,col:"#2f5a8c",dep:.13,ins:10500,svc:4600,trunk:281,ncap:null,rel:4,war:3,
  pro:"Bekväm och snabb cabriolet med fin rak sexa.",con:"Bara två säten och dyr för en tvåsitsig bil.",
  pe:"Comfortable, fast convertible with a lovely straight six.",ce:"Only two seats, and expensive for a two-seater.",
  g:[{k:"Motor",o:[{n:"sDrive20i 197",to:2024,f:"B",c:6.6,hp:197,acc:6.6},{n:"M40i 340",p:182000,f:"B",c:7.7,hp:340,acc:4.5}]},
     {k:"Utrustning",o:[{n:"Sport",d:"Sportstolar, navigation"},{n:"M Sport",p:35000,d:"M-paket, Harman Kardon"}]}]},
 {id:"ford-mustang",b:"Ford",n:"Mustang",t:"Sportbil",from:2024,p:665000,col:"#c23a2b",dep:.13,ins:12700,svc:5200,trunk:367,ncap:null,rel:3,war:3,
  pro:"Klassisk V8-sportbil med baksäte.",con:"Mycket hög förbrukning och mycket hög malusskatt.",
  pe:"Classic V8 sports car with a rear seat.",ce:"Very high fuel use and a very high malus tax.",
  g:[{k:"Motor",o:[{n:"GT 5.0 V8 446",f:"B",c:12.4,hp:446,acc:4.9}]},
     {k:"Utrustning",o:[{n:"GT",d:"Navigation, B&O-ljud"},{n:"Dark Horse",p:130000,d:"Sportstolar, sportavgassystem, 19-tumsfälg"}]}]},
 {id:"bmw-m2",b:"BMW",n:"M2",t:"Sportbil",from:2023,p:857700,col:"#3a78b5",dep:.12,ins:16000,svc:5600,trunk:390,ncap:null,rel:4,war:3,
  pro:"En av de roligaste bilarna att köra i sin prisklass.",con:"Hög förbrukning, hård fjädring och dyr försäkring.",
  pe:"One of the most fun cars to drive in its price range.",ce:"High fuel use, a firm ride and expensive insurance.",
  g:[{k:"Motor",o:[{n:"M2 460 automat",f:"B",c:10.2,hp:460,acc:4.1},{n:"M2 460 manuell",f:"B",c:10.4,hp:460,acc:4.3}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Navigation, Harman Kardon"},{n:"M Race Track",p:60000,d:"Kolfibertak, sportstolar"}]}]},
 {id:"audi-tt",b:"Audi",n:"TT",t:"Sportbil",from:2015,to:2023,p:528600,col:"#9aa1a6",dep:.12,ins:9400,svc:4400,trunk:305,ncap:4,rel:4,war:3,
  pro:"Snygg och snabb coupé som är prisvärd begagnad.",con:"Trångt baksäte och tillverkas inte längre.",
  pe:"Stylish, quick coupé that's good value used.",ce:"Cramped rear seat, and no longer made.",
  g:[{k:"Motor",o:[{n:"45 TFSI quattro 245",f:"B",c:7.1,hp:245,acc:5.2,awd:1},{n:"TTS 320",p:112400,f:"B",c:7.4,hp:320,acc:4.5,awd:1},{n:"TT RS 400",p:236200,sp:.3,f:"B",c:9.1,hp:400,acc:3.7,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Läder, navigation"},{n:"S line",p:41400,d:"Sportstolar, Matrix-LED, 19-tumsfälg"}]}]},
 /* ---- Fler vanliga bilar i Sverige (oktober 2026) ---- */
 {id:"vw-arteon",b:"Volkswagen",n:"Arteon",t:"Sedan",from:2018,to:2024,p:516900,col:"#3d4a5c",dep:.15,ins:8200,svc:4800,trunk:563,ncap:5,rel:4,war:3,
  pro:"Snygg och rymlig med stort bagage, billig begagnad jämfört med premiummärkena.",con:"Tillverkas inte längre och DSG-lådan kan bli dyr.",
  pe:"Stylish and roomy with a big boot, cheap used compared with the premium brands.",ce:"No longer made, and the DSG gearbox can get expensive.",
  g:[{k:"Motor",o:[{n:"TSI 150 DSG",to:2023,f:"B",c:6.3,hp:150,acc:8.9},{n:"TDI 200 DSG 4MOTION",p:70000,f:"D",c:5.9,hp:200,acc:7.1,awd:1},{n:"eHybrid 218",p:121000,y:2021,f:"P",c:1.4,e:16,hp:218,acc:7.8,trunk:485},{n:"R TSI 320 4MOTION",p:183000,y:2021,f:"B",c:8.6,hp:320,acc:4.9,awd:1}]},
     {k:"Kaross",o:[{n:"Fastback",d:"Halvkombi med lång baklucka"},{n:"Shooting Brake",p:10000,y:2021,d:"Kombiversion med högre tak bak"}]},
     {k:"Utrustning",o:[{n:"R-Line",d:"Sportpaket, matrix-LED, 19-tumsfälg"}]}]},
 {id:"vw-golf-sc",b:"Volkswagen",n:"Golf Sportscombi",ne:"Golf Estate",t:"Kombi",from:2021,p:341900,col:"#6b7b86",dep:.13,ins:5900,svc:3800,trunk:611,ncap:5,rel:3.5,war:3,
  pro:"En av Sveriges vanligaste kombibilar: stort bagage och snål.",con:"Pekskärmsreglagen är krångliga och de första årsmodellerna hade mjukvarufel.",
  pe:"One of Sweden's most common estates: a big boot and low fuel use.",ce:"Fiddly touch controls, and the first model years had software faults.",
  g:[{k:"Motor",o:[{n:"TSI 150 manuell",f:"B",c:5.9,hp:150,acc:8.7},{n:"eTSI 150 DSG",p:21000,f:"B",c:5.5,hp:150,acc:8.5},{n:"TSI 204 DSG 4MOTION",p:62000,y:2025,f:"B",c:7.2,hp:204,acc:6.8,awd:1}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, adaptiv farthållare"},{n:"R-Line",p:30000,d:"Sportpaket, 17-tumsfälg"}]}]},
 {id:"vw-touran",b:"Volkswagen",n:"Touran",t:"Kombi",from:2016,to:2025,p:413900,col:"#7a8288",dep:.14,ins:6200,svc:4200,trunk:743,ncap:5,rel:4,war:3,
  pro:"Praktisk familjebil med stort bagage och sju säten som tillval.",con:"Tillverkas inte längre och ger lite körglädje.",
  pe:"Practical family car with a big boot and optional seven seats.",ce:"No longer made, and not much fun to drive.",
  g:[{k:"Motor",o:[{n:"TSI 150 DSG",f:"B",c:6.6,hp:150,acc:9.1},{n:"TDI 150 DSG",p:46000,f:"D",c:5.3,hp:150,acc:9.4}]},
     {k:"Säten",o:[{n:"5 säten",d:"Störst bagageutrymme"},{n:"7 säten",p:9000,d:"Två extra säten fälls upp ur bagagegolvet"}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, backkamera"}]}]},
 {id:"vw-t-cross",b:"Volkswagen",n:"T-Cross",t:"SUV",from:2019,p:296900,col:"#b9a25a",dep:.13,ins:5200,svc:3900,trunk:455,ncap:5,rel:4,war:3,
  pro:"Liten SUV med flyttbart baksäte och stort bagage för storleken.",con:"Svag basmotor och enkel interiör.",
  pe:"Small SUV with a sliding rear seat and a big boot for its size.",ce:"Weak base engine and a basic interior.",
  g:[{k:"Motor",o:[{n:"TSI 95 manuell",f:"B",c:5.6,hp:95,acc:11.5},{n:"TSI 116 DSG",p:28000,f:"B",c:5.9,hp:116,acc:10.3}]},
     {k:"Utrustning",o:[{n:"Life",d:"Backkamera, adaptiv farthållare"},{n:"R-Line",p:35000,d:"Sportpaket, 18-tumsfälg"}]}]},
 {id:"vw-up",b:"Volkswagen",n:"up!",t:"Halvkombi",from:2017,to:2023,p:139900,col:"#c8c9c4",dep:.12,ins:3800,svc:3000,trunk:251,ncap:3,rel:4,war:3,
  pro:"Billig och tålig stadsbil, och elversionen räcker långt för storleken.",con:"Liten, trång bak och bara tre stjärnor i Euro NCAP.",
  pe:"Cheap, durable city car, and the electric version goes far for its size.",ce:"Small, cramped in the back and only three stars in Euro NCAP.",
  g:[{k:"Motor",o:[{n:"1.0 65 manuell",to:2020,f:"B",c:4.9,hp:65,acc:14.4},{n:"1.0 TSI 90 manuell",p:3000,to:2019,f:"B",c:4.8,hp:90,acc:9.9},{n:"e-up! 83",p:138500,y:2020,f:"E",e:12.7,r:258,hp:83,acc:11.9}]},
     {k:"Utrustning",o:[{n:"High up!",d:"Farthållare, uppvärmda säten"}]}]},
 {id:"hyundai-i30-kombi",b:"Hyundai",n:"i30 Kombi",ne:"i30 Wagon",t:"Kombi",from:2017,to:2025,p:264900,col:"#596773",dep:.13,ins:5600,svc:3500,trunk:602,ncap:5,rel:4,war:5,
  pro:"Rymlig och prisvärd kombi med fem års garanti.",con:"Tillverkas inte längre och har ingen hybrid.",
  pe:"Roomy, affordable estate with a five-year warranty.",ce:"No longer made, with no hybrid.",
  g:[{k:"Motor",o:[{n:"1.0 T-GDi 100 manuell",f:"B",c:5.4,hp:100,acc:12.5},{n:"1.0 T-GDi DCT",p:15000,f:"B",c:5.6,hp:100,acc:12.8},{n:"1.6 CRDi 136",p:20000,to:2020,f:"D",c:4.6,hp:136,acc:10.3},{n:"1.5 T-GDi 140 DCT",p:55000,y:2021,f:"B",c:5.8,hp:140,acc:9.8}]},
     {k:"Utrustning",o:[{n:"Essential",d:"Backkamera, farthållare"},{n:"Advanced",p:15000,d:"Navigation, eluppvärmd ratt"}]}]},
 {id:"kia-xceed",b:"Kia",n:"XCeed",t:"SUV",from:2020,p:299900,col:"#c6a24b",dep:.13,ins:6000,svc:4000,trunk:426,ncap:null,rel:4,war:7,
  pro:"Högre sittposition än Ceed och sju års garanti.",con:"Mindre bagage än kombin, och laddhybriden har litet bagage.",
  pe:"Higher seating than the Ceed and a seven-year warranty.",ce:"Smaller boot than the estate, and the plug-in hybrid's is small.",
  g:[{k:"Motor",o:[{n:"1.5 T-GDi 160 DCT",f:"B",c:6.3,hp:160,acc:8.7},{n:"1.6 laddhybrid 141",p:104000,f:"P",c:1.2,e:15,hp:141,acc:11.0,trunk:291}]},
     {k:"Utrustning",o:[{n:"Action",d:"Backkamera, 16-tumsfälg"},{n:"Advance",p:18000,d:"Navigation, eluppvärmda säten"}]}]},
 {id:"audi-a5-sb",b:"Audi",n:"A5 Sportback",t:"Sedan",from:2017,to:2024,p:489000,col:"#2f3640",dep:.14,ins:8600,svc:5200,trunk:480,ncap:null,rel:4,war:3,
  pro:"Elegant femdörrars coupé med fyrhjulsdrift och bra komfort.",con:"Tillverkas inte längre, och lägre i taket bak än A4.",
  pe:"Elegant five-door coupe with all-wheel drive and good comfort.",ce:"No longer made, and less rear headroom than the A4.",
  g:[{k:"Motor",o:[{n:"40 TDI 204 quattro",f:"D",c:5.4,hp:204,acc:7.2,awd:1},{n:"45 TFSI 265 quattro",p:1600,f:"B",c:7.4,hp:265,acc:5.8,awd:1}]},
     {k:"Utrustning",o:[{n:"Proline advanced",d:"Navigation, LED-ljus"},{n:"S line",p:29900,d:"Sportpaket, sportstolar, 18-tumsfälg"}]}]},
 {id:"audi-q2",b:"Audi",n:"Q2",t:"SUV",from:2017,p:322900,col:"#8a9097",dep:.13,ins:6200,svc:4200,trunk:405,ncap:5,rel:4,war:3,
  pro:"Liten premium-SUV med bra kvalitet och lågt pris för Audi.",con:"Trångt baksäte och små motorer.",
  pe:"Small premium SUV with good quality and a low price for an Audi.",ce:"Cramped rear seat and small engines.",
  g:[{k:"Motor",o:[{n:"30 TFSI 110 manuell",f:"B",c:5.8,hp:110,acc:10.5},{n:"35 TFSI 150 S tronic",p:44400,f:"B",c:6.1,hp:150,acc:8.6}]},
     {k:"Utrustning",o:[{n:"Proline",d:"LED-ljus, farthållare"},{n:"Proline advanced",p:15000,d:"Navigation, eluppvärmda säten"}]}]},
 {id:"mercedes-gla",b:"Mercedes-Benz",n:"GLA",t:"SUV",from:2020,p:429000,col:"#5b5f66",dep:.15,ins:8200,svc:5000,trunk:435,ncap:5,rel:3,war:3,
  pro:"Kompakt premium-SUV med bra laddhybrid.",con:"Hårt fjädrad och dyr att laga.",
  pe:"Compact premium SUV with a good plug-in hybrid.",ce:"Firm ride and expensive to repair.",
  g:[{k:"Motor",o:[{n:"GLA 200",f:"B",c:6.6,hp:163,acc:8.7},{n:"GLA 250 e laddhybrid",p:96000,f:"P",c:1.0,e:18,hp:218,acc:7.1,trunk:385},{n:"AMG GLA 35 4MATIC",p:139000,f:"B",c:8.5,hp:306,acc:5.1,awd:1},{n:"GLA 250+ el",p:130000,y:2026,f:"E",e:15.1,r:656,hp:272,acc:7.3}]},
     {k:"Utrustning",o:[{n:"AMG Advanced Edition",d:"AMG-paket, navigation, 19-tumsfälg"}]}]},
 {id:"mercedes-glb",b:"Mercedes-Benz",n:"GLB",t:"SUV",from:2020,p:442000,col:"#6e7378",dep:.14,ins:8400,svc:5000,trunk:570,ncap:5,rel:3,war:3,
  pro:"Kantig och rymlig med sju säten som tillval.",con:"Hög förbrukning för storleken och dyr service.",
  pe:"Boxy and roomy with optional seven seats.",ce:"High fuel use for its size and expensive servicing.",
  g:[{k:"Motor",o:[{n:"GLB 200",f:"B",c:6.9,hp:163,acc:9.1},{n:"GLB 220 d 4MATIC",p:47000,f:"D",c:5.8,hp:190,acc:7.6,awd:1},{n:"GLB 250+ el",p:177000,y:2026,f:"E",e:16.5,r:631,hp:272,acc:7.4}]},
     {k:"Säten",o:[{n:"5 säten",d:"Störst bagageutrymme"},{n:"7 säten",p:20000,d:"Tredje sätesraden för barn"}]},
     {k:"Utrustning",o:[{n:"AMG Advanced Edition",d:"AMG-paket, navigation"}]}]},
 {id:"seat-leon-st",b:"Seat",n:"Leon Sportstourer",t:"Kombi",from:2020,p:299900,col:"#4d5864",dep:.14,ins:5700,svc:3800,trunk:620,ncap:5,rel:3.5,war:3,
  pro:"Samma teknik som Golf Sportscombi men billigare.",con:"Hårdare plast och sämre andrahandsvärde än Golf.",
  pe:"Same technology as the Golf Estate but cheaper.",ce:"Harder plastics and weaker resale value than the Golf.",
  g:[{k:"Motor",o:[{n:"1.5 TSI 115 manuell",f:"B",c:5.6,hp:115,acc:10.6},{n:"1.5 eTSI 115 DSG",p:32000,f:"B",c:5.4,hp:115,acc:10.6},{n:"2.0 TDI 150 DSG",p:100000,f:"D",c:4.6,hp:150,acc:8.9},{n:"e-Hybrid 204",p:135000,f:"P",c:1.0,e:15,hp:204,acc:7.7,trunk:470}]},
     {k:"Utrustning",o:[{n:"Style",d:"Navigation, LED-ljus, 16-tumsfälg"}]}]},
 {id:"seat-ateca",b:"Seat",n:"Ateca",t:"SUV",from:2017,to:2023,p:354900,col:"#6a3232",dep:.14,ins:6000,svc:4000,trunk:510,ncap:5,rel:3.5,war:3,
  pro:"Rymlig SUV som är billig begagnad.",con:"Tillverkas inte längre för Sverige.",
  pe:"Roomy SUV that is cheap used.",ce:"No longer sold new in Sweden.",
  g:[{k:"Motor",o:[{n:"1.5 TSI 150 DSG",f:"B",c:6.4,hp:150,acc:8.6},{n:"2.0 TSI 190 4Drive",p:30000,f:"B",c:8.0,hp:190,acc:7.0,awd:1},{n:"2.0 TDI 150 4Drive",p:55000,f:"D",c:5.6,hp:150,acc:8.9,awd:1}]},
     {k:"Utrustning",o:[{n:"Xperience",d:"Navigation, backkamera, 18-tumsfälg"}]}]},
 {id:"opel-astra-st",b:"Opel",n:"Astra Sports Tourer",t:"Kombi",from:2022,p:389900,col:"#7d868f",dep:.16,ins:5900,svc:3800,trunk:597,ncap:4,rel:3,war:3,
  pro:"Stort bagage och finns både som laddhybrid och elbil.",con:"Snabb värdeminskning och fyra stjärnor i Euro NCAP.",
  pe:"Big boot, and available as both a plug-in hybrid and an electric car.",ce:"Fast depreciation and four stars in Euro NCAP.",
  g:[{k:"Motor",o:[{n:"Hybrid 145",f:"H",c:5.0,hp:145,acc:9.6},{n:"1.5 BlueHDi 130",p:10000,f:"D",c:4.7,hp:130,acc:10.6},{n:"Laddhybrid 195",p:80000,f:"P",c:1.0,e:15,hp:195,acc:7.7,trunk:516},{n:"Electric 156",p:110000,f:"E",e:15.6,r:413,hp:156,acc:9.5,trunk:516}]},
     {k:"Utrustning",o:[{n:"Edition",d:"Navigation, backkamera"},{n:"GS",p:50000,d:"Sportpaket, Intelli-Lux LED, 18-tumsfälg"}]}]},
 {id:"peugeot-508sw",b:"Peugeot",n:"508 SW",t:"Kombi",from:2019,to:2024,p:439900,col:"#3c4652",dep:.17,ins:7200,svc:4400,trunk:530,ncap:5,rel:3,war:3,
  pro:"Snygg och låg kombi med kraftfull laddhybrid.",con:"Tillverkas inte längre för Sverige, och lågt i taket bak.",
  pe:"Stylish, low estate with a powerful plug-in hybrid.",ce:"No longer sold new in Sweden, and low rear headroom.",
  g:[{k:"Motor",o:[{n:"PureTech 130 automat",f:"B",c:6.0,hp:130,acc:10.0},{n:"BlueHDi 130 automat",p:15000,f:"D",c:4.8,hp:130,acc:10.5},{n:"Laddhybrid 225",p:140000,f:"P",c:1.4,e:17,hp:225,acc:8.3,trunk:487}]},
     {k:"Utrustning",o:[{n:"GT",d:"Navigation, i-Cockpit, 18-tumsfälg"}]}]},
 {id:"renault-megane-etech",b:"Renault",n:"Megane E-Tech",t:"Halvkombi",from:2022,to:2024,p:479900,col:"#7d8a96",dep:.22,ins:7000,svc:2600,trunk:440,ncap:4,rel:3,war:5,
  pro:"Smidig elbil med bra infotainment från Google.",con:"Snabb värdeminskning, och tillverkas inte längre.",
  pe:"Nimble electric car with good Google-based infotainment.",ce:"Fast depreciation, and no longer made.",
  g:[{k:"Motor",o:[{n:"EV40 130",f:"E",e:15.5,r:300,hp:130,acc:10.0},{n:"EV60 220",p:50000,f:"E",e:15.8,r:450,hp:220,acc:7.4}]},
     {k:"Utrustning",o:[{n:"Equilibre",d:"Google-infotainment, backkamera"},{n:"Techno",p:30000,d:"Adaptiv farthållare, 20-tumsfälg"}]}]},
 {id:"mazda-6-kombi",b:"Mazda",n:"Mazda6 Kombi",ne:"Mazda6 Wagon",t:"Kombi",from:2018,to:2022,p:331900,col:"#8a1f2b",dep:.13,ins:6100,svc:3800,trunk:522,ncap:5,rel:4.5,war:3,
  pro:"Pålitlig och elegant kombi med fin interiör.",con:"Tillverkas inte längre och har ingen hybrid.",
  pe:"Reliable, elegant estate with a nice interior.",ce:"No longer made, with no hybrid.",
  g:[{k:"Motor",o:[{n:"2.0 165 automat",f:"B",c:6.8,hp:165,acc:10.5},{n:"2.5 194 automat",p:24000,f:"B",c:7.2,hp:194,acc:8.7},{n:"2.2 diesel 150 automat",p:52000,to:2021,f:"D",c:5.3,hp:150,acc:10.0}]},
     {k:"Utrustning",o:[{n:"Vision",d:"Navigation, backkamera"},{n:"Optimum",p:35000,d:"Läder, Bose-ljud, 360-kamera"}]}]},
 {id:"nissan-juke",b:"Nissan",n:"Juke",t:"SUV",from:2020,p:269000,col:"#c8771d",dep:.15,ins:5300,svc:3400,trunk:422,ncap:5,rel:3.5,war:3,
  pro:"Personlig design och prisvärd hybrid.",con:"Litet baksäte och stötig fjädring.",
  pe:"Distinctive design and an affordable hybrid.",ce:"Small rear seat and a bumpy ride.",
  g:[{k:"Motor",o:[{n:"DIG-T 114 manuell",f:"B",c:5.8,hp:114,acc:10.4},{n:"DIG-T 114 DCT",p:17000,f:"B",c:6.0,hp:114,acc:10.7},{n:"Hybrid 143",p:42000,y:2022,f:"H",c:5.1,hp:143,acc:10.1}]},
     {k:"Utrustning",o:[{n:"Acenta",d:"Backkamera, farthållare"},{n:"N-Connecta",p:19000,d:"Navigation, nyckelfritt"}]}]},
 {id:"ford-mondeo-kombi",b:"Ford",n:"Mondeo Kombi",ne:"Mondeo Estate",t:"Kombi",from:2015,to:2022,p:299900,col:"#4b5560",dep:.13,ins:6300,svc:4300,trunk:525,ncap:5,rel:3.5,war:3,
  pro:"Stor och bekväm kombi som är billig begagnad.",con:"Tillverkas inte längre, och hybridens bagage är mindre.",
  pe:"Large, comfortable estate that is cheap used.",ce:"No longer made, and the hybrid has a smaller boot.",
  g:[{k:"Motor",o:[{n:"2.0 Hybrid 187 automat",f:"H",c:5.0,hp:187,acc:9.2,trunk:403,y:2019},{n:"2.0 EcoBlue 190 automat",p:22000,to:2021,f:"D",c:5.4,hp:190,acc:8.7}]},
     {k:"Utrustning",o:[{n:"Titanium",d:"Navigation, adaptiv farthållare"},{n:"ST-Line",p:15000,d:"Sportpaket, 18-tumsfälg"}]}]},
 {id:"toyota-avensis-ts",b:"Toyota",n:"Avensis Touring Sports",ne:"Avensis Estate",t:"Kombi",from:2009,to:2018,p:224900,col:"#76808a",dep:.1,ins:5000,svc:3600,trunk:543,ncap:5,rel:4.5,war:3,
  pro:"Mycket pålitlig kombi som är billig begagnad.",con:"Tillverkas inte längre och har ingen hybrid.",
  pe:"Very reliable estate that is cheap used.",ce:"No longer made, with no hybrid.",
  g:[{k:"Motor",o:[{n:"1.8 147 manuell",f:"B",c:6.3,hp:147,acc:9.9},{n:"2.0 152 Multidrive S",p:30000,f:"B",c:6.5,hp:152,acc:10.4},{n:"1.6 D-4D 112",y:2016,f:"D",c:4.4,hp:112,acc:11.6}]},
     {k:"Utrustning",o:[{n:"Life",d:"Backkamera, farthållare"},{n:"Executive",p:60000,d:"Läder, navigation, xenon"}]}]},
 {id:"tesla-model-s",b:"Tesla",n:"Model S",t:"Sedan",from:2021,p:1379900,col:"#2b2d31",dep:.2,ins:16000,svc:3500,trunk:793,ncap:5,rel:2.5,war:4,
  pro:"Lång räckvidd, mycket snabb och stort bagage.",con:"Mycket dyr och snabb värdeminskning.",
  pe:"Long range, very fast and a big boot.",ce:"Very expensive, with fast depreciation.",
  g:[{k:"Motor",o:[{n:"Dual Motor AWD",f:"E",e:18.2,r:634,hp:670,acc:3.2,awd:1},{n:"Plaid",p:90000,f:"E",e:19.5,r:600,hp:1020,acc:2.1,awd:1}]},
     {k:"Utrustning",o:[{n:"Standard",d:"Autopilot, premiumljud, glastak"}]}]},
 {id:"suzuki-vitara",b:"Suzuki",n:"Vitara",t:"SUV",from:2019,p:284900,col:"#5f7d55",dep:.12,ins:4800,svc:3000,trunk:375,ncap:5,rel:4.5,war:3,
  pro:"Billig, pålitlig och finns med fyrhjulsdrift.",con:"Enkel interiör och litet bagage.",
  pe:"Cheap, reliable and available with all-wheel drive.",ce:"Basic interior and a small boot.",
  g:[{k:"Motor",o:[{n:"1.4T 129 mildhybrid manuell",f:"B",c:5.7,hp:129,acc:9.5},{n:"1.4T 129 mildhybrid automat",p:25000,f:"B",c:6.0,hp:129,acc:9.6},{n:"1.4T 129 mildhybrid 4x4",p:30000,f:"B",c:6.0,hp:129,acc:10.2,awd:1}]},
     {k:"Utrustning",o:[{n:"Select",d:"Backkamera, adaptiv farthållare"},{n:"Inclusive",p:25000,d:"Navigation, skinnklädsel, panoramatak"}]}]},
 /* ---- tillagda nov 2026: populära i Sverige och premium (nypriser: Skatteverkets nybilsprislista) ---- */
 {id:"byd-sealion7",b:"BYD",n:"Sealion 7",t:"SUV",from:2025,p:569900,col:"#5f6f7a",dep:.18,ins:8800,svc:2000,trunk:520,ncap:5,rel:3,war:6,
  pro:"Mycket bil och utrustning för pengarna, och sex års garanti.",con:"Ny modell, så det finns få begagnade och osäkert andrahandsvärde.",
  pe:"A lot of car and equipment for the money, and a six-year warranty.",ce:"New model, so few used ones and an uncertain resale value.",
  g:[{k:"Batteri och motor",o:[{n:"Comfort RWD 82,5 kWh",f:"E",e:18.7,hp:313,acc:6.7,r:482},{n:"Excellence AWD 91,3 kWh",p:70000,f:"E",e:19.5,hp:530,acc:4.5,r:502,awd:1}]}]},
 {id:"ford-explorer",b:"Ford",n:"Explorer",t:"SUV",from:2024,p:439000,col:"#2f5d7c",dep:.17,ins:7800,svc:2300,trunk:450,ncap:5,rel:3.5,war:5,
  pro:"Rymlig elbil på samma teknik som VW ID.4, med lågt pris och lång räckvidd.",con:"Infotainmentskärmen styr nästan allt och baksätet är kortare än i ID.4.",
  pe:"Roomy EV on the same technology as the VW ID.4, with a low price and long range.",ce:"The touchscreen controls almost everything, and the rear seat is shorter than in the ID.4.",
  g:[{k:"Batteri och motor",o:[{n:"Standard Range RWD 52 kWh",f:"E",e:15.6,hp:170,acc:8.0,r:384},{n:"Long Range RWD 79 kWh",p:56000,f:"E",e:14.9,hp:286,acc:6.4,r:602},{n:"Long Range AWD 79 kWh",p:100000,f:"E",e:16.8,hp:340,acc:5.3,r:566,awd:1}]},
     {k:"Utrustning",o:[{n:"Style",d:"Navigation, värmepump, backkamera"},{n:"Premium",p:40000,d:"Matrix-LED, B&O-ljud, massagestolar"}]}]},
 {id:"vw-id5",b:"Volkswagen",n:"ID.5",t:"SUV",from:2022,p:526500,col:"#4b5563",dep:.17,ins:8800,svc:1300,trunk:549,ncap:5,rel:3.5,war:3,
  pro:"ID.4 med sluttande tak: snyggare och lite längre räckvidd.",con:"Sämre takhöjd bak och dyrare än ID.4.",
  pe:"An ID.4 with a sloping roof: sleeker and slightly longer range.",ce:"Less rear headroom and dearer than the ID.4.",
  g:[{k:"Batteri och motor",o:[{n:"Pure 52 kWh",f:"E",e:16.3,hp:170,acc:8.4,r:364},{n:"Pro 77 kWh",p:53600,f:"E",e:16.7,hp:286,acc:6.7,r:553},{n:"GTX 4MOTION",p:162400,f:"E",e:18.1,hp:340,acc:5.4,r:495,awd:1}]},
     {k:"Utrustning",o:[{n:"Life",d:"Navigation, värmepump"},{n:"Style",p:40000,d:"Matrix-LED, panoramatak, 20-tumsfälg"}]}]},
 {id:"volvo-s90",b:"Volvo",n:"S90",t:"Sedan",from:2016,to:2024,p:490000,col:"#2b2f36",dep:.14,ins:7600,svc:4600,trunk:500,ncap:5,rel:3.5,war:3,
  pro:"Stor, tyst och bekväm sedan med lyxig interiör.",con:"Tillverkas inte längre för Sverige, och laddhybriden har dyra reparationer.",
  pe:"Large, quiet and comfortable saloon with a luxurious interior.",ce:"No longer made for Sweden, and the plug-in hybrid has expensive repairs.",
  g:[{k:"Motor",o:[{n:"D4 190",to:2020,p:39000,f:"D",c:4.9,hp:190,acc:8.2},{n:"T4 190",to:2020,f:"B",c:6.6,hp:190,acc:8.3},{n:"B4 197 mildhybrid",y:2021,f:"B",c:7.0,hp:197,acc:8.4},{n:"T8 AWD laddhybrid 455",p:229000,f:"P",c:1.4,e:17,hp:455,acc:4.8,awd:1,trunk:390}]},
     {k:"Utrustning",o:[{n:"Momentum / Core",d:"Navigation, LED-ljus"},{n:"Inscription / Plus",p:50000,d:"Skinnklädsel, Bowers & Wilkins tillval, 19-tumsfälg"}]}]},
 {id:"mercedes-cla",b:"Mercedes-Benz",n:"CLA",t:"Sedan",from:2019,to:2025,p:374900,col:"#7a8088",dep:.13,ins:7400,svc:4800,trunk:460,ncap:5,rel:3,war:3,
  pro:"Snygg och sportig coupésedan med premiumkänsla.",con:"Trångt baksäte och litet bagage för storleken.",
  pe:"Good-looking, sporty coupé saloon with a premium feel.",ce:"Cramped rear seat and a small boot for its size.",
  g:[{k:"Motor",o:[{n:"CLA 180 136",to:2023,p:-33000,f:"B",c:6.2,hp:136,acc:9.2},{n:"CLA 200 163",f:"B",c:6.3,hp:163,acc:8.2},{n:"CLA 250 e laddhybrid 218",p:63000,f:"P",c:1.2,e:15.6,hp:218,acc:6.8,trunk:395},{n:"AMG CLA 35 4MATIC 306",p:184000,f:"B",c:8.4,hp:306,acc:4.9,awd:1}]},
     {k:"Utrustning",o:[{n:"Progressive",d:"Navigation, MBUX, LED-ljus"},{n:"AMG Line",p:25000,d:"Sportstolar, AMG-paket, 18-tumsfälg"}]}]},
 {id:"peugeot-5008",b:"Peugeot",n:"5008",t:"SUV",from:2017,p:394900,col:"#3e4a59",dep:.15,ins:6800,svc:3600,trunk:780,ncap:4,rel:3,war:3,
  pro:"Sju säten och stort bagage till ett rimligt pris.",con:"Litet tredje radens säten och liten ratt som inte passar alla.",
  pe:"Seven seats and a big boot at a fair price.",ce:"Small third-row seats, and the small steering wheel does not suit everyone.",
  g:[{k:"Motor",o:[{n:"PureTech 130 automat",to:2023,p:-15000,f:"B",c:6.5,hp:130,acc:10.9},{n:"BlueHDi 130 automat",to:2023,f:"D",c:5.3,hp:130,acc:11.1},{n:"Hybrid 136",y:2024,f:"H",c:5.6,hp:136,acc:10.2},{n:"e-5008 73 kWh",y:2024,p:100000,f:"E",e:18.2,hp:210,acc:9.8,r:502}]},
     {k:"Utrustning",o:[{n:"Allure",d:"Navigation, backkamera"},{n:"GT",p:30000,d:"Matrix-LED, sportstolar, 19-tumsfälg"}]}]},
 {id:"mercedes-s",b:"Mercedes-Benz",n:"S-klass",t:"Sedan",from:2021,p:1319000,col:"#1f2329",dep:.17,ins:22000,svc:9000,trunk:550,ncap:5,rel:3,war:3,
  pro:"Bland de bekvämaste och tystaste bilarna som finns, med det senaste inom säkerhet.",con:"Tappar mycket i värde, och reparationerna är mycket dyra.",
  pe:"Among the most comfortable and quietest cars made, with the latest safety tech.",ce:"Loses a lot of value, and repairs are very expensive.",
  g:[{k:"Motor",o:[{n:"S 350 d 4MATIC",to:2023,p:-120000,f:"D",c:6.0,hp:286,acc:6.4,awd:1},{n:"S 450 d 4MATIC",f:"D",c:6.4,hp:367,acc:5.4,awd:1},{n:"S 580 e laddhybrid",y:2022,p:96000,f:"P",c:1.0,e:22,hp:510,acc:5.2,trunk:325},{n:"S 580 4MATIC",p:100000,f:"B",c:10.5,hp:503,acc:4.4,awd:1}]}]},
 {id:"bmw-7",b:"BMW",n:"7-serie / i7",t:"Sedan",from:2023,p:1321900,col:"#22303c",dep:.18,ins:22000,svc:8500,trunk:540,ncap:5,rel:3,war:3,
  pro:"Lyxig och tekniktät, med elmotor eller laddhybrid och mycket utrymme bak.",con:"Kontroversiell design och mycket snabb värdeminskning.",
  pe:"Luxurious and packed with tech, electric or plug-in, with lots of rear space.",ce:"Divisive design and very fast depreciation.",
  g:[{k:"Motor",o:[{n:"i7 eDrive50",f:"E",e:18.4,hp:455,acc:5.5,r:610},{n:"750e xDrive laddhybrid",p:74100,f:"P",c:1.0,e:23,hp:489,acc:4.8,awd:1,trunk:525},{n:"i7 xDrive60",p:330000,f:"E",e:19.6,hp:544,acc:4.7,r:625,awd:1},{n:"i7 M70 xDrive",p:510200,f:"E",e:23.8,hp:660,acc:3.7,r:560,awd:1}]}]},
 {id:"porsche-panamera",b:"Porsche",n:"Panamera",t:"Sedan",from:2017,p:1280000,col:"#3a3f45",dep:.15,ins:24000,svc:9500,trunk:494,ncap:0,rel:3.5,war:3,
  pro:"Sportbil med fyra riktiga säten och stort bagage.",con:"Mycket dyr att köpa, försäkra och reparera.",
  pe:"A sports car with four proper seats and a big boot.",ce:"Very expensive to buy, insure and repair.",
  g:[{k:"Motor",o:[{n:"Panamera 4",f:"B",c:10.2,hp:353,acc:5.1,awd:1},{n:"4 E-Hybrid laddhybrid",p:140000,f:"P",c:1.2,e:23,hp:470,acc:4.1,awd:1,trunk:421},{n:"4S",to:2023,p:290000,f:"B",c:10.5,hp:440,acc:4.4,awd:1},{n:"GTS",p:580000,f:"B",c:12.1,hp:500,acc:3.8,awd:1},{n:"Turbo S E-Hybrid",p:1230000,f:"P",c:2.0,e:25,hp:782,acc:2.9,awd:1,trunk:421}]}]},
 {id:"lr-range-rover",b:"Land Rover",n:"Range Rover",t:"SUV",from:2022,p:1735700,col:"#2e3a33",dep:.15,ins:30000,svc:11000,trunk:818,ncap:5,rel:2,war:3,
  pro:"Lyxigaste SUV:n i klassen, med lugn gång och mycket utrymme.",con:"Låg driftsäkerhet och mycket dyr att äga.",
  pe:"The most luxurious SUV in its class, with a calm ride and lots of space.",ce:"Poor reliability and very expensive to own.",
  g:[{k:"Motor",o:[{n:"D300 mild hybrid",f:"D",c:7.9,hp:300,acc:6.9,awd:1},{n:"D350 mild hybrid",p:111200,f:"D",c:8.0,hp:350,acc:6.1,awd:1},{n:"P460e laddhybrid",p:162200,f:"P",c:0.8,e:28,hp:460,acc:5.6,awd:1,trunk:541},{n:"P530 V8",p:620000,f:"B",c:12.8,hp:530,acc:4.6,awd:1}]},
     {k:"Utrustning",o:[{n:"HSE",d:"Luftfjädring, Meridian-ljud, skinn"},{n:"Autobiography",p:270000,d:"Massagestolar, 23-tumsfälg, Meridian Signature"}]}]},
 {id:"audi-q7",b:"Audi",n:"Q7",t:"SUV",from:2016,p:872300,col:"#4a4f55",dep:.15,ins:15000,svc:6500,trunk:865,ncap:5,rel:3,war:3,
  pro:"Rymlig SUV med sju säten, hög komfort och fin interiör.",con:"Hög förbrukning och dyra reparationer.",
  pe:"Roomy seven-seat SUV with high comfort and a fine interior.",ce:"High fuel use and expensive repairs.",
  g:[{k:"Motor",o:[{n:"45 TDI quattro 231",to:2023,p:-112000,f:"D",c:7.2,hp:231,acc:7.1,awd:1},{n:"50 TDI quattro 286",f:"D",c:7.6,hp:286,acc:6.3,awd:1},{n:"60 TFSI e quattro laddhybrid",y:2020,p:157000,f:"P",c:2.6,e:24,hp:462,acc:5.3,awd:1,trunk:650},{n:"SQ7 507",p:219900,f:"B",c:12.5,hp:507,acc:4.1,awd:1}]},
     {k:"Utrustning",o:[{n:"Proline",d:"Navigation, skinn, LED-ljus"},{n:"S line",p:50000,d:"Sportstolar, luftfjädring, 21-tumsfälg"}]}]},
 {id:"tesla-model-x",b:"Tesla",n:"Model X",t:"SUV",from:2016,p:1474900,col:"#e6e7e8",dep:.2,ins:20000,svc:3000,trunk:910,ncap:5,rel:2,war:4,
  pro:"Snabb elbil med sex eller sju säten och Teslas laddnät.",con:"Falcon Wing-dörrarna krånglar, och den tappar mycket i värde.",
  pe:"Fast EV with six or seven seats and Tesla's charging network.",ce:"The Falcon Wing doors can be troublesome, and it loses a lot of value.",
  g:[{k:"Batteri och motor",o:[{n:"Long Range",f:"E",e:20.5,hp:670,acc:3.9,r:576,awd:1},{n:"Plaid",y:2021,p:95000,f:"E",e:21.8,hp:1020,acc:2.6,r:543,awd:1}]}]},
 {id:"mercedes-g",b:"Mercedes-Benz",n:"G-klass",t:"SUV",from:2018,p:1520000,col:"#3b3d33",dep:.08,ins:25000,svc:9000,trunk:640,ncap:0,rel:3,war:3,
  pro:"Ikonisk terrängbil som håller värdet mycket bra.",con:"Hög förbrukning, stötig gång och mycket dyr.",
  pe:"Iconic off-roader that holds its value very well.",ce:"High fuel use, a choppy ride and very expensive.",
  g:[{k:"Motor",o:[{n:"G 400 d / G 450 d",f:"D",c:9.9,hp:367,acc:5.8,awd:1},{n:"G 500",p:100000,f:"B",c:12.6,hp:449,acc:5.4,awd:1},{n:"G 580 med EQ-teknik",y:2024,p:205000,f:"E",e:30,hp:587,acc:4.7,r:470,awd:1},{n:"AMG G 63",p:600000,f:"B",c:14.9,hp:585,acc:4.4,awd:1}]}]},
 {id:"audi-etron-gt",b:"Audi",n:"e-tron GT",t:"Sedan",from:2021,p:1258900,col:"#5b6168",dep:.2,ins:20000,svc:3500,trunk:405,ncap:5,rel:3.5,war:3,
  pro:"Vacker och mycket snabb elbil på samma teknik som Porsche Taycan.",con:"Tappar mycket i värde, och baksätet är trångt.",
  pe:"Beautiful, very fast EV on the same technology as the Porsche Taycan.",ce:"Loses a lot of value, and the rear seat is cramped.",
  g:[{k:"Batteri och motor",o:[{n:"e-tron GT quattro",f:"E",e:19.6,hp:530,acc:4.0,r:590,awd:1},{n:"S e-tron GT",y:2024,p:201100,f:"E",e:19.9,hp:680,acc:3.4,r:609,awd:1},{n:"RS e-tron GT",p:436300,f:"E",e:20.6,hp:646,acc:3.3,r:472,awd:1}]}]}
];
const DEF={years:5,maxPrice:450000,maxMonth:6500,mil:1250,type:"SUV",cond:"alla",minYear:2019,minGrade:"E"};

/* Marknadsdata från svenska annonser per årsmodell, okt 2026. I första hand medianpriset i Blocket-annonser (bl), som AutoUncle listar med källa.
   Har en årsmodell färre än 5 Blocket-annonser används andra svenska annonser på AutoUncle (aum) eller tidigare data: medianpris från BilKoll (bk)
   eller snittpris från AutoUncle (au), aug–okt 2026, och för modeller med få svenska annonser danska (dk) eller finska (fi) annonser omräknade till svensk prisnivå.
   k = marknadsvärde för en ny bil i förhållande till listpriset, dep = årlig värdeminskning anpassad till annonspriserna,
   mf = modellens miltal jämfört med snittet för samma ålder (viktad median, dras mot 1 när få annonser visar miltalet), obs = [årsmodell, pris, antal annonser (0 = färre än 10), medianmiltal,
   annonspris / nypris för samma version (median), 1 = Blocket-annonser],
   nk = vad nya bilar annonseras för i förhållande till listpriset för samma version (median av nads annonser),
   vr = varje motors egen kvot annonspris / nypris per årsmodell [kvot, antal annonser], där motorn har minst 3 annonser,
   lo = golvpris per årsmodell från annonserna vid vanligt miltal: motorns 20:e percentil, "*" = årsmodellens 10:e (minst 3 annonser vardera),
   rare = motorer som nästan saknas i annonserna för en begagnad årsmodell (under 5 procent av minst 15 annonser): de väljs inte automatiskt */
const MKT={
 "dacia-duster":{k:1.007,dep:0.0625,mf:0.68,src:"bl+aum",ads:26,nk:1.023,nads:8,obs:[[2026,299900,7,500,0.9561,0],[2025,287400,10,1500,0.9069,1],[2024,284900,9,1300,0.9165,0]],vr:{"2024":{"Hybrid 140":[0.8976,4]},"2025":{"TCe 130":[0.9373,3],"Hybrid 140":[0.8992,5],"TCe 130 4x4":[0.9373,3]}},lo:{"2024":{"*":263000,"Hybrid 140":265000},"2025":{"*":269000,"TCe 130":255000,"Hybrid 140":275000,"TCe 130 4x4":255000}}},
 "kia-sportage":{k:0.842,dep:0.09,mf:0.98,src:"bl",ads:265,nk:0.891,nads:16,obs:[[2026,474900,7,800,0.8205,1],[2025,409900,47,2800,0.7516,1],[2024,399000,42,4200,0.7066,1],[2023,342000,111,5800,0.6045,1],[2022,319900,58,6900,0.5951,1]],rare:{"2022":["1.6 T-GDI 150"],"2023":["1.6 T-GDI 150","Hybrid 230"],"2024":["1.6 T-GDI 150","Hybrid 230"],"2025":["1.6 T-GDI 150"]},vr:{"2022":{"Hybrid 230":[0.6449,12],"Laddhybrid 252 AWD":[0.583,26]},"2023":{"Laddhybrid 252 AWD":[0.6045,31]},"2024":{"1.6 T-GDI 150":[0.9245,3],"Laddhybrid 252 AWD":[0.6966,36]},"2025":{"Laddhybrid 252 AWD":[0.7516,25]}},lo:{"2022":{"*":294000,"Hybrid 230":270000,"Laddhybrid 252 AWD":313000},"2023":{"*":319000,"Laddhybrid 252 AWD":320000},"2024":{"*":350000,"1.6 T-GDI 150":359000,"Laddhybrid 252 AWD":380000},"2025":{"*":395000,"Laddhybrid 252 AWD":410000}}},
 "hyundai-tucson":{k:0.962,dep:0.105,mf:1.02,src:"bl+aum",ads:93,nk:1.039,nads:5,obs:[[2026,452400,8,700,0.9493,0],[2025,418000,15,1600,0.8118,1],[2024,329500,8,2100,0.8252,0],[2023,335000,9,4400,0.7475,1],[2022,279000,35,8000,0.5822,1],[2021,264700,18,9600,0.5641,1]],rare:{"2022":["1.6 T-GDI 160"],"2025":["Hybrid 239"]},vr:{"2021":{"Hybrid 239":[0.5422,3],"Laddhybrid 253 4WD":[0.5651,5]},"2022":{"Hybrid 239":[0.6112,3],"Laddhybrid 253 4WD":[0.5693,22]},"2023":{"Hybrid 239":[0.8023,4],"Laddhybrid 253 4WD":[0.7378,5]},"2025":{"1.6 T-GDI 160":[0.8172,4],"Laddhybrid 253 4WD":[0.8118,11]}},lo:{"2021":{"*":249000,"Hybrid 239":234000,"Laddhybrid 253 4WD":274000},"2022":{"*":255000,"Laddhybrid 253 4WD":280000},"2023":{"*":294000,"Hybrid 239":320000,"Laddhybrid 253 4WD":340000},"2024":{"*":300000},"2025":{"*":355000,"1.6 T-GDI 160":310000,"Laddhybrid 253 4WD":418000}}},
 "toyota-rav4":{k:1.026,dep:0.09,mf:1.02,src:"bl",ads:777,nk:1.027,nads:4,obs:[[2026,534800,14,1500,0.9931,1],[2025,489900,99,2700,0.9038,1],[2024,459000,75,4300,0.8497,1],[2023,409800,163,6000,0.7779,1],[2022,369900,125,9100,0.6799,1],[2021,349900,146,8900,0.6402,1],[2020,309900,72,11000,0.6097,1],[2019,312400,83,10600,0.6055,1]],vr:{"2019":{"Hybrid 218":[0.5657,8],"Hybrid 222 AWD-i":[0.6136,32]},"2020":{"Hybrid 218":[0.6147,3],"Hybrid 222 AWD-i":[0.5919,25]},"2021":{"Hybrid 222 AWD-i":[0.6315,21],"Laddhybrid 306 AWD-i":[0.6446,29]},"2022":{"Hybrid 222 AWD-i":[0.6913,33],"Laddhybrid 306 AWD-i":[0.675,20]},"2023":{"Hybrid 222 AWD-i":[0.7703,17],"Laddhybrid 306 AWD-i":[0.778,28]},"2024":{"Hybrid 222 AWD-i":[0.8308,22],"Laddhybrid 306 AWD-i":[0.8702,14]},"2025":{"Hybrid 222 AWD-i":[0.8928,26],"Laddhybrid 306 AWD-i":[0.9181,24]}},lo:{"2019":{"*":280000,"Hybrid 218":263000,"Hybrid 222 AWD-i":303000},"2020":{"*":300000,"Hybrid 218":269000,"Hybrid 222 AWD-i":310000},"2021":{"*":330000,"Hybrid 222 AWD-i":330000,"Laddhybrid 306 AWD-i":359000},"2022":{"*":354000,"Hybrid 222 AWD-i":360000,"Laddhybrid 306 AWD-i":375000},"2023":{"*":389000,"Hybrid 222 AWD-i":389000,"Laddhybrid 306 AWD-i":425000},"2024":{"*":410000,"Hybrid 222 AWD-i":410000,"Laddhybrid 306 AWD-i":495000},"2025":{"*":430000,"Hybrid 222 AWD-i":430000,"Laddhybrid 306 AWD-i":510000}}},
 "toyota-chr":{k:0.977,dep:0.0725,mf:0.67,src:"bl",ads:93,nk:0.976,nads:11,obs:[[2026,369200,10,600,0.9392,1],[2025,369900,36,1300,0.8797,1],[2024,352400,47,2500,0.8417,1]],vr:{"2024":{"Hybrid 140":[0.9216,9],"Hybrid 200":[0.8555,12],"Laddhybrid 223":[0.8081,25]},"2025":{"Hybrid 140":[0.924,13],"Hybrid 200":[0.9834,5],"Laddhybrid 223":[0.8589,21]}},lo:{"2024":{"*":330000,"Hybrid 140":323000,"Hybrid 200":359000,"Laddhybrid 223":330000},"2025":{"*":340000,"Hybrid 140":330000,"Hybrid 200":400000,"Laddhybrid 223":359000}}},
 "volvo-xc40":{k:0.902,dep:0.0825,mf:1.14,src:"bl+aum",ads:508,nk:1.008,nads:4,obs:[[2026,409900,115,2100,0.8666,0],[2025,369500,111,5300,0.8103,1],[2024,339900,28,5900,0.7389,1],[2023,349000,37,6100,0.7557,1],[2022,301500,56,9000,0.6012,1],[2021,294000,87,11400,0.5781,1],[2020,265000,74,11400,0.5962,1]],vr:{"2020":{"B3 163":[0.5786,9],"B4 197":[0.5971,8],"B4 AWD 197":[0.5971,8]},"2021":{"B4 197":[0.5781,7],"B4 AWD 197":[0.5781,7]},"2022":{"B3 163":[0.6665,4],"B4 197":[0.5907,12],"B4 AWD 197":[0.5907,12]},"2023":{"B3 163":[0.7757,4],"B4 197":[0.7506,5],"B4 AWD 197":[0.7506,5]},"2024":{"B3 163":[0.7186,5],"B4 197":[0.7389,11]},"2025":{"B3 163":[0.8105,21],"B4 197":[0.7708,6]}},lo:{"2020":{"*":240000,"B3 163":245000,"B4 197":274000,"B4 AWD 197":274000},"2021":{"*":250000,"B4 197":280000,"B4 AWD 197":280000},"2022":{"*":290000,"B3 163":290000,"B4 197":300000,"B4 AWD 197":300000},"2023":{"*":332000,"B4 197":333000,"B4 AWD 197":355000},"2024":{"*":339000,"B3 163":339000,"B4 197":340000},"2025":{"*":350000,"B3 163":355000,"B4 197":369000}}},
 "volvo-ex40":{k:0.889,dep:0.125,mf:1.14,src:"bl+aum",ads:86,nk:0.965,nads:7,obs:[[2026,519000,28,1300,0.8384,0],[2025,459000,45,4100,0.7321,1],[2024,424900,13,6100,0.7208,1]],rare:{"2024":["Single Motor 69 kWh","Twin Motor 408"],"2025":["Single Motor 69 kWh","Twin Motor 408"]},vr:{"2024":{"Single Motor Extended Range 82 kWh":[0.7208,13]},"2025":{"Single Motor Extended Range 82 kWh":[0.7321,33]}},lo:{"2024":{"*":416000,"Single Motor Extended Range 82 kWh":421000},"2025":{"*":425000,"Single Motor Extended Range 82 kWh":430000}}},
 "volvo-ex30":{k:0.908,dep:0.1,mf:0.95,src:"bl",ads:72,nk:0.991,nads:40,obs:[[2026,404900,10,1500,0.8237,1],[2025,399000,38,2900,0.7969,1],[2024,359500,24,4000,0.7383,1]],vr:{"2024":{"Single Motor 51 kWh":[0.7383,23],"Extended Range 69 kWh":[0.7383,23]},"2025":{"Single Motor 51 kWh":[0.7963,24],"Extended Range 69 kWh":[0.7963,24],"Twin Motor Performance":[0.7969,13]}},lo:{"2024":{"*":330000,"Single Motor 51 kWh":335000,"Extended Range 69 kWh":335000},"2025":{"*":385000,"Single Motor 51 kWh":385000,"Extended Range 69 kWh":385000,"Twin Motor Performance":430000}}},
 "volvo-xc60":{k:0.819,dep:0.0925,mf:1.42,src:"bl",ads:2000,nk:0.903,nads:33,obs:[[2026,609800,121,2000,0.8482,1],[2025,514900,483,4400,0.7171,1],[2024,452400,389,9100,0.6381,1],[2023,409000,273,9000,0.605,1],[2022,399000,150,10100,0.596,1],[2021,339000,243,12500,0.5127,1],[2020,319000,150,14000,0.4828,1],[2019,264900,123,17300,0.4251,1],[2018,282000,68,16900,0.4493,1]],rare:{"2018":["T8 AWD laddhybrid 455"],"2019":["T8 AWD laddhybrid 455"],"2020":["T8 AWD laddhybrid 455"],"2021":["T8 AWD laddhybrid 455"]},vr:{"2018":{"B4 197":[0.3629,6],"B5 AWD 250":[0.4564,11]},"2019":{"B4 197":[0.406,23],"B5 AWD 250":[0.5108,8]},"2020":{"B4 197":[0.4943,11],"B5 AWD 250":[0.4729,7],"T6 AWD laddhybrid 350":[0.5116,3]},"2021":{"B4 197":[0.5544,11],"B5 AWD 250":[0.5596,3],"T6 AWD laddhybrid 350":[0.4706,24]},"2022":{"B4 197":[0.6245,11],"B5 AWD 250":[0.6208,16],"T6 AWD laddhybrid 350":[0.5613,16],"T8 AWD laddhybrid 455":[0.5743,3]},"2023":{"B5 AWD 250":[0.715,5],"T6 AWD laddhybrid 350":[0.5875,32],"T8 AWD laddhybrid 455":[0.6573,5]},"2024":{"B5 AWD 250":[0.7004,6],"T6 AWD laddhybrid 350":[0.6349,44],"T8 AWD laddhybrid 455":[0.7518,3]},"2025":{"T6 AWD laddhybrid 350":[0.7117,41],"T8 AWD laddhybrid 455":[0.9087,4]}},lo:{"2018":{"*":230000,"B4 197":230000,"B5 AWD 250":270000},"2019":{"*":235000,"B4 197":235000,"B5 AWD 250":290000},"2020":{"*":280000,"B4 197":274000,"B5 AWD 250":300000,"T6 AWD laddhybrid 350":299000},"2021":{"*":310000,"B4 197":309000,"B5 AWD 250":315000,"T6 AWD laddhybrid 350":330000},"2022":{"*":359000,"B4 197":365000,"B5 AWD 250":359000,"T6 AWD laddhybrid 350":390000,"T8 AWD laddhybrid 455":424000},"2023":{"*":380000,"B5 AWD 250":390000,"T6 AWD laddhybrid 350":399000,"T8 AWD laddhybrid 455":460000},"2024":{"*":420000,"T6 AWD laddhybrid 350":449000,"T8 AWD laddhybrid 455":580000},"2025":{"*":459000,"T6 AWD laddhybrid 350":470000,"T8 AWD laddhybrid 455":615000}}},
 "volvo-xc90":{k:0.846,dep:0.0925,mf:1.32,src:"bl",ads:545,nk:0.966,nads:13,obs:[[2026,794400,156,2100,0.7992,1],[2025,759000,49,4000,0.7636,1],[2024,659700,70,6200,0.6818,1],[2023,614900,64,8300,0.6357,1],[2022,559200,51,9100,0.5895,1],[2021,482700,48,12500,0.5616,1],[2020,449900,43,13400,0.4676,1],[2019,399000,23,15500,0.4632,1],[2018,394900,8,13600,0.4157,1],[2017,359900,15,16200,0.4389,1],[2016,338800,18,17100,0.3567,1]],rare:{"2017":["T8 AWD laddhybrid 455"],"2018":["T8 AWD laddhybrid 455"],"2019":["T8 AWD laddhybrid 455"],"2020":["T8 AWD laddhybrid 455"]},vr:{"2016":{"B5 AWD 250":[0.3962,13]},"2017":{"B5 AWD 250":[0.4389,3]},"2018":{"B5 AWD 250":[0.4633,20]},"2019":{"B5 AWD 250":[0.4266,8]},"2020":{"B5 AWD 250":[0.4676,12]},"2021":{"B5 AWD 250":[0.5616,12]},"2022":{"B5 AWD 250":[0.6571,10],"T8 AWD laddhybrid 455":[0.5694,12]},"2023":{"B5 AWD 250":[0.7573,8],"T8 AWD laddhybrid 455":[0.6355,40]},"2024":{"B5 AWD 250":[0.7507,6],"T8 AWD laddhybrid 455":[0.6772,33]},"2025":{"T8 AWD laddhybrid 455":[0.7636,23]}},lo:{"2016":{"*":275000,"B5 AWD 250":280000},"2017":{"*":290000,"B5 AWD 250":310000},"2018":{"*":320000,"B5 AWD 250":330000},"2019":{"*":349000,"B5 AWD 250":360000},"2020":{"*":419000,"B5 AWD 250":430000},"2021":{"*":449000,"B5 AWD 250":460000},"2022":{"*":480000,"B5 AWD 250":510000,"T8 AWD laddhybrid 455":578000},"2023":{"*":580000,"B5 AWD 250":626000,"T8 AWD laddhybrid 455":590000},"2024":{"*":639000,"B5 AWD 250":639000,"T8 AWD laddhybrid 455":660000},"2025":{"*":740000,"T8 AWD laddhybrid 455":759000}}},
 "tesla-model-y":{k:0.937,dep:0.125,mf:1.43,src:"bl+aum",ads:264,obs:[[2026,669800,4,1200,1.031,0],[2025,512300,14,4600,0.8562,1],[2024,449000,53,5800,0.6771,1],[2023,379800,139,8700,0.5994,1],[2022,380900,42,8500,0.5647,1],[2021,327300,12,13700,0.5038,1]],rare:{"2021":["Performance"],"2022":["RWD"]},vr:{"2021":{"Long Range AWD":[0.5038,12]},"2022":{"Long Range AWD":[0.5693,31],"Performance":[0.5543,11]},"2023":{"RWD":[0.713,10],"Long Range AWD":[0.5847,28],"Performance":[0.5939,12]},"2024":{"RWD":[0.78,5],"Long Range AWD":[0.6818,23],"Performance":[0.6378,13]},"2025":{"Long Range AWD":[0.8693,10]}},lo:{"2021":{"*":295000,"Long Range AWD":309000},"2022":{"*":342000,"Long Range AWD":359000,"Performance":370000},"2023":{"*":349000,"RWD":330000,"Long Range AWD":370000,"Performance":385000},"2024":{"*":419000,"RWD":380000,"Long Range AWD":439000,"Performance":449000},"2025":{"*":490000,"Long Range AWD":500000}}},
 "vw-id4":{k:0.928,dep:0.115,mf:1.22,src:"bl+aum",ads:298,nk:0.987,nads:19,obs:[[2026,539900,6,800,0.8929,0],[2025,479900,16,3500,0.8408,1],[2024,409900,36,6700,0.6923,1],[2023,354900,177,7300,0.6064,1],[2022,334800,43,9000,0.5559,1],[2021,269400,20,10500,0.615,1]],rare:{"2022":["Pure 52 kWh"],"2023":["Pure 52 kWh"],"2024":["Pure 52 kWh"],"2025":["Pure 52 kWh"]},vr:{"2021":{"Pro 77 kWh":[0.6576,3]},"2022":{"Pro 77 kWh":[0.5993,19],"GTX 4MOTION":[0.5208,15]},"2023":{"Pro 77 kWh":[0.644,25],"GTX 4MOTION":[0.5435,12]},"2024":{"Pro 77 kWh":[0.7506,19],"GTX 4MOTION":[0.5889,13]},"2025":{"Pro 77 kWh":[0.8587,11],"GTX 4MOTION":[0.7849,4]}},lo:{"2021":{"*":260000,"Pro 77 kWh":275000},"2022":{"*":305000,"Pro 77 kWh":318000,"GTX 4MOTION":340000},"2023":{"*":325000,"Pro 77 kWh":349000,"GTX 4MOTION":358000},"2024":{"*":390000,"Pro 77 kWh":420000,"GTX 4MOTION":390000},"2025":{"*":449000,"Pro 77 kWh":469000,"GTX 4MOTION":515000}}},
 "skoda-kodiaq":{k:1.021,dep:0.1275,mf:1.03,src:"bl",ads:129,nk:0.982,nads:26,obs:[[2026,489900,48,1400,1.0575,1],[2025,429400,52,3000,0.8305,1],[2024,419900,29,4600,0.7712,1]],vr:{"2024":{"1.5 eTSI 150":[0.8354,5],"Laddhybrid 1.5 iV 204":[0.7436,12],"2.0 TDI 193 4x4":[0.7768,15]},"2025":{"1.5 eTSI 150":[0.9713,6],"Laddhybrid 1.5 iV 204":[0.7712,17],"2.0 TDI 193 4x4":[0.8878,13]}},lo:{"2024":{"*":395000,"1.5 eTSI 150":350000,"Laddhybrid 1.5 iV 204":405000,"2.0 TDI 193 4x4":400000},"2025":{"*":419000,"1.5 eTSI 150":420000,"Laddhybrid 1.5 iV 204":419000,"2.0 TDI 193 4x4":420000}}},
 "skoda-enyaq":{k:0.857,dep:0.105,mf:1.23,src:"bl+aum",ads:165,nk:0.98,nads:3,obs:[[2026,587400,8,1400,0.8318,0],[2025,484500,19,4200,0.7538,1],[2024,482400,18,5800,0.6907,1],[2023,389900,81,7500,0.6049,1],[2022,368000,28,8600,0.5663,1],[2021,294800,11,10900,0.4697,1]],rare:{"2021":["60 (62 kWh)","80x AWD"],"2022":["60 (62 kWh)"],"2023":["60 (62 kWh)"]},vr:{"2021":{"80 (82 kWh)":[0.4697,11]},"2022":{"80 (82 kWh)":[0.5565,15],"80x AWD":[0.5729,8],"RS AWD 299":[0.5905,5]},"2023":{"80 (82 kWh)":[0.5869,13],"80x AWD":[0.6355,40],"RS AWD 299":[0.612,6]},"2024":{"85 (82 kWh)":[0.7782,6],"85x AWD":[0.7782,6],"RS AWD 340":[0.6723,12]},"2025":{"85 (82 kWh)":[0.7551,14],"85x AWD":[0.7551,14],"RS AWD 340":[0.7433,5]}},lo:{"2021":{"*":279000,"80 (82 kWh)":290000},"2022":{"*":330000,"80 (82 kWh)":330000,"80x AWD":370000,"RS AWD 299":360000},"2023":{"*":375000,"80 (82 kWh)":370000,"80x AWD":390000,"RS AWD 299":390000},"2024":{"*":445000,"85 (82 kWh)":445000,"85x AWD":445000,"RS AWD 340":479000},"2025":{"*":455000,"85 (82 kWh)":455000,"85x AWD":455000,"RS AWD 340":519000}}},
 "skoda-elroq":{k:1.011,dep:0.17,mf:1,src:"bl",ads:50,nk:0.938,nads:12,obs:[[2025,389900,50,2300,0.796,1]],rare:{"2025":["50 (55 kWh)","85 (82 kWh)"]},vr:{"2025":{"60 (63 kWh)":[0.796,47]}},lo:{"2025":{"*":385000,"60 (63 kWh)":390000}}},
 "kia-ev3":{k:0.961,dep:0.0975,mf:1,src:"bl+aum",ads:33,nk:0.967,nads:6,obs:[[2026,489000,11,800,0.8879,0],[2025,444100,22,2100,0.8675,1]],vr:{"2025":{"Standard Range 58 kWh":[0.8675,13],"Long Range 81 kWh":[0.8675,13]}},lo:{"2025":{"*":439000,"Standard Range 58 kWh":440000,"Long Range 81 kWh":440000}}},
 "nissan-qashqai":{k:0.951,dep:0.105,mf:0.76,src:"bl+aum",ads:130,nk:0.842,nads:21,obs:[[2026,319900,43,1000,0.8508,0],[2025,329900,11,2500,0.8608,1],[2024,294000,24,3100,0.7533,1],[2023,269400,19,4000,0.7207,1],[2022,248800,16,6800,0.6583,1],[2021,189900,17,9800,0.5071,1]],rare:{"2022":["1.3 mild hybrid 140 manuell"],"2024":["1.3 mild hybrid 140 manuell"],"2025":["1.3 mild hybrid 140 manuell"]},vr:{"2021":{"1.3 mild hybrid 158 automat":[0.5098,16]},"2022":{"1.3 mild hybrid 158 automat":[0.6474,15],"e-Power 190":[0.6967,4]},"2023":{"1.3 mild hybrid 140 manuell":[0.6519,3],"1.3 mild hybrid 158 automat":[0.728,14],"e-Power 190":[0.7171,3]},"2024":{"1.3 mild hybrid 158 automat":[0.754,20],"e-Power 190":[0.748,4]},"2025":{"1.3 mild hybrid 158 automat":[0.8756,10],"e-Power 190":[0.8415,4]}},lo:{"2021":{"*":189000,"1.3 mild hybrid 158 automat":190000},"2022":{"*":238000,"1.3 mild hybrid 158 automat":248000,"e-Power 190":250000},"2023":{"*":243000,"1.3 mild hybrid 158 automat":254000,"e-Power 190":280000},"2024":{"*":260000,"1.3 mild hybrid 158 automat":260000,"e-Power 190":305000},"2025":{"*":285000,"1.3 mild hybrid 158 automat":305000}}},
 "bmw-x1":{k:0.834,dep:0.085,mf:0.95,src:"bl",ads:126,nk:0.958,nads:14,obs:[[2026,498600,34,1200,0.7634,1],[2025,496400,28,1400,0.7619,1],[2024,439000,29,5200,0.6823,1],[2023,408500,35,5500,0.6519,1]],rare:{"2024":["iX1 eDrive20"],"2025":["iX1 eDrive20"]},vr:{"2023":{"sDrive18i 136":[0.7296,4],"xDrive25e laddhybrid 245":[0.6123,14],"iX1 xDrive30":[0.6243,17]},"2024":{"sDrive18i 136":[0.8906,11],"xDrive25e laddhybrid 245":[0.6811,15],"iX1 xDrive30":[0.6823,12]},"2025":{"sDrive18i 136":[0.8136,3],"xDrive25e laddhybrid 245":[0.7363,14],"iX1 xDrive30":[0.7645,10]}},lo:{"2023":{"*":370000,"sDrive18i 136":349000,"xDrive25e laddhybrid 245":430000,"iX1 xDrive30":408000},"2024":{"*":400000,"sDrive18i 136":398000,"xDrive25e laddhybrid 245":439000,"iX1 xDrive30":453000},"2025":{"*":449000,"sDrive18i 136":407000,"xDrive25e laddhybrid 245":479000,"iX1 xDrive30":495000}}},
 "hyundai-kona":{k:0.982,dep:0.1175,mf:0.55,src:"bl+aum+bk",ads:25,obs:[[2026,349900,3,800,0.8521,0],[2025,369000,5,1200,0.8986,0],[2024,319500,9,1200,0.7425,1],[2023,245900,8,4400,0.6585,1]],vr:{"2023":{"1.0 T-GDI 120":[0.6069,3],"Hybrid 141":[0.6797,3],"Electric 65 kWh":[0.6859,4]},"2024":{"Electric 65 kWh":[0.7447,4]},"2025":{"Electric 65 kWh":[0.8895,4]}},lo:{"2023":{"*":200000,"Electric 65 kWh":333000},"2024":{"*":270000,"Electric 65 kWh":340000},"2025":{"*":375000,"Electric 65 kWh":375000}}},
 "byd-atto3":{k:0.729,dep:0.08,mf:0.7,src:"bk",ads:44,obs:[[2023,259900,8,4900,0.536,0],[2022,259900,36,4600,0.536,0]],vr:{"2022":{"60 kWh":[0.5454,3]}},lo:{"2022":{"*":250000,"60 kWh":250000}}},
 "audi-q4":{k:0.857,dep:0.0975,mf:1.03,src:"bl+aum+bk+dk",ads:79,nk:1.018,nads:54,obs:[[2026,569400,4,700,0.8071,0],[2025,529000,4,2800,0.7498,0],[2024,436800,16,4900,0.6637,1],[2023,399900,43,6100,0.6229,1],[2022,369000,7,9300,0.5687,1],[2021,404300,5,9100,0.5731,0]],rare:{"2023":["55 e-tron quattro 340"]},vr:{"2022":{"45 e-tron 286":[0.5687,6]},"2023":{"45 e-tron 286":[0.6229,25]},"2024":{"45 e-tron 286":[0.6661,12],"55 e-tron quattro 340":[0.6637,3]}},lo:{"2021":{"*":289000},"2022":{"*":295000,"45 e-tron 286":359000},"2023":{"*":359000,"45 e-tron 286":399000},"2024":{"*":400000,"45 e-tron 286":410000,"55 e-tron quattro 340":449000}}},
 "hyundai-ioniq5":{k:0.925,dep:0.1375,mf:0.93,src:"bl+aum+bk",ads:49,nk:0.924,nads:29,obs:[[2026,568400,5,1000,0.8549,0],[2025,582200,10,400,0.869,0],[2024,414800,19,3900,0.6192,0],[2023,364900,6,7400,0.6078,1],[2022,309400,6,11100,0.484,1],[2021,299800,3,10500,0.4759,0]],rare:{"2023":["Standard Range 63 kWh"]},vr:{"2021":{"Long Range 84 kWh":[0.4759,3]},"2022":{"Long Range 84 kWh":[0.484,4],"Long Range AWD 84 kWh":[0.4577,4]},"2023":{"Long Range 84 kWh":[0.6078,4],"Long Range AWD 84 kWh":[0.6463,7]},"2024":{"Long Range 84 kWh":[0.6253,6],"Long Range AWD 84 kWh":[0.6451,3]},"2025":{"Long Range AWD 84 kWh":[0.8992,3]}},lo:{"2021":{"*":275000},"2022":{"*":310000,"Long Range 84 kWh":310000},"2023":{"*":354000,"Long Range 84 kWh":354000,"Long Range AWD 84 kWh":379000},"2024":{"*":409000,"Long Range AWD 84 kWh":420000},"2025":{"*":575000,"Long Range AWD 84 kWh":575000}}},
 "kia-ev6":{k:0.897,dep:0.115,mf:1.04,src:"bl+aum",ads:156,nk:0.914,nads:3,obs:[[2026,589900,22,700,0.8292,0],[2025,529900,15,1600,0.7878,1],[2024,529000,18,2900,0.7436,1],[2023,387400,59,6600,0.583,1],[2022,349000,35,8200,0.542,1],[2021,349900,7,7900,0.5499,0]],rare:{"2022":["GT AWD 585"],"2023":["GT AWD 585"],"2025":["RWD 84 kWh","GT AWD 585"]},vr:{"2021":{"RWD 84 kWh":[0.542,6]},"2022":{"RWD 84 kWh":[0.5341,17],"AWD 84 kWh":[0.5602,16]},"2023":{"RWD 84 kWh":[0.5899,18],"AWD 84 kWh":[0.5762,25]},"2024":{"AWD 84 kWh":[0.7589,15],"GT AWD 585":[0.6023,3]},"2025":{"AWD 84 kWh":[0.7878,13]}},lo:{"2021":{"*":323000,"RWD 84 kWh":323000},"2022":{"*":330000,"RWD 84 kWh":330000,"AWD 84 kWh":374000},"2023":{"*":369000,"RWD 84 kWh":369000,"AWD 84 kWh":390000},"2024":{"*":449000,"AWD 84 kWh":450000},"2025":{"*":519000,"AWD 84 kWh":525000}}},
 "vw-tiguan":{k:1.072,dep:0.1425,mf:1,src:"bl",ads:108,nk:1.05,nads:19,obs:[[2026,494700,16,1800,0.9613,1],[2025,449900,46,2500,0.8798,1],[2024,389900,46,4400,0.7871,1]],vr:{"2024":{"1.5 eTSI 150 DSG":[0.7309,13],"eHybrid 204":[0.659,14],"2.0 TDI 193 4MOTION":[0.8751,17]},"2025":{"1.5 eTSI 150 DSG":[0.9146,13],"eHybrid 204":[0.8076,11],"2.0 TDI 193 4MOTION":[0.9512,14]}},lo:{"2024":{"*":345000,"1.5 eTSI 150 DSG":315000,"eHybrid 204":390000,"2.0 TDI 193 4MOTION":390000},"2025":{"*":360000,"1.5 eTSI 150 DSG":355000,"eHybrid 204":454000,"2.0 TDI 193 4MOTION":480000}}},
 "vw-t-roc":{k:0.872,dep:0.11,mf:0.73,src:"bl",ads:268,nk:0.904,nads:3,obs:[[2026,317400,10,1000,0.7882,1],[2025,309900,27,2300,0.7692,1],[2024,279900,43,3600,0.679,1],[2023,221400,140,4200,0.5948,1],[2022,219900,48,5800,0.5678,1]],rare:{"2022":["2.0 TSI 190 4MOTION"],"2023":["2.0 TSI 190 4MOTION"],"2024":["1.0 TSI 115 manuell","2.0 TSI 190 4MOTION"]},vr:{"2022":{"1.0 TSI 115 manuell":[0.5491,18],"1.5 TSI 150 DSG":[0.582,24]},"2023":{"1.0 TSI 115 manuell":[0.5813,38],"1.5 TSI 150 DSG":[0.6283,33]},"2024":{"1.5 TSI 150 DSG":[0.679,41]},"2025":{"1.5 TSI 150 DSG":[0.7639,25]}},lo:{"2022":{"*":190000,"1.0 TSI 115 manuell":190000,"1.5 TSI 150 DSG":235000},"2023":{"*":210000,"1.0 TSI 115 manuell":210000,"1.5 TSI 150 DSG":250000},"2024":{"*":270000,"1.5 TSI 150 DSG":275000},"2025":{"*":294000,"1.5 TSI 150 DSG":300000}}},
 "toyota-yaris-cross":{k:1.024,dep:0.0625,mf:0.88,src:"bl",ads:110,nk:1.026,nads:21,obs:[[2026,299900,21,1100,0.9693,1],[2025,304400,22,1900,0.9534,1],[2024,294400,14,4400,0.8888,1],[2023,259900,33,5000,0.8403,1],[2022,254900,15,5300,0.8228,1],[2021,239000,5,7200,0.7271,1]],vr:{"2021":{"Hybrid 116":[0.7271,5],"Hybrid 116 AWD-i":[0.7271,5]},"2022":{"Hybrid 116":[0.8228,15],"Hybrid 116 AWD-i":[0.8228,15]},"2023":{"Hybrid 116":[0.8403,33],"Hybrid 116 AWD-i":[0.8403,33]},"2024":{"Hybrid 116":[0.7918,8],"Hybrid 130":[1.0436,6],"Hybrid 116 AWD-i":[0.7918,8]},"2025":{"Hybrid 116":[0.9534,16],"Hybrid 130":[0.9763,6],"Hybrid 116 AWD-i":[0.9534,16]}},lo:{"2021":{"*":225000,"Hybrid 116":225000,"Hybrid 116 AWD-i":225000},"2022":{"*":235000,"Hybrid 116":249000,"Hybrid 116 AWD-i":249000},"2023":{"*":250000,"Hybrid 116":260000,"Hybrid 116 AWD-i":260000},"2024":{"*":273000,"Hybrid 116":274000,"Hybrid 130":322000,"Hybrid 116 AWD-i":274000},"2025":{"*":279000,"Hybrid 116":280000,"Hybrid 130":329000,"Hybrid 116 AWD-i":280000}}},
 "toyota-corolla-cross":{k:1.023,dep:0.0725,mf:0.93,src:"bl",ads:125,nk:1.01,nads:4,obs:[[2026,369900,15,1000,0.9945,1],[2025,384900,38,1300,0.9737,1],[2024,359400,25,4100,0.845,1],[2023,339900,47,5400,0.7981,1]],vr:{"2023":{"Hybrid 140":[0.8525,4],"Hybrid 197":[0.7981,39],"Hybrid 197 AWD-i":[0.7981,39]},"2024":{"Hybrid 140":[0.8974,5],"Hybrid 197":[0.845,18],"Hybrid 197 AWD-i":[0.845,18]},"2025":{"Hybrid 140":[0.9744,20],"Hybrid 197":[0.9507,17],"Hybrid 197 AWD-i":[0.9507,17]}},lo:{"2023":{"*":330000,"Hybrid 140":315000,"Hybrid 197":339000,"Hybrid 197 AWD-i":339000},"2024":{"*":346000,"Hybrid 140":349000,"Hybrid 197":360000,"Hybrid 197 AWD-i":360000},"2025":{"*":369000,"Hybrid 140":369000,"Hybrid 197":400000,"Hybrid 197 AWD-i":400000}}},
 "toyota-bz4x":{k:1.03,dep:0.1225,mf:0.99,src:"bl+aum+bk",ads:58,nk:0.994,nads:4,obs:[[2026,549000,17,800,1.0311,0],[2025,469900,15,1100,0.8554,1],[2024,424000,6,1800,0.8167,1],[2023,332400,14,5800,0.6333,1],[2022,359400,6,5400,0.675,0]],vr:{"2023":{"FWD 71 kWh":[0.6333,8],"AWD 71 kWh":[0.6142,6]},"2024":{"AWD 71 kWh":[0.8203,5]},"2025":{"AWD 71 kWh":[0.8716,13]}},lo:{"2022":{"*":319000},"2023":{"*":326000,"FWD 71 kWh":330000,"AWD 71 kWh":324000},"2024":{"*":379000,"AWD 71 kWh":400000},"2025":{"*":460000,"AWD 71 kWh":465000}}},
 "ford-kuga":{k:1.009,dep:0.12,mf:0.86,src:"bl+bk",ads:166,nk:1.031,nads:20,obs:[[2026,489900,5,800,0.9998,1],[2025,419900,16,1700,0.909,0],[2024,359000,15,3500,0.8309,1],[2023,254900,29,5000,0.5875,1],[2022,239900,56,7000,0.5559,1],[2021,239900,29,7200,0.5463,1],[2020,214400,16,9600,0.6321,1]],vr:{"2020":{"1.5 EcoBoost 186":[0.6321,5]},"2021":{"1.5 EcoBoost 186":[0.6659,6]},"2022":{"1.5 EcoBoost 186":[0.6546,7]},"2023":{"1.5 EcoBoost 186":[0.7923,4]},"2024":{"1.5 EcoBoost 186":[0.8179,5],"Hybrid 183 AWD":[1.0308,4],"Laddhybrid 243":[0.8362,8]},"2025":{"Laddhybrid 243":[0.8657,7]}},lo:{"2020":{"*":199000,"1.5 EcoBoost 186":196000},"2021":{"*":220000,"1.5 EcoBoost 186":200000},"2022":{"*":225000,"1.5 EcoBoost 186":235000},"2023":{"*":240000,"1.5 EcoBoost 186":275000},"2024":{"*":280000,"1.5 EcoBoost 186":309000,"Laddhybrid 243":340000},"2025":{"*":369000,"Laddhybrid 243":400000}}},
 "ford-puma":{k:1.005,dep:0.11,mf:0.8,src:"bl+bk",ads:98,nk:1.022,nads:18,obs:[[2026,338900,9,500,0.8826,1],[2025,337400,21,600,0.9808,0],[2024,209900,25,4500,0.702,1],[2023,212000,14,4400,0.7022,1],[2022,189900,11,3400,0.6307,1],[2021,174500,6,9900,0.5705,1],[2020,179400,12,7700,0.558,1]],vr:{"2020":{"1.0 EcoBoost mild hybrid 125":[0.5613,10],"1.0 EcoBoost mild hybrid 155 automat":[0.5535,4]},"2021":{"1.0 EcoBoost mild hybrid 125":[0.5705,6]},"2022":{"1.0 EcoBoost mild hybrid 125":[0.6307,11]},"2023":{"1.0 EcoBoost mild hybrid 125":[0.7022,14]},"2024":{"1.0 EcoBoost mild hybrid 125":[0.702,25]},"2025":{"Gen-E 168":[0.8591,5]}},lo:{"2020":{"*":150000,"1.0 EcoBoost mild hybrid 125":160000,"1.0 EcoBoost mild hybrid 155 automat":170000},"2021":{"*":158000,"1.0 EcoBoost mild hybrid 125":176000},"2022":{"*":180000,"1.0 EcoBoost mild hybrid 125":180000},"2023":{"*":194000,"1.0 EcoBoost mild hybrid 125":200000},"2024":{"*":199000,"1.0 EcoBoost mild hybrid 125":205000},"2025":{"*":280000,"Gen-E 168":330000}}},
 "ford-mach-e":{k:0.976,dep:0.1275,mf:0.81,src:"bl+aum",ads:64,nk:1.007,nads:3,obs:[[2023,402400,8,4500,0.6259,0],[2022,342400,30,5700,0.5769,1],[2021,309900,26,7200,0.509,1]],rare:{"2022":["GT AWD 487"]},vr:{"2021":{"RWD 73 kWh":[0.5177,8],"RWD Extended Range 91 kWh":[0.497,4],"AWD Extended Range 91 kWh":[0.4474,3]},"2022":{"RWD 73 kWh":[0.5771,20],"RWD Extended Range 91 kWh":[0.5772,6],"AWD Extended Range 91 kWh":[0.5082,3]},"2023":{"RWD 73 kWh":[0.6227,4],"RWD Extended Range 91 kWh":[0.6728,3]}},lo:{"2021":{"*":300000,"RWD 73 kWh":305000,"RWD Extended Range 91 kWh":320000,"AWD Extended Range 91 kWh":300000},"2022":{"*":320000,"RWD 73 kWh":325000,"RWD Extended Range 91 kWh":343000},"2023":{"*":350000,"RWD 73 kWh":365000,"RWD Extended Range 91 kWh":350000}}},
 "mercedes-glc":{k:1.059,dep:0.1075,mf:1.28,src:"bl",ads:150,nk:1.05,nads:11,obs:[[2026,714400,29,1700,0.9828,1],[2025,689000,15,1600,0.9587,1],[2024,599000,52,5500,0.8223,1],[2023,529000,54,7900,0.746,1]],rare:{"2024":["GLC 300 4MATIC"],"2025":["GLC 300 4MATIC"]},vr:{"2023":{"GLC 220 d 4MATIC":[0.7843,6],"GLC 300 4MATIC":[0.8363,11],"GLC 300 e 4MATIC laddhybrid":[0.7323,39]},"2024":{"GLC 220 d 4MATIC":[0.9044,33],"GLC 300 4MATIC":[0.923,3],"GLC 300 e 4MATIC laddhybrid":[0.8223,25]},"2025":{"GLC 220 d 4MATIC":[0.9946,4],"GLC 300 e 4MATIC laddhybrid":[0.9389,6]}},lo:{"2023":{"*":479000,"GLC 220 d 4MATIC":499000,"GLC 300 4MATIC":509000,"GLC 300 e 4MATIC laddhybrid":480000},"2024":{"*":569000,"GLC 220 d 4MATIC":575000,"GLC 300 4MATIC":520000,"GLC 300 e 4MATIC laddhybrid":579000},"2025":{"*":650000,"GLC 220 d 4MATIC":659000,"GLC 300 e 4MATIC laddhybrid":650000}}},
 "mercedes-eqa":{k:0.928,dep:0.1075,mf:0.86,src:"bl+aum+bk",ads:34,nk:1.039,nads:4,obs:[[2025,444400,6,2900,0.7986,0],[2024,389000,7,3400,0.7118,0],[2023,345000,9,5900,0.6522,1],[2022,329900,7,5800,0.5854,1],[2021,319900,5,8300,0.5614,0]],rare:{"2023":["EQA 350 4MATIC"]},vr:{"2023":{"EQA 250+":[0.6522,7],"EQA 300 4MATIC":[0.6634,4]},"2024":{"EQA 250+":[0.7118,3],"EQA 300 4MATIC":[0.709,4]},"2022":{"EQA 250+":[0.5851,6]}},lo:{"2023":{"*":339000,"EQA 250+":339000,"EQA 300 4MATIC":370000},"2024":{"*":385000,"EQA 300 4MATIC":385000},"2021":{"*":294000},"2022":{"*":320000,"EQA 250+":320000},"2025":{"*":465000}}},
 "audi-q3":{k:0.749,dep:0.0825,mf:0.83,src:"bl+aum",ads:176,obs:[[2026,444000,12,1000,0.9,0],[2025,329000,43,3000,0.6454,1],[2024,314500,11,5700,0.6163,1],[2023,299000,50,4300,0.5767,1],[2022,264000,6,7900,0.5277,1],[2021,280000,19,9200,0.4865,1],[2020,264400,14,11900,0.4573,1],[2019,248500,21,9700,0.4491,1]],rare:{"2023":["40 TDI quattro 193"],"2025":["40 TDI quattro 193"]},vr:{"2019":{"35 TFSI 150 S tronic":[0.4492,13],"40 TDI quattro 193":[0.4215,7]},"2020":{"35 TFSI 150 S tronic":[0.4708,7],"40 TDI quattro 193":[0.4539,7]},"2021":{"35 TFSI 150 S tronic":[0.4806,9],"40 TDI quattro 193":[0.5267,6],"45 TFSI e laddhybrid 245":[0.4321,4]},"2022":{"35 TFSI 150 S tronic":[0.5277,5]},"2023":{"35 TFSI 150 S tronic":[0.5865,35],"45 TFSI e laddhybrid 245":[0.5176,8]},"2024":{"35 TFSI 150 S tronic":[0.6146,8],"40 TDI quattro 193":[0.6344,3],"45 TFSI e laddhybrid 245":[0.5245,4]},"2025":{"35 TFSI 150 S tronic":[0.6454,40],"40 TDI quattro 193":[0.6917,3]}},lo:{"2019":{"*":219000,"35 TFSI 150 S tronic":220000,"40 TDI quattro 193":260000},"2020":{"*":235000,"35 TFSI 150 S tronic":235000,"40 TDI quattro 193":269000},"2021":{"*":240000,"35 TFSI 150 S tronic":240000,"40 TDI quattro 193":299000,"45 TFSI e laddhybrid 245":259000},"2022":{"*":245000,"35 TFSI 150 S tronic":245000},"2023":{"*":284000,"35 TFSI 150 S tronic":284000,"45 TFSI e laddhybrid 245":298000},"2024":{"*":290000,"35 TFSI 150 S tronic":290000},"2025":{"*":319000,"35 TFSI 150 S tronic":319000}}},
 "mazda-cx30":{k:1.085,dep:0.1025,mf:0.74,src:"bl+au+aum",ads:65,obs:[[2025,378800,26,null,0.9982,0],[2024,312400,6,5200,0.8259,0],[2023,257000,6,6000,0.7023,0],[2022,239900,7,6000,0.6647,0],[2021,229000,7,5800,0.6345,0],[2020,238000,13,6900,0.6477,1]],vr:{"2020":{"e-Skyactiv X 186 AWD":[0.6477,7]}},lo:{"2020":{"*":218000,"e-Skyactiv X 186 AWD":250000},"2021":{"*":225000},"2022":{"*":230000},"2023":{"*":250000},"2024":{"*":285000},"2025":{"*":313000}}},
 "mazda-cx5":{k:1.396,dep:0.1375,mf:0.9,src:"bl+au+aum",ads:41,nk:1.05,nads:6,obs:[[2025,423900,0,null,1.0561,0],[2022,361200,0,null,0.8645,0],[2021,309400,6,7900,0.7208,1],[2020,285200,0,null,0.6826,0],[2019,249000,17,10000,0.5882,1],[2018,189800,18,16500,0.442,1]],vr:{"2018":{"2.5 Skyactiv-G 194 AWD automat":[0.4426,11]},"2019":{"2.0 Skyactiv-G 165":[0.4922,3],"2.5 Skyactiv-G 194 AWD automat":[0.5998,14]},"2020":{"2.5 Skyactiv-G 194 AWD automat":[0.6476,3]},"2021":{"2.5 Skyactiv-G 194 AWD automat":[0.7208,6]}},lo:{"2018":{"*":170000,"2.5 Skyactiv-G 194 AWD automat":187000},"2019":{"*":200000,"2.0 Skyactiv-G 165":190000,"2.5 Skyactiv-G 194 AWD automat":249000},"2020":{"*":269000,"2.5 Skyactiv-G 194 AWD automat":269000},"2021":{"*":297000,"2.5 Skyactiv-G 194 AWD automat":300000},"2022":{"*":304000},"2023":{"*":342000}}},
 "skoda-karoq":{k:0.923,dep:0.11,mf:1.05,src:"bl+aum",ads:86,nk:0.923,nads:5,obs:[[2025,304500,10,1700,0.7115,1],[2024,299900,5,2800,0.7049,1],[2023,299900,11,3800,0.6886,1],[2022,309900,7,10000,0.6894,0],[2021,229900,7,12300,0.5279,1],[2020,194900,10,13800,0.4475,1],[2019,189900,19,12500,0.4361,1],[2018,184800,17,14800,0.4245,1]],vr:{"2018":{"1.5 TSI 150 DSG":[0.4245,16],"2.0 TDI 150 DSG 4x4":[0.4245,16]},"2019":{"1.5 TSI 150 DSG":[0.4361,19],"2.0 TDI 150 DSG 4x4":[0.4361,19]},"2020":{"1.5 TSI 150 DSG":[0.4475,10],"2.0 TDI 150 DSG 4x4":[0.4475,10]},"2021":{"1.5 TSI 150 DSG":[0.5279,7],"2.0 TDI 150 DSG 4x4":[0.5279,7]},"2022":{"1.5 TSI 150 DSG":[0.5298,4],"2.0 TDI 150 DSG 4x4":[0.5298,4]},"2023":{"1.5 TSI 150 DSG":[0.6886,11],"2.0 TDI 150 DSG 4x4":[0.6886,11]},"2024":{"1.5 TSI 150 DSG":[0.7049,5],"2.0 TDI 150 DSG 4x4":[0.7049,5]},"2025":{"1.5 TSI 150 DSG":[0.7115,10],"2.0 TDI 150 DSG 4x4":[0.7115,10]}},lo:{"2018":{"*":140000,"1.5 TSI 150 DSG":170000,"2.0 TDI 150 DSG 4x4":170000},"2019":{"*":170000,"1.5 TSI 150 DSG":189000,"2.0 TDI 150 DSG 4x4":189000},"2020":{"*":189000,"1.5 TSI 150 DSG":195000,"2.0 TDI 150 DSG 4x4":195000},"2021":{"*":205000,"1.5 TSI 150 DSG":224000,"2.0 TDI 150 DSG 4x4":224000},"2022":{"*":220000,"1.5 TSI 150 DSG":229000,"2.0 TDI 150 DSG 4x4":229000},"2023":{"*":288000,"1.5 TSI 150 DSG":290000,"2.0 TDI 150 DSG 4x4":290000},"2024":{"*":294000,"1.5 TSI 150 DSG":297000,"2.0 TDI 150 DSG 4x4":297000},"2025":{"*":300000,"1.5 TSI 150 DSG":304000,"2.0 TDI 150 DSG 4x4":304000}}},
 "skoda-kamiq":{k:0.839,dep:0.0675,mf:0.73,src:"bl",ads:182,nk:0.946,nads:7,obs:[[2026,264900,18,700,0.8072,1],[2025,239900,53,2700,0.7325,1],[2024,249000,13,2600,0.7603,1],[2023,234900,70,4100,0.7027,1],[2022,214900,6,5500,0.6251,1],[2021,212400,12,6500,0.6117,1],[2020,184900,10,8500,0.5506,1]],rare:{"2023":["1.5 TSI 150 DSG"],"2024":["1.5 TSI 150 DSG"],"2025":["1.5 TSI 150 DSG"]},vr:{"2020":{"1.0 TSI 115 manuell":[0.5506,10]},"2021":{"1.0 TSI 115 manuell":[0.6254,11]},"2022":{"1.0 TSI 115 manuell":[0.6251,6]},"2023":{"1.0 TSI 115 manuell":[0.7015,61],"1.5 TSI 150 DSG":[0.7182,4]},"2024":{"1.0 TSI 115 manuell":[0.7603,13]},"2025":{"1.0 TSI 115 manuell":[0.7325,53]}},lo:{"2020":{"*":133000,"1.0 TSI 115 manuell":170000},"2021":{"*":136000,"1.0 TSI 115 manuell":189000},"2022":{"*":139000,"1.0 TSI 115 manuell":210000},"2023":{"*":219000,"1.0 TSI 115 manuell":225000},"2024":{"*":224000,"1.0 TSI 115 manuell":230000},"2025":{"*":229000,"1.0 TSI 115 manuell":235000}}},
 "renault-captur":{k:0.827,dep:0.0875,mf:0.71,src:"bl",ads:111,nk:0.962,nads:6,obs:[[2026,299500,7,1000,0.9079,1],[2025,273300,8,2400,0.8178,1],[2024,199900,21,4200,0.5649,1],[2023,189800,24,3900,0.6167,1],[2022,190900,24,5000,0.5896,1],[2021,179000,22,5800,0.5481,1],[2020,179000,5,8300,0.5481,1]],vr:{"2021":{"TCe 90 manuell":[0.5141,7],"Mild hybrid 160 automat":[0.5579,12],"E-Tech full hybrid 145":[0.4438,3]},"2022":{"TCe 90 manuell":[0.5813,7],"Mild hybrid 160 automat":[0.602,15],"E-Tech full hybrid 145":[0.4638,4]},"2023":{"TCe 90 manuell":[0.5999,9],"Mild hybrid 160 automat":[0.6602,13],"E-Tech full hybrid 145":[0.538,11]},"2024":{"TCe 90 manuell":[0.6233,6],"Mild hybrid 160 automat":[0.6882,4],"E-Tech full hybrid 145":[0.5633,12]},"2025":{"TCe 90 manuell":[0.7403,5],"Mild hybrid 160 automat":[0.839,5]}},lo:{"2020":{"*":120000},"2021":{"*":150000,"TCe 90 manuell":140000,"Mild hybrid 160 automat":179000,"E-Tech full hybrid 145":156000},"2022":{"*":162000,"TCe 90 manuell":161000,"Mild hybrid 160 automat":186000},"2023":{"*":166000,"TCe 90 manuell":165000,"Mild hybrid 160 automat":190000,"E-Tech full hybrid 145":195000},"2024":{"*":170000,"TCe 90 manuell":170000,"E-Tech full hybrid 145":199000},"2025":{"*":210000,"Mild hybrid 160 automat":230000}}},
 "peugeot-2008":{k:0.823,dep:0.11,mf:0.74,src:"bl+aum",ads:180,nk:0.894,nads:37,obs:[[2026,334900,7,500,0.9305,0],[2025,259900,65,2900,0.7428,1],[2024,227000,29,3300,0.608,1],[2023,204100,41,4100,0.5115,1],[2022,199700,14,6000,0.513,1],[2021,194900,17,5200,0.468,1],[2020,169900,7,5600,0.5312,1]],rare:{"2024":["PureTech 100 manuell"],"2025":["PureTech 100 manuell","e-2008 156"]},vr:{"2020":{"PureTech 100 manuell":[0.5312,3]},"2021":{"PureTech 100 manuell":[0.468,3]},"2022":{"e-2008 156":[0.4876,3]},"2024":{"Hybrid 136":[0.608,24],"e-2008 156":[0.951,3]},"2025":{"Hybrid 136":[0.7428,18]}},lo:{"2020":{"*":145000,"PureTech 100 manuell":145000},"2021":{"*":160000,"PureTech 100 manuell":150000},"2022":{"*":175000},"2023":{"*":189000},"2024":{"*":200000,"Hybrid 136":200000},"2025":{"*":245000,"Hybrid 136":255000}}},
 "peugeot-3008":{k:1.137,dep:0.1825,mf:0.82,src:"bl+aum",ads:63,nk:1.05,nads:36,obs:[[2026,464900,11,600,1.0989,0],[2025,323900,30,3100,0.8737,1],[2024,311800,22,3000,0.738,1]],rare:{"2024":["Laddhybrid 195","E-3008 Long Range 97 kWh"]},vr:{"2024":{"Hybrid 136":[0.6419,15],"E-3008 73 kWh":[0.8664,4]},"2025":{"Hybrid 136":[0.9436,4],"Laddhybrid 195":[0.8737,5],"E-3008 73 kWh":[1.009,3]}},lo:{"2024":{"*":240000,"Hybrid 136":240000,"E-3008 73 kWh":425000},"2025":{"*":300000,"Hybrid 136":319000,"Laddhybrid 195":329000,"E-3008 73 kWh":450000}}},
 "dacia-bigster":{k:1.023,dep:0.08,mf:1,src:"bl",ads:13,nk:1.05,nads:7,obs:[[2026,339900,7,500,1.0016,1],[2025,327000,6,1000,0.9306,1]],vr:{"2025":{"Hybrid 155":[0.9306,6]}},lo:{"2025":{"*":280000,"Hybrid 155":289000}}},
 "lynk-01":{k:1.11,dep:0.1675,mf:1,src:"au",ads:185,obs:[[2025,412300,56,null,0.9164,0],[2024,360500,0,null,0.7795,0],[2023,276300,53,null,0.5817,0],[2022,255400,57,null,0.5377,0],[2021,226100,19,null,0.476,0]]},
 "volvo-ex90":{k:0.935,dep:0.1725,mf:1.02,src:"bl",ads:35,nk:0.888,nads:10,obs:[[2025,789500,35,2500,0.7336,1]],vr:{"2025":{"Twin Motor 408":[0.7336,13],"Twin Motor Performance 517":[0.7336,22]}},lo:{"2025":{"*":749000,"Twin Motor 408":749000,"Twin Motor Performance 517":775000}}},
 "polestar-4":{k:0.861,dep:0.0925,mf:0.71,src:"bl+aum",ads:88,nk:0.913,nads:72,obs:[[2026,624900,49,1000,0.8343,0],[2025,537000,17,3300,0.7302,1],[2024,574900,22,2300,0.738,1]],vr:{"2025":{"Long Range Single Motor":[0.7092,9],"Long Range Dual Motor":[0.7605,8]},"2024":{"Long Range Single Motor":[0.7357,8],"Long Range Dual Motor":[0.7625,14]}},lo:{"2025":{"*":560000,"Long Range Single Motor":550000,"Long Range Dual Motor":600000},"2024":{"*":522000,"Long Range Single Motor":520000,"Long Range Dual Motor":575000}}},
 "kia-ev9":{k:0.988,dep:0.0875,mf:1.02,src:"bl+aum",ads:60,nk:0.922,nads:13,obs:[[2026,769900,33,800,0.9673,0],[2025,749000,9,2100,0.8478,1],[2024,706400,10,4600,0.7938,1],[2023,700400,8,1700,0.8032,0]],rare:{"2024":["RWD 99,8 kWh"]},vr:{"2023":{"AWD 99,8 kWh":[0.8032,8]},"2024":{"AWD 99,8 kWh":[0.7938,10]},"2025":{"AWD 99,8 kWh":[0.8478,8]}},lo:{"2023":{"*":619000,"AWD 99,8 kWh":635000},"2024":{"*":632000,"AWD 99,8 kWh":700000},"2025":{"*":645000,"AWD 99,8 kWh":749000}}},
 "byd-seal-u":{k:1.023,dep:0.105,mf:1,src:"au+aum",ads:26,nk:0.939,nads:5,obs:[[2026,479900,3,1000,0.9171,0],[2025,457900,11,null,0.8751,0],[2024,436700,12,null,0.8346,0]],vr:{"2024":{"DM-i laddhybrid 218":[0.8151,6],"EV 87 kWh":[0.8151,6],"DM-i laddhybrid 324 AWD":[0.8736,3]}},lo:{"2024":{"*":359000,"DM-i laddhybrid 218":359000,"EV 87 kWh":359000,"DM-i laddhybrid 324 AWD":440000},"2025":{"*":400000}}},
 "audi-q5":{k:0.968,dep:0.14,mf:1.15,src:"bl+aum",ads:173,nk:1.05,nads:15,obs:[[2026,599000,3,400,0.909,0],[2025,549000,17,1200,0.8901,1],[2024,404000,28,3600,0.6632,1],[2023,399900,32,6900,0.5309,1],[2022,369000,17,7800,0.5604,1],[2021,350000,28,11200,0.5382,1],[2020,294800,21,10600,0.3721,1],[2019,249000,15,14400,0.4157,1],[2018,207000,12,17600,0.3385,1]],rare:{"2021":["50 TFSI e quattro laddhybrid 299"],"2022":["50 TFSI e quattro laddhybrid 299"],"2023":["50 TFSI e quattro laddhybrid 299"],"2024":["50 TFSI e quattro laddhybrid 299"]},vr:{"2018":{"SQ5 TFSI 367":[0.3385,3]},"2020":{"40 TDI quattro 204":[0.5514,4],"50 TFSI e quattro laddhybrid 299":[0.4431,3],"SQ5 TFSI 367":[0.3515,10]},"2021":{"40 TDI quattro 204":[0.5654,17],"SQ5 TFSI 367":[0.4115,7]},"2022":{"40 TDI quattro 204":[0.5826,11],"SQ5 TFSI 367":[0.4512,4]},"2023":{"40 TDI quattro 204":[0.616,9],"SQ5 TFSI 367":[0.5136,15]},"2024":{"40 TDI quattro 204":[0.6632,27]},"2025":{"40 TDI quattro 204":[0.8866,12]}},lo:{"2018":{"*":200000,"SQ5 TFSI 367":278000},"2019":{"*":228000},"2020":{"*":255000,"40 TDI quattro 204":300000,"50 TFSI e quattro laddhybrid 299":260000,"SQ5 TFSI 367":284000},"2021":{"*":325000,"40 TDI quattro 204":340000,"SQ5 TFSI 367":357000},"2022":{"*":349000,"40 TDI quattro 204":359000,"SQ5 TFSI 367":365000},"2023":{"*":369000,"40 TDI quattro 204":369000,"SQ5 TFSI 367":399000},"2024":{"*":390000,"40 TDI quattro 204":394000},"2025":{"*":529000,"40 TDI quattro 204":529000}}},
 "audi-q8-etron":{k:1.003,dep:0.18,mf:1.23,src:"bl+aum",ads:144,obs:[[2025,999000,3,2800,0.9669,0],[2024,509700,40,6800,0.5827,1],[2023,519500,51,7500,0.5783,1],[2022,369800,14,9200,0.4047,1],[2021,350400,22,8800,0.3925,1],[2020,304500,8,11500,0.3381,1],[2019,294800,6,14500,0.3226,1]],rare:{"2022":["50 quattro 340"],"2023":["SQ8 e-tron 503"],"2021":["50 quattro 340"]},vr:{"2022":{"55 quattro 408":[0.4047,13]},"2023":{"50 quattro 340":[0.5428,12],"55 quattro 408":[0.5842,38]},"2024":{"50 quattro 340":[0.5734,11],"55 quattro 408":[0.5799,27],"SQ8 e-tron 503":[0.7258,5]},"2025":{"SQ8 e-tron 503":[0.9669,3]},"2019":{"55 quattro 408":[0.3226,6]},"2020":{"55 quattro 408":[0.3381,5]},"2021":{"55 quattro 408":[0.3925,21]}},lo:{"2022":{"*":350000,"55 quattro 408":359000},"2023":{"*":430000,"50 quattro 340":430000,"55 quattro 408":500000},"2024":{"*":470000,"50 quattro 340":440000,"55 quattro 408":540000,"SQ8 e-tron 503":689000},"2025":{"*":920000,"SQ8 e-tron 503":920000},"2019":{"*":200000,"55 quattro 408":274000},"2020":{"*":205000,"55 quattro 408":280000},"2021":{"*":310000,"55 quattro 408":340000}}},
 "bmw-x3":{k:0.894,dep:0.1275,mf:1.15,src:"bl",ads:225,nk:1.021,nads:30,obs:[[2026,669900,58,1300,0.8789,1],[2025,659000,28,1300,0.8519,1],[2024,425300,8,8700,0.5718,1],[2023,419900,24,9100,0.5438,1],[2022,419000,27,8100,0.5432,1],[2021,329900,25,12700,0.4363,1],[2020,299500,23,11800,0.4054,1],[2019,264800,27,14200,0.3967,1],[2018,279900,5,12000,0.4077,1]],rare:{"2018":["xDrive30e laddhybrid 299","M50 xDrive 398"],"2020":["M50 xDrive 398"],"2021":["M50 xDrive 398"],"2022":["M50 xDrive 398"],"2023":["M50 xDrive 398"],"2025":["M50 xDrive 398"]},vr:{"2018":{"xDrive20d 197":[0.4408,22]},"2019":{"xDrive20d 197":[0.3967,13]},"2020":{"xDrive20d 197":[0.4934,4],"xDrive30e laddhybrid 299":[0.4012,17]},"2021":{"xDrive20d 197":[0.5616,5],"xDrive30e laddhybrid 299":[0.4272,19]},"2022":{"xDrive20d 197":[0.6765,4],"xDrive30e laddhybrid 299":[0.5432,26]},"2023":{"xDrive20d 197":[0.653,5],"xDrive30e laddhybrid 299":[0.5438,19]},"2024":{"xDrive20d 197":[0.9398,3],"xDrive30e laddhybrid 299":[0.5718,7]},"2025":{"xDrive30e laddhybrid 299":[0.8527,20]}},lo:{"2018":{"*":249000,"xDrive20d 197":249000},"2019":{"*":255000,"xDrive20d 197":255000},"2020":{"*":285000,"xDrive20d 197":289000,"xDrive30e laddhybrid 299":289000},"2021":{"*":310000,"xDrive20d 197":330000,"xDrive30e laddhybrid 299":330000},"2022":{"*":387000,"xDrive20d 197":372000,"xDrive30e laddhybrid 299":400000},"2023":{"*":395000,"xDrive20d 197":380000,"xDrive30e laddhybrid 299":413000},"2024":{"*":422000,"xDrive20d 197":590000,"xDrive30e laddhybrid 299":422000},"2025":{"*":579000,"xDrive30e laddhybrid 299":625000}}},
 "bmw-x5":{k:0.971,dep:0.11,mf:1.23,src:"bl+bk",ads:120,obs:[[2026,964300,6,800,0.8926,1],[2025,934900,23,1500,0.87,1],[2024,784400,24,6700,0.7558,1],[2023,709400,6,8800,0.6341,1],[2022,669000,7,10000,0.6056,1],[2021,504400,9,12100,0.5104,1],[2020,538700,35,11800,0.5172,0],[2019,487400,10,12100,0.5143,1]],rare:{"2024":["M60i xDrive 530"],"2025":["M60i xDrive 530"]},vr:{"2020":{"xDrive30d 298":[0.5449,11],"M60i xDrive 530":[0.5755,3]},"2021":{"xDrive30d 298":[0.5221,4],"M60i xDrive 530":[0.5408,4]},"2022":{"xDrive30d 298":[0.6056,3]},"2023":{"xDrive30d 298":[0.6469,7],"xDrive50e laddhybrid 489":[0.6955,8]},"2024":{"xDrive30d 298":[0.8142,5],"xDrive50e laddhybrid 489":[0.7473,19]},"2025":{"xDrive30d 298":[0.9813,14],"xDrive50e laddhybrid 489":[0.8744,16]}},lo:{"2019":{"*":439000},"2020":{"*":464000,"xDrive30d 298":479000,"M60i xDrive 530":558000},"2021":{"*":474000,"xDrive30d 298":489000,"M60i xDrive 530":570000},"2022":{"*":509000,"xDrive30d 298":519000},"2023":{"*":600000,"xDrive30d 298":600000,"xDrive50e laddhybrid 489":739000},"2024":{"*":749000,"xDrive30d 298":780000,"xDrive50e laddhybrid 489":780000},"2025":{"*":880000,"xDrive30d 298":930000,"xDrive50e laddhybrid 489":930000}}},
 "bmw-ix":{k:0.909,dep:0.19,mf:1.12,src:"bl+aum+bk",ads:111,nk:0.936,nads:38,obs:[[2026,948700,40,900,0.879,0],[2025,822200,28,1400,0.7618,0],[2024,499800,27,5200,0.4631,0],[2023,484800,8,11400,0.4701,1],[2022,499000,8,8300,0.4996,1]],vr:{"2022":{"xDrive40":[0.4817,4],"xDrive50":[0.5652,7]},"2023":{"xDrive40":[0.5054,3],"xDrive50":[0.4652,4]},"2024":{"xDrive50":[0.6314,3]},"2025":{"xDrive50":[0.7966,5]}},lo:{"2022":{"*":460000,"xDrive40":460000,"xDrive50":550000},"2023":{"*":500000,"xDrive50":599000},"2024":{"*":617000},"2025":{"*":799000,"xDrive50":799000}}},
 "mercedes-gle":{k:1.091,dep:0.12,mf:1.07,src:"bl",ads:164,nk:1.05,nads:4,obs:[[2026,979000,8,1200,1.0309,1],[2025,919900,9,1600,0.9541,1],[2024,849800,28,4200,0.8505,1],[2023,692000,26,7500,0.7168,1],[2022,604400,30,10200,0.6056,1],[2021,600000,49,10000,0.5808,1],[2020,649000,9,10400,0.6706,1],[2019,509900,5,14600,0.4755,1]],vr:{"2019":{"GLE 300 d 4MATIC":[0.4141,5]},"2020":{"GLE 300 d 4MATIC":[0.5325,7],"AMG GLE 53 4MATIC+":[0.615,3]},"2021":{"AMG GLE 53 4MATIC+":[0.5808,5]},"2022":{"AMG GLE 53 4MATIC+":[0.657,5]},"2023":{"AMG GLE 53 4MATIC+":[0.8294,3]},"2024":{"GLE 400 e 4MATIC laddhybrid":[0.84,4],"AMG GLE 53 4MATIC+":[0.7623,3]}},lo:{"2019":{"*":390000,"GLE 300 d 4MATIC":370000},"2020":{"*":520000,"GLE 300 d 4MATIC":535000,"AMG GLE 53 4MATIC+":587000},"2021":{"*":548000,"AMG GLE 53 4MATIC+":599000},"2022":{"*":560000,"AMG GLE 53 4MATIC+":700000},"2023":{"*":670000,"AMG GLE 53 4MATIC+":800000},"2024":{"*":800000},"2025":{"*":900000}}},
 "lexus-nx":{k:0.957,dep:0.0525,mf:0.88,src:"bl+aum",ads:51,obs:[[2026,542400,4,600,0.9611,0],[2025,517500,12,2300,0.8602,1],[2024,475000,5,4400,0.8624,1],[2023,483000,17,4700,0.8242,1],[2022,469000,13,6400,0.7766,1]],vr:{"2022":{"350h 244":[0.8334,5],"350h AWD 244":[0.8334,5],"450h+ laddhybrid 309":[0.7458,8]},"2023":{"350h 244":[0.8288,6],"350h AWD 244":[0.8288,6],"450h+ laddhybrid 309":[0.7963,11]},"2024":{"350h 244":[0.899,3],"350h AWD 244":[0.899,3],"450h+ laddhybrid 309":[0.8485,3]},"2025":{"350h 244":[0.8415,5],"350h AWD 244":[0.8415,5],"450h+ laddhybrid 309":[0.9001,7]}},lo:{"2022":{"*":390000,"350h 244":390000,"350h AWD 244":390000,"450h+ laddhybrid 309":469000},"2023":{"*":420000,"350h 244":420000,"350h AWD 244":420000,"450h+ laddhybrid 309":499000},"2024":{"*":430000,"350h 244":430000,"350h AWD 244":430000},"2025":{"*":439000,"350h 244":439000,"350h AWD 244":439000,"450h+ laddhybrid 309":575000}}},
 "lexus-rx":{k:1.036,dep:0.12,mf:0.66,src:"bl+aum+bk",ads:43,obs:[[2025,789000,17,1100,0.8771,0],[2024,699000,17,2100,0.777,0],[2023,649900,9,4900,0.7046,1]],rare:{"2023":["450h+ laddhybrid 309"]},vr:{"2023":{"350h AWD 250":[0.7474,5],"500h F Sport 371":[0.6888,3]},"2024":{"350h AWD 250":[0.7474,5]}},lo:{"2023":{"*":550000,"350h AWD 250":578000,"500h F Sport 371":699000},"2024":{"*":590000,"350h AWD 250":590000},"2025":{"*":645000}}},
 "polestar-3":{k:0.899,dep:0.145,mf:0.9,src:"bl",ads:19,nk:0.959,nads:5,obs:[[2025,689900,7,1800,0.6865,1],[2024,661900,12,3300,0.6693,1]],vr:{"2024":{"Long Range Dual Motor 489":[0.6693,7],"Performance 517":[0.6617,5]},"2025":{"Long Range Dual Motor 489":[0.7026,4],"Performance 517":[0.6757,3]}},lo:{"2024":{"*":588000,"Long Range Dual Motor 489":640000,"Performance 517":689000},"2025":{"*":601000,"Long Range Dual Motor 489":654000}}},
 "porsche-macan":{k:1.087,dep:0.13,mf:0.79,src:"bk",ads:39,obs:[[2025,1047000,22,1400,0.8973,0],[2024,969900,17,2600,0.8115,0]],vr:{"2024":{"Macan 4":[0.8822,6]},"2025":{"Macan 4":[0.8029,3]}},lo:{"2024":{"*":812000,"Macan 4":812000},"2025":{"*":829000,"Macan 4":829000}}},
 "porsche-cayenne":{k:1.02,dep:0.1375,mf:0.97,src:"bl+aum",ads:263,nk:1.05,nads:39,obs:[[2026,1395000,20,500,0.8893,0],[2025,1129900,44,2200,0.856,1],[2024,1014400,68,4600,0.7756,1],[2023,775000,27,6100,0.6011,1],[2022,758500,16,5600,0.5821,1],[2021,649900,44,8600,0.5019,1],[2020,634400,22,10200,0.486,1],[2019,495000,13,11700,0.3656,1],[2018,529900,9,13100,0.389,0]],rare:{"2019":["Turbo E-Hybrid 739"],"2020":["Turbo E-Hybrid 739"],"2021":["S E-Hybrid 519","Turbo E-Hybrid 739"],"2022":["Turbo E-Hybrid 739"],"2023":["S E-Hybrid 519","Turbo E-Hybrid 739"],"2025":["Turbo E-Hybrid 739"]},vr:{"2018":{"E-Hybrid 470":[0.3656,3]},"2019":{"E-Hybrid 470":[0.3656,9],"S E-Hybrid 519":[0.4269,3]},"2020":{"E-Hybrid 470":[0.486,18]},"2021":{"E-Hybrid 470":[0.5019,24]},"2022":{"E-Hybrid 470":[0.5821,15]},"2023":{"E-Hybrid 470":[0.6011,26]},"2024":{"E-Hybrid 470":[0.7626,27],"S E-Hybrid 519":[0.7792,6],"Turbo E-Hybrid 739":[0.8048,4]},"2025":{"E-Hybrid 470":[0.856,21],"S E-Hybrid 519":[0.8521,4]}},lo:{"2018":{"*":419000},"2019":{"*":445000,"E-Hybrid 470":500000,"S E-Hybrid 519":575000},"2020":{"*":540000,"E-Hybrid 470":540000},"2021":{"*":600000,"E-Hybrid 470":650000},"2022":{"*":689000,"E-Hybrid 470":689000},"2023":{"*":750000,"E-Hybrid 470":770000},"2024":{"*":949000,"E-Hybrid 470":979000,"S E-Hybrid 519":1095000,"Turbo E-Hybrid 739":1495000},"2025":{"*":1079000,"E-Hybrid 470":1095000,"S E-Hybrid 519":1195000}}},
 "lr-rr-sport":{k:1.062,dep:0.1425,mf:0.97,src:"bl+aum",ads:47,nk:1.05,nads:20,obs:[[2026,1292000,16,700,0.9435,0],[2025,1189000,11,2400,0.9049,1],[2024,1169000,8,4100,0.8464,1],[2023,1045000,7,5600,0.715,1],[2022,679000,5,7300,0.4787,0]],rare:{"2025":["D300 mild hybrid"]},vr:{"2023":{"P460e laddhybrid":[0.7588,4],"P530 V8":[0.6792,3]},"2024":{"P460e laddhybrid":[0.8745,4],"P530 V8":[0.8464,5]},"2025":{"P460e laddhybrid":[0.9014,8]}},lo:{"2022":{"*":620000},"2023":{"*":949000,"P460e laddhybrid":949000},"2024":{"*":1077000,"P460e laddhybrid":1050000,"P530 V8":1295000},"2025":{"*":1099000,"P460e laddhybrid":1149000}}},
 "lr-evoque":{k:1.03,dep:0.1225,mf:0.86,src:"bl+au",ads:54,nk:1.05,nads:3,obs:[[2026,649500,7,1300,0.8663,1],[2025,649000,5,1500,0.8657,1],[2024,638800,0,null,0.9174,0],[2023,478800,0,null,0.6876,0],[2022,419600,10,null,0.6026,0],[2021,379400,0,null,0.5448,0],[2020,280200,27,null,0.4738,0],[2019,277700,5,5800,0.5144,1]],vr:{"2022":{"P300e laddhybrid AWD":[0.5801,4]},"2023":{"P300e laddhybrid AWD":[0.6066,4]},"2025":{"D165 mild hybrid AWD":[1.2021,3]}},lo:{"2019":{"*":240000},"2020":{"*":249000},"2021":{"*":319000},"2022":{"*":359000,"P300e laddhybrid AWD":399000},"2023":{"*":369000,"P300e laddhybrid AWD":430000},"2024":{"*":583000},"2025":{"*":595000,"D165 mild hybrid AWD":629000}}},
 "lr-defender":{k:1.23,dep:0.11,mf:1.12,src:"bl+aum+bk",ads:66,nk:1.05,nads:16,obs:[[2026,1195000,8,500,1.1701,0],[2025,1149000,12,1200,1.1251,0],[2024,914500,12,6100,0.8955,0],[2023,849000,9,7200,0.8504,1],[2022,744900,6,6700,0.8446,1],[2021,669000,9,11000,0.6696,0],[2020,599200,10,12200,0.6599,0]],vr:{"2020":{"110 D250 mild hybrid":[0.6408,4],"110 P400e laddhybrid":[0.6883,3]},"2021":{"110 D250 mild hybrid":[0.5529,4],"110 P400e laddhybrid":[0.7466,4]},"2022":{"110 D250 mild hybrid":[0.8024,4],"110 P400e laddhybrid":[0.8483,3]},"2023":{"110 P400e laddhybrid":[0.8534,7]},"2024":{"110 P400e laddhybrid":[0.9492,5]}},lo:{"2020":{"*":519000,"110 D250 mild hybrid":519000,"110 P400e laddhybrid":600000},"2021":{"*":530000,"110 D250 mild hybrid":530000,"110 P400e laddhybrid":729000},"2022":{"*":700000,"110 D250 mild hybrid":700000,"110 P400e laddhybrid":750000},"2023":{"*":849000,"110 P400e laddhybrid":849000},"2024":{"*":879000,"110 P400e laddhybrid":879000},"2025":{"*":929000}}},
 "vw-touareg":{k:0.893,dep:0.0975,mf:1.19,src:"bl+aum+bk",ads:111,obs:[[2026,799900,4,1100,0.8872,0],[2025,789500,5,3100,0.7913,1],[2024,699900,23,5400,0.7105,1],[2023,629500,21,7500,0.6792,1],[2022,514400,10,10000,0.5892,1],[2021,447900,14,13400,0.4652,1],[2020,459900,5,14000,0.5282,1],[2019,379900,13,14400,0.4779,0],[2018,374400,16,14900,0.4768,0]],rare:{"2021":["eHybrid 381"],"2022":["eHybrid 381"],"2023":["eHybrid 381"],"2024":["eHybrid 381"]},vr:{"2018":{"V6 TDI 286 4MOTION":[0.4768,15]},"2019":{"V6 TDI 286 4MOTION":[0.4319,10]},"2020":{"V6 TDI 286 4MOTION":[0.5282,4]},"2021":{"V6 TDI 286 4MOTION":[0.4902,4],"R eHybrid 462":[0.4247,9]},"2022":{"V6 TDI 286 4MOTION":[0.6278,7],"R eHybrid 462":[0.5778,3]},"2023":{"V6 TDI 286 4MOTION":[0.7265,6],"R eHybrid 462":[0.6161,9]},"2024":{"V6 TDI 286 4MOTION":[0.7964,9],"R eHybrid 462":[0.6917,12]},"2025":{"V6 TDI 286 4MOTION":[0.9109,4],"R eHybrid 462":[0.7579,3]}},lo:{"2018":{"*":352000,"V6 TDI 286 4MOTION":352000},"2019":{"*":360000,"V6 TDI 286 4MOTION":360000},"2020":{"*":409000,"V6 TDI 286 4MOTION":380000},"2021":{"*":420000,"V6 TDI 286 4MOTION":420000,"R eHybrid 462":449000},"2022":{"*":470000,"V6 TDI 286 4MOTION":470000,"R eHybrid 462":500000},"2023":{"*":580000,"V6 TDI 286 4MOTION":580000,"R eHybrid 462":609000},"2024":{"*":670000,"V6 TDI 286 4MOTION":659000,"R eHybrid 462":729000},"2025":{"*":785000,"R eHybrid 462":790000}}},
 "toyota-land-cruiser":{k:1.383,dep:0.065,mf:1.4,src:"bk",ads:5,obs:[[2025,1149900,5,7900,1.2707,0]],lo:{"2024":{"*":854000}}},
 "jeep-wrangler":{k:1.063,dep:0.075,mf:1.02,src:"au",ads:4,obs:[[2025,965000,1,750,1.0159,0],[2023,669900,1,6951,0.7052,0],[2021,599900,1,6100,0.8633,0],[2020,459000,1,13941,0.6605,0]],lo:{"2020":{"*":436000},"2021":{"*":547000},"2023":{"*":559000},"2025":{"*":917000}}},
 "kia-sorento":{k:0.945,dep:0.1075,mf:1.13,src:"bl+aum",ads:139,nk:0.941,nads:5,obs:[[2026,574600,18,800,0.8636,0],[2025,549400,10,3000,0.8326,1],[2024,529900,5,3900,0.803,0],[2023,439400,48,6800,0.6651,1],[2022,389900,17,8900,0.5895,1],[2021,364400,41,10900,0.5521,1]],vr:{"2021":{"Laddhybrid 265 AWD":[0.5521,38]},"2022":{"Laddhybrid 265 AWD":[0.5895,17]},"2023":{"Laddhybrid 265 AWD":[0.6651,48]},"2024":{"Laddhybrid 265 AWD":[0.803,3]},"2025":{"Laddhybrid 265 AWD":[0.8326,10]}},lo:{"2021":{"*":340000,"Laddhybrid 265 AWD":350000},"2022":{"*":375000,"Laddhybrid 265 AWD":380000},"2023":{"*":428000,"Laddhybrid 265 AWD":430000},"2024":{"*":480000,"Laddhybrid 265 AWD":480000},"2025":{"*":529000,"Laddhybrid 265 AWD":549000}}},
 "hyundai-santa-fe":{k:0.951,dep:0.1,mf:0.85,src:"bl+aum+bk",ads:33,obs:[[2026,599900,5,1000,0.8695,0],[2025,567500,22,2000,0.8226,0],[2024,544900,6,2200,0.8017,0]],vr:{"2024":{"Laddhybrid 253 AWD":[0.7826,4]},"2025":{"Laddhybrid 253 AWD":[0.8116,3]}},lo:{"2024":{"*":528000,"Laddhybrid 253 AWD":529000},"2025":{"*":539000,"Laddhybrid 253 AWD":540000}}},
 "mazda-cx60":{k:1.041,dep:0.1275,mf:0.99,src:"bl+aum",ads:109,nk:1.012,nads:57,obs:[[2026,529900,3,1000,0.9108,0],[2025,504900,14,1500,0.8678,1],[2024,447000,21,4600,0.7897,1],[2023,384700,43,5400,0.6858,1],[2022,352400,28,7700,0.6035,1]],vr:{"2022":{"e-Skyactiv PHEV 327 AWD":[0.6035,28]},"2023":{"e-Skyactiv PHEV 327 AWD":[0.6612,41],"e-Skyactiv D 254 AWD":[0.7032,6]},"2024":{"e-Skyactiv PHEV 327 AWD":[0.7717,15],"e-Skyactiv D 254 AWD":[0.8962,5]},"2025":{"e-Skyactiv PHEV 327 AWD":[0.8678,12]}},lo:{"2022":{"*":305000,"e-Skyactiv PHEV 327 AWD":312000},"2023":{"*":338000,"e-Skyactiv PHEV 327 AWD":370000},"2024":{"*":430000,"e-Skyactiv PHEV 327 AWD":439000,"e-Skyactiv D 254 AWD":445000},"2025":{"*":465000,"e-Skyactiv PHEV 327 AWD":495000}}},
 "nissan-x-trail":{k:1.012,dep:0.1175,mf:0.6,src:"aum+bk",ads:74,nk:0.85,nads:10,obs:[[2026,438900,3,400,0.841,0],[2025,432700,40,2100,0.8828,0],[2024,364500,16,1900,0.7436,0],[2023,348900,15,3900,0.7118,0]],vr:{"2023":{"e-Power e-4ORCE 213":[0.687,8]},"2024":{"e-Power e-4ORCE 213":[0.8455,3]},"2025":{"e-Power e-4ORCE 213":[0.8333,7]}},lo:{"2023":{"*":259000,"e-Power e-4ORCE 213":345000},"2024":{"*":329000,"e-Power e-4ORCE 213":370000},"2025":{"*":399000,"e-Power e-4ORCE 213":399000}}},
 "cupra-formentor":{k:0.761,dep:0.0875,mf:0.91,src:"bl+aum",ads:99,nk:0.939,nads:5,obs:[[2026,309000,7,1200,0.6878,0],[2025,354200,16,1900,0.6951,1],[2024,299900,40,3900,0.6119,1],[2023,269900,20,5200,0.5725,1],[2022,252000,6,8100,0.5654,1],[2021,271400,10,9400,0.4864,1]],rare:{"2023":["e-Hybrid 272","VZ 2.0 TSI 333 4Drive"],"2024":["e-Hybrid 272","VZ 2.0 TSI 333 4Drive"],"2025":["VZ 2.0 TSI 333 4Drive"]},vr:{"2022":{"1.5 eTSI 150 DSG":[0.5654,5]},"2023":{"1.5 eTSI 150 DSG":[0.5725,10]},"2024":{"1.5 eTSI 150 DSG":[0.6119,26]},"2025":{"1.5 eTSI 150 DSG":[0.6954,8],"e-Hybrid 272":[0.6917,6]}},lo:{"2021":{"*":244000},"2022":{"*":249000,"1.5 eTSI 150 DSG":249000},"2023":{"*":255000,"1.5 eTSI 150 DSG":255000},"2024":{"*":269000,"1.5 eTSI 150 DSG":270000},"2025":{"*":300000,"1.5 eTSI 150 DSG":300000}}},
 "mitsubishi-outlander-phev":{k:1.591,dep:0.185,mf:1.09,src:"bl+bk",ads:128,obs:[[2020,217400,19,10800,0.4999,1],[2019,192000,16,13600,0.4415,1],[2018,165000,22,14800,0.3794,1],[2017,157400,14,15200,0.3618,1],[2016,132400,16,18000,0.3044,1],[2015,124900,9,19200,0.2872,1],[2014,89900,18,21300,0.2067,1],[2013,80500,14,22800,0.1851,0]],vr:{"2018":{"2.4 PHEV 224 4WD":[0.4633,6]},"2019":{"2.4 PHEV 224 4WD":[0.4415,16]},"2020":{"2.4 PHEV 224 4WD":[0.4999,18]}},lo:{"2013":{"*":65000},"2014":{"*":75000},"2015":{"*":115000},"2016":{"*":120000},"2017":{"*":147000},"2018":{"*":150000,"2.4 PHEV 224 4WD":170000},"2019":{"*":170000,"2.4 PHEV 224 4WD":180000},"2020":{"*":189000,"2.4 PHEV 224 4WD":190000}}},
 "vw-tiguan-2":{k:1.015,dep:0.095,mf:1.03,src:"bl+bk",ads:330,obs:[[2023,309000,41,7700,0.6243,1],[2022,279800,44,9100,0.6819,1],[2021,264900,59,10400,0.663,1],[2020,249800,101,11200,0.6762,0],[2019,189900,14,13600,0.5141,1],[2018,199700,50,12600,0.5148,1],[2017,204900,16,11600,0.5547,1],[2016,99000,5,14000,0.268,1]],vr:{"2017":{"1.5 TSI 150 DSG":[0.5547,5],"2.0 TDI 150 4MOTION DSG":[0.5547,5]},"2018":{"1.5 TSI 150 DSG":[0.5148,26],"2.0 TDI 150 4MOTION DSG":[0.5148,26]},"2019":{"1.5 TSI 150 DSG":[0.5141,13],"2.0 TDI 150 4MOTION DSG":[0.5141,13]},"2021":{"1.5 TSI 150 DSG":[0.6833,28],"2.0 TDI 150 4MOTION DSG":[0.6833,28],"eHybrid 245":[0.5108,9]},"2022":{"1.5 TSI 150 DSG":[0.7371,22],"2.0 TDI 150 4MOTION DSG":[0.7371,22],"eHybrid 245":[0.5404,9]},"2023":{"1.5 TSI 150 DSG":[0.8254,13],"2.0 TDI 150 4MOTION DSG":[0.8254,13],"eHybrid 245":[0.5853,26]}},lo:{"2016":{"*":130000},"2017":{"*":170000,"1.5 TSI 150 DSG":176000,"2.0 TDI 150 4MOTION DSG":176000},"2018":{"*":180000,"1.5 TSI 150 DSG":180000,"2.0 TDI 150 4MOTION DSG":180000},"2019":{"*":200000,"1.5 TSI 150 DSG":185000,"2.0 TDI 150 4MOTION DSG":185000},"2020":{"*":230000},"2021":{"*":240000,"1.5 TSI 150 DSG":240000,"2.0 TDI 150 4MOTION DSG":240000,"eHybrid 245":269000},"2022":{"*":260000,"1.5 TSI 150 DSG":265000,"2.0 TDI 150 4MOTION DSG":265000,"eHybrid 245":280000},"2023":{"*":280000,"1.5 TSI 150 DSG":299000,"2.0 TDI 150 4MOTION DSG":299000,"eHybrid 245":298000}}},
 "volvo-xc90-1":{k:1.663,dep:0.155,mf:1.14,src:"bl+aum+bk",ads:107,obs:[[2014,150000,23,22000,0.3245,0],[2013,142400,10,23400,0.3733,0],[2012,102400,10,30200,0.2215,0],[2011,99400,14,28400,0.215,0],[2010,80000,7,31500,0.1731,0],[2009,68800,6,36800,0.1657,0],[2008,60500,10,32800,0.1458,1],[2007,67400,12,28300,0.1827,1],[2006,50000,9,29700,0.1103,1],[2005,65000,6,25600,0.1282,1]],vr:{"2005":{"D5 AWD 200":[0.1393,3]},"2006":{"D5 AWD 200":[0.1416,4]},"2007":{"3.2 AWD 243":[0.1488,3]},"2011":{"D5 AWD 200":[0.289,5]},"2012":{"D5 AWD 200":[0.2772,7]},"2013":{"D5 AWD 200":[0.3733,8]},"2014":{"D5 AWD 200":[0.3591,14]}},lo:{"2005":{"*":19000,"D5 AWD 200":35000},"2006":{"*":40000,"D5 AWD 200":45000},"2007":{"*":41000,"3.2 AWD 243":30000},"2008":{"*":50000},"2009":{"*":56000},"2010":{"*":58000},"2011":{"*":60000,"D5 AWD 200":98000},"2012":{"*":90000,"D5 AWD 200":100000},"2013":{"*":107000,"D5 AWD 200":130000},"2014":{"*":110000,"D5 AWD 200":140000}}},
 "volvo-xc60-1":{k:1.288,dep:0.15,mf:1.29,src:"bl",ads:372,obs:[[2017,155000,90,19800,0.381,1],[2016,129700,45,24600,0.3356,1],[2015,125000,31,23100,0.3035,1],[2014,109800,28,25700,0.2839,1],[2013,99400,43,27800,0.2478,1],[2012,84900,29,28700,0.193,1],[2011,78400,50,25600,0.14,1],[2010,75900,39,28200,0.1873,1],[2009,77000,17,27500,0.1985,1]],rare:{"2009":["D5 AWD 220"],"2014":["T6 AWD 304"],"2015":["T6 AWD 304"],"2016":["T6 AWD 304"],"2017":["D5 AWD 220","T6 AWD 304"]},vr:{"2009":{"D4 181":[0.1985,11]},"2010":{"D4 181":[0.1873,14]},"2011":{"D5 AWD 220":[0.14,3]},"2012":{"D5 AWD 220":[0.193,6]},"2013":{"D4 181":[0.3873,5],"D5 AWD 220":[0.2281,8]},"2014":{"D4 181":[0.284,9],"D5 AWD 220":[0.2108,3]},"2015":{"D4 181":[0.3096,13],"D5 AWD 220":[0.3802,8]},"2016":{"D4 181":[0.3356,16],"D5 AWD 220":[0.4947,8]},"2017":{"D4 181":[0.381,18],"D5 AWD 220":[0.5269,3],"T6 AWD 304":[0.633,3]}},lo:{"2009":{"*":55000,"D4 181":58000},"2010":{"*":59000,"D4 181":60000},"2011":{"*":70000,"D5 AWD 220":80000},"2012":{"*":78000,"D5 AWD 220":85000},"2013":{"*":80000,"D4 181":117000,"D5 AWD 220":95000},"2014":{"*":100000,"D4 181":120000,"D5 AWD 220":127000},"2015":{"*":115000,"D4 181":124000,"D5 AWD 220":130000},"2016":{"*":125000,"D4 181":130000,"D5 AWD 220":146000},"2017":{"*":149000,"D4 181":170000,"D5 AWD 220":149000,"T6 AWD 304":210000}}},
 "skoda-octavia":{k:0.918,dep:0.11,mf:1.07,src:"bl",ads:187,nk:0.981,nads:16,obs:[[2026,309900,21,2900,0.857,1],[2025,289900,37,3700,0.7992,1],[2024,269200,25,4900,0.7234,1],[2023,269900,31,5900,0.6846,1],[2022,219900,18,10700,0.5663,1],[2021,219900,36,10100,0.5315,1],[2020,164900,19,10800,0.4484,1]],rare:{"2020":["RS 2.0 TSI 265 DSG"],"2021":["RS 2.0 TSI 265 DSG"],"2022":["RS 2.0 TSI 265 DSG"],"2023":["RS 2.0 TSI 265 DSG"],"2024":["RS 2.0 TSI 265 DSG"]},vr:{"2020":{"1.5 TSI 115 manuell":[0.4366,11],"1.5 eTSI 150 DSG":[0.4604,6],"2.0 TDI 150 DSG":[0.4604,6]},"2021":{"1.5 TSI 115 manuell":[0.5583,12],"1.5 eTSI 150 DSG":[0.5195,13],"2.0 TDI 150 DSG":[0.5195,13]},"2022":{"1.5 TSI 115 manuell":[0.6002,7],"1.5 eTSI 150 DSG":[0.5429,10],"2.0 TDI 150 DSG":[0.5429,10]},"2023":{"1.5 TSI 115 manuell":[0.7216,16],"1.5 eTSI 150 DSG":[0.6839,13],"2.0 TDI 150 DSG":[0.6839,13]},"2024":{"1.5 TSI 115 manuell":[0.7292,20],"1.5 eTSI 150 DSG":[0.7794,4],"2.0 TDI 150 DSG":[0.7794,4]},"2025":{"1.5 TSI 115 manuell":[0.7992,29],"1.5 eTSI 150 DSG":[0.6653,3],"2.0 TDI 150 DSG":[0.6653,3],"RS 2.0 TSI 265 DSG":[0.8015,5]}},lo:{"2020":{"*":149000,"1.5 TSI 115 manuell":155000,"1.5 eTSI 150 DSG":190000,"2.0 TDI 150 DSG":190000},"2021":{"*":190000,"1.5 TSI 115 manuell":189000,"1.5 eTSI 150 DSG":220000,"2.0 TDI 150 DSG":220000},"2022":{"*":210000,"1.5 TSI 115 manuell":200000,"1.5 eTSI 150 DSG":235000,"2.0 TDI 150 DSG":235000},"2023":{"*":230000,"1.5 TSI 115 manuell":230000,"1.5 eTSI 150 DSG":264000,"2.0 TDI 150 DSG":264000},"2024":{"*":259000,"1.5 TSI 115 manuell":260000,"1.5 eTSI 150 DSG":270000,"2.0 TDI 150 DSG":270000},"2025":{"*":280000,"1.5 TSI 115 manuell":285000,"1.5 eTSI 150 DSG":280000,"2.0 TDI 150 DSG":280000,"RS 2.0 TSI 265 DSG":380000}}},
 "toyota-corolla-ts":{k:1.052,dep:0.1,mf:1,src:"bl",ads:241,nk:1.018,nads:6,obs:[[2026,357500,11,500,0.9851,1],[2025,314900,19,2900,0.9327,1],[2024,289900,69,4700,0.8653,1],[2023,274400,33,5200,0.8004,1],[2022,239700,28,8500,0.6439,1],[2021,229900,35,9300,0.6097,1],[2020,227000,24,10000,0.5964,1],[2019,218900,22,11500,0.5532,1]],rare:{"2024":["Hybrid 196"]},vr:{"2023":{"Hybrid 140":[0.7929,17],"Hybrid 196":[0.842,3]},"2024":{"Hybrid 140":[0.8653,55]},"2025":{"Hybrid 140":[0.9327,14]}},lo:{"2019":{"*":200000},"2020":{"*":210000},"2021":{"*":219000},"2022":{"*":230000},"2023":{"*":270000,"Hybrid 140":270000,"Hybrid 196":320000},"2024":{"*":285000,"Hybrid 140":285000},"2025":{"*":299000,"Hybrid 140":300000}}},
 "kia-ceed-sw":{k:1.013,dep:0.105,mf:0.98,src:"bl",ads:269,obs:[[2025,270000,13,2100,0.8438,1],[2024,269000,60,4600,0.7943,1],[2023,249900,48,5800,0.7354,1],[2022,234000,36,6900,0.6913,1],[2021,199800,54,8800,0.588,1],[2020,189900,33,9600,0.5643,1],[2019,158500,25,13000,0.4722,1]],rare:{"2019":["1.0 T-GDI 100 manuell"]},vr:{"2019":{"1.5 T-GDI 140 DCT":[0.4722,18]},"2020":{"1.0 T-GDI 100 manuell":[0.6437,7],"1.5 T-GDI 140 DCT":[0.5643,32]},"2021":{"1.0 T-GDI 100 manuell":[0.722,6],"1.5 T-GDI 140 DCT":[0.588,39]},"2022":{"1.5 T-GDI 140 DCT":[0.6913,35]},"2023":{"1.5 T-GDI 140 DCT":[0.7354,23]},"2024":{"1.5 T-GDI 140 DCT":[0.7943,37]},"2025":{"1.5 T-GDI 140 DCT":[0.8438,13]}},lo:{"2019":{"*":135000,"1.5 T-GDI 140 DCT":165000},"2020":{"*":179000,"1.0 T-GDI 100 manuell":185000,"1.5 T-GDI 140 DCT":184000},"2021":{"*":189000,"1.0 T-GDI 100 manuell":189000,"1.5 T-GDI 140 DCT":190000},"2022":{"*":219000,"1.5 T-GDI 140 DCT":225000},"2023":{"*":230000,"1.5 T-GDI 140 DCT":248000},"2024":{"*":245000,"1.5 T-GDI 140 DCT":254000},"2025":{"*":250000,"1.5 T-GDI 140 DCT":260000}}},
 "mg5":{k:0.844,dep:0.1275,mf:0.9,src:"bl+aum",ads:12,obs:[[2023,239900,3,2700,0.5435,0],[2022,208800,9,5900,0.4966,1]],vr:{"2022":{"Standard Range 50 kWh":[0.5007,4],"Long Range 61 kWh":[0.4966,5]},"2023":{"Long Range 61 kWh":[0.5435,3]}},lo:{"2022":{"*":196000,"Standard Range 50 kWh":196000,"Long Range 61 kWh":200000},"2023":{"*":210000,"Long Range 61 kWh":210000}}},
 "peugeot-308sw":{k:0.812,dep:0.1175,mf:0.73,src:"bl+bk",ads:69,nk:0.903,nads:6,obs:[[2025,274800,25,3500,0.6945,1],[2024,224900,15,5100,0.5612,0],[2023,225000,7,4700,0.6083,1],[2022,204000,22,4900,0.5028,0]],rare:{"2023":["Laddhybrid 180","E-308 SW 156"]},vr:{"2022":{"PureTech 130 automat":[0.5974,5],"Laddhybrid 180":[0.5375,3]},"2023":{"PureTech 130 automat":[0.6083,7]},"2024":{"PureTech 130 automat":[0.6215,4]},"2025":{"Hybrid 136":[0.8356,5]}},lo:{"2022":{"*":190000,"PureTech 130 automat":190000,"Laddhybrid 180":250000},"2023":{"*":199000,"PureTech 130 automat":205000},"2024":{"*":230000,"PureTech 130 automat":230000},"2025":{"*":265000,"Hybrid 136":280000}}},
 "cupra-leon-st":{k:0.82,dep:0.0975,mf:0.95,src:"bl+aum+bk",ads:83,nk:0.879,nads:30,obs:[[2026,377400,6,700,0.8368,1],[2025,359900,13,3500,0.7116,1],[2024,279500,22,4100,0.6367,1],[2023,254500,28,5200,0.6004,1],[2022,263900,6,7700,0.548,0],[2021,251900,8,10100,0.5231,0]],rare:{"2023":["e-Hybrid 204","2.0 TSI 300 4Drive"],"2024":["e-Hybrid 204"]},vr:{"2021":{"1.5 eTSI 150 DSG":[0.5321,6]},"2023":{"1.5 eTSI 150 DSG":[0.6004,23]},"2024":{"1.5 eTSI 150 DSG":[0.6367,17]},"2025":{"1.5 eTSI 150 DSG":[0.7075,5]}},lo:{"2020":{"*":225000},"2021":{"*":230000},"2022":{"*":235000},"2023":{"*":240000,"1.5 eTSI 150 DSG":245000},"2024":{"*":269000,"1.5 eTSI 150 DSG":269000},"2025":{"*":300000,"1.5 eTSI 150 DSG":300000}}},
 "skoda-superb":{k:0.901,dep:0.105,mf:1.04,src:"bl",ads:99,nk:0.93,nads:32,obs:[[2026,464900,20,1200,0.8884,1],[2025,399900,57,2900,0.7689,1],[2024,377400,22,4700,0.7305,1]],rare:{"2025":["2.0 TDI 193 4x4"]},vr:{"2024":{"1.5 eTSI 150 DSG":[0.7208,7],"2.0 TDI 150 DSG":[0.7208,7],"Laddhybrid 1.5 iV 204":[0.7305,9],"2.0 TDI 193 4x4":[0.7573,3]},"2025":{"1.5 eTSI 150 DSG":[0.8244,28],"2.0 TDI 150 DSG":[0.8244,28],"Laddhybrid 1.5 iV 204":[0.7235,27]}},lo:{"2024":{"*":371000,"1.5 eTSI 150 DSG":371000,"2.0 TDI 150 DSG":371000,"Laddhybrid 1.5 iV 204":382000},"2025":{"*":389000,"1.5 eTSI 150 DSG":390000,"2.0 TDI 150 DSG":390000,"Laddhybrid 1.5 iV 204":390000}}},
 "vw-passat":{k:0.863,dep:0.13,mf:1.15,src:"bl",ads:161,obs:[[2026,469900,42,2000,0.7701,1],[2025,374800,64,3500,0.7119,1],[2024,359000,55,5300,0.6763,1]],vr:{"2024":{"1.5 eTSI 150 DSG":[0.6693,22],"2.0 TDI 150 DSG":[0.6693,22],"eHybrid 204":[0.5839,9],"2.0 TDI 193 4MOTION":[0.6964,12]},"2025":{"1.5 eTSI 150 DSG":[0.6976,17],"2.0 TDI 150 DSG":[0.6976,17],"eHybrid 204":[0.7192,3],"2.0 TDI 193 4MOTION":[0.742,11]}},lo:{"2024":{"*":330000,"1.5 eTSI 150 DSG":330000,"2.0 TDI 150 DSG":330000,"eHybrid 204":355000,"2.0 TDI 193 4MOTION":379000},"2025":{"*":350000,"1.5 eTSI 150 DSG":349000,"2.0 TDI 150 DSG":349000,"eHybrid 204":395000,"2.0 TDI 193 4MOTION":389000}}},
 "volvo-v60":{k:0.815,dep:0.1125,mf:1.36,src:"bl",ads:987,nk:0.934,nads:19,obs:[[2026,489000,100,2200,0.77,1],[2025,439000,206,4800,0.6912,1],[2024,374400,131,8100,0.6661,1],[2023,359000,114,10600,0.5695,1],[2022,304800,125,10700,0.5046,1],[2021,274900,142,12100,0.4329,1],[2020,249800,106,14800,0.4165,1],[2019,239200,63,14500,0.4245,1]],rare:{"2019":["T6 AWD laddhybrid 350"]},vr:{"2019":{"B4 197":[0.4245,12]},"2020":{"B4 197":[0.4753,16],"T6 AWD laddhybrid 350":[0.362,11]},"2021":{"B4 197":[0.4527,16],"T6 AWD laddhybrid 350":[0.4329,25]},"2022":{"B4 197":[0.5176,17],"T6 AWD laddhybrid 350":[0.5038,33]},"2023":{"B4 197":[0.4919,6],"T6 AWD laddhybrid 350":[0.5903,16]},"2024":{"B4 197":[0.6746,7],"T6 AWD laddhybrid 350":[0.6505,16]},"2025":{"T6 AWD laddhybrid 350":[0.6912,21]}},lo:{"2019":{"*":199000,"B4 197":220000},"2020":{"*":215000,"B4 197":225000,"T6 AWD laddhybrid 350":230000},"2021":{"*":260000,"B4 197":250000,"T6 AWD laddhybrid 350":265000},"2022":{"*":280000,"B4 197":280000,"T6 AWD laddhybrid 350":305000},"2023":{"*":316000,"B4 197":310000,"T6 AWD laddhybrid 350":330000},"2024":{"*":330000,"B4 197":330000,"T6 AWD laddhybrid 350":380000},"2025":{"*":429000,"T6 AWD laddhybrid 350":430000}}},
 "vw-id7-tourer":{k:0.906,dep:0.1225,mf:0.97,src:"bl+aum",ads:116,nk:0.98,nads:3,obs:[[2026,611900,17,1200,0.8603,0],[2025,549000,89,3400,0.7531,1],[2024,529500,10,4000,0.7419,1]],vr:{"2024":{"Pro 77 kWh":[0.746,3],"Pro S 86 kWh":[0.746,3],"GTX 4MOTION":[0.7419,3]},"2025":{"Pro 77 kWh":[0.7244,26],"Pro S 86 kWh":[0.7244,26],"GTX 4MOTION":[0.7769,31]}},lo:{"2024":{"*":440000,"Pro 77 kWh":440000,"Pro S 86 kWh":440000},"2025":{"*":500000,"Pro 77 kWh":500000,"Pro S 86 kWh":500000,"GTX 4MOTION":560000}}},
 "ford-focus-kombi":{k:1.012,dep:0.1375,mf:0.96,src:"bl",ads:159,obs:[[2024,222400,17,4600,0.6974,1],[2023,219000,26,4200,0.6866,1],[2022,179900,16,5900,0.5641,1],[2021,159900,10,8300,0.4701,1],[2020,149000,17,10300,0.4672,1],[2019,125000,46,12000,0.3917,1],[2018,114900,27,12900,0.3716,1]],rare:{"2022":["1.5 EcoBlue 120 diesel"],"2023":["1.5 EcoBlue 120 diesel"],"2024":["1.5 EcoBlue 120 diesel"]},vr:{"2018":{"1.0 EcoBoost 125":[0.3954,9],"1.5 EcoBlue 120 diesel":[0.2676,3]},"2019":{"1.0 EcoBoost 125":[0.3789,19],"1.5 EcoBlue 120 diesel":[0.4165,4]},"2020":{"1.0 EcoBoost 125":[0.4672,9]},"2021":{"1.0 EcoBoost 125":[0.4936,6]},"2022":{"1.0 EcoBoost 125":[0.5641,11]},"2023":{"1.0 EcoBoost 125":[0.6866,18]},"2024":{"1.0 EcoBoost 125":[0.6974,12]}},lo:{"2018":{"*":75000,"1.0 EcoBoost 125":115000},"2019":{"*":115000,"1.0 EcoBoost 125":120000,"1.5 EcoBlue 120 diesel":140000},"2020":{"*":130000,"1.0 EcoBoost 125":130000},"2021":{"*":145000,"1.0 EcoBoost 125":150000},"2022":{"*":159000,"1.0 EcoBoost 125":160000},"2023":{"*":200000,"1.0 EcoBoost 125":205000},"2024":{"*":208000,"1.0 EcoBoost 125":210000},"2025":{"*":275000}}},
 "subaru-outback":{k:1.08,dep:0.09,mf:0.95,src:"bl+aum",ads:91,obs:[[2025,429700,11,800,0.9355,1],[2024,399400,31,3400,0.8695,0],[2023,377000,8,5800,0.8207,1],[2022,344500,33,7300,0.75,0],[2021,320900,8,9200,0.6986,1]],vr:{"2021":{"2.5i Boxer 169 AWD":[0.6986,8]},"2022":{"2.5i Boxer 169 AWD":[0.8251,3]},"2023":{"2.5i Boxer 169 AWD":[0.8207,8]},"2024":{"2.5i Boxer 169 AWD":[0.8488,3]},"2025":{"2.5i Boxer 169 AWD":[0.9355,11]}},lo:{"2021":{"*":300000,"2.5i Boxer 169 AWD":310000},"2022":{"*":330000,"2.5i Boxer 169 AWD":340000},"2023":{"*":350000,"2.5i Boxer 169 AWD":350000},"2024":{"*":365000,"2.5i Boxer 169 AWD":390000},"2025":{"*":400000,"2.5i Boxer 169 AWD":429000}}},
 "mercedes-e-kombi":{k:1.132,dep:0.1125,mf:1.14,src:"bl",ads:134,nk:1.05,nads:9,obs:[[2026,699900,47,1200,1.033,1],[2025,679000,36,1900,1.0213,1],[2024,582000,51,5300,0.8711,1]],vr:{"2024":{"E 220 d":[0.8261,3],"E 220 d 4MATIC":[0.8261,3],"E 300 e laddhybrid":[0.8737,27]},"2025":{"E 220 d 4MATIC":[0.9786,3],"E 300 e laddhybrid":[1.0262,16]}},lo:{"2024":{"*":539000,"E 220 d":539000,"E 220 d 4MATIC":539000,"E 300 e laddhybrid":549000},"2025":{"*":619000,"E 220 d 4MATIC":650000,"E 300 e laddhybrid":638000}}},
 "dacia-jogger":{k:0.963,dep:0.115,mf:0.86,src:"bl+aum+bk",ads:31,nk:0.98,nads:4,obs:[[2026,249000,5,600,0.8167,0],[2025,271900,11,300,0.8918,0],[2024,209400,6,4500,0.7219,1],[2023,169600,5,4200,0.6281,1],[2022,162400,4,5000,0.6152,0]],vr:{"2022":{"TCe 110 manuell":[0.6152,4]},"2023":{"TCe 110 manuell":[0.6057,3]},"2024":{"TCe 110 manuell":[0.7219,3]},"2025":{"TCe 110 manuell":[0.8704,3]}},lo:{"2022":{"*":139000,"TCe 110 manuell":139000},"2023":{"*":151000,"TCe 110 manuell":151000},"2024":{"*":155000,"TCe 110 manuell":155000},"2025":{"*":234000,"TCe 110 manuell":234000}}},
 "volvo-v90":{k:0.78,dep:0.0925,mf:1.32,src:"bl+aum",ads:793,obs:[[2025,450400,130,5000,0.6728,1],[2024,409000,122,8600,0.6125,1],[2023,376800,75,10300,0.5691,1],[2022,319900,73,10400,0.5442,1],[2021,299000,69,12200,0.5183,1],[2020,264900,85,14400,0.4653,1],[2019,219500,98,16700,0.448,1],[2018,207900,95,17100,0.3966,1],[2017,163400,27,22900,0.3094,1],[2016,199900,19,19300,0.3852,0]],rare:{"2019":["B5 AWD 250"],"2020":["T6 AWD laddhybrid 350"],"2025":["B4 197","B5 AWD 250"]},vr:{"2016":{"B4 197":[0.3657,10],"B5 AWD 250":[0.4194,9]},"2017":{"B4 197":[0.3083,12],"B5 AWD 250":[0.4177,18]},"2018":{"B4 197":[0.4008,27],"B5 AWD 250":[0.3923,3]},"2019":{"B4 197":[0.448,43]},"2020":{"B4 197":[0.4639,26],"B5 AWD 250":[0.4734,3]},"2021":{"B4 197":[0.5765,24],"B5 AWD 250":[0.5394,10],"T6 AWD laddhybrid 350":[0.4478,13]},"2022":{"B4 197":[0.6073,15],"B5 AWD 250":[0.615,11],"T6 AWD laddhybrid 350":[0.5005,23]},"2023":{"B4 197":[0.5837,6],"B5 AWD 250":[0.6504,18],"T6 AWD laddhybrid 350":[0.5683,25]},"2024":{"B4 197":[0.7115,3],"B5 AWD 250":[0.7006,9],"T6 AWD laddhybrid 350":[0.6125,38]},"2025":{"B5 AWD 250":[0.7794,3],"T6 AWD laddhybrid 350":[0.6728,38]}},lo:{"2016":{"*":151000,"B4 197":156000,"B5 AWD 250":166000},"2017":{"*":155000,"B4 197":160000,"B5 AWD 250":170000},"2018":{"*":175000,"B4 197":194000,"B5 AWD 250":174000},"2019":{"*":199000,"B4 197":200000},"2020":{"*":230000,"B4 197":230000},"2021":{"*":264000,"B4 197":264000,"B5 AWD 250":269000,"T6 AWD laddhybrid 350":269000},"2022":{"*":319000,"B4 197":303000,"B5 AWD 250":324000,"T6 AWD laddhybrid 350":324000},"2023":{"*":349000,"B4 197":310000,"B5 AWD 250":360000,"T6 AWD laddhybrid 350":371000},"2024":{"*":365000,"B4 197":335000,"B5 AWD 250":374000,"T6 AWD laddhybrid 350":389000},"2025":{"*":430000,"T6 AWD laddhybrid 350":440000}}},
 "audi-a4-avant":{k:1.172,dep:0.1475,mf:1.19,src:"bl",ads:264,obs:[[2024,319000,8,5600,0.7197,1],[2023,329000,28,8000,0.7129,1],[2022,299900,23,10100,0.6656,1],[2021,220200,16,12400,0.4735,1],[2020,234000,33,11500,0.5146,1],[2019,209400,22,15800,0.4599,1],[2018,179900,32,15600,0.4059,1],[2017,157000,34,18400,0.3833,1],[2016,139000,15,19600,0.3129,1],[2015,100000,53,20600,0.2552,1]],rare:{"2021":["35 TFSI 150 S tronic"],"2022":["35 TFSI 150 S tronic"],"2023":["35 TFSI 150 S tronic"]},vr:{"2015":{"35 TFSI 150 S tronic":[0.2552,22]},"2016":{"35 TFSI 150 S tronic":[0.37,9]},"2017":{"35 TFSI 150 S tronic":[0.3834,5]},"2018":{"35 TFSI 150 S tronic":[0.3633,4]},"2021":{"40 TFSI quattro 204":[0.4735,13],"40 TDI quattro 204":[0.4735,13]},"2022":{"40 TFSI quattro 204":[0.6656,22],"40 TDI quattro 204":[0.6656,22]},"2023":{"40 TFSI quattro 204":[0.7129,25],"40 TDI quattro 204":[0.7129,25]},"2024":{"40 TFSI quattro 204":[0.7197,8],"40 TDI quattro 204":[0.7197,8]}},lo:{"2015":{"*":90000,"35 TFSI 150 S tronic":95000},"2016":{"*":130000,"35 TFSI 150 S tronic":119000},"2017":{"*":140000,"35 TFSI 150 S tronic":140000},"2018":{"*":160000},"2019":{"*":185000},"2020":{"*":210000},"2021":{"*":215000,"40 TFSI quattro 204":239000,"40 TDI quattro 204":239000},"2022":{"*":274000,"40 TFSI quattro 204":284000,"40 TDI quattro 204":284000},"2023":{"*":280000,"40 TFSI quattro 204":290000,"40 TDI quattro 204":290000},"2024":{"*":310000,"40 TFSI quattro 204":319000,"40 TDI quattro 204":319000}}},
 "audi-a6-avant":{k:0.807,dep:0.1125,mf:1.16,src:"bl",ads:337,nk:0.89,nads:40,obs:[[2026,599900,24,1000,0.7887,1],[2025,469000,56,3000,0.7117,1],[2024,404900,27,6700,0.6208,1],[2023,339000,59,5200,0.5303,1],[2022,349900,26,8200,0.4884,1],[2021,329900,16,8600,0.4966,1],[2020,284500,35,13500,0.4234,1],[2019,239400,43,14200,0.3711,1],[2018,180000,51,17100,0.3679,1]],rare:{"2019":["RS 6 Avant 630"],"2021":["50 TFSI e quattro laddhybrid 299"]},vr:{"2018":{"40 TDI quattro 204":[0.3679,4],"RS 6 Avant 630":[0.4478,7]},"2019":{"40 TDI quattro 204":[0.3711,24]},"2020":{"40 TDI quattro 204":[0.3893,21],"50 TFSI e quattro laddhybrid 299":[0.5288,3],"RS 6 Avant 630":[0.7163,6]},"2021":{"40 TDI quattro 204":[0.4549,9],"RS 6 Avant 630":[0.7117,5]},"2022":{"40 TDI quattro 204":[0.4752,13],"50 TFSI e quattro laddhybrid 299":[0.4501,5],"RS 6 Avant 630":[0.7218,7]},"2023":{"40 TDI quattro 204":[0.5178,34],"50 TFSI e quattro laddhybrid 299":[0.45,3],"RS 6 Avant 630":[0.9031,7]},"2024":{"40 TDI quattro 204":[0.6286,10],"50 TFSI e quattro laddhybrid 299":[0.4876,7],"RS 6 Avant 630":[0.9569,6]},"2025":{"40 TDI quattro 204":[0.6866,44],"50 TFSI e quattro laddhybrid 299":[0.7686,3],"RS 6 Avant 630":[0.9963,6]}},lo:{"2018":{"*":160000,"40 TDI quattro 204":220000,"RS 6 Avant 630":569000},"2019":{"*":230000,"40 TDI quattro 204":230000},"2020":{"*":254000,"40 TDI quattro 204":254000,"50 TFSI e quattro laddhybrid 299":336000,"RS 6 Avant 630":864000},"2021":{"*":293000,"40 TDI quattro 204":280000,"RS 6 Avant 630":882000},"2022":{"*":299000,"40 TDI quattro 204":299000,"50 TFSI e quattro laddhybrid 299":343000,"RS 6 Avant 630":900000},"2023":{"*":333000,"40 TDI quattro 204":333000,"50 TFSI e quattro laddhybrid 299":350000,"RS 6 Avant 630":1135000},"2024":{"*":390000,"40 TDI quattro 204":370000,"50 TFSI e quattro laddhybrid 299":379000,"RS 6 Avant 630":1159000},"2025":{"*":400000,"40 TDI quattro 204":419000,"50 TFSI e quattro laddhybrid 299":589000,"RS 6 Avant 630":1300000}}},
 "vw-passat-b8":{k:1.147,dep:0.1575,mf:1.25,src:"bl",ads:721,obs:[[2023,281400,52,9000,0.6374,1],[2022,249400,56,13100,0.5704,1],[2021,219900,59,13000,0.4959,1],[2020,209900,68,12600,0.4739,1],[2019,187000,55,15600,0.4227,1],[2018,157800,111,16500,0.3612,1],[2017,135000,103,18500,0.3135,1],[2016,118500,85,22000,0.2652,1],[2015,94900,132,21800,0.2459,1]],rare:{"2015":["GTE laddhybrid 218"]},vr:{"2015":{"2.0 TDI 150 DSG":[0.2486,13],"2.0 TDI 190 4MOTION":[0.2449,16]},"2016":{"2.0 TDI 150 DSG":[0.261,11],"GTE laddhybrid 218":[0.294,5],"2.0 TDI 190 4MOTION":[0.2618,22]},"2017":{"2.0 TDI 150 DSG":[0.2996,17],"GTE laddhybrid 218":[0.3164,15],"2.0 TDI 190 4MOTION":[0.3354,13]},"2018":{"2.0 TDI 150 DSG":[0.3481,11],"GTE laddhybrid 218":[0.3595,22],"2.0 TDI 190 4MOTION":[0.4028,15]},"2019":{"2.0 TDI 150 DSG":[0.4102,16],"GTE laddhybrid 218":[0.396,5],"2.0 TDI 190 4MOTION":[0.4228,26]},"2020":{"2.0 TDI 150 DSG":[0.5101,11],"GTE laddhybrid 218":[0.4713,26],"2.0 TDI 190 4MOTION":[0.5144,13]},"2021":{"2.0 TDI 150 DSG":[0.4841,6],"GTE laddhybrid 218":[0.4964,14],"2.0 TDI 190 4MOTION":[0.5088,26]},"2022":{"2.0 TDI 150 DSG":[0.5718,7],"GTE laddhybrid 218":[0.5429,17],"2.0 TDI 190 4MOTION":[0.5795,32]},"2023":{"2.0 TDI 150 DSG":[0.6942,16],"GTE laddhybrid 218":[0.6334,27],"2.0 TDI 190 4MOTION":[0.6914,9]}},lo:{"2015":{"*":75000,"2.0 TDI 150 DSG":90000,"2.0 TDI 190 4MOTION":105000},"2016":{"*":105000,"2.0 TDI 150 DSG":107000,"GTE laddhybrid 218":119000,"2.0 TDI 190 4MOTION":110000},"2017":{"*":110000,"2.0 TDI 150 DSG":110000,"GTE laddhybrid 218":125000,"2.0 TDI 190 4MOTION":139000},"2018":{"*":140000,"2.0 TDI 150 DSG":140000,"GTE laddhybrid 218":147000,"2.0 TDI 190 4MOTION":156000},"2019":{"*":160000,"2.0 TDI 150 DSG":145000,"GTE laddhybrid 218":170000,"2.0 TDI 190 4MOTION":180000},"2020":{"*":190000,"2.0 TDI 150 DSG":186000,"GTE laddhybrid 218":195000,"2.0 TDI 190 4MOTION":210000},"2021":{"*":200000,"2.0 TDI 150 DSG":190000,"GTE laddhybrid 218":219000,"2.0 TDI 190 4MOTION":220000},"2022":{"*":225000,"2.0 TDI 150 DSG":225000,"GTE laddhybrid 218":229000,"2.0 TDI 190 4MOTION":245000},"2023":{"*":269000,"2.0 TDI 150 DSG":279000,"GTE laddhybrid 218":280000,"2.0 TDI 190 4MOTION":300000}}},
 "skoda-octavia-3":{k:1.75,dep:0.1625,mf:1.07,src:"bl",ads:114,obs:[[2020,189900,9,11500,0.7528,1],[2019,134400,13,19000,0.5365,1],[2018,149900,18,16000,0.5395,1],[2017,139800,11,17400,0.5071,1],[2016,119900,15,17700,0.4431,1],[2015,109000,14,19400,0.3767,1],[2014,82400,23,18200,0.3007,1],[2013,83700,11,17700,0.3103,1]],vr:{"2014":{"1.4 TSI 150":[0.2963,9],"2.0 TDI 150 DSG":[0.2963,9],"2.0 TDI 184 4x4":[0.3129,4]},"2015":{"1.4 TSI 150":[0.3763,4],"2.0 TDI 150 DSG":[0.3763,4],"2.0 TDI 184 4x4":[0.3804,6]},"2016":{"1.4 TSI 150":[0.4449,13],"2.0 TDI 150 DSG":[0.4449,13],"2.0 TDI 184 4x4":[0.5135,6]},"2017":{"1.4 TSI 150":[0.5127,4],"2.0 TDI 150 DSG":[0.5127,4],"2.0 TDI 184 4x4":[0.4496,5]},"2018":{"1.4 TSI 150":[0.5349,11],"2.0 TDI 150 DSG":[0.5349,11],"2.0 TDI 184 4x4":[0.5441,3]},"2019":{"1.4 TSI 150":[0.4783,7],"2.0 TDI 150 DSG":[0.4783,7],"2.0 TDI 184 4x4":[0.6574,3]},"2020":{"1.4 TSI 150":[0.7528,6],"2.0 TDI 150 DSG":[0.7528,6],"2.0 TDI 184 4x4":[0.6461,3]}},lo:{"2013":{"*":40000},"2014":{"*":65000,"1.4 TSI 150":70000,"2.0 TDI 150 DSG":70000,"2.0 TDI 184 4x4":90000},"2015":{"*":68000,"1.4 TSI 150":80000,"2.0 TDI 150 DSG":80000,"2.0 TDI 184 4x4":98000},"2016":{"*":88000,"1.4 TSI 150":110000,"2.0 TDI 150 DSG":110000,"2.0 TDI 184 4x4":100000},"2017":{"*":104000,"1.4 TSI 150":117000,"2.0 TDI 150 DSG":117000,"2.0 TDI 184 4x4":140000},"2018":{"*":107000,"1.4 TSI 150":120000,"2.0 TDI 150 DSG":120000,"2.0 TDI 184 4x4":160000},"2019":{"*":120000,"1.4 TSI 150":140000,"2.0 TDI 150 DSG":140000,"2.0 TDI 184 4x4":175000},"2020":{"*":149000,"1.4 TSI 150":190000,"2.0 TDI 150 DSG":190000}}},
 "toyota-auris-ts":{k:1.43,dep:0.1025,mf:0.93,src:"bl",ads:198,obs:[[2018,144900,18,17200,0.6401,1],[2017,149400,29,14600,0.6247,1],[2016,149900,39,13500,0.6409,1],[2015,120000,43,16000,0.5165,1],[2014,119700,39,17600,0.5019,1],[2013,109900,30,13000,0.4543,1]],vr:{"2013":{"Hybrid 136":[0.4543,13]},"2014":{"Hybrid 136":[0.5019,20]},"2015":{"Hybrid 136":[0.5165,18]},"2016":{"Hybrid 136":[0.6409,18]},"2017":{"Hybrid 136":[0.6247,14]},"2018":{"Hybrid 136":[0.6401,8]}},lo:{"2013":{"*":87000,"Hybrid 136":90000},"2014":{"*":98000,"Hybrid 136":117000},"2015":{"*":100000,"Hybrid 136":120000},"2016":{"*":116000,"Hybrid 136":145000},"2017":{"*":119000,"Hybrid 136":149000},"2018":{"*":155000,"Hybrid 136":160000}}},
 "volvo-v70":{k:1.442,dep:0.155,mf:1.3,src:"bl",ads:712,obs:[[2016,114900,58,24200,0.3474,1],[2015,99900,91,25000,0.2812,1],[2014,95000,60,27200,0.2738,1],[2013,89000,73,27600,0.2787,1],[2012,84900,61,25000,0.2429,1],[2011,69900,80,28600,0.2249,1],[2010,50000,80,31900,0.1385,1],[2009,42900,90,29300,0.1574,1],[2008,43500,119,29900,0.15,1]],rare:{"2014":["T4 190"],"2015":["T4 190"]},vr:{"2008":{"D4 181":[0.135,13],"T4 190":[0.1425,16]},"2009":{"D4 181":[0.1405,11],"T4 190":[0.1589,20]},"2010":{"D4 181":[0.1385,25],"T4 190":[0.2415,3]},"2011":{"D4 181":[0.2249,6]},"2012":{"D4 181":[0.2429,14]},"2013":{"D4 181":[0.2787,11]},"2014":{"D4 181":[0.2675,19]},"2015":{"D4 181":[0.2812,45]},"2016":{"D4 181":[0.3376,25],"T4 190":[0.5127,4]}},lo:{"2008":{"*":30000,"D4 181":23000,"T4 190":18000},"2009":{"*":34000,"D4 181":24000,"T4 190":19000},"2010":{"*":35000,"D4 181":45000,"T4 190":20000},"2011":{"*":40000,"D4 181":50000},"2012":{"*":50000,"D4 181":55000},"2013":{"*":65000,"D4 181":70000},"2014":{"*":78000,"D4 181":93000},"2015":{"*":80000,"D4 181":95000},"2016":{"*":100000,"D4 181":115000,"T4 190":79000}}},
 "vw-id-buzz":{k:0.926,dep:0.135,mf:1.19,src:"bl+aum",ads:85,nk:0.965,nads:7,obs:[[2026,639900,6,1600,0.8442,0],[2025,559800,22,1500,0.772,1],[2024,429800,15,6100,0.6444,1],[2023,409000,42,7500,0.6132,1]],vr:{"2023":{"Pro 77 kWh 204":[0.6132,42]},"2024":{"Pro 77 kWh 204":[0.6439,13],"Pro 86 kWh 286":[0.8994,3]},"2025":{"Pro 86 kWh 286":[0.7488,14],"GTX 4MOTION 340":[0.8378,6]}},lo:{"2022":{"*":377000},"2023":{"*":385000,"Pro 77 kWh 204":399000},"2024":{"*":410000,"Pro 77 kWh 204":410000,"Pro 86 kWh 286":489000},"2025":{"*":499000,"Pro 86 kWh 286":499000,"GTX 4MOTION 340":609000}}},
 "skoda-superb-3":{k:1.356,dep:0.175,mf:1.26,src:"bl",ads:136,obs:[[2023,299800,28,9300,0.6592,1],[2022,297400,10,10800,0.6426,1],[2021,259900,25,12100,0.5768,1],[2020,229800,25,12100,0.5227,1],[2019,198800,8,13700,0.4521,1],[2018,139900,8,18300,0.3295,1],[2017,158900,6,20300,0.3613,1],[2016,132000,7,18000,0.3002,1],[2015,89900,19,22600,0.2044,1]],rare:{"2022":["2.0 TDI 150 DSG"]},vr:{"2016":{"2.0 TDI 150 DSG":[0.3002,3]},"2017":{"2.0 TDI 150 DSG":[0.3613,5]},"2018":{"2.0 TDI 150 DSG":[0.3295,4]},"2019":{"2.0 TDI 150 DSG":[0.4521,7]},"2020":{"2.0 TDI 150 DSG":[0.5227,6],"iV laddhybrid 218":[0.5213,7],"2.0 TDI 200 4x4":[0.5376,11]},"2021":{"2.0 TDI 150 DSG":[0.5912,3],"iV laddhybrid 218":[0.5677,13],"2.0 TDI 200 4x4":[0.5988,8]},"2022":{"iV laddhybrid 218":[0.6556,3],"2.0 TDI 200 4x4":[0.5969,7]},"2023":{"2.0 TDI 150 DSG":[0.659,3],"iV laddhybrid 218":[0.6552,18],"2.0 TDI 200 4x4":[0.7456,7]}},lo:{"2015":{"*":80000},"2016":{"*":117000,"2.0 TDI 150 DSG":124000},"2017":{"*":120000,"2.0 TDI 150 DSG":137000},"2018":{"*":150000,"2.0 TDI 150 DSG":140000},"2019":{"*":190000,"2.0 TDI 150 DSG":190000},"2020":{"*":215000,"2.0 TDI 150 DSG":229000,"iV laddhybrid 218":229000,"2.0 TDI 200 4x4":220000},"2021":{"*":237000,"2.0 TDI 150 DSG":245000,"iV laddhybrid 218":239000,"2.0 TDI 200 4x4":258000},"2022":{"*":284000,"iV laddhybrid 218":294000,"2.0 TDI 200 4x4":264000},"2023":{"*":290000,"2.0 TDI 150 DSG":272000,"iV laddhybrid 218":300000,"2.0 TDI 200 4x4":270000}}},
 "bmw-5-touring":{k:0.946,dep:0.14,mf:1.33,src:"bl",ads:297,obs:[[2023,369000,46,9000,0.5598,1],[2022,329000,36,11100,0.485,1],[2021,289900,35,12600,0.4437,1],[2020,279000,53,12800,0.4743,1],[2019,235000,36,15400,0.42,1],[2018,199700,47,19900,0.3444,1],[2017,158000,44,18500,0.2642,1]],rare:{"2017":["540i xDrive 340"],"2023":["540i xDrive 340"],"2022":["540i xDrive 340"]},vr:{"2017":{"520d xDrive 190":[0.2642,31]},"2018":{"520d xDrive 190":[0.3242,24],"540i xDrive 340":[0.5182,12]},"2019":{"520d xDrive 190":[0.417,26],"540i xDrive 340":[0.5813,4]},"2020":{"520d xDrive 190":[0.4743,27],"540i xDrive 340":[0.6677,5]},"2023":{"520d xDrive 190":[0.586,4],"530e laddhybrid 292":[0.552,20]},"2021":{"520d xDrive 190":[0.5,19],"530e laddhybrid 292":[0.4437,28],"540i xDrive 340":[0.63,3]},"2022":{"520d xDrive 190":[0.569,27],"530e laddhybrid 292":[0.485,31]}},lo:{"2017":{"*":135000,"520d xDrive 190":150000},"2018":{"*":185000,"520d xDrive 190":200000,"540i xDrive 340":300000},"2019":{"*":200000,"520d xDrive 190":225000,"540i xDrive 340":380000},"2020":{"*":250000,"520d xDrive 190":259000,"540i xDrive 340":440000},"2023":{"*":330000,"520d xDrive 190":340000,"530e laddhybrid 292":349000},"2021":{"*":260000,"520d xDrive 190":278000,"530e laddhybrid 292":270000},"2022":{"*":269000,"520d xDrive 190":315000,"530e laddhybrid 292":279000}}},
 "mercedes-e-kombi-w213":{k:1.62,dep:0.2025,mf:1.44,src:"bl",ads:220,obs:[[2023,389000,32,8800,0.7129,1],[2022,359900,20,11000,0.6237,1],[2021,319000,59,13200,0.5836,1],[2020,275000,31,16300,0.5526,1],[2019,249500,19,17000,0.4741,1],[2018,172200,24,30800,0.3166,1],[2017,158400,12,27600,0.3034,1],[2016,112000,23,29600,0.2102,1]],rare:{"2017":["AMG E 53 4MATIC+"],"2018":["AMG E 53 4MATIC+"],"2020":["AMG E 53 4MATIC+"],"2021":["AMG E 53 4MATIC+"],"2023":["AMG E 53 4MATIC+"]},vr:{"2016":{"E 220 d 4MATIC":[0.4464,10]},"2017":{"E 220 d 4MATIC":[0.3034,6]},"2018":{"E 220 d 4MATIC":[0.3166,12]},"2019":{"E 220 d 4MATIC":[0.4691,11],"AMG E 53 4MATIC+":[0.5282,4]},"2020":{"E 220 d 4MATIC":[0.5442,17]},"2021":{"E 220 d 4MATIC":[0.6194,18],"E 300 e laddhybrid 320":[0.5322,19]},"2022":{"E 220 d 4MATIC":[0.6192,5],"E 300 e laddhybrid 320":[0.6282,9],"AMG E 53 4MATIC+":[0.7552,5]},"2023":{"E 220 d 4MATIC":[0.7194,11],"E 300 e laddhybrid 320":[0.6798,14]}},lo:{"2016":{"*":112000,"E 220 d 4MATIC":182000},"2017":{"*":166000,"E 220 d 4MATIC":186000},"2018":{"*":170000,"E 220 d 4MATIC":190000},"2019":{"*":245000,"E 220 d 4MATIC":249000,"AMG E 53 4MATIC+":400000},"2020":{"*":250000,"E 220 d 4MATIC":270000},"2021":{"*":280000,"E 220 d 4MATIC":300000,"E 300 e laddhybrid 320":298000},"2022":{"*":350000,"E 220 d 4MATIC":350000,"E 300 e laddhybrid 320":360000,"AMG E 53 4MATIC+":479000},"2023":{"*":380000,"E 220 d 4MATIC":389000,"E 300 e laddhybrid 320":389000}}},
 "volvo-v70-2":{k:0.875,dep:0.1375,mf:1.05,src:"bl",ads:154,obs:[[2007,34700,69,31200,0.0901,1],[2006,34000,54,28800,0.1055,1],[2005,29400,31,32600,0.078,1]],rare:{"2005":["D5 185"]},vr:{"2005":{"2.4 140":[0.0938,12],"2.5T AWD 210":[0.0641,7]},"2006":{"2.4 140":[0.0955,27],"D5 185":[0.1186,6],"2.5T AWD 210":[0.1111,11]},"2007":{"2.4 140":[0.1061,11],"D5 185":[0.0727,11],"2.5T AWD 210":[0.0972,7]}},lo:{"2005":{"*":17000,"2.4 140":19000,"2.5T AWD 210":20000},"2006":{"*":22000,"2.4 140":23000,"D5 185":23000,"2.5T AWD 210":29000},"2007":{"*":24000,"2.4 140":24000,"D5 185":24000,"2.5T AWD 210":35000}}},
 "volvo-xc70":{k:1.089,dep:0.13,mf:1.5,src:"bl",ads:176,obs:[[2016,127000,21,29000,0.3397,1],[2015,119200,18,31700,0.3206,1],[2014,98800,18,31400,0.2772,1],[2013,94900,24,32200,0.2565,1],[2012,80000,16,34200,0.214,1],[2011,75000,18,32500,0.1922,1],[2010,87400,18,28200,0.2263,1],[2009,55000,13,34000,0.1464,1],[2008,62200,30,33200,0.1697,1]],rare:{"2008":["D5 AWD 220","T6 AWD 304"],"2009":["D5 AWD 220","T6 AWD 304"],"2014":["T6 AWD 304"],"2015":["D5 AWD 220","T6 AWD 304"],"2016":["T6 AWD 304"]},vr:{"2008":{"D4 AWD 181":[0.1664,26]},"2009":{"D4 AWD 181":[0.1464,12]},"2011":{"D5 AWD 220":[0.2581,4]},"2012":{"D5 AWD 220":[0.1956,7]},"2013":{"D4 AWD 181":[0.4753,3],"D5 AWD 220":[0.2579,4]},"2014":{"D4 AWD 181":[0.2853,11],"D5 AWD 220":[0.4644,7]},"2015":{"D4 AWD 181":[0.3178,16],"D5 AWD 220":[0.3666,3]},"2016":{"D4 AWD 181":[0.3397,15],"D5 AWD 220":[0.4886,4]}},lo:{"2008":{"*":39000,"D4 AWD 181":50000},"2009":{"*":50000,"D4 AWD 181":55000},"2010":{"*":65000},"2011":{"*":70000,"D5 AWD 220":78000},"2012":{"*":75000,"D5 AWD 220":80000},"2013":{"*":90000,"D4 AWD 181":82000,"D5 AWD 220":99000},"2014":{"*":95000,"D4 AWD 181":109000,"D5 AWD 220":114000},"2015":{"*":119000,"D4 AWD 181":129000},"2016":{"*":130000,"D4 AWD 181":140000,"D5 AWD 220":200000}}},
 "volvo-v60-1":{k:1.75,dep:0.1675,mf:1.2,src:"bl",ads:561,obs:[[2018,175000,89,14800,0.6097,1],[2017,134900,66,18800,0.4917,1],[2016,109900,64,22700,0.3727,1],[2015,109900,75,22600,0.3246,1],[2014,94000,77,22800,0.2868,1],[2013,87000,64,22800,0.2637,1],[2012,75400,57,24700,0.2384,1],[2011,69900,69,24300,0.2714,1]],rare:{"2014":["T4 190"],"2015":["D6 AWD laddhybrid 283"],"2016":["D4 181"],"2017":["D4 181","D6 AWD laddhybrid 283"]},vr:{"2011":{"D4 181":[0.2714,3]},"2013":{"D4 181":[0.2629,5]},"2014":{"D4 181":[0.2959,18],"D6 AWD laddhybrid 283":[0.2246,3]},"2015":{"D4 181":[0.3173,26],"T4 190":[0.4405,13]},"2016":{"T4 190":[0.3727,24],"D6 AWD laddhybrid 283":[0.2736,5]},"2017":{"T4 190":[0.4917,29]},"2018":{"T4 190":[0.6097,17]}},lo:{"2011":{"*":53000,"D4 181":70000},"2012":{"*":55000},"2013":{"*":68000,"D4 181":75000},"2014":{"*":75000,"D4 181":95000,"D6 AWD laddhybrid 283":100000},"2015":{"*":90000,"D4 181":100000,"T4 190":107000},"2016":{"*":99000,"T4 190":110000,"D6 AWD laddhybrid 283":135000},"2017":{"*":120000,"T4 190":135000},"2018":{"*":159000,"T4 190":184000}}},
 "volvo-v50":{k:1.348,dep:0.16,mf:0.94,src:"bl",ads:478,obs:[[2012,54900,77,21100,0.215,1],[2011,42500,92,22500,0.1664,1],[2010,35000,72,22800,0.1527,1],[2009,28000,74,24000,0.1136,1],[2008,30000,64,26000,0.1175,1],[2007,29000,44,23400,0.1171,1],[2006,24900,31,26000,0.0899,1],[2005,25000,24,25400,0.0945,1]],rare:{"2009":["T5 230"]},vr:{"2005":{"1.8 125":[0.1053,7],"2.0D 136":[0.0945,14],"T5 230":[0.082,3]},"2006":{"1.8 125":[0.0881,14],"2.0D 136":[0.0941,10],"T5 230":[0.0917,3]},"2007":{"1.8 125":[0.1057,16],"2.0D 136":[0.1353,15],"T5 230":[0.1335,4]},"2008":{"1.8 125":[0.1175,24],"2.0D 136":[0.1161,28],"T5 230":[0.1071,4]},"2009":{"1.8 125":[0.1097,25],"2.0D 136":[0.1207,14]},"2010":{"1.8 125":[0.1251,6],"2.0D 136":[0.1665,7]}},lo:{"2005":{"*":16000,"1.8 125":17000,"2.0D 136":19000,"T5 230":19000},"2006":{"*":17000,"1.8 125":18000,"2.0D 136":20000,"T5 230":20000},"2007":{"*":20000,"1.8 125":23000,"2.0D 136":22000,"T5 230":36000},"2008":{"*":22000,"1.8 125":24000,"2.0D 136":23000},"2009":{"*":23000,"1.8 125":25000,"2.0D 136":24000},"2010":{"*":29000,"1.8 125":29000,"2.0D 136":45000},"2011":{"*":30000},"2012":{"*":45000}}},
 "saab-93-sc":{k:1.75,dep:0.1825,mf:0.86,src:"bl+au+bk",ads:294,obs:[[2011,47000,20,21600,0.1853,1],[2010,42900,31,20700,0.1884,1],[2009,35000,45,25000,0.1182,1],[2008,26000,49,28200,0.1004,1],[2007,25000,32,27200,0.0946,1],[2006,22900,31,23900,0.0786,1],[2005,25300,86,24000,0.0859,0]],rare:{"2008":["2.8 V6 Turbo Aero 255"],"2010":["2.8 V6 Turbo Aero 255"]},vr:{"2005":{"1.8t 150":[0.0911,3],"1.9 TiD 150":[0.0911,3]},"2006":{"1.8t 150":[0.0772,11],"1.9 TiD 150":[0.0772,11],"2.8 V6 Turbo Aero 255":[0.1146,4]},"2007":{"1.8t 150":[0.0946,12],"1.9 TiD 150":[0.0946,12],"2.8 V6 Turbo Aero 255":[0.1036,3]},"2008":{"1.8t 150":[0.1004,19],"1.9 TiD 150":[0.1004,19]},"2009":{"1.8t 150":[0.1182,14],"1.9 TiD 150":[0.1182,14]},"2010":{"1.8t 150":[0.1856,13],"1.9 TiD 150":[0.1856,13]}},lo:{"2005":{"*":15000,"1.8t 150":18000,"1.9 TiD 150":18000},"2006":{"*":16000,"1.8t 150":19000,"1.9 TiD 150":19000,"2.8 V6 Turbo Aero 255":18000},"2007":{"*":17000,"1.8t 150":20000,"1.9 TiD 150":20000,"2.8 V6 Turbo Aero 255":19000},"2008":{"*":18000,"1.8t 150":21000,"1.9 TiD 150":21000},"2009":{"*":22000,"1.8t 150":22000,"1.9 TiD 150":22000},"2010":{"*":38000,"1.8t 150":38000,"1.9 TiD 150":38000},"2011":{"*":40000}}},
 "saab-95-sc":{k:1.571,dep:0.17,mf:0.94,src:"bl+aum",ads:133,obs:[[2010,49900,25,22700,0.1721,0],[2009,36700,18,23400,0.1324,1],[2008,25900,25,25600,0.0978,1],[2007,30000,25,26200,0.11,1],[2006,22000,23,24300,0.0786,1],[2005,29500,17,21700,0.099,1]],rare:{"2006":["2.3T Aero 260"],"2008":["2.3T Aero 260"],"2009":["2.3T Aero 260"]},vr:{"2005":{"2.3t 185":[0.0944,5],"1.9 TiD 150":[0.1063,6]},"2006":{"2.3t 185":[0.2543,3],"1.9 TiD 150":[0.0822,16]},"2007":{"2.3t 185":[0.1036,8],"1.9 TiD 150":[0.1072,13]},"2008":{"2.3t 185":[0.1,13],"1.9 TiD 150":[0.0857,8]},"2009":{"2.3t 185":[0.1401,11],"1.9 TiD 150":[0.1247,3]},"2010":{"2.3t 185":[0.1884,3],"1.9 TiD 150":[0.1697,4]}},lo:{"2005":{"*":14000,"2.3t 185":16000,"1.9 TiD 150":14000},"2006":{"*":15000,"2.3t 185":17000,"1.9 TiD 150":15000},"2007":{"*":16000,"2.3t 185":18000,"1.9 TiD 150":16000},"2008":{"*":17000,"2.3t 185":25000,"1.9 TiD 150":17000},"2009":{"*":18000,"2.3t 185":32000,"1.9 TiD 150":18000},"2010":{"*":25000,"2.3t 185":36000,"1.9 TiD 150":25000}}},
 "tesla-model-3":{k:1.181,dep:0.1575,mf:1.05,src:"bl+aum",ads:144,obs:[[2025,469500,7,3700,1.0425,0],[2024,428400,24,4800,0.8201,1],[2023,334000,16,8400,0.6833,1],[2022,325000,13,8200,0.5507,1],[2021,294900,30,9800,0.5086,1],[2020,244800,26,12300,0.46,1],[2019,232400,28,12600,0.4259,1]],vr:{"2019":{"RWD":[0.4753,8],"Long Range AWD":[0.4258,16],"Performance":[0.3554,3]},"2020":{"RWD":[0.5219,12],"Long Range AWD":[0.4327,7],"Performance":[0.4197,6]},"2021":{"RWD":[0.5979,5],"Long Range AWD":[0.5126,19],"Performance":[0.453,6]},"2022":{"RWD":[0.6999,6],"Long Range AWD":[0.53,9],"Performance":[0.5476,4]},"2023":{"RWD":[0.7424,8],"Long Range AWD":[0.5969,6]},"2024":{"RWD":[0.8933,8],"Long Range AWD":[0.7351,12],"Performance":[0.8283,4]},"2025":{"RWD":[1.043,6]}},lo:{"2019":{"*":219000,"RWD":200000,"Long Range AWD":230000,"Performance":235000},"2020":{"*":225000,"RWD":220000,"Long Range AWD":264000,"Performance":260000},"2021":{"*":275000,"RWD":256000,"Long Range AWD":290000,"Performance":299000},"2022":{"*":305000,"RWD":300000,"Long Range AWD":322000,"Performance":350000},"2023":{"*":320000,"RWD":320000,"Long Range AWD":329000},"2024":{"*":399000,"RWD":395000,"Long Range AWD":479000,"Performance":530000},"2025":{"*":449000,"RWD":449000}}},
 "polestar-2":{k:0.832,dep:0.1025,mf:1.25,src:"bl+au+aum",ads:134,nk:0.972,nads:24,obs:[[2026,554900,14,1000,0.848,0],[2025,494400,6,3700,0.7687,1],[2024,434800,28,5700,0.6609,1],[2023,350400,54,8200,0.5494,1],[2022,321500,16,6400,0.5602,1],[2021,317900,16,10400,0.4815,1],[2020,332900,0,null,0.5385,0]],rare:{"2021":["Standard Range Single Motor","Long Range Single Motor"],"2025":["Standard Range Single Motor"]},vr:{"2020":{"Long Range Dual Motor":[0.5148,3]},"2021":{"Long Range Dual Motor":[0.48,13]},"2022":{"Standard Range Single Motor":[0.5445,6],"Long Range Single Motor":[0.4755,3],"Long Range Dual Motor":[0.5602,5]},"2023":{"Standard Range Single Motor":[0.5721,7],"Long Range Single Motor":[0.5568,20],"Long Range Dual Motor":[0.5377,18]},"2024":{"Standard Range Single Motor":[0.6351,3],"Long Range Single Motor":[0.6609,10],"Long Range Dual Motor":[0.6737,10]},"2025":{"Long Range Single Motor":[0.7383,3],"Long Range Dual Motor":[0.7687,7]}},lo:{"2020":{"*":288000,"Long Range Dual Motor":302000},"2021":{"*":294000,"Long Range Dual Motor":309000},"2022":{"*":300000,"Standard Range Single Motor":289000,"Long Range Dual Motor":339000},"2023":{"*":330000,"Standard Range Single Motor":295000,"Long Range Single Motor":340000,"Long Range Dual Motor":366000},"2024":{"*":395000,"Long Range Single Motor":399000,"Long Range Dual Motor":449000},"2025":{"*":485000,"Long Range Single Motor":485000,"Long Range Dual Motor":500000}}},
 "byd-seal":{k:0.965,dep:0.1275,mf:0.75,src:"bk+fi",ads:44,obs:[[2026,546100,7,600,0.9257,0],[2025,469900,33,900,0.7965,0],[2024,454900,4,800,0.7711,0]],lo:{"2025":{"*":400000}}},
 "toyota-camry":{k:0.865,dep:0.06,mf:1.32,src:"aum+bk",ads:35,obs:[[2024,304900,8,12200,0.7384,0],[2023,299200,5,11900,0.7443,0],[2022,279900,6,10400,0.6778,0],[2021,239300,8,14400,0.5795,0],[2020,264900,4,11600,0.6657,0],[2019,257100,4,10900,0.6226,0]],vr:{"2019":{"Hybrid 230":[0.6657,3]},"2020":{"Hybrid 230":[0.6657,4]},"2021":{"Hybrid 230":[0.5718,3]},"2022":{"Hybrid 230":[0.5403,3]},"2023":{"Hybrid 230":[0.6988,4]},"2024":{"Hybrid 230":[0.6785,3]}},lo:{"2019":{"*":215000,"Hybrid 230":215000},"2020":{"*":220000,"Hybrid 230":220000},"2021":{"*":225000,"Hybrid 230":225000},"2022":{"*":266000},"2023":{"*":284000},"2024":{"*":304000}}},
 "hyundai-ioniq6":{k:0.972,dep:0.1375,mf:0.85,src:"aum+fi",ads:14,obs:[[2024,394300,8,3000,0.6859,0],[2023,389000,6,5000,0.6275,0]],vr:{"2023":{"Long Range AWD":[0.6335,5]}},lo:{"2023":{"*":379000,"Long Range AWD":379000}}},
 "bmw-3":{k:0.857,dep:0.1075,mf:1.08,src:"bl+aum+bk",ads:391,obs:[[2026,559900,50,600,0.7824,0],[2025,479000,22,2600,0.7477,1],[2024,484700,30,4300,0.7662,0],[2023,389800,58,6600,0.6229,1],[2022,299000,43,9200,0.4726,0],[2021,279900,93,10100,0.4848,1],[2020,289900,78,11500,0.4466,1],[2019,299200,17,10300,0.5065,1]],rare:{"2019":["330e laddhybrid 292","M340i xDrive 374"],"2020":["M340i xDrive 374"],"2021":["M340i xDrive 374"],"2023":["320d xDrive 190","M340i xDrive 374"],"2024":["M340i xDrive 374"],"2025":["M340i xDrive 374"]},vr:{"2019":{"320i 184":[0.4708,5],"320d xDrive 190":[0.4758,13]},"2020":{"320i 184":[0.4137,4],"330e laddhybrid 292":[0.4369,23],"320d xDrive 190":[0.5134,4]},"2021":{"320i 184":[0.5408,9],"330e laddhybrid 292":[0.4448,9],"320d xDrive 190":[0.5039,4]},"2022":{"320i 184":[0.6576,5],"330e laddhybrid 292":[0.4783,3]},"2023":{"320i 184":[0.6307,3],"330e laddhybrid 292":[0.6157,6]},"2024":{"320i 184":[0.7896,5],"330e laddhybrid 292":[0.6867,3]},"2025":{"330e laddhybrid 292":[0.7477,13]}},lo:{"2019":{"*":235000,"320i 184":240000,"320d xDrive 190":235000},"2020":{"*":240000,"320i 184":258000,"330e laddhybrid 292":240000,"320d xDrive 190":240000},"2021":{"*":264000,"320i 184":264000,"330e laddhybrid 292":264000,"320d xDrive 190":280000},"2022":{"*":270000,"320i 184":270000,"330e laddhybrid 292":270000},"2023":{"*":350000,"330e laddhybrid 292":365000},"2024":{"*":435000,"320i 184":435000,"330e laddhybrid 292":459000},"2025":{"*":469000,"330e laddhybrid 292":469000}}},
 "bmw-i4":{k:0.927,dep:0.1375,mf:1.6,src:"bl+aum+bk",ads:166,nk:0.965,nads:74,obs:[[2026,679000,86,900,0.9363,0],[2025,599000,20,1500,0.826,0],[2024,444900,34,8500,0.5779,1],[2023,439700,17,7600,0.5965,1],[2022,434800,9,7700,0.5876,0]],vr:{"2022":{"eDrive40":[0.5932,3]},"2023":{"eDrive40":[0.5935,9],"M50 xDrive":[0.5996,3]},"2024":{"eDrive40":[0.6006,14],"M50 xDrive":[0.5698,8]},"2025":{"eDrive40":[0.8645,5],"M50 xDrive":[0.7749,3]}},lo:{"2022":{"*":369000},"2023":{"*":377000,"eDrive40":364000,"M50 xDrive":431000},"2024":{"*":397000,"eDrive40":395000,"M50 xDrive":440000},"2025":{"*":555000,"eDrive40":549000}}},
 "vw-id7":{k:0.895,dep:0.1425,mf:0.97,src:"bl",ads:90,nk:0.948,nads:10,obs:[[2025,534900,78,3400,0.7285,1],[2024,451800,12,4100,0.6529,1]],vr:{"2024":{"Pro 77 kWh":[0.6529,6],"Pro S 86 kWh":[0.6529,6]},"2025":{"Pro 77 kWh":[0.7188,6],"Pro S 86 kWh":[0.7188,6],"GTX 4MOTION":[0.7578,6]}},lo:{"2024":{"*":440000,"Pro 77 kWh":440000,"Pro S 86 kWh":440000},"2025":{"*":500000,"Pro 77 kWh":495000,"Pro S 86 kWh":495000,"GTX 4MOTION":540000}}},
 "mercedes-c":{k:1.072,dep:0.1375,mf:0.75,src:"bl+bk",ads:294,obs:[[2025,499000,55,null,0.7749,0],[2024,437000,46,4300,0.8333,1],[2023,430000,56,4000,0.712,1],[2022,374900,55,5600,0.724,1],[2021,279900,82,null,0.4585,0]],rare:{"2022":["AMG C 43 4MATIC 408"],"2024":["AMG C 43 4MATIC 408"]},vr:{"2022":{"C 200":[0.7398,4],"C 220 d":[0.7225,3],"C 300 e laddhybrid":[0.655,4]},"2023":{"C 200":[0.7204,4],"C 220 d":[0.7951,4],"C 300 e laddhybrid":[0.7063,4]},"2024":{"C 200":[0.8413,3],"C 220 d":[0.8158,4],"C 300 e laddhybrid":[0.8047,6]},"2025":{"C 220 d":[0.9399,3],"C 300 e laddhybrid":[0.8375,3]},"2021":{"C 220 d":[0.6197,6]}},lo:{"2022":{"*":332000,"C 200":360000,"C 220 d":370000},"2023":{"*":339000,"C 220 d":421000,"C 300 e laddhybrid":339000},"2024":{"*":430000,"C 220 d":430000,"C 300 e laddhybrid":450000},"2025":{"*":485000,"C 300 e laddhybrid":485000},"2021":{"*":325000,"C 220 d":339000}}},
 "bmw-5":{k:0.999,dep:0.1375,mf:0.99,src:"bl+aum+bk",ads:390,obs:[[2026,699000,318,1000,0.9618,0],[2025,649800,50,1800,0.8941,0],[2024,569900,22,4300,0.6863,1]],vr:{"2024":{"i5 eDrive40":[0.6806,3]},"2025":{"520d xDrive":[0.91,9],"530e laddhybrid":[0.8479,3]}},lo:{"2024":{"*":558000},"2025":{"*":570000,"520d xDrive":570000,"530e laddhybrid":599000}}},
 "volvo-s60":{k:0.995,dep:0.0975,mf:0.91,src:"bl+aum+bk",ads:49,obs:[[2024,444500,9,3500,0.7764,0],[2022,394400,6,6100,0.6888,0],[2021,339900,12,9600,0.5937,1],[2020,317200,12,9500,0.5616,1],[2019,286800,10,11100,0.5437,0]],lo:{"2019":{"*":280000},"2020":{"*":298000},"2021":{"*":320000},"2022":{"*":380000},"2023":{"*":400000},"2024":{"*":444000}}},
 "porsche-taycan":{k:0.698,dep:0.0975,mf:0.86,src:"bl+bk",ads:116,nk:1.05,nads:3,obs:[[2025,1072000,20,2200,0.6686,0],[2024,779000,11,4700,0.4858,0],[2023,824000,24,4900,0.5139,0],[2022,660000,35,6700,0.4116,0],[2021,739400,16,5500,0.4611,0],[2020,769900,10,7200,0.4562,1]],vr:{"2020":{"Taycan 4S 598":[0.4931,5]},"2021":{"Taycan 4S 598":[0.5129,3]},"2022":{"Taycan 4S 598":[0.5814,3]},"2023":{"Taycan 4S 598":[0.5956,3]}},lo:{"2020":{"*":254000,"Taycan 4S 598":254000},"2021":{"*":260000,"Taycan 4S 598":260000},"2022":{"*":599000,"Taycan 4S 598":750000},"2023":{"*":736000},"2024":{"*":752000},"2025":{"*":1350000}}},
 "volvo-s60-2":{k:1.653,dep:0.145,mf:0.98,src:"bl",ads:140,obs:[[2018,169800,10,12600,0.6154,1],[2017,154900,10,13300,0.4838,1],[2016,149000,10,18800,0.4879,1],[2015,119900,18,22000,0.3622,1],[2014,90000,13,24700,0.2876,1],[2013,95500,12,22400,0.3901,1],[2012,87400,20,20700,0.2588,1],[2011,78100,47,22400,0.2897,1]],rare:{"2015":["T6 306"]},vr:{"2011":{"D4 181":[0.2897,3]},"2012":{"D4 181":[0.2467,8]},"2013":{"D4 181":[0.3791,3]},"2014":{"D4 181":[0.2876,6]},"2015":{"D4 181":[0.3516,12],"T4 190":[0.4441,5]},"2016":{"T4 190":[0.4632,5]},"2017":{"T4 190":[0.4441,3]},"2018":{"T4 190":[0.6154,3]}},lo:{"2011":{"*":57000,"D4 181":83000},"2012":{"*":60000,"D4 181":85000},"2013":{"*":77000,"D4 181":92000},"2014":{"*":79000,"D4 181":94000},"2015":{"*":109000,"D4 181":120000,"T4 190":129000},"2016":{"*":131000,"T4 190":160000},"2017":{"*":134000},"2018":{"*":152000}}},
 "volvo-s80":{k:1.482,dep:0.155,mf:0.93,src:"bl+bk",ads:102,obs:[[2016,132000,4,21700,0.3285,0],[2015,104900,5,26300,0.2851,1],[2014,132400,14,19000,0.3295,0],[2013,130000,7,18500,0.3236,0],[2012,69000,5,25700,0.1875,1],[2011,69000,6,23700,0.1836,1],[2010,70000,15,22200,0.1796,1],[2009,69000,7,23500,0.174,1],[2008,51800,14,26800,0.1189,1],[2007,49000,25,26000,0.1428,1]],vr:{"2007":{"D4 181":[0.1414,9]},"2008":{"D4 181":[0.113,5]},"2010":{"D4 181":[0.2355,3],"D5 215":[0.1491,3]},"2012":{"D5 215":[0.2504,4]},"2013":{"D5 215":[0.3928,3]},"2014":{"D4 181":[0.3167,4]},"2015":{"D4 181":[0.2851,3]},"2016":{"D4 181":[0.4494,3]}},lo:{"2007":{"*":28000,"D4 181":17000},"2008":{"*":29000,"D4 181":18000},"2009":{"*":36000},"2010":{"*":37000,"D4 181":75000,"D5 215":52000},"2011":{"*":38000},"2012":{"*":69000,"D5 215":90000},"2013":{"*":75000},"2014":{"*":80000},"2015":{"*":99000},"2016":{"*":154000}}},
 "volvo-s40":{k:1.46,dep:0.1525,mf:0.84,src:"bl",ads:102,obs:[[2012,62400,14,17600,0.2399,1],[2011,54000,10,17600,0.2199,1],[2010,41700,8,22700,0.17,1],[2009,39800,10,19600,0.167,1],[2008,35500,18,22400,0.143,1],[2007,33400,10,22600,0.1139,1],[2006,29500,16,24500,0.108,1],[2005,30000,16,18800,0.1219,1]],rare:{"2008":["T5 230"]},vr:{"2005":{"1.8 125":[0.1444,6],"2.0D 136":[0.0864,5]},"2006":{"1.8 125":[0.1173,8],"2.0D 136":[0.0845,3]},"2007":{"1.8 125":[0.106,5]},"2008":{"1.8 125":[0.1498,10],"2.0D 136":[0.1328,4]},"2009":{"1.8 125":[0.163,9]}},lo:{"2005":{"*":10000,"1.8 125":19000,"2.0D 136":21000},"2006":{"*":11000,"1.8 125":20000},"2007":{"*":12000,"1.8 125":26000},"2008":{"*":13000,"1.8 125":29000,"2.0D 136":33000},"2009":{"*":14000,"1.8 125":30000},"2010":{"*":15000},"2011":{"*":40000},"2012":{"*":50000}}},
 "saab-93":{k:1.75,dep:0.25,mf:0.83,src:"bl+au+bk",ads:321,obs:[[2011,70000,17,19700,0.279,1],[2010,65000,35,20000,0.292,1],[2009,52400,37,26000,0.2228,1],[2008,46000,62,20800,0.1729,1],[2007,29900,46,19300,0.1096,1],[2006,27700,106,24800,0.0967,0],[2005,25000,18,23700,0.0857,1]],vr:{"2005":{"1.8t 150":[0.0927,8],"1.9 TiD 150":[0.0927,8]},"2007":{"1.8t 150":[0.1096,4],"1.9 TiD 150":[0.1096,4]},"2008":{"1.8t 150":[0.166,9],"1.9 TiD 150":[0.166,9]},"2009":{"1.8t 150":[0.2228,4],"1.9 TiD 150":[0.2228,4]},"2010":{"1.8t 150":[0.2487,3],"1.9 TiD 150":[0.2487,3]}},lo:{"2005":{"*":15000,"1.8t 150":16000,"1.9 TiD 150":16000},"2006":{"*":16000},"2007":{"*":17000,"1.8t 150":25000,"1.9 TiD 150":25000},"2008":{"*":18000,"1.8t 150":28000,"1.9 TiD 150":28000},"2009":{"*":19000,"1.8t 150":34000,"1.9 TiD 150":34000},"2010":{"*":40000,"1.8t 150":35000,"1.9 TiD 150":35000},"2011":{"*":45000}}},
 "saab-95":{k:1.75,dep:0.2025,mf:0.83,src:"bl+au",ads:202,obs:[[2009,52000,27,18600,0.2034,1],[2008,35100,39,null,0.1254,0],[2007,33700,48,null,0.1204,0],[2006,31700,46,null,0.1133,0],[2005,23500,42,null,0.084,0]],vr:{"2005":{"2.3t 185":[0.1038,4]},"2006":{"2.3t 185":[0.1327,5],"1.9 TiD 150":[0.0881,5]},"2007":{"1.9 TiD 150":[0.1056,3]},"2008":{"2.3t 185":[0.1177,3]},"2009":{"2.3t 185":[0.1922,3]}},lo:{"2005":{"*":18000,"2.3t 185":22000},"2006":{"*":19000,"2.3t 185":24000,"1.9 TiD 150":19000},"2007":{"*":20000,"1.9 TiD 150":20000},"2008":{"*":25000,"2.3t 185":25000},"2009":{"*":48000}}},
 "dacia-sandero":{k:0.955,dep:0.125,mf:0.59,src:"bl",ads:88,nk:0.938,nads:4,obs:[[2025,179100,17,2100,0.8315,1],[2024,164400,10,1700,0.7435,1],[2023,129800,45,3000,0.5692,1],[2022,134400,8,3300,0.5778,1],[2021,116000,8,4100,0.5692,1]],vr:{"2021":{"TCe 90 manuell":[0.5692,5],"TCe 90 automat":[0.5692,5]},"2022":{"TCe 90 manuell":[0.5778,8],"TCe 90 automat":[0.5778,8]},"2023":{"TCe 90 manuell":[0.5692,43],"TCe 90 automat":[0.5692,43]},"2024":{"TCe 90 manuell":[0.7435,10],"TCe 90 automat":[0.7435,10]},"2025":{"TCe 90 manuell":[0.8315,17],"TCe 90 automat":[0.8315,17]}},lo:{"2021":{"*":80000,"TCe 90 manuell":107000,"TCe 90 automat":107000},"2022":{"*":95000,"TCe 90 manuell":110000,"TCe 90 automat":110000},"2023":{"*":119000,"TCe 90 manuell":120000,"TCe 90 automat":120000},"2024":{"*":139000,"TCe 90 manuell":140000,"TCe 90 automat":140000},"2025":{"*":169000,"TCe 90 manuell":175000,"TCe 90 automat":175000}}},
 "toyota-aygo-x":{k:0.96,dep:0.0825,mf:0.68,src:"bl+aum",ads:57,nk:0.964,nads:12,obs:[[2026,223900,22,1000,0.889,1],[2025,189000,11,1300,0.8599,1],[2024,189000,10,900,0.8599,0],[2023,168900,7,2900,0.7684,1],[2022,139900,7,4500,0.6365,1]],vr:{"2022":{"1.0 72 manuell":[0.6365,7],"1.0 72 automat":[0.6365,7]},"2023":{"1.0 72 manuell":[0.7684,7],"1.0 72 automat":[0.7684,7]},"2024":{"1.0 72 manuell":[0.8505,4],"1.0 72 automat":[0.8505,4]},"2025":{"1.0 72 manuell":[0.8596,10],"1.0 72 automat":[0.8596,10],"Hybrid 116":[0.9823,4]}},lo:{"2022":{"*":129000,"1.0 72 manuell":139000,"1.0 72 automat":139000},"2023":{"*":145000,"1.0 72 manuell":150000,"1.0 72 automat":150000},"2024":{"*":150000,"1.0 72 manuell":175000,"1.0 72 automat":175000},"2025":{"*":179000,"1.0 72 manuell":179000,"1.0 72 automat":179000,"Hybrid 116":240000}}},
 "renault-clio":{k:0.912,dep:0.1075,mf:0.59,src:"bl",ads:138,obs:[[2025,174800,19,1800,0.7603,1],[2024,177000,6,1600,0.7564,1],[2023,155000,55,3200,0.6324,1],[2022,145000,17,4600,0.5873,1],[2021,135000,16,6000,0.5457,1],[2020,125000,25,8400,0.4829,1]],vr:{"2020":{"TCe 90":[0.4138,5]},"2021":{"TCe 90":[0.6386,6],"E-Tech hybrid 145":[0.4925,3]},"2022":{"TCe 90":[0.5877,13],"E-Tech hybrid 145":[0.5108,4]},"2023":{"TCe 90":[0.647,43],"E-Tech hybrid 145":[0.6099,8]},"2024":{"TCe 90":[0.7564,6]},"2025":{"TCe 90":[0.7497,18]}},lo:{"2020":{"*":100000,"TCe 90":85000},"2021":{"*":122000,"TCe 90":127000},"2022":{"*":125000,"TCe 90":130000,"E-Tech hybrid 145":150000},"2023":{"*":145000,"TCe 90":149000,"E-Tech hybrid 145":184000},"2024":{"*":166000,"TCe 90":166000},"2025":{"*":170000,"TCe 90":170000}}},
 "peugeot-208":{k:0.936,dep:0.1075,mf:0.63,src:"bl",ads:121,nk:0.904,nads:11,obs:[[2025,219900,39,3800,0.8276,1],[2024,225000,5,1000,0.8039,1],[2023,167300,28,3400,0.589,1],[2022,198800,30,4000,0.6426,1],[2021,189100,13,5200,0.5049,1],[2020,141000,6,6900,0.5226,1]],rare:{"2023":["e-208 156"],"2025":["Hybrid 110","e-208 156"]},vr:{"2020":{"PureTech 100 manuell":[0.5226,4]},"2021":{"PureTech 100 manuell":[0.5049,3]},"2022":{"PureTech 100 manuell":[0.6553,11],"e-208 156":[0.6211,6]},"2023":{"PureTech 100 manuell":[0.589,24]},"2024":{"PureTech 100 manuell":[0.759,4]},"2025":{"PureTech 100 manuell":[0.8276,29]}},lo:{"2020":{"*":119000,"PureTech 100 manuell":130000},"2021":{"*":131000},"2022":{"*":134000,"PureTech 100 manuell":147000,"e-208 156":200000},"2023":{"*":150000,"PureTech 100 manuell":150000},"2024":{"*":170000,"PureTech 100 manuell":200000},"2025":{"*":206000,"PureTech 100 manuell":208000}}},
 "toyota-yaris":{k:1.069,dep:0.0725,mf:0.72,src:"bl",ads:565,nk:1.05,nads:42,obs:[[2026,279800,104,900,1.0865,1],[2025,239900,184,3600,0.9412,1],[2024,229900,125,3100,0.9,1],[2023,219900,76,5100,0.8627,1],[2022,223900,35,5300,0.8235,1],[2021,204900,21,7200,0.7472,1],[2020,180000,20,5200,0.7098,1]],rare:{"2020":["Hybrid 130"],"2021":["Hybrid 130"],"2022":["Hybrid 130"],"2023":["Hybrid 130"]},vr:{"2020":{"Hybrid 116":[0.7274,12]},"2021":{"Hybrid 116":[0.7555,20]},"2022":{"Hybrid 116":[0.8235,35]},"2023":{"Hybrid 116":[0.8627,41]},"2024":{"Hybrid 116":[0.9015,50],"Hybrid 130":[0.8415,10]},"2025":{"Hybrid 116":[0.9412,78],"Hybrid 130":[1.0889,6]}},lo:{"2020":{"*":160000,"Hybrid 116":180000},"2021":{"*":195000,"Hybrid 116":204000},"2022":{"*":200000,"Hybrid 116":209000},"2023":{"*":210000,"Hybrid 116":220000},"2024":{"*":220000,"Hybrid 116":225000,"Hybrid 130":259000},"2025":{"*":238000,"Hybrid 116":240000,"Hybrid 130":310000}}},
 "vw-polo":{k:1.393,dep:0.115,mf:0.8,src:"bl",ads:56,obs:[[2020,140000,15,8100,0.7438,1],[2019,119000,17,9000,0.6322,1],[2018,114900,24,10000,0.5974,1]],rare:{"2018":["1.0 TSI 115 DSG"],"2019":["1.0 TSI 115 DSG"],"2020":["1.0 TSI 115 DSG"]},vr:{"2018":{"1.0 TSI 95 manuell":[0.5974,22]},"2019":{"1.0 TSI 95 manuell":[0.6322,17]},"2020":{"1.0 TSI 95 manuell":[0.7438,15]}},lo:{"2018":{"*":100000,"1.0 TSI 95 manuell":109000},"2019":{"*":112000,"1.0 TSI 95 manuell":119000},"2020":{"*":115000,"1.0 TSI 95 manuell":123000}}},
 "mini-cooper":{k:1.137,dep:0.1275,mf:0.71,src:"bl",ads:24,nk:1.029,nads:10,obs:[[2025,444900,10,500,1.0116,1],[2024,309400,14,1900,0.8005,1]],rare:{"2024":["Cooper C 156"]},vr:{"2024":{"Cooper E 184":[0.7081,6],"Cooper SE 218":[0.9157,5]}},lo:{"2024":{"*":274000,"Cooper E 184":250000,"Cooper SE 218":360000},"2025":{"*":390000}}},
 "vw-golf":{k:0.898,dep:0.0925,mf:0.82,src:"bl+bk",ads:391,nk:0.873,nads:34,obs:[[2026,289900,97,2000,0.8119,1],[2025,269900,95,2400,0.748,1],[2024,359800,43,3800,0.7936,1],[2023,322400,45,3900,0.7667,1],[2022,237400,33,7500,0.6187,1],[2021,225000,13,6700,0.6281,1],[2020,204800,65,8700,0.4705,0]],rare:{"2022":["GTI 265"],"2024":["eHybrid 204"],"2025":["1.5 TSI 116 manuell","eHybrid 204","Golf R 333 4MOTION"]},vr:{"2020":{"1.5 eTSI 150 DSG":[0.5919,3]},"2022":{"1.5 TSI 116 manuell":[0.5872,7]},"2023":{"1.5 TSI 116 manuell":[0.6872,7],"Golf R 333 4MOTION":[0.783,4]},"2024":{"1.5 TSI 116 manuell":[0.6849,3],"1.5 eTSI 150 DSG":[0.7768,4],"GTI 265":[0.9293,3],"Golf R 333 4MOTION":[0.8167,4]},"2025":{"1.5 eTSI 150 DSG":[0.74,26]}},lo:{"2020":{"*":167000,"1.5 eTSI 150 DSG":167000},"2021":{"*":178000},"2022":{"*":200000,"1.5 TSI 116 manuell":200000},"2023":{"*":230000,"1.5 TSI 116 manuell":230000,"Golf R 333 4MOTION":440000},"2024":{"*":250000,"1.5 eTSI 150 DSG":253000,"Golf R 333 4MOTION":449000},"2025":{"*":258000,"1.5 eTSI 150 DSG":259000}}},
 "renault-5":{k:1.027,dep:0.16,mf:1,src:"bl+aum",ads:24,obs:[[2026,389900,13,600,1.0196,0],[2025,329800,11,800,0.8247,1]],rare:{"2025":["40 kWh 120"]},vr:{"2025":{"52 kWh 150":[0.8247,11]}},lo:{"2025":{"*":310000,"52 kWh 150":310000}}},
 "mg4":{k:0.83,dep:0.1175,mf:0.86,src:"bl+aum",ads:11,obs:[[2024,264900,3,2200,0.6233,0],[2023,214900,8,3900,0.5656,1]],vr:{"2023":{"Standard 51 kWh":[0.5459,6],"Long Range 64 kWh":[0.6351,8]}},lo:{"2023":{"*":200000,"Standard 51 kWh":205000,"Long Range 64 kWh":250000},"2024":{"*":252000}}},
 "cupra-born":{k:0.785,dep:0.1125,mf:0.95,src:"bl+aum",ads:37,obs:[[2026,387400,4,900,0.713,0],[2025,359900,6,2400,0.6648,1],[2024,289900,10,4900,0.6046,1],[2023,279900,12,5400,0.5429,1],[2022,259900,5,5900,0.5153,1]],vr:{"2022":{"79 kWh 231":[0.4801,3]},"2023":{"58 kWh 204":[0.5734,3],"79 kWh 231":[0.5262,9]},"2024":{"58 kWh 204":[0.6047,9]},"2025":{"79 kWh 231":[0.6648,6]}},lo:{"2022":{"*":245000},"2023":{"*":250000,"58 kWh 204":265000,"79 kWh 231":280000},"2024":{"*":270000,"58 kWh 204":280000},"2025":{"*":355000,"79 kWh 231":355000}}},
 "vw-id3":{k:0.856,dep:0.1125,mf:0.82,src:"bl+au+aum",ads:103,nk:0.881,nads:3,obs:[[2026,359800,9,1000,0.7494,1],[2025,395300,15,null,0.7819,0],[2024,309900,9,4500,0.6237,1],[2023,302200,36,4600,0.6082,1],[2022,282400,10,5900,0.5683,1],[2021,227000,20,8800,0.4567,1],[2020,224900,4,7700,0.4526,0]],rare:{"2021":["Pure 52 kWh","Pro S 79 kWh"],"2023":["Pure 52 kWh","Pro S 79 kWh"]},vr:{"2020":{"Pro 59 kWh":[0.4526,4]},"2021":{"Pro 59 kWh":[0.4567,20]},"2022":{"Pro 59 kWh":[0.5683,10]},"2023":{"Pro 59 kWh":[0.6082,36]},"2024":{"Pro 59 kWh":[0.6237,6],"Pro S 79 kWh":[0.6509,3]}},lo:{"2020":{"*":196000,"Pro 59 kWh":210000},"2021":{"*":200000,"Pro 59 kWh":219000},"2022":{"*":240000,"Pro 59 kWh":254000},"2023":{"*":290000,"Pro 59 kWh":295000},"2024":{"*":305000,"Pro 59 kWh":305000},"2025":{"*":340000}}},
 "kia-niro":{k:0.919,dep:0.1125,mf:0.95,src:"bl",ads:68,obs:[[2025,343400,12,1800,0.7616,1],[2024,324900,23,4400,0.7135,1],[2023,299900,18,5000,0.6476,1],[2022,239000,15,7300,0.5711,1]],rare:{"2025":["Hybrid 141"]},vr:{"2022":{"Hybrid 141":[0.5975,11],"EV 64,8 kWh":[0.4528,4]},"2023":{"Hybrid 141":[0.7785,4],"Laddhybrid 183":[0.6542,12],"EV 64,8 kWh":[0.5376,3]},"2024":{"Hybrid 141":[0.8531,4],"Laddhybrid 183":[0.7133,20]},"2025":{"Laddhybrid 183":[0.7616,12]}},lo:{"2022":{"*":219000,"Hybrid 141":225000,"EV 64,8 kWh":240000},"2023":{"*":279000,"Laddhybrid 183":290000},"2024":{"*":299000,"Hybrid 141":310000,"Laddhybrid 183":299000},"2025":{"*":340000,"Laddhybrid 183":350000}}},
 "ford-fiesta":{k:1.068,dep:0.0975,mf:0.73,src:"bl+aum+bk",ads:75,obs:[[2023,159900,3,3600,0.7557,0],[2022,125000,7,6300,0.6582,0],[2021,144200,6,4400,0.6353,1],[2020,114700,5,5900,0.604,1],[2019,122400,14,8100,0.6729,1],[2018,99000,23,9300,0.5234,1],[2017,85000,17,11500,0.4573,1]],rare:{"2017":["1.0 EcoBoost mild hybrid 125"],"2018":["1.0 EcoBoost mild hybrid 125"],"2019":["1.0 EcoBoost mild hybrid 125"]},vr:{"2017":{"1.0 EcoBoost 100 manuell":[0.4573,16]},"2018":{"1.0 EcoBoost 100 manuell":[0.5234,20]},"2019":{"1.0 EcoBoost 100 manuell":[0.6729,14]},"2020":{"1.0 EcoBoost 100 manuell":[0.5911,4]},"2021":{"1.0 EcoBoost 100 manuell":[0.6319,3],"1.0 EcoBoost mild hybrid 125":[0.6387,3]},"2022":{"1.0 EcoBoost 100 manuell":[0.6056,3]}},lo:{"2017":{"*":70000,"1.0 EcoBoost 100 manuell":75000},"2018":{"*":90000,"1.0 EcoBoost 100 manuell":95000},"2019":{"*":95000,"1.0 EcoBoost 100 manuell":100000},"2020":{"*":109000,"1.0 EcoBoost 100 manuell":112000},"2021":{"*":112000},"2022":{"*":115000,"1.0 EcoBoost 100 manuell":115000},"2023":{"*":152000}}},
 "hyundai-ioniq":{k:0.726,dep:0.0775,mf:0.89,src:"bl",ads:27,obs:[[2020,179000,5,9800,0.4465,1],[2019,166000,7,9800,0.405,1],[2018,159600,8,9200,0.435,1],[2017,139900,7,14300,0.4221,1]],vr:{"2017":{"Hybrid 141":[0.4221,3],"Laddhybrid 141":[0.4221,3]},"2019":{"Electric 38 kWh":[0.427,4]},"2020":{"Electric 38 kWh":[0.4465,3]}},lo:{"2017":{"*":115000,"Hybrid 141":130000,"Laddhybrid 141":130000},"2018":{"*":143000},"2019":{"*":146000,"Electric 38 kWh":166000},"2020":{"*":170000,"Electric 38 kWh":179000}}},
 "bmw-i3":{k:0.857,dep:0.105,mf:0.86,src:"aum+bk",ads:45,obs:[[2022,229000,3,6700,0.5338,0],[2021,209500,5,7300,0.4883,0],[2019,191800,10,9700,0.4471,0],[2018,149400,6,11900,0.4022,0],[2017,138000,5,14400,0.3864,0],[2016,112400,8,12600,0.316,0],[2015,112400,4,10800,0.3307,0],[2014,99900,4,9200,0.2939,0]],vr:{"2016":{"i3 94Ah":[0.3444,4],"i3 60Ah":[0.3444,4]},"2017":{"i3 94Ah":[0.3864,4],"i3 60Ah":[0.3864,4]},"2019":{"i3s 120Ah":[0.4724,4]},"2021":{"i3s 120Ah":[0.5222,4]}},lo:{"2014":{"*":95000},"2015":{"*":109000},"2016":{"*":112000,"i3 94Ah":112000,"i3 60Ah":112000},"2017":{"*":136000,"i3 94Ah":136000,"i3 60Ah":136000},"2018":{"*":170000},"2019":{"*":195000,"i3s 120Ah":195000},"2020":{"*":199000},"2021":{"*":215000,"i3s 120Ah":215000},"2022":{"*":233000}}},
 "toyota-corolla":{k:1.023,dep:0.095,mf:0.77,src:"bl+aum",ads:224,nk:1.035,nads:4,obs:[[2026,339900,29,1200,0.9623,0],[2025,299900,29,2200,0.9227,1],[2024,292400,33,3200,0.818,1],[2023,265000,21,6400,0.739,1],[2022,249900,29,5900,0.7358,1],[2021,212400,29,10000,0.5868,1],[2020,219900,28,8100,0.6033,1],[2019,199900,26,8800,0.5634,1]],rare:{"2023":["Hybrid 196"]},vr:{"2023":{"Hybrid 140":[0.739,6]},"2024":{"Hybrid 140":[0.8011,5],"Hybrid 196":[0.9397,4]},"2025":{"Hybrid 140":[0.9227,11]}},lo:{"2019":{"*":186000},"2020":{"*":190000},"2021":{"*":202000},"2022":{"*":220000},"2023":{"*":259000,"Hybrid 140":260000},"2024":{"*":265000,"Hybrid 140":280000,"Hybrid 196":329000},"2025":{"*":300000,"Hybrid 140":300000}}},
 "toyota-prius":{k:0.95,dep:0.12,mf:1,src:"",ads:0,obs:[]},
 "hyundai-i10":{k:1.018,dep:0.105,mf:0.66,src:"bl+aum+bk",ads:57,nk:0.967,nads:5,obs:[[2025,174000,16,700,0.8704,0],[2024,159400,8,2400,0.8161,1],[2023,137000,8,2900,0.6853,0],[2022,134900,6,3100,0.6748,0],[2021,122400,10,5000,0.6521,0],[2020,104000,9,7900,0.5203,0]],vr:{"2020":{"1.0 67 manuell":[0.576,6],"1.0 67 automat":[0.576,6]},"2021":{"1.0 67 manuell":[0.6485,9],"1.0 67 automat":[0.6485,9]},"2022":{"1.0 67 manuell":[0.6543,3],"1.0 67 automat":[0.6543,3]},"2023":{"1.0 67 manuell":[0.8031,3],"1.0 67 automat":[0.8031,3]},"2024":{"1.0 67 manuell":[0.8378,6],"1.0 67 automat":[0.8378,6],"1.0 T-GDi 100 N Line":[0.8215,3]},"2025":{"1.0 67 manuell":[0.9032,3],"1.0 67 automat":[0.9032,3]}},lo:{"2020":{"*":95000,"1.0 67 manuell":95000,"1.0 67 automat":95000},"2021":{"*":100000,"1.0 67 manuell":100000,"1.0 67 automat":100000},"2022":{"*":132000},"2023":{"*":135000,"1.0 67 manuell":135000,"1.0 67 automat":135000},"2024":{"*":139000,"1.0 67 manuell":149000,"1.0 67 automat":149000},"2025":{"*":156000,"1.0 67 manuell":156000,"1.0 67 automat":156000}}},
 "kia-picanto":{k:1.054,dep:0.14,mf:0.68,src:"bl+aum+bk",ads:110,nk:0.924,nads:28,obs:[[2026,189000,7,700,0.8799,0],[2025,188400,21,1000,0.8771,0],[2024,179400,8,1100,0.8354,0],[2023,139900,16,2600,0.6513,1],[2022,129800,9,6000,0.6043,1],[2021,114500,17,5800,0.5331,1],[2020,99800,5,12700,0.4646,1],[2019,79600,8,12900,0.3708,1],[2018,79900,19,11500,0.372,1]],vr:{"2018":{"1.0 67 manuell":[0.372,19],"1.0 67 automat":[0.372,19]},"2019":{"1.0 67 manuell":[0.3708,8],"1.0 67 automat":[0.3708,8]},"2020":{"1.0 67 manuell":[0.4646,5],"1.0 67 automat":[0.4646,5]},"2021":{"1.0 67 manuell":[0.5331,17],"1.0 67 automat":[0.5331,17]},"2022":{"1.0 67 manuell":[0.6043,9],"1.0 67 automat":[0.6043,9]},"2023":{"1.0 67 manuell":[0.6513,15],"1.0 67 automat":[0.6513,15]},"2024":{"1.0 67 manuell":[0.8375,3],"1.0 67 automat":[0.8375,3]},"2025":{"1.0 67 manuell":[0.8333,3],"1.0 67 automat":[0.8333,3]}},lo:{"2018":{"*":70000,"1.0 67 manuell":72000,"1.0 67 automat":72000},"2019":{"*":80000,"1.0 67 manuell":79000,"1.0 67 automat":79000},"2020":{"*":102000},"2021":{"*":105000,"1.0 67 manuell":110000,"1.0 67 automat":110000},"2022":{"*":115000,"1.0 67 manuell":119000,"1.0 67 automat":119000},"2023":{"*":135000,"1.0 67 manuell":140000,"1.0 67 automat":140000},"2024":{"*":147000,"1.0 67 manuell":175000,"1.0 67 automat":175000},"2025":{"*":150000,"1.0 67 manuell":179000,"1.0 67 automat":179000}}},
 "hyundai-i20":{k:0.984,dep:0.095,mf:0.85,src:"bl+aum",ads:44,nk:0.931,nads:3,obs:[[2025,199900,9,900,0.8026,0],[2024,209900,5,0,0.8742,1],[2023,197900,13,2100,0.778,0],[2022,174900,7,6000,0.664,1],[2021,159000,10,7100,0.5625,0]],vr:{"2021":{"1.0 T-GDi 100 DCT":[0.5966,3]},"2022":{"1.0 T-GDi 100 DCT":[0.664,4]},"2023":{"1.0 T-GDi 100 DCT":[0.778,3]},"2024":{"1.0 T-GDi 100 DCT":[0.7876,3]},"2025":{"1.0 T-GDi 100 DCT":[0.8026,3]}},lo:{"2021":{"*":150000,"1.0 T-GDi 100 DCT":150000},"2022":{"*":169000,"1.0 T-GDi 100 DCT":169000},"2023":{"*":178000,"1.0 T-GDi 100 DCT":200000},"2024":{"*":184000},"2025":{"*":188000}}},
 "skoda-fabia":{k:0.902,dep:0.0775,mf:0.73,src:"bl",ads:56,nk:0.953,nads:4,obs:[[2026,237400,10,1000,0.8911,1],[2025,219900,5,1800,0.7885,1],[2024,217400,10,1600,0.7735,1],[2023,192900,23,3700,0.7004,1],[2022,181800,8,7100,0.6599,1]],vr:{"2022":{"1.0 TSI 116 DSG":[0.6599,8]},"2023":{"1.0 TSI 116 DSG":[0.7004,21]},"2024":{"1.0 TSI 116 DSG":[0.7735,10]},"2025":{"1.0 TSI 116 DSG":[0.7736,4]}},lo:{"2022":{"*":176000,"1.0 TSI 116 DSG":180000},"2023":{"*":180000,"1.0 TSI 116 DSG":189000},"2024":{"*":200000,"1.0 TSI 116 DSG":205000},"2025":{"*":205000,"1.0 TSI 116 DSG":220000}}},
 "skoda-scala":{k:0.961,dep:0.08,mf:0.96,src:"bl+aum",ads:37,obs:[[2023,179900,5,5800,0.7012,1],[2022,202400,6,5900,0.6919,1],[2021,166400,8,9100,0.6488,1],[2020,169000,11,10100,0.6145,1],[2019,151900,7,9200,0.592,0]],vr:{"2019":{"1.0 TSI 115 manuell":[0.592,3]},"2020":{"1.0 TSI 115 manuell":[0.6037,8],"1.5 TSI 150 DSG":[0.6486,3]},"2021":{"1.0 TSI 115 manuell":[0.6488,8]},"2022":{"1.0 TSI 115 manuell":[0.6977,5]},"2023":{"1.0 TSI 115 manuell":[0.7012,5]}},lo:{"2019":{"*":125000,"1.0 TSI 115 manuell":140000},"2020":{"*":132000,"1.0 TSI 115 manuell":155000,"1.5 TSI 150 DSG":175000},"2021":{"*":135000,"1.0 TSI 115 manuell":165000},"2022":{"*":139000,"1.0 TSI 115 manuell":176000},"2023":{"*":180000,"1.0 TSI 115 manuell":180000}}},
 "opel-corsa":{k:0.841,dep:0.0825,mf:0.75,src:"bl+bk",ads:85,nk:1.05,nads:21,obs:[[2025,219900,29,4100,0.7457,1],[2024,217000,6,1100,0.6519,1],[2023,189900,13,4000,0.6725,0],[2022,179900,7,3800,0.6153,1],[2021,135000,7,5000,0.5419,1],[2020,149900,23,8400,0.5308,0]],rare:{"2025":["Electric 156"]},vr:{"2020":{"1.2 75 manuell":[0.5169,3]},"2021":{"1.2 75 manuell":[0.5419,4]},"2024":{"Hybrid 100":[0.6535,4]},"2025":{"Hybrid 100":[0.7457,29]}},lo:{"2020":{"*":122000,"1.2 75 manuell":118000},"2021":{"*":125000,"1.2 75 manuell":125000},"2022":{"*":150000},"2023":{"*":185000},"2024":{"*":189000,"Hybrid 100":189000},"2025":{"*":200000,"Hybrid 100":209000}}},
 "fiat-500e":{k:0.71,dep:0.07,mf:0.51,src:"bl+au+aum+dk",ads:61,obs:[[2024,206300,34,1800,0.554,0],[2023,234900,16,3400,0.6308,0],[2022,219000,5,3700,0.5881,1],[2021,177200,6,4400,0.4758,1]],rare:{"2023":["24 kWh 95"]},vr:{"2021":{"42 kWh 118":[0.4758,6]},"2022":{"42 kWh 118":[0.5881,5]},"2023":{"42 kWh 118":[0.6711,3]}},lo:{"2021":{"*":159000,"42 kWh 118":174000},"2022":{"*":195000,"42 kWh 118":199000},"2023":{"*":210000,"42 kWh 118":220000}}},
 "mercedes-a":{k:0.956,dep:0.065,mf:0.88,src:"bl+aum",ads:212,nk:1.023,nads:4,obs:[[2026,399200,8,1200,0.9307,1],[2024,309900,7,7700,0.8433,0],[2023,314000,24,5300,0.7436,1],[2022,279900,19,5600,0.7283,1],[2021,249900,40,8400,0.6537,1],[2020,229800,33,8600,0.7071,1],[2019,209900,37,10500,0.6806,1],[2018,174900,44,11000,0.5792,1]],rare:{"2018":["A 200 d"],"2019":["A 200 d"],"2023":["A 200 d"]},vr:{"2018":{"A 180":[0.5792,36]},"2019":{"A 180":[0.6811,19]},"2020":{"A 180":[0.7071,9],"A 200 d":[0.8006,3],"A 250 e laddhybrid":[0.5739,4]},"2021":{"A 180":[0.769,10],"A 250 e laddhybrid":[0.6221,19]},"2022":{"A 180":[0.8616,4],"A 250 e laddhybrid":[0.6921,10]},"2023":{"A 250 e laddhybrid":[0.7436,15]},"2024":{"A 250 e laddhybrid":[0.7531,3]}},lo:{"2018":{"*":150000,"A 180":159000},"2019":{"*":179000,"A 180":185000},"2020":{"*":206000,"A 180":206000,"A 200 d":240000,"A 250 e laddhybrid":230000},"2021":{"*":219000,"A 180":213000,"A 250 e laddhybrid":255000},"2022":{"*":274000,"A 180":220000,"A 250 e laddhybrid":277000},"2023":{"*":285000,"A 250 e laddhybrid":290000},"2025":{"*":389000}}},
 "audi-a3":{k:0.928,dep:0.1025,mf:0.77,src:"bl",ads:207,nk:1.05,nads:4,obs:[[2026,319000,9,700,0.86,1],[2025,289400,30,2300,0.7871,1],[2024,259000,72,3300,0.7202,1],[2023,249000,53,4000,0.693,1],[2022,239000,7,6100,0.6513,1],[2021,209900,23,9600,0.5703,1],[2020,179000,13,10600,0.4793,1]],rare:{"2020":["30 TFSI 116","45 TFSI e laddhybrid 272","S3 quattro 333"],"2021":["30 TFSI 116","45 TFSI e laddhybrid 272","S3 quattro 333"],"2023":["30 TFSI 116","45 TFSI e laddhybrid 272","S3 quattro 333"],"2024":["30 TFSI 116","45 TFSI e laddhybrid 272"],"2025":["30 TFSI 116","45 TFSI e laddhybrid 272"]},vr:{"2020":{"35 TFSI 150 S tronic":[0.4793,13]},"2021":{"35 TFSI 150 S tronic":[0.5703,21]},"2022":{"35 TFSI 150 S tronic":[0.6513,6]},"2023":{"35 TFSI 150 S tronic":[0.693,49]},"2024":{"35 TFSI 150 S tronic":[0.7202,66]},"2025":{"35 TFSI 150 S tronic":[0.7871,30]}},lo:{"2020":{"*":159000,"35 TFSI 150 S tronic":160000},"2021":{"*":189000,"35 TFSI 150 S tronic":194000},"2022":{"*":215000,"35 TFSI 150 S tronic":224000},"2023":{"*":220000,"35 TFSI 150 S tronic":229000},"2024":{"*":239000,"35 TFSI 150 S tronic":240000},"2025":{"*":269000,"35 TFSI 150 S tronic":279000}}},
 "bmw-1":{k:0.842,dep:0.0625,mf:0.83,src:"bl",ads:96,nk:0.99,nads:62,obs:[[2026,309900,24,1700,0.7696,1],[2025,314900,13,1600,0.745,1],[2024,299900,11,2000,0.8042,1],[2023,259000,7,4300,0.7372,1],[2022,237000,10,6200,0.6468,1],[2021,239000,14,7300,0.6144,1],[2020,221000,17,9800,0.5802,1]],rare:{"2020":["120i 178","128ti 265"],"2021":["128ti 265","M135i xDrive 306"],"2022":["118d 150","128ti 265"],"2024":["120d 190","120d xDrive 190","M135i xDrive 306","M135 xDrive 300"]},vr:{"2020":{"118i 136":[0.5843,11],"120d 190":[0.5497,3],"120d xDrive 190":[0.5497,3],"M135i xDrive 306":[0.5802,3]},"2021":{"118i 136":[0.6219,10],"118d 150":[0.5263,3]},"2022":{"118i 136":[0.6507,8],"120i 178":[0.6125,3]},"2023":{"118i 136":[0.7372,7]},"2024":{"120 170":[0.8987,5],"118i 136":[0.7914,6]},"2025":{"120 170":[0.7449,10],"M135 xDrive 300":[0.8807,3],"118 156":[0.8811,6]}},lo:{"2020":{"*":191000,"118i 136":192000,"120d 190":239000,"120d xDrive 190":239000,"M135i xDrive 306":330000},"2021":{"*":195000,"118i 136":196000},"2022":{"*":210000,"118i 136":210000},"2023":{"*":235000,"118i 136":245000},"2024":{"*":265000,"120 170":293000,"118i 136":265000},"2025":{"*":289000,"120 170":299000,"M135 xDrive 300":470000,"118 156":349000}}},
 "seat-ibiza":{k:0.849,dep:0.1075,mf:0.75,src:"bl+aum",ads:73,nk:0.877,nads:3,obs:[[2024,179900,18,2900,0.6339,1],[2023,172400,14,3100,0.6029,1],[2022,139900,5,5600,0.5701,0],[2021,127400,12,6500,0.5073,1],[2020,129800,8,8100,0.4384,1],[2019,98000,9,9100,0.4075,1],[2018,104900,7,10600,0.4047,1]],rare:{"2024":["1.0 TSI 95 manuell"]},vr:{"2018":{"1.0 TSI 95 manuell":[0.4045,4],"1.0 TSI 115 DSG":[0.4047,3]},"2020":{"1.0 TSI 95 manuell":[0.4686,3],"1.0 TSI 115 DSG":[0.4384,5]},"2021":{"1.0 TSI 95 manuell":[0.5117,8],"1.0 TSI 115 DSG":[0.4825,4]},"2022":{"1.0 TSI 95 manuell":[0.5701,3]},"2023":{"1.0 TSI 95 manuell":[0.5293,3],"1.0 TSI 115 DSG":[0.6075,12]},"2024":{"1.0 TSI 115 DSG":[0.6339,15]}},lo:{"2018":{"*":88000,"1.0 TSI 95 manuell":94000,"1.0 TSI 115 DSG":120000},"2019":{"*":90000},"2020":{"*":100000,"1.0 TSI 95 manuell":100000,"1.0 TSI 115 DSG":130000},"2021":{"*":112000,"1.0 TSI 95 manuell":112000,"1.0 TSI 115 DSG":140000},"2022":{"*":115000,"1.0 TSI 95 manuell":115000},"2023":{"*":130000,"1.0 TSI 95 manuell":118000,"1.0 TSI 115 DSG":170000},"2024":{"*":159000,"1.0 TSI 115 DSG":180000},"2025":{"*":166000}}},
 "suzuki-swift":{k:1.013,dep:0.07,mf:0.67,src:"bl+aum+bk",ads:45,nk:0.987,nads:9,obs:[[2026,239500,3,400,0.9041,0],[2025,249000,27,600,0.94,0],[2024,229000,15,1700,0.8645,1]],vr:{"2024":{"1.2 mild hybrid 83 manuell":[0.8645,15],"1.2 mild hybrid 83 AllGrip":[0.8645,15]},"2025":{"1.2 mild hybrid 83 manuell":[0.818,4],"1.2 mild hybrid 83 AllGrip":[0.818,4]}},lo:{"2024":{"*":190000,"1.2 mild hybrid 83 manuell":190000,"1.2 mild hybrid 83 AllGrip":190000},"2025":{"*":217000,"1.2 mild hybrid 83 manuell":217000,"1.2 mild hybrid 83 AllGrip":217000}}},
 "honda-jazz":{k:1.137,dep:0.115,mf:0.7,src:"aum+bk",ads:43,nk:0.99,nads:3,obs:[[2025,284900,17,1200,0.971,0],[2024,259900,4,1200,0.8864,0],[2023,229900,7,3100,0.7836,0],[2022,209900,7,3200,0.7154,0],[2021,179900,8,6900,0.6133,0]],vr:{"2024":{"e:HEV 122":[0.8864,4],"e:HEV 122 Crosstar":[0.8864,4]},"2025":{"e:HEV 122":[0.9,4],"e:HEV 122 Crosstar":[0.9,4]}},lo:{"2020":{"*":161000},"2021":{"*":179000},"2022":{"*":196000},"2023":{"*":200000},"2024":{"*":242000},"2025":{"*":247000}}},
 "byd-dolphin":{k:1.002,dep:0.1375,mf:1,src:"au",ads:12,nk:0.908,nads:5,obs:[[2023,249500,12,null,0.6319,0]],vr:{"2023":{"Comfort 60 kWh":[0.5814,3]}},lo:{"2023":{"*":230000,"Comfort 60 kWh":250000}}},
 "dacia-spring":{k:0.95,dep:0.2,mf:1,src:"",ads:0,obs:[]},
 "nissan-leaf":{k:0.604,dep:0.085,mf:0.75,src:"bl+bk",ads:88,obs:[[2024,199900,4,5600,0.4447,0],[2023,196500,18,3000,0.4666,1],[2022,179400,32,5500,0.4241,1],[2021,179500,13,5600,0.4006,1],[2020,162400,6,5700,0.361,1],[2019,169000,5,12200,0.3984,1],[2018,133700,10,10200,0.3152,0]],vr:{"2018":{"40 kWh 150":[0.3357,4]},"2019":{"40 kWh 150":[0.3984,3]},"2020":{"40 kWh 150":[0.3511,3],"e+ 62 kWh 217":[0.4334,3]},"2021":{"40 kWh 150":[0.4006,5],"e+ 62 kWh 217":[0.4095,8]},"2022":{"40 kWh 150":[0.4178,24],"e+ 62 kWh 217":[0.4529,7]},"2023":{"40 kWh 150":[0.4456,13],"e+ 62 kWh 217":[0.4938,5]}},lo:{"2018":{"*":96000,"40 kWh 150":96000},"2019":{"*":98000,"40 kWh 150":98000},"2020":{"*":100000,"40 kWh 150":100000},"2021":{"*":160000,"40 kWh 150":160000,"e+ 62 kWh 217":190000},"2022":{"*":165000,"40 kWh 150":170000,"e+ 62 kWh 217":196000},"2023":{"*":179000,"40 kWh 150":180000,"e+ 62 kWh 217":200000},"2024":{"*":218000}}},
 "renault-zoe":{k:0.978,dep:0.165,mf:0.7,src:"bl+aum+bk",ads:83,obs:[[2023,204900,8,3200,0.533,0],[2022,162400,6,6900,0.437,1],[2021,169900,13,5400,0.4433,0],[2020,154800,14,7000,0.4136,0],[2019,109700,16,8000,0.3002,0],[2018,95000,12,6200,0.2783,0],[2017,72200,4,7700,0.2194,0],[2016,76900,3,7200,0.2338,0],[2015,64800,3,14900,0.197,0],[2014,59200,4,12000,0.18,0]],vr:{"2015":{"R240 22 kWh":[0.197,3]},"2016":{"R240 22 kWh":[0.2338,3]},"2017":{"R240 22 kWh":[0.197,3]},"2018":{"Z.E. 40 41 kWh":[0.2256,4]},"2019":{"R110 52 kWh":[0.2579,3]},"2020":{"R135 52 kWh":[0.3891,4]},"2021":{"R110 52 kWh":[0.4091,4]},"2022":{"R110 52 kWh":[0.4631,5]}},lo:{"2015":{"*":50000},"2016":{"*":52000,"R240 22 kWh":55000},"2017":{"*":54000},"2018":{"*":90000,"Z.E. 40 41 kWh":90000},"2019":{"*":100000},"2020":{"*":144000,"R135 52 kWh":150000},"2021":{"*":147000,"R110 52 kWh":151000},"2022":{"*":150000,"R110 52 kWh":155000},"2023":{"*":237000}}},
 "vw-e-golf":{k:0.93,dep:0.1125,mf:0.85,src:"au+aum",ads:11,obs:[[2020,211700,0,null,0.5241,0],[2018,153900,0,null,0.381,0],[2017,149800,5,10900,0.3214,0],[2016,141900,6,10200,0.3659,0],[2015,129900,0,null,0.3419,0]],vr:{"2016":{"24,2 kWh 115":[0.3659,3]},"2017":{"35,8 kWh 136":[0.3214,3]},"2018":{"35,8 kWh 136":[0.3711,3]}},lo:{"2015":{"*":123000},"2016":{"*":127000,"24,2 kWh 115":130000},"2017":{"*":130000},"2018":{"*":142000},"2020":{"*":220000}}},
 "volvo-v40":{k:1.75,dep:0.1675,mf:1.05,src:"bl",ads:428,obs:[[2019,184900,19,13100,0.701,1],[2018,165900,55,11100,0.6507,1],[2017,132400,53,13900,0.5253,1],[2016,119400,84,16000,0.4725,1],[2015,99700,84,18200,0.3926,1],[2014,89900,67,20000,0.3506,1],[2013,79900,59,21500,0.3003,1],[2012,89900,7,21500,0.3629,1]],rare:{"2019":["D2 120"]},vr:{"2012":{"T3 152 automat":[0.4444,6],"D2 120":[0.3629,4]},"2013":{"T3 152 automat":[0.3273,10],"D2 120":[0.2925,30]},"2014":{"T3 152 automat":[0.2451,4],"D2 120":[0.3506,33]},"2015":{"T3 152 automat":[0.4529,7],"D2 120":[0.3861,43]},"2016":{"T3 152 automat":[0.4743,15],"D2 120":[0.4676,35]},"2017":{"T3 152 automat":[0.5253,8],"D2 120":[0.5259,30]},"2018":{"T3 152 automat":[0.6825,39],"D2 120":[0.5456,16]},"2019":{"T3 152 automat":[0.701,19]}},lo:{"2012":{"*":66000,"T3 152 automat":78000,"D2 120":68000},"2013":{"*":68000,"T3 152 automat":80000,"D2 120":70000},"2014":{"*":70000,"T3 152 automat":98000,"D2 120":75000},"2015":{"*":80000,"T3 152 automat":100000,"D2 120":85000},"2016":{"*":100000,"T3 152 automat":120000,"D2 120":100000},"2017":{"*":109000,"T3 152 automat":125000,"D2 120":113000},"2018":{"*":135000,"T3 152 automat":160000,"D2 120":134000},"2019":{"*":170000,"T3 152 automat":185000}}},
 "vw-golf-7":{k:1.75,dep:0.1725,mf:0.93,src:"bl",ads:941,obs:[[2019,159900,97,10400,0.6011,1],[2018,149400,143,11900,0.623,1],[2017,129900,139,13500,0.4123,1],[2016,107400,166,15100,0.449,1],[2015,94900,153,17700,0.2963,1],[2014,78000,153,18900,0.2908,1],[2013,79900,90,19100,0.3229,1]],vr:{"2013":{"1.4 TSI 125":[0.3229,6]},"2014":{"1.4 TSI 125":[0.2908,3]},"2016":{"GTE laddhybrid 204":[0.3432,5]},"2017":{"1.4 TSI 125":[0.4447,4]},"2018":{"GTI 245":[0.6456,10]},"2019":{"1.4 TSI 125":[0.6042,6]}},lo:{"2013":{"*":55000,"1.4 TSI 125":50000},"2014":{"*":67000,"1.4 TSI 125":70000},"2015":{"*":70000},"2016":{"*":80000,"GTE laddhybrid 204":119000},"2017":{"*":95000,"1.4 TSI 125":95000},"2018":{"*":105000,"GTI 245":200000},"2019":{"*":125000,"1.4 TSI 125":100000}}},
 "mazda-3":{k:1.085,dep:0.0975,mf:0.81,src:"bl+au+aum",ads:22,nk:1.008,nads:3,obs:[[2025,342700,0,null,0.9951,0],[2024,297000,6,1000,0.919,0],[2023,229900,3,4300,0.6902,0],[2022,245200,0,null,0.712,0],[2021,209900,5,8800,0.6301,0],[2020,218100,0,null,0.6333,0],[2019,199900,8,8100,0.5938,1]],vr:{"2024":{"e-Skyactiv G 140 manuell":[0.919,5]}},lo:{"2019":{"*":167000},"2020":{"*":171000},"2021":{"*":210000},"2022":{"*":215000},"2023":{"*":220000},"2024":{"*":284000,"e-Skyactiv G 140 manuell":284000}}},
 "volvo-c30":{k:1.464,dep:0.1475,mf:0.87,src:"bl+bk",ads:107,obs:[[2012,68000,9,15700,0.284,1],[2011,44900,16,23700,0.1921,1],[2010,44800,13,21600,0.214,1],[2009,39900,8,20600,0.1861,1],[2008,34900,40,22700,0.1406,0],[2007,39900,21,22000,0.1607,0]],rare:{"2011":["1.6 100","T5 230"]},vr:{"2007":{"T5 230":[0.1987,3]},"2011":{"D2 115":[0.1921,16]},"2012":{"D2 115":[0.284,9]}},lo:{"2007":{"*":24000,"T5 230":33000},"2008":{"*":25000},"2009":{"*":30000},"2010":{"*":35000},"2011":{"*":40000,"D2 115":40000},"2012":{"*":60000,"D2 115":65000}}},
 "porsche-911":{k:1.203,dep:0.1175,mf:0.4,src:"aum+bk",ads:229,nk:1.05,nads:6,obs:[[2026,3349000,5,400,1.1127,0],[2025,1995000,53,600,0.9622,0],[2024,1795800,57,700,0.8661,0],[2023,1999500,34,1000,0.9644,0],[2022,1699900,23,1500,0.8199,0],[2021,1430000,14,3900,0.6897,0],[2020,1395000,28,3400,0.6728,0],[2019,829900,15,5900,0.4003,0]],vr:{"2023":{"Turbo S 650":[0.8215,4]}},lo:{"2023":{"*":1400000,"Turbo S 650":2399000},"2024":{"*":1443000},"2025":{"*":1539000},"2020":{"*":931000},"2021":{"*":950000},"2022":{"*":1372000}}},
 "mazda-mx5":{k:0.889,dep:0.05,mf:0.4,src:"au+aum+bk",ads:47,nk:1.04,nads:6,obs:[[2025,329500,5,0,0.8599,0],[2024,322400,12,1400,0.8117,0],[2023,279700,5,1900,0.7042,0],[2020,199000,3,2300,0.501,0],[2019,290500,8,2300,0.7314,0],[2018,269800,3,2900,0.6561,0],[2017,245700,8,3900,0.6412,0],[2016,209800,3,6200,0.5475,0]],vr:{"2019":{"2.0 Skyactiv-G 184":[0.724,3]},"2024":{"2.0 Skyactiv-G 184":[0.946,3]}},lo:{"2015":{"*":199000},"2016":{"*":220000},"2017":{"*":225000},"2018":{"*":256000},"2019":{"*":283000},"2020":{"*":294000},"2021":{"*":304000},"2024":{"*":380000,"2.0 Skyactiv-G 184":380000}}},
 "bmw-z4":{k:0.912,dep:0.0575,mf:0.66,src:"aum",ads:8,obs:[[2021,499800,4,10700,0.6475,0],[2020,524000,4,2500,0.7007,0]],vr:{"2020":{"M40i 340":[0.7112,3]},"2021":{"M40i 340":[0.6475,4]}},lo:{"2019":{"*":387000},"2020":{"*":395000,"M40i 340":499000},"2021":{"*":511000},"2022":{"*":522000}}},
 "ford-mustang":{k:0.995,dep:0.085,mf:0.78,src:"aum+bk",ads:19,nk:1.05,nads:15,obs:[[2025,599000,15,2100,0.8205,0],[2024,634900,4,1000,0.9547,0]],vr:{"2024":{"GT 5.0 V8 446":[0.9773,3]}},lo:{"2024":{"*":580000,"GT 5.0 V8 446":580000}}},
 "bmw-m2":{k:1.226,dep:0.1275,mf:0.73,src:"bl+au+aum",ads:9,obs:[[2026,1124900,3,700,1.2672,0],[2025,973200,0,null,1.0963,0],[2024,764000,6,1100,0.8607,1],[2023,699600,0,null,0.7881,0]],vr:{"2023":{"M2 460 automat":[0.7884,4],"M2 460 manuell":[0.7884,4]},"2024":{"M2 460 automat":[0.8607,6],"M2 460 manuell":[0.8607,6]}},lo:{"2023":{"*":666000,"M2 460 automat":686000,"M2 460 manuell":686000},"2024":{"*":680000,"M2 460 automat":700000,"M2 460 manuell":700000},"2025":{"*":849000}}},
 "audi-tt":{k:0.682,dep:0.05,mf:0.9,src:"au+aum",ads:3,obs:[[2019,322600,0,null,0.4847,0],[2016,269600,0,null,0.4051,0],[2015,329900,3,7900,0.4986,0]],lo:{"2015":{"*":215000},"2016":{"*":220000},"2018":{"*":293000},"2019":{"*":299000},"2023":{"*":398000},"2017":{"*":287000}}},
 "vw-arteon":{k:0.628,dep:0.07,mf:1.1,src:"bl+aum",ads:68,obs:[[2023,289900,5,15000,0.494,1],[2022,269900,13,11000,0.4428,1],[2021,269000,20,10500,0.4302,1],[2020,262400,8,11200,0.4472,1],[2019,229900,6,14800,0.3917,0],[2018,239800,16,13800,0.4087,0]],rare:{"2021":["R TSI 320 4MOTION"],"2022":["R TSI 320 4MOTION"]},vr:{"2018":{"TDI 200 DSG 4MOTION":[0.3406,3]},"2019":{"TDI 200 DSG 4MOTION":[0.3917,3]},"2020":{"TDI 200 DSG 4MOTION":[0.4472,8]},"2021":{"TSI 150 DSG":[0.5222,3],"TDI 200 DSG 4MOTION":[0.4753,8],"eHybrid 218":[0.3994,10]},"2022":{"TSI 150 DSG":[0.5415,3],"TDI 200 DSG 4MOTION":[0.4428,3],"eHybrid 218":[0.4231,7]},"2023":{"eHybrid 218":[0.431,4]}},lo:{"2018":{"*":220000,"TDI 200 DSG 4MOTION":225000},"2019":{"*":228000,"TDI 200 DSG 4MOTION":230000},"2020":{"*":235000,"TDI 200 DSG 4MOTION":260000},"2021":{"*":240000,"TSI 150 DSG":240000,"TDI 200 DSG 4MOTION":270000,"eHybrid 218":240000},"2022":{"*":265000,"eHybrid 218":269000},"2023":{"*":300000}}},
 "vw-golf-sc":{k:0.907,dep:0.095,mf:0.93,src:"bl+aum",ads:343,nk:0.988,nads:3,obs:[[2026,304900,162,1500,0.8367,1],[2025,294900,68,2100,0.8152,1],[2024,259000,38,5100,0.7617,1],[2023,259900,37,5200,0.7074,1],[2022,211000,25,7200,0.5838,1],[2021,202000,13,9900,0.5498,0]],rare:{"2025":["TSI 204 DSG 4MOTION"]},vr:{"2023":{"TSI 150 manuell":[0.7335,7],"eTSI 150 DSG":[0.7335,7]},"2024":{"TSI 150 manuell":[0.7617,16],"eTSI 150 DSG":[0.7617,16]},"2025":{"TSI 150 manuell":[0.8152,21],"eTSI 150 DSG":[0.8152,21]}},lo:{"2021":{"*":175000},"2022":{"*":179000},"2023":{"*":205000,"TSI 150 manuell":258000,"eTSI 150 DSG":258000},"2024":{"*":210000,"TSI 150 manuell":264000,"eTSI 150 DSG":264000},"2025":{"*":270000,"TSI 150 manuell":280000,"eTSI 150 DSG":280000}}},
 "vw-touran":{k:1.068,dep:0.12,mf:0.98,src:"bl+aum",ads:69,obs:[[2025,354900,29,2900,0.8123,1],[2023,349900,5,4700,0.8009,0],[2021,314800,4,6700,0.7206,0],[2020,254400,8,12600,0.5824,0],[2018,239800,7,12600,0.5489,1],[2017,154900,11,15400,0.3545,1],[2016,130000,5,15800,0.2976,1]],vr:{"2016":{"TSI 150 DSG":[0.2976,5],"TDI 150 DSG":[0.2976,5]},"2017":{"TSI 150 DSG":[0.3545,11],"TDI 150 DSG":[0.3545,11]},"2018":{"TSI 150 DSG":[0.5489,7],"TDI 150 DSG":[0.5489,7]},"2020":{"TSI 150 DSG":[0.5595,4],"TDI 150 DSG":[0.5595,4]},"2021":{"TSI 150 DSG":[0.7206,4],"TDI 150 DSG":[0.7206,4]},"2023":{"TSI 150 DSG":[0.8009,3],"TDI 150 DSG":[0.8009,3]},"2025":{"TSI 150 DSG":[0.8123,29],"TDI 150 DSG":[0.8123,29]}},lo:{"2016":{"*":130000,"TSI 150 DSG":137000,"TDI 150 DSG":137000},"2017":{"*":134000,"TSI 150 DSG":140000,"TDI 150 DSG":140000},"2018":{"*":160000,"TSI 150 DSG":200000,"TDI 150 DSG":200000},"2019":{"*":220000},"2020":{"*":249000,"TSI 150 DSG":249000,"TDI 150 DSG":249000},"2021":{"*":299000,"TSI 150 DSG":310000,"TDI 150 DSG":310000},"2023":{"*":306000,"TSI 150 DSG":343000,"TDI 150 DSG":343000},"2024":{"*":313000},"2025":{"*":340000,"TSI 150 DSG":350000,"TDI 150 DSG":350000}}},
 "vw-t-cross":{k:0.93,dep:0.1075,mf:0.69,src:"bl+aum",ads:143,nk:0.912,nads:18,obs:[[2026,276400,4,800,0.8162,0],[2025,244900,22,1500,0.8092,1],[2024,246900,10,1000,0.8079,1],[2023,194900,40,3400,0.6213,1],[2022,182200,12,5600,0.5761,1],[2021,174900,13,6000,0.5403,1],[2020,159900,27,9100,0.5032,1],[2019,159900,15,8600,0.4768,1]],vr:{"2019":{"TSI 95 manuell":[0.445,9],"TSI 116 DSG":[0.5335,6]},"2020":{"TSI 95 manuell":[0.4768,19],"TSI 116 DSG":[0.5669,8]},"2021":{"TSI 95 manuell":[0.5243,8],"TSI 116 DSG":[0.5543,5]},"2022":{"TSI 95 manuell":[0.5709,5],"TSI 116 DSG":[0.5812,7]},"2023":{"TSI 95 manuell":[0.604,28],"TSI 116 DSG":[0.6993,12]},"2024":{"TSI 95 manuell":[0.8245,7],"TSI 116 DSG":[0.7356,3]},"2025":{"TSI 95 manuell":[0.8175,16],"TSI 116 DSG":[0.7795,6]}},lo:{"2019":{"*":140000,"TSI 95 manuell":140000,"TSI 116 DSG":164000},"2020":{"*":145000,"TSI 95 manuell":145000,"TSI 116 DSG":172000},"2021":{"*":160000,"TSI 95 manuell":160000,"TSI 116 DSG":176000},"2022":{"*":165000,"TSI 95 manuell":165000,"TSI 116 DSG":180000},"2023":{"*":184000,"TSI 95 manuell":185000,"TSI 116 DSG":225000},"2024":{"*":240000,"TSI 95 manuell":240000},"2025":{"*":245000,"TSI 95 manuell":245000,"TSI 116 DSG":254000}}},
 "vw-up":{k:1.264,dep:0.0925,mf:0.85,src:"bl+aum",ads:8,obs:[[2018,79900,3,8400,0.5711,0],[2017,93000,5,8500,0.6648,1]],lo:{"2017":{"*":57000},"2018":{"*":59000},"2019":{"*":128000},"2020":{"*":133000}}},
 "hyundai-i30-kombi":{k:1.07,dep:0.1125,mf:0.91,src:"bl+aum",ads:88,obs:[[2025,239900,6,2400,0.8807,1],[2023,209900,6,6100,0.7098,0],[2022,199000,7,5300,0.6729,0],[2021,179900,12,7100,0.6083,0],[2020,164400,17,9600,0.5807,1],[2019,152400,7,9200,0.5365,0],[2018,139700,14,12700,0.4918,0],[2017,116000,19,14700,0.4018,1]],rare:{"2025":["1.5 T-GDi 140 DCT"]},vr:{"2017":{"1.6 CRDi 136":[0.4018,9]},"2018":{"1.6 CRDi 136":[0.4942,3]},"2020":{"1.6 CRDi 136":[0.5807,7]},"2025":{"1.0 T-GDi 100 manuell":[0.8807,6],"1.0 T-GDi DCT":[0.8807,6]}},lo:{"2017":{"*":95000,"1.6 CRDi 136":95000},"2018":{"*":135000,"1.6 CRDi 136":135000},"2019":{"*":142000},"2020":{"*":145000,"1.6 CRDi 136":165000},"2021":{"*":170000},"2022":{"*":175000},"2023":{"*":179000},"2025":{"*":220000,"1.0 T-GDi 100 manuell":225000,"1.0 T-GDi DCT":225000}}},
 "kia-xceed":{k:0.957,dep:0.125,mf:0.83,src:"bl",ads:102,obs:[[2024,289600,6,3300,0.6939,1],[2023,269800,17,4000,0.6488,1],[2022,229900,26,6500,0.5449,1],[2021,212900,29,7400,0.5084,1],[2020,199400,24,8800,0.4727,1]],rare:{"2020":["1.5 T-GDi 160 DCT"],"2021":["1.5 T-GDi 160 DCT"],"2022":["1.5 T-GDi 160 DCT"],"2023":["1.5 T-GDi 160 DCT"]},vr:{"2020":{"1.6 laddhybrid 141":[0.4727,24]},"2021":{"1.6 laddhybrid 141":[0.5073,28]},"2022":{"1.6 laddhybrid 141":[0.5449,23]},"2023":{"1.6 laddhybrid 141":[0.6488,17]},"2024":{"1.6 laddhybrid 141":[0.6939,6]}},lo:{"2020":{"*":189000,"1.6 laddhybrid 141":199000},"2021":{"*":200000,"1.6 laddhybrid 141":204000},"2022":{"*":215000,"1.6 laddhybrid 141":220000},"2023":{"*":249000,"1.6 laddhybrid 141":260000},"2024":{"*":279000,"1.6 laddhybrid 141":289000}}},
 "audi-a5-sb":{k:1.337,dep:0.14,mf:1.02,src:"bl+aum",ads:44,obs:[[2024,519000,5,3000,1.0002,1],[2023,419900,5,6000,0.8067,0],[2022,379900,3,9600,0.7538,0],[2021,299400,4,9600,0.5834,0],[2020,329000,5,11700,0.6508,1],[2019,239900,5,13400,0.4609,0],[2018,199000,9,17100,0.4745,1],[2017,234800,8,10900,0.4592,0]],vr:{"2018":{"45 TFSI 265 quattro":[0.4745,5]},"2021":{"45 TFSI 265 quattro":[0.5834,4]},"2023":{"45 TFSI 265 quattro":[0.7875,4]},"2024":{"40 TDI 204 quattro":[1.0002,5]}},lo:{"2017":{"*":184000},"2018":{"*":188000,"45 TFSI 265 quattro":240000},"2019":{"*":220000},"2020":{"*":255000},"2021":{"*":270000,"45 TFSI 265 quattro":270000},"2022":{"*":331000},"2023":{"*":350000,"45 TFSI 265 quattro":350000},"2024":{"*":479000,"40 TDI 204 quattro":480000}}},
 "audi-q2":{k:0.921,dep:0.0925,mf:0.69,src:"bl+aum",ads:130,nk:0.93,nads:3,obs:[[2026,309900,3,1900,0.8268,0],[2025,299000,25,2800,0.7978,1],[2024,269900,15,2400,0.7402,1],[2023,256500,30,3800,0.698,1],[2022,239500,7,5600,0.639,0],[2021,229800,11,5800,0.6163,1],[2020,179900,7,8500,0.5145,1],[2019,179000,13,9200,0.4936,1],[2018,167400,14,10800,0.4534,1],[2017,179900,5,12700,0.48,1]],rare:{"2025":["30 TFSI 110 manuell"]},vr:{"2017":{"30 TFSI 110 manuell":[0.4717,4],"35 TFSI 150 S tronic":[0.4666,4]},"2018":{"30 TFSI 110 manuell":[0.4797,3],"35 TFSI 150 S tronic":[0.4533,11]},"2019":{"30 TFSI 110 manuell":[0.5107,5],"35 TFSI 150 S tronic":[0.4935,8]},"2020":{"30 TFSI 110 manuell":[0.5266,3],"35 TFSI 150 S tronic":[0.4977,4]},"2021":{"30 TFSI 110 manuell":[0.6022,4],"35 TFSI 150 S tronic":[0.6256,9]},"2022":{"35 TFSI 150 S tronic":[0.6777,4]},"2023":{"30 TFSI 110 manuell":[0.6782,7],"35 TFSI 150 S tronic":[0.7051,23]},"2024":{"30 TFSI 110 manuell":[0.7402,3],"35 TFSI 150 S tronic":[0.7444,13]},"2025":{"35 TFSI 150 S tronic":[0.7978,25]}},lo:{"2017":{"*":147000,"35 TFSI 150 S tronic":155000},"2018":{"*":151000,"30 TFSI 110 manuell":139000,"35 TFSI 150 S tronic":159000},"2019":{"*":155000,"30 TFSI 110 manuell":155000,"35 TFSI 150 S tronic":176000},"2020":{"*":170000,"30 TFSI 110 manuell":170000,"35 TFSI 150 S tronic":180000},"2021":{"*":190000,"30 TFSI 110 manuell":189000,"35 TFSI 150 S tronic":200000},"2022":{"*":200000,"35 TFSI 150 S tronic":219000},"2023":{"*":205000,"30 TFSI 110 manuell":200000,"35 TFSI 150 S tronic":250000},"2024":{"*":239000,"30 TFSI 110 manuell":239000,"35 TFSI 150 S tronic":260000},"2025":{"*":289000,"35 TFSI 150 S tronic":294000}}},
 "mercedes-gla":{k:1.052,dep:0.105,mf:0.91,src:"bl+aum",ads:76,nk:1.042,nads:14,obs:[[2026,509000,10,1000,0.9695,1],[2025,449900,10,2200,0.9855,0],[2024,409400,9,4200,0.795,1],[2023,379000,20,5200,0.7283,1],[2022,329000,7,9200,0.6291,1],[2021,302700,15,7100,0.6474,1],[2020,255000,5,9100,0.6107,1]],rare:{"2021":["AMG GLA 35 4MATIC"],"2023":["AMG GLA 35 4MATIC"]},vr:{"2021":{"GLA 200":[0.6643,6],"GLA 250 e laddhybrid":[0.6457,7]},"2022":{"GLA 200":[0.7807,8],"GLA 250 e laddhybrid":[0.6284,3]},"2023":{"GLA 200":[0.9322,3],"GLA 250 e laddhybrid":[0.7219,15]},"2020":{"GLA 200":[0.6107,4]},"2024":{"GLA 200":[0.9544,4],"GLA 250 e laddhybrid":[0.775,6]},"2025":{"GLA 200":[1.0487,7],"GLA 250 e laddhybrid":[0.895,3]}},lo:{"2021":{"*":281000,"GLA 200":289000,"GLA 250 e laddhybrid":320000},"2022":{"*":299000,"GLA 200":299000},"2023":{"*":340000,"GLA 200":365000,"GLA 250 e laddhybrid":373000},"2020":{"*":255000,"GLA 200":255000},"2024":{"*":399000,"GLA 200":399000,"GLA 250 e laddhybrid":399000},"2025":{"*":429000,"GLA 200":429000}}},
 "mercedes-glb":{k:1.131,dep:0.09,mf:1.08,src:"bl+aum",ads:89,nk:1.05,nads:6,obs:[[2026,644400,20,1300,1.0782,0],[2025,459400,24,1900,1.0079,1],[2024,449400,8,2400,0.977,1],[2023,334900,9,11100,0.785,1],[2022,334400,8,8200,0.7567,1],[2021,339900,11,10500,0.7669,1],[2020,309000,9,12000,0.6786,1]],vr:{"2021":{"GLB 200":[0.6785,9],"GLB 220 d 4MATIC":[0.7669,3]},"2023":{"GLB 200":[0.785,8]},"2020":{"GLB 200":[0.6787,5],"GLB 220 d 4MATIC":[0.6544,3]},"2022":{"GLB 200":[0.7567,8]},"2024":{"GLB 200":[0.9726,3],"GLB 220 d 4MATIC":[0.9814,5]},"2025":{"GLB 200":[0.9942,12],"GLB 220 d 4MATIC":[1.0204,12]}},lo:{"2021":{"*":311000,"GLB 200":318000,"GLB 220 d 4MATIC":375000},"2023":{"*":359000,"GLB 200":360000},"2020":{"*":270000,"GLB 200":300000},"2022":{"*":318000,"GLB 200":325000},"2024":{"*":430000,"GLB 200":415000,"GLB 220 d 4MATIC":479000},"2025":{"*":439000,"GLB 200":438000,"GLB 220 d 4MATIC":489000}}},
 "seat-leon-st":{k:0.865,dep:0.11,mf:0.9,src:"bl+aum",ads:102,nk:0.93,nads:6,obs:[[2026,249400,4,800,0.7895,0],[2025,234900,43,2600,0.7278,1],[2024,219900,17,3700,0.6959,1],[2023,218900,4,3900,0.6124,0],[2022,189700,6,6700,0.5757,1],[2021,199400,18,9600,0.494,1],[2020,158400,10,9300,0.4499,1]],rare:{"2025":["e-Hybrid 204"]},vr:{"2020":{"1.5 TSI 115 manuell":[0.4416,3],"1.5 eTSI 115 DSG":[0.4416,3],"2.0 TDI 150 DSG":[0.4999,3]},"2021":{"2.0 TDI 150 DSG":[0.4899,4],"e-Hybrid 204":[0.4939,9]},"2022":{"1.5 TSI 115 manuell":[0.6005,4],"1.5 eTSI 115 DSG":[0.6005,4]},"2024":{"1.5 TSI 115 manuell":[0.6961,14],"1.5 eTSI 115 DSG":[0.6961,14]},"2025":{"1.5 TSI 115 manuell":[0.743,36],"1.5 eTSI 115 DSG":[0.743,36],"2.0 TDI 150 DSG":[0.6239,7]}},lo:{"2020":{"*":140000,"2.0 TDI 150 DSG":180000},"2021":{"*":156000,"2.0 TDI 150 DSG":195000,"e-Hybrid 204":210000},"2022":{"*":160000,"1.5 TSI 115 manuell":190000,"1.5 eTSI 115 DSG":190000},"2023":{"*":174000},"2024":{"*":205000,"1.5 TSI 115 manuell":220000,"1.5 eTSI 115 DSG":220000},"2025":{"*":228000,"1.5 TSI 115 manuell":229000,"1.5 eTSI 115 DSG":229000,"2.0 TDI 150 DSG":249000}}},
 "seat-ateca":{k:1.084,dep:0.115,mf:1.01,src:"bl+aum",ads:52,obs:[[2023,269900,6,5800,0.7058,1],[2022,239900,5,7700,0.6274,0],[2021,239800,8,8100,0.6271,1],[2020,229800,4,10600,0.599,0],[2019,209600,8,13400,0.5455,1],[2018,168200,10,14000,0.44,1],[2017,164900,11,17200,0.4284,1]],vr:{"2017":{"1.5 TSI 150 DSG":[0.3906,6],"2.0 TSI 190 4Drive":[0.4414,5],"2.0 TDI 150 4Drive":[0.3906,6]},"2018":{"1.5 TSI 150 DSG":[0.4197,6],"2.0 TSI 190 4Drive":[0.5188,4],"2.0 TDI 150 4Drive":[0.4197,6]},"2019":{"1.5 TSI 150 DSG":[0.4827,4],"2.0 TSI 190 4Drive":[0.5455,4],"2.0 TDI 150 4Drive":[0.4827,4]},"2021":{"1.5 TSI 150 DSG":[0.6271,7],"2.0 TDI 150 4Drive":[0.6271,7]},"2022":{"1.5 TSI 150 DSG":[0.6274,3],"2.0 TDI 150 4Drive":[0.6274,3]},"2023":{"1.5 TSI 150 DSG":[0.7058,5],"2.0 TDI 150 4Drive":[0.7058,5]}},lo:{"2017":{"*":125000,"1.5 TSI 150 DSG":139000,"2.0 TSI 190 4Drive":155000,"2.0 TDI 150 4Drive":139000},"2018":{"*":128000,"1.5 TSI 150 DSG":150000,"2.0 TSI 190 4Drive":159000,"2.0 TDI 150 4Drive":150000},"2019":{"*":140000,"1.5 TSI 150 DSG":200000,"2.0 TSI 190 4Drive":210000,"2.0 TDI 150 4Drive":200000},"2020":{"*":198000},"2021":{"*":203000,"1.5 TSI 150 DSG":229000,"2.0 TDI 150 4Drive":229000},"2022":{"*":208000,"1.5 TSI 150 DSG":240000,"2.0 TDI 150 4Drive":240000},"2023":{"*":249000,"1.5 TSI 150 DSG":249000,"2.0 TDI 150 4Drive":249000}}},
 "renault-megane-etech":{k:1.107,dep:0.22,mf:0.92,src:"bl",ads:9,obs:[[2023,259000,9,4500,0.5093,1]],vr:{"2023":{"EV40 130":[0.5116,6]}},lo:{"2023":{"*":220000,"EV40 130":220000},"2024":{"*":295000}}},
 "mazda-6-kombi":{k:1.153,dep:0.105,mf:0.97,src:"bl+aum",ads:21,obs:[[2020,209900,3,9100,0.5531,0],[2019,229800,7,12800,0.5881,1],[2018,212400,11,13100,0.5668,0]],vr:{"2018":{"2.5 194 automat":[0.5755,7]},"2019":{"2.5 194 automat":[0.5881,5]}},lo:{"2018":{"*":149000,"2.5 194 automat":200000},"2019":{"*":195000,"2.5 194 automat":210000},"2020":{"*":199000}}},
 "nissan-juke":{k:1.066,dep:0.1075,mf:0.66,src:"bl+aum",ads:44,nk:0.957,nads:15,obs:[[2025,269000,4,1300,0.9245,0],[2024,229900,15,1700,0.7995,1],[2023,199500,5,3900,0.7171,0],[2022,246400,6,4200,0.769,0],[2021,179800,3,5200,0.6265,0],[2020,164900,11,6600,0.5562,1]],vr:{"2020":{"DIG-T 114 manuell":[0.5562,11],"DIG-T 114 DCT":[0.5562,11]},"2021":{"DIG-T 114 manuell":[0.6265,3],"DIG-T 114 DCT":[0.6265,3]},"2022":{"Hybrid 143":[0.7766,3]},"2023":{"DIG-T 114 manuell":[0.7171,3],"DIG-T 114 DCT":[0.7171,3]},"2024":{"DIG-T 114 manuell":[0.7979,13],"DIG-T 114 DCT":[0.7979,13],"Hybrid 143":[0.8265,6]}},lo:{"2020":{"*":165000,"DIG-T 114 manuell":175000,"DIG-T 114 DCT":175000},"2021":{"*":171000},"2022":{"*":180000,"Hybrid 143":229000},"2023":{"*":192000,"DIG-T 114 manuell":199000,"DIG-T 114 DCT":199000},"2024":{"*":196000,"DIG-T 114 manuell":215000,"DIG-T 114 DCT":215000,"Hybrid 143":234000},"2025":{"*":200000}}},
 "ford-mondeo-kombi":{k:1.169,dep:0.1325,mf:1.07,src:"bl+aum",ads:88,obs:[[2022,177400,4,15600,0.5914,0],[2020,179900,6,11800,0.565,0],[2019,172400,9,11500,0.5652,1],[2018,139900,10,16000,0.4092,1],[2017,119000,18,18700,0.3669,1],[2016,119900,23,17700,0.3702,1],[2015,105000,18,17600,0.3299,1]],vr:{"2015":{"2.0 EcoBlue 190 automat":[0.3299,8]},"2016":{"2.0 EcoBlue 190 automat":[0.3702,14]},"2017":{"2.0 EcoBlue 190 automat":[0.3669,8]},"2018":{"2.0 EcoBlue 190 automat":[0.4092,7]},"2019":{"2.0 EcoBlue 190 automat":[0.5652,4]},"2022":{"2.0 Hybrid 187 automat":[0.5914,4]}},lo:{"2015":{"*":74000,"2.0 EcoBlue 190 automat":105000},"2016":{"*":76000,"2.0 EcoBlue 190 automat":109000},"2017":{"*":78000,"2.0 EcoBlue 190 automat":119000},"2018":{"*":117000,"2.0 EcoBlue 190 automat":129000},"2019":{"*":120000},"2020":{"*":151000},"2022":{"*":218000}}},
 "toyota-avensis-ts":{k:1.75,dep:0.1875,mf:1.04,src:"bl",ads:193,obs:[[2017,140000,8,16600,0.5689,1],[2016,127400,21,15600,0.5,1],[2015,119800,20,18700,0.4704,1],[2014,99400,13,18400,0.408,1],[2013,80000,20,20300,0.324,1],[2012,64900,29,24700,0.3331,1],[2011,49700,24,24100,0.2381,1],[2010,61600,24,22800,0.2349,1],[2009,49400,34,27700,0.1751,1]],vr:{"2009":{"1.8 147 manuell":[0.1565,13],"2.0 152 Multidrive S":[0.1753,20]},"2010":{"1.8 147 manuell":[0.2479,7],"2.0 152 Multidrive S":[0.2106,9]},"2011":{"1.8 147 manuell":[0.2148,12],"2.0 152 Multidrive S":[0.2408,5]},"2012":{"1.8 147 manuell":[0.2742,3],"2.0 152 Multidrive S":[0.3403,4]},"2013":{"1.8 147 manuell":[0.3483,9],"2.0 152 Multidrive S":[0.2964,7]},"2014":{"1.8 147 manuell":[0.3884,7],"2.0 152 Multidrive S":[0.5037,4]},"2015":{"1.8 147 manuell":[0.46,14],"2.0 152 Multidrive S":[0.5261,3]},"2016":{"1.8 147 manuell":[0.5296,15]},"2017":{"1.8 147 manuell":[0.5963,6]}},lo:{"2009":{"*":31000,"1.8 147 manuell":31000,"2.0 152 Multidrive S":46000},"2010":{"*":42000,"1.8 147 manuell":46000,"2.0 152 Multidrive S":48000},"2011":{"*":45000,"1.8 147 manuell":49000,"2.0 152 Multidrive S":49000},"2012":{"*":50000,"1.8 147 manuell":69000,"2.0 152 Multidrive S":70000},"2013":{"*":60000,"1.8 147 manuell":80000,"2.0 152 Multidrive S":80000},"2014":{"*":83000,"1.8 147 manuell":99000,"2.0 152 Multidrive S":98000},"2015":{"*":85000,"1.8 147 manuell":114000,"2.0 152 Multidrive S":100000},"2016":{"*":120000,"1.8 147 manuell":127000},"2017":{"*":130000,"1.8 147 manuell":130000},"2018":{"*":161000}}},
 "tesla-model-s":{k:0.886,dep:0.1475,mf:1.11,src:"bl+aum",ads:13,obs:[[2023,674400,10,7700,0.4887,1],[2022,829000,3,7500,0.564,0]],vr:{"2022":{"Plaid":[0.564,3]},"2023":{"Dual Motor AWD":[0.4703,7],"Plaid":[0.5443,3]}},lo:{"2022":{"*":626000},"2023":{"*":639000,"Dual Motor AWD":639000,"Plaid":800000}}},
 "suzuki-vitara":{k:1.066,dep:0.0925,mf:0.89,src:"bl+aum",ads:40,nk:0.985,nads:17,obs:[[2025,291900,6,1400,0.9245,1],[2024,254900,6,5600,0.8073,1],[2023,254900,5,5200,0.8073,1],[2022,259000,5,4500,0.8203,1],[2021,208400,6,7700,0.6601,0],[2020,184900,5,8700,0.5856,1],[2019,189900,7,10100,0.6015,1]],vr:{"2020":{"1.4T 129 mildhybrid manuell":[0.5368,3],"1.4T 129 mildhybrid automat":[0.5368,3],"1.4T 129 mildhybrid 4x4":[0.5368,3]},"2021":{"1.4T 129 mildhybrid manuell":[0.6632,4],"1.4T 129 mildhybrid automat":[0.6632,4],"1.4T 129 mildhybrid 4x4":[0.6632,4]},"2022":{"1.4T 129 mildhybrid manuell":[0.7275,3],"1.4T 129 mildhybrid automat":[0.7275,3],"1.4T 129 mildhybrid 4x4":[0.7275,3]}},lo:{"2019":{"*":158000},"2020":{"*":182000},"2021":{"*":186000,"1.4T 129 mildhybrid manuell":208000,"1.4T 129 mildhybrid automat":208000,"1.4T 129 mildhybrid 4x4":208000},"2022":{"*":190000,"1.4T 129 mildhybrid manuell":220000,"1.4T 129 mildhybrid automat":220000,"1.4T 129 mildhybrid 4x4":220000},"2023":{"*":229000},"2024":{"*":234000},"2025":{"*":239000}}},
 "nissan-leaf-1":{k:1.75,dep:0.2075,mf:0.73,src:"aum",ads:12,obs:[[2014,99900,3,7300,0.3172,0],[2013,57000,4,13300,0.181,0],[2012,55000,5,9300,0.1747,0]],vr:{"2012":{"24 kWh 109":[0.1667,4]},"2013":{"24 kWh 109":[0.1747,3]},"2014":{"24 kWh 109":[0.3172,3]}},lo:{"2012":{"*":50000,"24 kWh 109":55000},"2013":{"*":52000},"2014":{"*":60000},"2015":{"*":62000},"2016":{"*":93000},"2017":{"*":95000}}},
 "byd-sealion7":{k:1.129,dep:0.18,mf:1,src:"aum",ads:13,obs:[[2025,559900,13,1000,0.875,0]],vr:{"2025":{"Excellence AWD 91,3 kWh":[0.875,13]}},lo:{"2025":{"*":553000,"Excellence AWD 91,3 kWh":553000}}},
 "ford-explorer":{k:1.271,dep:0.165,mf:0.72,src:"bl+aum",ads:24,obs:[[2025,507000,16,0,0.9845,0],[2024,479700,8,1400,0.8812,1]],rare:{"2024":["Standard Range RWD 52 kWh"],"2025":["Standard Range RWD 52 kWh"]},vr:{"2024":{"Long Range RWD 79 kWh":[0.92,6],"Long Range AWD 79 kWh":[0.978,5]},"2025":{"Long Range RWD 79 kWh":[0.9845,15]}},lo:{"2024":{"*":399000,"Long Range RWD 79 kWh":440000,"Long Range AWD 79 kWh":470000},"2025":{"*":499000,"Long Range RWD 79 kWh":499000}}},
 "vw-id5":{k:1.057,dep:0.165,mf:1.05,src:"bl+aum",ads:42,obs:[[2024,440400,4,7500,0.6778,0],[2023,369900,29,6300,0.5822,1],[2022,369800,9,6500,0.5664,1]],rare:{"2023":["Pure 52 kWh"]},vr:{"2022":{"Pro 77 kWh":[0.6147,5],"GTX 4MOTION":[0.4964,6]},"2023":{"Pro 77 kWh":[0.5997,10],"GTX 4MOTION":[0.5359,10]}},lo:{"2022":{"*":340000,"Pro 77 kWh":340000,"GTX 4MOTION":320000},"2023":{"*":350000,"Pro 77 kWh":360000,"GTX 4MOTION":380000},"2024":{"*":446000}}},
 "volvo-s90":{k:1,dep:0.1275,mf:1.02,src:"bl+aum",ads:94,obs:[[2024,503900,6,3000,0.6773,1],[2023,412400,8,6000,0.645,0],[2021,370000,8,7100,0.5306,1],[2020,274800,9,11600,0.4862,1],[2019,274400,6,13100,0.4862,0],[2018,205000,31,16700,0.3704,1],[2017,219900,26,15500,0.3639,0]],rare:{"2017":["T8 AWD laddhybrid 455"],"2018":["T8 AWD laddhybrid 455"]},vr:{"2017":{"D4 190":[0.3217,4],"T4 190":[0.3217,4]},"2018":{"D4 190":[0.3704,23],"T4 190":[0.3704,23]},"2019":{"D4 190":[0.4862,3],"T4 190":[0.4862,3]},"2020":{"D4 190":[0.4862,6],"T4 190":[0.4862,6]},"2021":{"B4 197 mildhybrid":[0.5629,3]},"2023":{"T8 AWD laddhybrid 455":[0.645,3]},"2024":{"T8 AWD laddhybrid 455":[0.6773,6]}},lo:{"2016":{"*":191000},"2017":{"*":195000,"D4 190":200000,"T4 190":200000},"2018":{"*":199000,"D4 190":205000,"T4 190":205000},"2019":{"*":226000},"2020":{"*":231000,"D4 190":250000,"T4 190":250000},"2021":{"*":236000},"2022":{"*":241000},"2023":{"*":246000},"2024":{"*":252000,"T8 AWD laddhybrid 455":252000}}},
 "mercedes-cla":{k:1.122,dep:0.1,mf:0.99,src:"bl",ads:143,obs:[[2025,389400,6,3000,0.873,1],[2024,374800,11,5400,0.8193,1],[2023,324400,32,6100,0.7226,1],[2022,315000,13,5600,0.7107,1],[2021,290000,42,9200,0.6868,1],[2020,304900,19,10200,0.7279,1],[2019,254900,20,11400,0.6749,1]],rare:{"2019":["AMG CLA 35 4MATIC 306"],"2021":["AMG CLA 35 4MATIC 306"],"2022":["CLA 180 136","AMG CLA 35 4MATIC 306"],"2023":["CLA 180 136","AMG CLA 35 4MATIC 306"],"2025":["AMG CLA 35 4MATIC 306"]},vr:{"2019":{"CLA 180 136":[0.6859,4],"CLA 200 163":[0.6749,7],"CLA 250 e laddhybrid 218":[0.6437,3]},"2020":{"CLA 200 163":[0.7499,3],"AMG CLA 35 4MATIC 306":[0.6299,4]},"2021":{"CLA 180 136":[0.8312,4],"CLA 200 163":[0.7351,8],"CLA 250 e laddhybrid 218":[0.6659,24]},"2022":{"CLA 200 163":[0.7987,10],"CLA 250 e laddhybrid 218":[0.7019,9]},"2023":{"CLA 200 163":[0.8372,3],"CLA 250 e laddhybrid 218":[0.7107,27]},"2024":{"CLA 200 163":[1.0053,4],"CLA 250 e laddhybrid 218":[0.8203,9]},"2025":{"CLA 200 163":[0.9806,9],"CLA 250 e laddhybrid 218":[0.8647,4]}},lo:{"2019":{"*":210000,"CLA 180 136":207000,"CLA 200 163":240000,"CLA 250 e laddhybrid 218":240000},"2020":{"*":263000,"CLA 200 163":279000,"AMG CLA 35 4MATIC 306":350000},"2021":{"*":269000,"CLA 180 136":290000,"CLA 200 163":285000,"CLA 250 e laddhybrid 218":284000},"2022":{"*":290000,"CLA 200 163":299000,"CLA 250 e laddhybrid 218":313000},"2023":{"*":319000,"CLA 200 163":320000,"CLA 250 e laddhybrid 218":320000},"2024":{"*":341000,"CLA 200 163":341000,"CLA 250 e laddhybrid 218":369000},"2025":{"*":348000,"CLA 200 163":348000,"CLA 250 e laddhybrid 218":429000}}},
 "peugeot-5008":{k:0.997,dep:0.125,mf:0.79,src:"bl+aum",ads:206,obs:[[2025,369800,64,900,0.847,1],[2024,299400,36,2200,0.6823,1],[2023,253900,50,4500,0.6083,1],[2022,234900,10,10000,0.573,1],[2021,229000,7,9700,0.5738,1],[2020,197900,7,14100,0.4918,0],[2019,192400,12,12000,0.4694,1],[2018,169000,7,14300,0.4274,0],[2017,155000,13,16500,0.4001,1]],vr:{"2017":{"PureTech 130 automat":[0.4001,9],"BlueHDi 130 automat":[0.4001,9]},"2018":{"PureTech 130 automat":[0.4274,6],"BlueHDi 130 automat":[0.4274,6]},"2019":{"PureTech 130 automat":[0.4694,12],"BlueHDi 130 automat":[0.4694,12]},"2020":{"PureTech 130 automat":[0.4918,3],"BlueHDi 130 automat":[0.4918,3]},"2021":{"PureTech 130 automat":[0.5738,7],"BlueHDi 130 automat":[0.5738,7]},"2022":{"PureTech 130 automat":[0.573,10],"BlueHDi 130 automat":[0.573,10]},"2023":{"PureTech 130 automat":[0.6083,38],"BlueHDi 130 automat":[0.6083,38]},"2024":{"Hybrid 136":[0.6795,24],"e-5008 73 kWh":[0.9724,4]},"2025":{"Hybrid 136":[0.9114,7],"e-5008 73 kWh":[0.9952,4]}},lo:{"2017":{"*":138000,"PureTech 130 automat":138000,"BlueHDi 130 automat":138000},"2018":{"*":169000,"PureTech 130 automat":169000,"BlueHDi 130 automat":169000},"2019":{"*":173000,"PureTech 130 automat":190000,"BlueHDi 130 automat":190000},"2020":{"*":177000},"2021":{"*":181000,"PureTech 130 automat":220000,"BlueHDi 130 automat":220000},"2022":{"*":230000,"PureTech 130 automat":230000,"BlueHDi 130 automat":230000},"2023":{"*":240000,"PureTech 130 automat":245000,"BlueHDi 130 automat":245000},"2024":{"*":280000,"Hybrid 136":285000,"e-5008 73 kWh":440000},"2025":{"*":340000,"Hybrid 136":359000}}},
 "mercedes-s":{k:1.253,dep:0.145,mf:0.91,src:"bl+aum",ads:32,obs:[[2025,1297500,6,2000,0.9768,0],[2024,1169400,7,3500,0.7625,0],[2023,988800,6,6500,0.7308,0],[2022,1049000,8,6600,0.7393,0],[2021,929800,5,9700,0.7049,1]],vr:{"2024":{"S 580 e laddhybrid":[0.7625,3]},"2022":{"S 580 4MATIC":[0.7393,3]},"2025":{"S 450 d 4MATIC":[0.9818,3],"S 580 e laddhybrid":[0.9717,3]}},lo:{"2021":{"*":850000},"2024":{"*":1049000,"S 580 e laddhybrid":1049000},"2022":{"*":899000,"S 580 4MATIC":939000},"2023":{"*":950000},"2025":{"*":1129000}}},
 "bmw-7":{k:0.987,dep:0.1675,mf:0.59,src:"aum",ads:15,obs:[[2025,1195000,5,600,0.7188,0],[2024,1069900,6,900,0.6477,0],[2023,1079800,4,2400,0.6215,0]],vr:{"2023":{"i7 xDrive60":[0.6536,3]}},lo:{"2023":{"*":100000},"2025":{"*":1180000},"2024":{"*":1060000}}},
 "porsche-panamera":{k:1.218,dep:0.14,mf:0.74,src:"bl",ads:120,obs:[[2025,1359500,14,1800,1.0621,1],[2024,1299900,12,3100,0.8658,1],[2023,879900,7,7800,0.6874,1],[2022,822400,10,7100,0.6425,1],[2021,772400,6,6200,0.6035,1],[2020,622400,6,8900,0.4862,1],[2019,669000,22,8400,0.4647,1],[2018,589900,32,9500,0.4225,1],[2017,649000,11,9700,0.4765,1]],rare:{"2017":["4 E-Hybrid laddhybrid","4S","GTS","Turbo S E-Hybrid"],"2018":["4S"],"2019":["4 E-Hybrid laddhybrid","4S"],"2022":["4 E-Hybrid laddhybrid","4S","GTS","Turbo S E-Hybrid"],"2023":["4 E-Hybrid laddhybrid","4S"],"2025":["4 E-Hybrid laddhybrid","Turbo S E-Hybrid"]},vr:{"2017":{"Panamera 4":[0.4765,5]},"2018":{"Panamera 4":[0.4374,13],"Turbo S E-Hybrid":[0.3263,3]},"2019":{"Panamera 4":[0.4761,10],"GTS":[0.3971,3],"Turbo S E-Hybrid":[0.3127,4]},"2020":{"Panamera 4":[0.4862,6]},"2021":{"Panamera 4":[0.6035,6]},"2022":{"Panamera 4":[0.6425,10]},"2023":{"Panamera 4":[0.6874,7]},"2024":{"Panamera 4":[0.8203,5]},"2025":{"Panamera 4":[1.0621,7]}},lo:{"2017":{"*":500000,"Panamera 4":500000},"2018":{"*":549000,"Panamera 4":550000},"2019":{"*":600000,"Panamera 4":600000,"GTS":669000,"Turbo S E-Hybrid":780000},"2020":{"*":620000,"Panamera 4":620000},"2021":{"*":724000,"Panamera 4":750000},"2022":{"*":739000,"Panamera 4":798000},"2023":{"*":830000,"Panamera 4":849000},"2024":{"*":900000,"Panamera 4":999000},"2025":{"*":1195000,"Panamera 4":1195000}}},
 "lr-range-rover":{k:0.935,dep:0.14,mf:0.8,src:"bl",ads:24,obs:[[2025,1895000,10,2000,0.7232,1],[2024,1695000,5,1800,0.6522,1],[2023,1549000,9,3400,0.6375,1]],rare:{"2025":["D300 mild hybrid"]},vr:{"2023":{"P530 V8":[0.6147,6]},"2024":{"P530 V8":[0.6455,3]},"2025":{"P530 V8":[0.7217,7]}},lo:{"2023":{"*":1395000,"P530 V8":1395000},"2024":{"*":1595000,"P530 V8":1695000},"2025":{"*":1869000,"P530 V8":1869000}}},
 "audi-q7":{k:1.158,dep:0.1425,mf:1.07,src:"bl+aum",ads:125,obs:[[2025,1014700,8,1800,0.9626,0],[2024,1099500,3,2500,0.9842,0],[2023,674400,14,7200,0.6578,1],[2022,649000,7,14700,0.5899,0],[2021,599400,9,9900,0.5722,1],[2020,479000,7,10900,0.435,1],[2019,412000,11,16500,0.4462,0],[2018,389800,19,15000,0.3998,0],[2017,339800,24,16400,0.3948,0],[2016,319900,23,18300,0.3252,0]],rare:{"2016":["SQ7 507"],"2017":["SQ7 507"],"2023":["45 TDI quattro 231"]},vr:{"2016":{"50 TDI quattro 286":[0.3469,15]},"2017":{"45 TDI quattro 231":[0.3948,8],"50 TDI quattro 286":[0.3577,7]},"2018":{"50 TDI quattro 286":[0.4006,11]},"2019":{"50 TDI quattro 286":[0.4467,9]},"2020":{"50 TDI quattro 286":[0.5578,6],"60 TFSI e quattro laddhybrid":[0.4076,5]},"2021":{"60 TFSI e quattro laddhybrid":[0.5722,6]},"2022":{"50 TDI quattro 286":[0.5561,3],"SQ7 507":[0.5899,3]},"2023":{"50 TDI quattro 286":[0.6613,5],"60 TFSI e quattro laddhybrid":[0.6299,7]},"2025":{"50 TDI quattro 286":[0.9594,4],"SQ7 507":[0.9626,4]}},lo:{"2016":{"*":250000,"50 TDI quattro 286":270000},"2017":{"*":299000,"45 TDI quattro 231":300000,"50 TDI quattro 286":299000},"2018":{"*":330000,"50 TDI quattro 286":349000},"2019":{"*":340000,"50 TDI quattro 286":399000},"2020":{"*":469000,"50 TDI quattro 286":550000,"60 TFSI e quattro laddhybrid":470000},"2021":{"*":479000,"60 TFSI e quattro laddhybrid":480000},"2022":{"*":489000},"2023":{"*":610000,"50 TDI quattro 286":610000,"60 TFSI e quattro laddhybrid":649000},"2024":{"*":813000},"2025":{"*":830000,"50 TDI quattro 286":830000}}},
 "tesla-model-x":{k:0.876,dep:0.165,mf:1.14,src:"bl+aum",ads:27,obs:[[2023,709800,11,7600,0.4648,1],[2020,459400,7,9600,0.3115,0],[2019,414400,6,13800,0.281,1],[2017,420000,3,19000,0.2848,0]],vr:{"2019":{"Long Range":[0.281,4]},"2020":{"Long Range":[0.2996,4]},"2023":{"Long Range":[0.4739,3],"Plaid":[0.4599,7]}},lo:{"2016":{"*":254000},"2017":{"*":260000},"2018":{"*":331000},"2019":{"*":338000,"Long Range":399000},"2020":{"*":435000,"Long Range":435000},"2021":{"*":474000},"2023":{"*":690000,"Long Range":690000,"Plaid":700000}}},
 "mercedes-g":{k:1.321,dep:0.095,mf:0.71,src:"bl+aum",ads:49,obs:[[2025,2299900,23,600,1.3171,0],[2024,1839400,8,2400,1.0291,1],[2023,1739400,7,2900,0.8254,1],[2022,1417400,7,5500,0.9268,1],[2020,1469000,4,8200,0.6929,0]],rare:{"2025":["G 500","G 580 med EQ-teknik"]},vr:{"2022":{"AMG G 63":[0.9311,4]},"2023":{"AMG G 63":[0.8254,5]},"2024":{"AMG G 63":[0.9856,6]},"2025":{"G 400 d / G 450 d":[1.1704,3],"AMG G 63":[1.1191,16]},"2020":{"AMG G 63":[0.6929,4]}},lo:{"2020":{"*":1199000,"AMG G 63":1459000},"2021":{"*":1239000},"2022":{"*":1330000,"AMG G 63":1661000},"2023":{"*":1499000,"AMG G 63":1695000},"2024":{"*":1629000,"AMG G 63":1750000},"2025":{"*":1779000,"G 400 d / G 450 d":1779000,"AMG G 63":2299000},"2019":{"*":1175000}}},
 "audi-etron-gt":{k:1.079,dep:0.2,mf:0.91,src:"aum",ads:13,obs:[[2023,669000,3,3300,0.5314,0],[2022,617500,10,6200,0.4492,0]],vr:{"2022":{"e-tron GT quattro":[0.4483,4]},"2023":{"e-tron GT quattro":[0.5314,3]}},lo:{"2021":{"*":529000},"2022":{"*":540000,"e-tron GT quattro":589000},"2023":{"*":636000}}}
};
/* Typiskt miltal i annonserna efter bilens ålder (median över alla modeller) */
const MIL_AGE=[0,1900,4400,5900,7800,9300,10800,12100,13900,15200,16300,17300,18800,20300,21800,23000,24300,25600,26900,28200,29500];
const milAge=a=>a<MIL_AGE.length?MIL_AGE[a]:MIL_AGE[MIL_AGE.length-1]+1300*(a-MIL_AGE.length+1);

/* Bränslepriser: inbäddad ögonblicksbild (bensin och diesel: listpris Circle K från 23 nov 2026, 15,49 kr/l och 20,84 kr/l; Preem har samma pris,
   enligt Oskarshamns-Nytt/ON365 "Ny smäll vid pumpen – priserna på bensin och diesel höjs igen", 23 nov 2026, som läser av kedjornas prislistor.
   Förut 16 nov 2026: 15,89 och 22,14 kr/l, fuel-prices.eu).
   El för hemmaladdning i SE3, öre/kWh med moms, räknat som snitt för ägandet i stället för en enskild dags spotpris
   (förut 1,93 kr/kWh från spotpriset 22 okt 2026), eftersom bilen laddas hela året och spotpriset skiftar mycket mellan månader:
   spotpris 105,7 (snittet av månaderna dec 2025–nov 2026, boio.se/el/elpris-historik, uppdaterad 2 dec 2026; förut 93,7 för nov 2025–okt 2026.
     November 2026 kostade 231,5 öre i SE3, mot 87,1 i november 2025, så snittet steg med (231,5 − 87,1)/12 = 12,0 öre)
   + elhandelspåslag cirka 14 (rörligt pris, typiskt 10–16 öre hos elbolagen i Stockholm, boio.se/el/elavtal/stockholm, Ei:s data 15 nov 2026)
   + rörlig överföringsavgift cirka 35 (snittet av de två största elnätsbolagen: Ellevio 26,0 öre för 16–63 A från 1 juni 2026,
     ellevio.se prislista säkringsabonnemang 16–63 A; Vattenfall Eldistribution 35,6 öre utan moms = 44,5 öre med moms, enkeltariff
     från 1 jan 2026, vattenfalleldistribution.se prislista säkringsabonnemang; privat- och företagslistan har samma pris per kWh)
   + energiskatt 45 (36,0 öre utan moms från 1 jan 2026, Skatteverket "Sänkt skatt på el 1 januari 2026")
     (från 1 jan 2027 36,2 öre utan moms, 45,25 med moms, enligt regeringens beslut 5 nov 2026, SFS 2026:1859, Energiföretagen 10 nov 2026:
     +0,25 öre/kWh, som inte ändrar det avrundade priset)
   + vägning efter förbrukningen per månad 2,0 (tillagt 15 dec 2026, se Elområde nedan: 107,7 i stället för det enkla snittet 105,7)
   = 201,7 öre, avrundat 2,02 kr/kWh (förut 2,00 utan vägning, dessförinnan 1,88). Fasta avgifter (abonnemang) räknas inte: de ändras inte av att du laddar. Effektavgift räknas inte heller:
   Ellevio tog bort den 1 juni 2026 och de flesta stora nätbolag har pausat den (hurbra.se/effektavgift-2026, sept 2026).
   Påslaget och nätavgiften är uppskattningar, eftersom de skiljer sig mellan elbolag och elnätsbolag.
   Ersätts av dagsaktuella priser från sidans databas (prices/current) när de finns. Egna priser som besökaren skriver in vinner. */
/* Bensin och diesel: snittet av Circle K:s och Preems företagslistpris 30 nov 2026 (ON365/Oskarshamns-Nytt 30 nov 2026,
   "Bensin och diesel blir dyrare – här är de nya priserna"): bensin 95 Circle K 15,24 och Preem 15,44 kr/l, diesel 20,64 och 20,84 kr/l.
   Förut 23 nov: 15,49 och 20,84 kr/l */
/* Från 1 dec 2026, när skattesänkningen upphört: Circle K, Preem och St1 har samma företagslistpris, bensin 95 18,24 kr/l och diesel 23,64 kr/l
   (ON365/Oskarshamns-Nytt 1 dec 2026, "Både Circle K och Preem höjer priserna på bensin och diesel"; samma siffror hos hurbra.se,
   "Bensinpriset 1 december 2026"). Priset har skatten med, så bara uppräkningen 1 januari 2027 läggs på (TAX_STEPS).
   Förut 30 nov: 15,34 och 20,74 kr/l + 3 kr/l för skatten som skulle komma tillbaka */
/* Från 7 dec 2026: Circle K:s företagslistpris, bensin 95 18,34 kr/l och diesel 22,94 kr/l (sänkt 15 resp. 45 öre måndag 7 dec), enligt två källor:
   ON365/Oskarshamns-Nytt 7 dec 2026, "Ny prissänkning på bensin och diesel – här är det nya listpriset", och hurbra.se, "Bensinpriset 7 december 2026".
   Preem och St1 låg på 18,49 och 23,39 kr/l (från 4–5 dec) vid ON365:s kontroll 7 dec kl. 13.19 (hurbra.se anger att Preem också sänkt), så bara
   Circle K räknas. Mellan 1 och 7 dec låg Circle K på 18,24–18,59 kr/l för bensin och 22,94–23,79 kr/l för diesel. Förut 1 dec: 18,24 och 23,64 kr/l */
/* Från 11 dec 2026: diesel 22,49 kr/l hos Circle K, Preem och OKQ8 (sänkt 20 öre fredag 11 dec; ON365/Oskarshamns-Nytt 11 dec 2026,
   "Dieseln blir billigare igen – tre kedjor sänker priset"). Dessförinnan 22,69 kr/l från 8 dec (ON365 9 dec 2026, "St1 sänker dieselpriset igen",
   och fuel-prices.eu/live/sweden/circle-k, 10 dec). Bensin 95 oförändrad 18,34 kr/l hos alla fyra kedjorna. St1 ligger kvar på 22,69 kr/l diesel.
   Förut 7 dec: 18,34 och 22,94 kr/l */
/* Från 15 dec 2026: bensin 95 18,09 kr/l (sänkt 25 öre 14 dec) och diesel 22,09 kr/l (sänkt 25 öre 14 dec och 15 öre 15 dec) hos Circle K och Preem
   (ON365/Oskarshamns-Nytt 14 dec 2026, "Bensin och diesel blir billigare – tre stora kedjor sänker priserna", och 15 dec 2026, "Två kedjor sänker
   priset på diesel"). OKQ8 och St1: samma bensinpris, diesel 22,24 kr/l. Förut 11 dec: 18,34 och 22,49 kr/l */
/* Från 17 dec 2026: bensin 95 18,19 kr/l (förut 17,94, höjt 25 öre) och diesel 22,49 kr/l (höjt 40 öre) hos Circle K, OKQ8 och Preem; St1 oförändrat
   vid kontrollen (ON365/Oskarshamns-Nytt 17 dec 2026, "Bensin och diesel blir dyrare igen – kedjor höjer priserna"). Bensinen låg alltså på 17,94 kr/l
   en kort tid före 17 dec. Förut 15 dec: 18,09 och 22,09 kr/l */
/* Från 18 dec 2026: bensin 95 18,39 kr/l (höjt 20 öre) och diesel 22,89 kr/l (höjt 40 öre) hos Circle K och OKQ8 (ON365/Oskarshamns-Nytt
   18 dec 2026, "Bensin och diesel blir dyrare igen – här är de nya priserna"), och enligt ON365 19 dec ("Höjda priser på bensin och diesel – så
   mycket kostar det att tanka") även hos Preem. Bränslepriser.nu (kontrollerad 18 dec) anger samma pris hos alla tre; St1 låg kvar på 18,19 och
   22,49 kr/l. Förut 17 dec: 18,19 och 22,49 kr/l */
const FUEL_SNAPSHOT={pB:18.39,pD:22.89,pE:2.02,updated:"2026-12-18",chains:["Circle K","OKQ8","Preem"],zone:"SE3"};
/* Den tillfälligt sänkta koldioxidskatten på bensin och diesel (−2,40 kr/l utan moms, cirka 3 kr/l med moms) gäller 1 juli–30 november 2026
   (Skatteverket, "Tillfälligt sänkt koldioxidskatt på bensin och diesel", 25 juni 2026) och förlängs inte i budgeten för 2027 (PwC, 12 nov 2026).
   Ett pris från före 1 december 2026 är alltså cirka 3 kr/l lägre än det du betalar under nästan hela ägandet. Kalkylen räknar därför med
   dagens pris + 3 kr/l för de år du äger bilen, men visar dagens pris. Egna priser räknas som de är.
   Den 1 januari 2027 räknas skatten upp med KPI (Skatteverket, "Skatt på bränsle", skattesatser per period): bensin miljöklass 1
   4,79 → 4,89 kr/l utan moms (energiskatt 1,52 → 1,62, koldioxidskatt 3,27), diesel miljöklass 1 3 961 → 4 046 kr/m³.
   Med moms är det +0,125 kr/l för bensin och +0,106 kr/l för diesel (Carup 5 nov 2026: "13 öre" och "11 öre"). Den nivån gäller
   under hela ägandet, så ett pris från före 1 januari 2027 räknas upp med det också. Senare års uppräkningar ingår inte (de är inte beslutade).
   [från, bensin, diesel]: höjningar som ett pris från före "från" ännu inte har med */
const TAX_STEPS=[["2026-12-01",3,3],["2027-01-01",.125,.106]];
const taxBack=(d,f)=>typeof d==="string"?Math.round(TAX_STEPS.reduce((a,x)=>a+(d<x[0]?(f==="D"?x[2]:x[1]):0),0)*1000)/1000:0;
/* bensin- eller dieselpris under ägandet: dagens pris plus skatten som kommer tillbaka (pr.tB/pr.tD, annars efter ögonblicksbildens datum) */
const fuelPrice=(pr,f)=>f==="D"?pr.D+(pr.tD==null?taxBack(FUEL_SNAPSHOT.updated,"D"):pr.tD):pr.B+(pr.tB==null?taxBack(FUEL_SNAPSHOT.updated,"B"):pr.tB);
let PRICES=Object.assign({live:false},FUEL_SNAPSHOT);
/* Elområde: hemmaladdningens pris i valt elområde = dagens pris i prisernas elområde (PRICES.zone) + skillnaden i spotpris.
   Skillnaden är snittet av månadernas spotpris med moms dec 2025–nov 2026 (boio.se, Elpris historik per månad och elområde,
   uppdaterad 2 dec 2026): SE1 57,7, SE2 59,6, SE3 105,7, SE4 140,5 öre/kWh. Räknat från snittet nov 2025–okt 2026 (SE1 55,9, SE2 57,6,
   SE3 93,7, SE4 121,4) där november 2025 (46,2, 42,9, 87,1, 100,9) byts mot november 2026 (67,8, 67,0, 231,5, 330,1).
   Förut SE1 −0,38, SE2 −0,36, SE4 +0,28 kr/kWh.
   Vägt efter förbrukningen (tillagt 15 dec 2026; förut ett enkelt snitt av månaderna, SE1 −0,48, SE2 −0,46, SE4 +0,35): en elbil drar mer el
   när det är kallt, och vinterelen är ofta dyrare. Varje månads spotpris (boio.se/el/elpris-historik, tabellen "Elpris per månad", öre/kWh med moms,
   läst 15 dec 2026), dec 2025, jan–nov 2026:
     SE1 39,5 117,4 123,4 28,4 32,6 63,0 56,0 19,8 48,5 57,4 38,0 67,8
     SE2 40,1 117,7 123,1 26,4 33,6 66,5 54,6 21,6 55,2 64,3 45,7 67,0
     SE3 64,6 135,6 137,8 73,3 70,1 96,3 97,5 67,1 83,3 109,1 102,6 231,5
     SE4 81,1 141,2 141,6 105,7 83,2 118,3 129,6 108,1 100,6 150,2 195,9 330,1
   vägs med elbilens förbrukning vid månadens normaltemperatur i områdets stad (samma kurva och SMHI-temperaturer som CLIM_F, se Klimat per
   elområde), med lika lång körning varje månad. Vintermånaderna väger då ca 15–25 % mer än snittet och sommarmånaderna ca 15–20 % mindre.
   Resultat: SE1 60,5 (enkelt snitt 57,6), SE2 62,0 (59,6), SE3 107,7 (105,7), SE4 141,1 (140,5) öre/kWh, alltså +2,9, +2,4, +2,0 och +0,6 öre.
   Skillnad mot SE3: SE1 −0,47, SE2 −0,46, SE4 +0,33 kr/kWh. Uppskattning: vi vet inte när på dygnet bilen laddas (natt är ofta billigare),
   och folk kör troligen lite mindre på vintern, så vägningen kan vara något för stor. Gäller all hemmaladdning, även laddhybrider. Nätavgift och påslag räknas som lika i alla områden: de skiljer sig mer mellan elnätsbolag än mellan områden.
   Energiskatten (tillagt dec 2026): hushåll i vissa delar av norra Sverige får avdrag med 9,6 öre/kWh utan moms (12,0 öre med moms) från
   energiskatten på 36,0 öre, i samtliga kommuner i Norrbottens, Västerbottens och Jämtlands län samt Sollefteå, Ånge, Örnsköldsvik, Ljusdal,
   Malung-Sälen, Mora, Orsa, Älvdalen och Torsby (Skatteverket, "Skatt på el", skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael,
   och "Sänkt skatt på el 1 januari 2026": avdraget ändras inte med skattesänkningen). SE1 (Luleå) ligger längst norrut, i län där alla kommuner har avdraget, så där
   räknas avdraget (−0,12 kr/kWh, förut −0,48 → nu −0,60). SE2 är blandat: Umeå, Östersund och Örnsköldsvik har avdraget, Sundsvall, Härnösand och
   Gävleborgs län utom Ljusdal har det inte, så där räknas det inte (har du avdraget i SE2: ca 12 öre billigare hemmaladdning) */
const ZONE_EL_TAX={SE1:-.12};
const ZONE_DIFF={SE1:-.47+ZONE_EL_TAX.SE1,SE2:-.46,SE3:0,SE4:.33},ZONES=Object.keys(ZONE_DIFF);
/* Förarens ålder: försäkringen räknas för en förare som är 31–65 år (MODELS.ins). Faktorn är snittpremien per åldersgrupp
   delat med snittet för 31–65 år (8 160 kr), i Zmartas genomgång av cirka 35 000 helförsäkringar 1 mars 2023–28 feb 2025
   (Börskollen 4 april 2025, https://www.borskollen.se/nyheter/27/alderns-paverkan-pa-bilforsakringen-i-denna-alder-betalar-du-mest):
   18–20 16 854 kr, 21–25 13 385, 26–30 9 895, 31–65 7 265–9 094, 66–70 7 292, 71–75 7 512, 76–80 6 249, 81–85 8 874.
   Snittet gäller alla bilar i gruppen; unga kör ofta billigare bilar, så för samma bil kan skillnaden vara större
   (Compricer 2017, Volvo S60: 23-åringar 2–3 gånger så mycket som 43-åringar). */
const AGE_F={18:2.07,21:1.64,26:1.21,31:1,66:.92};
/* Bostadsort: försäkringen räknas för en bil i Sverige i snitt. Faktorn är snittpremien för helförsäkringar via Compricer
   per kommun delat med snittet för hela landet. Compricers Bilförsäkringskollen (Börskollen 3 aug 2025,
   https://www.borskollen.se/nyheter/27/stor-skillnad-mellan-kommuner-har-ar-bilforsakringarna-dyrast-och-billigast): de tio dyraste kommunerna
   ligger alla i Stockholmsområdet, 7 537–8 711 kr/år (Stockholm 7 689), och de tio billigaste är mindre orter och glesbygd, 4 005–4 438 kr/år
   (snitt 4 250). Snittet för hela landet var 6 247 kr året innan och 6 581 kr i Compricers mätning i februari 2026 (Dagens PS 3 feb 2026,
   https://www.dagensps.se/privatekonomi/bilforsakringarna-blir-dyrare-har-betalar-du-minst/; dyrast Botkyrka 9 291, billigast Lycksele 4 066,
   de fem billigaste 4 066–4 439). Stockholmsområdet: snittet av de tio dyraste (7 847) / 6 247 = 1,26, och Stockholm 1,23; vi räknar med 1,25.
   Glesbygd: de tio billigaste / 6 247 = 0,68 (de fem billigaste i feb 2026 / 6 581 = 0,65); vi räknar med 0,68. Det är en uppskattning:
   snittpremien i en kommun påverkas också av vilka bilar och förare som bor där, och priset skiljer sig mellan bostadsområden i samma stad
   (Zmarta 2024: särskilt utsatta områden cirka 47 procent över snittet). Göteborg och Malmö har ingen egen siffra i källorna */
const LOC_F={city:1.25,avg:1,rural:.68};
/* Körsträcka: försäkringsbolagen prissätter efter körsträckeklass. If har fem klasser: upp till 1 000 mil, 1 001–1 500, 1 501–2 000,
   2 001–2 500 och över 2 500 mil per år, och de flesta av Ifs kunder kör upp till 1 500 mil (if.se, "Körsträcka per år", dec 2026).
   Andra bolag har liknande steg om 500 mil (bilforsakringspriser.se, "Körsträcka bilförsäkring 2026", 19 okt 2026: framför allt
   trafik- och vagnskadedelen påverkas). BilKoll (minbilkoll.se/guide/billigaste-bilforsakringen, 28 aug 2026): "1 000 mil/år istället
   för 2 000 mil kan spara 10-20%". Ingen källa anger hur mycket varje klass kostar, så stegen är vår uppskattning: modellernas premie
   gäller klassen 1 001–1 500 mil (standardvalet 1 250 mil), och varje klass om 500 mil upp eller ned ändrar premien med 7 procent av den.
   Då kostar 1 000 mil 13 procent mindre än 2 000 mil, mitt i BilKolls spann. Över 2 500 mil räknar vi som klass 5 */
const INS_MIL=[[1000,.93],[1500,1],[2000,1.07],[2500,1.14],[Infinity,1.21]];
const insMilF=mil=>INS_MIL.find(x=>mil<=x[0])[1];
/* när du säljer bilen: restvärdet räknas med annonspriserna, alltså vad du kan begära när du säljer privat. Byter du in bilen hos en
   bilhandlare betalar handlaren mindre, eftersom den ska täcka sina kostnader och sin vinst när bilen säljs vidare. Handlarens påslag från
   inköp till försäljning "ligger mellan 15-19 procent" enligt branschfolk i CarUp (14 sep 2025,
   https://carup.se/darfor-ar-inbytespriset-pa-din-bil-sa-mycket-lagre/), alltså ett inbytespris på 84–87 procent av handlarens pris, och
   BilKoll anger att handlaren köper in för 75–90 procent av vad bilen säljs för (minbilkoll.se/guide/inbytesvarde-bil, 28 aug 2026).
   Vi räknar med 85 procent av annonspriset. Det är en uppskattning: svårsålda bilar får ofta mindre och eftertraktade mer.
   Prutning räknas inte: du prutar troligen ungefär lika mycket när du köper som köparen gör när du säljer */
const SELL_F={priv:1,trade:.85};
/* hjulskifte (sommar- och vinterdäck, två gånger om året): byter du själv kostar det inget. På verkstad kostar ett hjulskifte av fyra
   kompletta hjul cirka 300–550 kr (BilKoll, Däckbyte Stockholm, minbilkoll.se/guide/dackbyte-stockholm, juni 2026: 299–499 kr med
   stålfälg, 349–549 kr med aluminiumfälg) och 350–495 kr hos verkstäder i Uppsala och Göteborg (hurbra.se/dackhotell-pris-2026, 16 nov 2026).
   Vi räknar med 400 kr per byte, 800 kr per år. Däckhotell med hjulskifte kostar ofta 900–1 500 kr per säsong (hurbra.se, samma sida:
   t.ex. 990, 995, 1 140 och 1 195 kr; BilKoll: 800–1 600 kr för byte och förvaring), vi räknar med 1 000 kr per säsong, 2 000 kr per år.
   Flera däckhotell tar mer för SUV och stora hjul (hurbra.se: +200 till +400 kr per säsong; Vi Bilägare 28 sep 2026: 20-tumshjul
   500–700 kr mer per säsong i större städer), så för SUV och sportbilar räknar vi med 25 procent mer (uppskattning). Standard: du byter själv */
const WHEEL_F={self:0,shop:800,hotel:2000},WHEEL_BIG=1.25;
let WHEEL="self";try{const v=localStorage.getItem("bk-wheel");if(v in WHEEL_F)WHEEL=v}catch(e){}
let SELL="priv";try{const v=localStorage.getItem("bk-sell");if(v in SELL_F)SELL=v}catch(e){}
let COV="hel";try{const v=localStorage.getItem("bk-cov");if(v in COV_F)COV=v}catch(e){}
let LOC="avg";try{const l=localStorage.getItem("bk-loc");if(l in LOC_F)LOC=l}catch(e){}
let AGE="31";try{const a=localStorage.getItem("bk-age");if(a in AGE_F)AGE=a}catch(e){}
let ZONE="SE3";try{const z=localStorage.getItem("bk-zone");if(ZONES.includes(z))ZONE=z}catch(e){}
/* dagens pris för hemmaladdning i valt elområde (bensin och diesel är desamma i hela landet) */
const basePrice=k=>k==="pE"?Math.max(.1,Math.round((PRICES.pE+ZONE_DIFF[ZONE]-(ZONE_DIFF[PRICES.zone]||0))*100)/100):PRICES[k];
const OWN={pB:false,pD:false,pE:false};

/* ---------- Privatleasing ----------
   Märkenas egna privatleasingerbjudanden till privatpersoner, avlästa på deras webbplatser 26–27 oktober 2026.
   Villkor per märke (LEASE_TERMS): avtalstid i månader (mon), förhöjd första hyra (first), uppläggnings- och aviavgift
   (setup, adm; null när erbjudandet inte anger beloppen, då gäller LEASE_DEF), service ingår (svc), fast avgift (fix),
   övermil i kr/mil (over), försäkring som leasingbolaget kräver i kr/mån (ins), sista giltighetsdag (until) och
   avläsningsdag när den inte är LEASE_DATE (date).
   Erbjudanden (LEASE): avgiften (fee) vid körsträckan mil per år, avgiften vid fler mil när märket anger den (km),
   versionen erbjudandet gäller (sel = index för valen i modellens grupper) och erbjudandets namn (v).
   Ett erbjudande som lästs av på nytt kan ha egen avläsningsdag (d) och sista giltighetsdag (until, null = anges inte),
   som då gäller i stället för märkets. Ett erbjudande vars sista giltighetsdag har passerat visas med en varning.
   Avläst på nytt 10–11 december 2026:
   - Hyundai: hyundai.com/se/sv/kop/kop/kampanjer-och-erbjudanden.html (sparad kopia 10 dec 2026): "Hyundai Power Privatleasing",
     36 månader, högst 1 000 mil/år, serviceavtal ingår, "Gäller t.o.m. 31 december 2026". Kona Hybrid 3 595, Tucson Hybrid
     1.6T 239 hk 4WD Essential 3 995, Ioniq 5 RWD 84 kWh Essential 4 795 och Santa Fe Plug-in Hybrid 288 hk 4WD Calligraphy Line 6 595 kr/mån.
     Santa Fe-erbjudandet gäller Calligraphy Line, som är bättre utrustad än vår Advanced, så köpsidan är snarare för billig.
   - BMW X1: bmw.se/sv/alla-modeller/x-serie/x1/bmw-x1.html (11 dec 2026): xDrive25e 6 395 kr/mån, 36 mån, 1 000 mil/år,
     BMW Service Inclusive ingår, övermil 12,50 kr, 595 + 55 kr i avgifter, "Erbjudandet gäller fram till 2027-02-28".
   - Volkswagen: volkswagen.se/sv/kop-en-vw/erbjudanden.html (11 dec 2026) visar samma priser som i oktober för Golf Life Edition
     (3 495), T-Roc Life (3 495), ID.3 Neo Trend (3 995) och ID.7 Tourer Pro S SWE Edition (6 495 kr/mån), utan slutdatum.
     Villkoren i övrigt (körsträcka, avgifter) står inte på sidan och antas vara desamma som i oktober.
   Övriga erbjudanden från Volkswagen, Audi, Cupra och BMW 1-serie kunde inte läsas av på nytt och visas med varningen. */
const LEASE_DATE="2026-10-26",LEASE_RATE=5;
const LEASE_DEF={setup:795,adm:59};
const LEASE_TERMS={
 toyota:{n:"Toyota Easy Privatleasing",mon:36,svc:1,fix:1,over:8,setup:null,adm:null,until:"2027-01-11",url:"https://www.toyota.se/kampanjer-personbil"},
 kia:{n:"Kia Privatleasing",mon:36,svc:1,setup:null,adm:null,url:"https://www.kia.com/se/kopa/privatleasing/"},
 vw:{n:"Volkswagen Privatleasing",mon:36,svc:1,setup:495,adm:59,until:"2026-10-31",url:"https://privatleasing.volkswagen.se/valjmodell"},
 skoda:{n:"Škoda Privatleasing",mon:36,svc:1,setup:495,adm:59,url:"https://privatleasing.skoda.se/valjmodell"},
 audi:{n:"Audi Privatleasing",mon:36,svc:1,setup:495,adm:59,until:"2026-10-31",url:"https://privatleasing.audi.se/valjmodell"},
 cupra:{n:"Cupra Privatleasing",mon:36,first:10000,svc:1,setup:495,adm:59,until:"2026-10-31",url:"https://privatleasing.cupraofficial.se/valjmodell"},
 hyundai:{n:"Hyundai Power Privatleasing",mon:36,svc:1,setup:null,adm:null,until:"2026-12-31",date:"2026-12-10",url:"https://www.hyundai.com/se/sv/kop/kop/kampanjer-och-erbjudanden.html"},
 tesla:{n:"Tesla Privatleasing",mon:36,first:30000,svc:0,fix:1,setup:null,adm:null,until:"2027-03-31",url:"https://www.tesla.com/sv_se/"},
 polestar:{n:"Polestar Privatleasing",mon:36,svc:0,fix:1,setup:null,adm:null,until:"2026-12-31",url:"https://www.polestar.com/se/offers/private/"},
 renault:{n:"Renault Privatleasing",mon:36,svc:1,over:11,setup:995,adm:59,until:"2027-01-04",url:"https://www.renault.se/kopa/privatleasing"},
 dacia:{n:"Dacia Privatleasing",mon:36,svc:1,over:11,setup:995,adm:59,until:"2027-01-04",url:"https://www.dacia.se/kopa/privatleasing"},
 volvo:{n:"Volvo Privatleasing",mon:36,svc:1,setup:null,adm:null,url:"https://www.volvocars.com/se/car-finance/operating-lease/"},
 bmw:{n:"BMW Privatleasing",mon:36,svc:1,over:12.5,setup:595,adm:55,until:"2026-10-31",url:"https://www.bmw.se/privaterbjudanden"},
 mercedes:{n:"Mercedes-Benz PrivatLeasing",mon:36,svc:1,fix:1,over:12.5,setup:695,adm:65,until:"2026-12-31",date:"2026-10-27",url:"https://www.mercedes-benz.se/passengercars/finance/financing-leasing/offers-private.html"},
 peugeot:{n:"Peugeot Privatleasing",mon:36,svc:1,fix:1,ins:395,setup:null,adm:null,date:"2026-10-27",url:"https://www.peugeot.se/kop/finansiering/privatleasing.html"},
 nissan:{n:"Nissan Privatleasing",mon:36,svc:1,setup:995,adm:59,date:"2026-10-27",url:"https://www.nissan.se/agande/agande-och-tjanster/nissan-finansiering/nissan-privatleasing.html"},
 ford:{n:"Ford Privatleasing",mon:36,svc:1,fix:1,setup:null,adm:null,until:"2026-12-31",date:"2026-10-27",url:"https://www.ford.se/erbjudanden/privatperson"}
};
const LEASE={
 "toyota-yaris":{t:"toyota",fee:2995,mil:1500,sel:[0,0],v:"Yaris Hybrid 116 Active"},
 "toyota-yaris-cross":{t:"toyota",fee:3195,mil:1500,sel:[0,0],v:"Yaris Cross Hybrid 116 Active"},
 "toyota-aygo-x":{t:"toyota",fee:2995,mil:1500,sel:[2,0],v:"Aygo X Hybrid Active"},
 "toyota-chr":{t:"toyota",fee:3595,mil:1500,sel:[0,0],v:"C-HR Hybrid 140 Active"},
 "toyota-corolla":{t:"toyota",fee:3995,mil:1500,sel:[0,0],v:"Corolla Hybrid 140 Active"},
 "toyota-corolla-ts":{t:"toyota",fee:3395,mil:1500,sel:[0,0],v:"Corolla Touring Sports Hybrid 140 Active"},
 "toyota-corolla-cross":{t:"toyota",fee:4595,mil:1500,sel:[0,0],v:"Corolla Cross Hybrid 140 Active"},
 "toyota-rav4":{t:"toyota",fee:6295,mil:1500,sel:[1,0],v:"RAV4 Hybrid AWD-i Active"},
 "kia-ev3":{t:"kia",fee:4495,mil:1000,km:{1500:4757,2000:5150},sel:[0,0],v:"EV3 58 kWh Action"},
 "kia-picanto":{t:"kia",fee:3145,mil:1000,km:{1500:3252,2000:3502},sel:[0,0],v:"Picanto 1.0 Action"},
 "kia-sportage":{t:"kia",fee:4695,mil:1000,km:{1500:4956,2000:5452},sel:[2,0],v:"Sportage laddhybrid"},
 "kia-sorento":{t:"kia",fee:7845,mil:1000,km:{1500:8162,2000:8646},sel:[0,0],v:"Sorento laddhybrid"},
 "vw-golf":{t:"vw",fee:3495,mil:1000,km:{1500:3800,2000:4080},sel:[1,0],v:"Golf Life Edition 1.5 eTSI 150 DSG",d:"2026-12-11",until:null,u:"https://www.volkswagen.se/sv/kop-en-vw/erbjudanden.html"},
 "vw-golf-sc":{t:"vw",fee:3995,mil:1000,km:{1500:4330,2000:4620},sel:[1,0],v:"Golf Sportscombi Life Edition 1.5 eTSI 150 DSG"},
 "vw-t-roc":{t:"vw",fee:3495,mil:1000,km:{1500:3855,2000:4155},sel:[1,0],v:"T-Roc Life 1.5 TSI 150 DSG",d:"2026-12-11",until:null,u:"https://www.volkswagen.se/sv/kop-en-vw/erbjudanden.html"},
 "vw-tiguan":{t:"vw",fee:3795,mil:1000,km:{1500:4145,2000:4460},sel:[0,0],v:"Tiguan Life Edition 1.5 eTSI 150 DSG"},
 "vw-passat":{t:"vw",fee:4995,mil:1000,km:{1500:5510,2000:5870},sel:[2,0],v:"Passat Business Limited Edition eHybrid"},
 "vw-id3":{t:"vw",fee:3995,mil:1000,km:{1500:4340,2000:4470},sel:[0,0],v:"ID.3 Neo Trend 50 kWh",d:"2026-12-11",until:null,u:"https://www.volkswagen.se/sv/kop-en-vw/erbjudanden.html"},
 "vw-id4":{t:"vw",fee:5495,mil:1000,km:{1500:6075,2000:6295},sel:[2,0],v:"ID.4 GTX SWE Edition (lagerbilar)"},
 "vw-id7":{t:"vw",fee:6495,mil:1000,km:{1500:7075,2000:7295},sel:[1,0],v:"ID.7 Pro S SWE Edition"},
 "vw-id7-tourer":{t:"vw",fee:6495,mil:1000,km:{1500:7080,2000:7300},sel:[1,0],v:"ID.7 Tourer Pro S SWE Edition",d:"2026-12-11",until:null,u:"https://www.volkswagen.se/sv/kop-en-vw/erbjudanden.html"},
 "skoda-octavia":{t:"skoda",fee:2945,mil:1000,km:{1500:3290,2000:3595},sel:[0,1],v:"Octavia Combi Selection 1.5 TSI 116"},
 "skoda-kodiaq":{t:"skoda",fee:4395,mil:1000,km:{1500:4795,2000:5110},sel:[0,0,0],v:"Kodiaq Selection Explore 1.5 TSI 150 DSG"},
 "skoda-karoq":{t:"skoda",fee:3030,mil:1000,km:{1500:3390,2000:3690},sel:[0,0],v:"Karoq Selection Explore 1.5 TSI 150 DSG"},
 "skoda-kamiq":{t:"skoda",fee:2815,mil:1000,km:{1500:3110,2000:3395},sel:[0,1],v:"Kamiq Selection Explore 1.0 TSI 116"},
 "skoda-fabia":{t:"skoda",fee:2995,mil:1000,km:{1500:3260,2000:3535},sel:[1,2],v:"Fabia Monte Carlo Explore 1.0 TSI 116 DSG"},
 "skoda-superb":{t:"skoda",fee:4995,mil:1000,km:{1500:5490,2000:5845},sel:[2,0],v:"Superb Combi Selection Explore Edition iV 204"},
 "skoda-elroq":{t:"skoda",fee:3995,mil:1000,km:{1500:4425,2000:4585},sel:[1,0],v:"Elroq 60"},
 "skoda-enyaq":{t:"skoda",fee:4995,mil:1000,km:{1500:5510,2000:5705},sel:[3,0],v:"Enyaq 85 Solid Edition"},
 "audi-a3":{t:"audi",fee:3695,mil:1000,km:{1500:4065,2000:4375},sel:[1,0],v:"A3 Sportback Proline 150 hk"},
 "audi-q4":{t:"audi",fee:5795,mil:1000,km:{1500:6335,2000:6545},sel:[0,0],v:"Q4 e-tron performance Proline"},
 "cupra-born":{t:"cupra",fee:4095,mil:1000,km:{1500:4495,2000:4640},sel:[0,0],v:"Born 58 kWh 190 hk"},
 "cupra-formentor":{t:"cupra",fee:2995,mil:1000,km:{1500:3465,2000:3655},sel:[0,0],v:"Formentor 1.5 eTSI 150 DSG"},
 "cupra-leon-st":{t:"cupra",fee:3595,mil:1000,km:{1500:4085,2000:4270},sel:[0,0],v:"Leon Sportstourer 1.5 eTSI 150 DSG"},
 "hyundai-kona":{t:"hyundai",fee:3595,mil:1000,sel:[1,0],v:"Kona Hybrid 1.6 GDi Essential"},
 "hyundai-tucson":{t:"hyundai",fee:3995,mil:1000,sel:[1,0],v:"Tucson Hybrid 1.6T 239 hk 4WD Essential"},
 "hyundai-ioniq5":{t:"hyundai",fee:4795,mil:1000,sel:[1,0],v:"Ioniq 5 RWD 84 kWh Essential"},
 "hyundai-santa-fe":{t:"hyundai",fee:6595,mil:1000,sel:[1,1],v:"Santa Fe laddhybrid 288 hk 4WD Calligraphy Line"},
 "tesla-model-y":{t:"tesla",fee:4595,mil:1000,km:{1500:4852,2000:5172},sel:[0,0],v:"Model Y bakhjulsdrift",u:"https://www.tesla.com/sv_se/modely/design"},
 "tesla-model-3":{t:"tesla",fee:4795,mil:1000,km:{1500:5026,2000:5315},sel:[0,0],v:"Model 3 bakhjulsdrift",u:"https://www.tesla.com/sv_se/model3/design"},
 "polestar-2":{t:"polestar",fee:5495,mil:1500,sel:[1,1],v:"Polestar 2 Business edition",u:"https://www.polestar.com/se/offers/private/polestar-2/"},
 "polestar-4":{t:"polestar",fee:6995,mil:1500,sel:[0,0],v:"Polestar 4 Rear motor Business edition",u:"https://www.polestar.com/se/offers/private/polestar-4-coupe/"},
 "renault-5":{t:"renault",fee:3490,mil:1000,sel:[0,0],v:"Renault 5 E-Tech"},
 "renault-clio":{t:"renault",fee:3990,mil:1000,sel:[0,0],v:"Clio"},
 "renault-captur":{t:"renault",fee:4490,mil:1000,sel:[1,0],v:"Captur mild hybrid"},
 "dacia-sandero":{t:"dacia",fee:2290,mil:1000,sel:[0,2],v:"Sandero Stepway Extreme TCe 110"},
 "dacia-duster":{t:"dacia",fee:3390,mil:1000,sel:[1,0],v:"Duster Expression hybrid"},
 "dacia-jogger":{t:"dacia",fee:2990,mil:1000,sel:[0,1,1],v:"Jogger Extreme TCe 110, 7 säten"},
 "dacia-bigster":{t:"dacia",fee:5390,mil:1000,sel:[1,1],v:"Bigster Extreme hybrid 155"},
 "volvo-ex30":{t:"volvo",fee:3895,mil:1000,sel:[0,0],v:"EX30 Single Motor"},
 "bmw-1":{t:"bmw",fee:3695,mil:1000,sel:[0,0],v:"BMW 120"},
 "bmw-x1":{t:"bmw",fee:6395,mil:1000,sel:[1,0],v:"X1 xDrive25e",d:"2026-12-11",until:"2027-02-28",u:"https://www.bmw.se/sv/alla-modeller/x-serie/x1/bmw-x1.html"},
 "mercedes-gla":{t:"mercedes",fee:5495,mil:1500,sel:[3,0],v:"GLA 250+ electric Advanced Edition"},
 "mercedes-glb":{t:"mercedes",fee:6495,mil:1500,sel:[2,0,0],v:"GLB 250+ electric Advanced Edition"},
 "mercedes-c":{t:"mercedes",fee:6995,mil:1500,sel:[4,0],v:"C 300 4MATIC electric Advanced Edition"},
 "mercedes-glc":{t:"mercedes",fee:7995,mil:1500,sel:[3,0],v:"GLC 300 4MATIC electric Advanced Edition"},
 "peugeot-2008":{t:"peugeot",fee:2699,mil:1000,sel:[1,1],v:"2008 Hybrid Allure"},
 "peugeot-3008":{t:"peugeot",fee:3199,mil:1000,sel:[0,0],v:"3008 Hybrid GT"},
 "nissan-qashqai":{t:"nissan",fee:2995,mil:1000,sel:[1,0],v:"Qashqai MHEV Xtronic 158 hk Acenta"},
 "nissan-juke":{t:"nissan",fee:3295,mil:1000,sel:[1,0],v:"Juke DIG-T 114 hk DCT Acenta Plus"},
 "ford-kuga":{t:"ford",fee:4795,mil:1000,sel:[2,2],v:"Kuga ST-Line X Black Edition laddhybrid"}
};
/* Utan märkets pris för fler mil: avgiften ökar med 0,065 procent av nypriset per månad för varje 500 mil per år
   (medianen för erbjudandena som anger det), men högst vad övermilen skulle kosta. */
const LEASE_SLOPE=.00065;
function leaseFee(L,p,mil){
  if(mil<=L.mil)return L.fee;
  const pts=[[L.mil,L.fee],...Object.keys(L.km||{}).map(Number).sort((a,b)=>a-b).map(x=>[x,L.km[x]])];
  if(pts.length>1){
    for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i];if(mil<=x1)return y0+(y1-y0)*(mil-x0)/(x1-x0)}
    const[x0,y0]=pts[pts.length-2],[x1,y1]=pts[pts.length-1];return y1+(y1-y0)*(mil-x1)/(x1-x0);
  }
  const lt=LEASE_TERMS[L.t],est=LEASE_SLOPE*p*(mil-L.mil)/500;
  return L.fee+(lt.over?Math.min(est,lt.over*(mil-L.mil)/12):est);
}
/* Leasa eller köpa samma nya bil under avtalstiden, kronor per månad. Köpa: listpriset för samma version (eller vad nya bilar
   annonseras för, om det är lägre), restvärdet efter avtalstiden enligt annonserna (justerat för körsträckan) och ränta på
   pengarna. Drivmedel och skatt är desamma, och försäkringen om inte leasingbolaget kräver sin egen (ins). */
/* märkets villkor, med erbjudandets egen avläsningsdag och giltighet när det lästs av på nytt */
function leaseTerms(L){const lt=Object.assign({},LEASE_TERMS[L.t]);if(L.d)lt.date=L.d;if("until" in L)lt.until=L.until;return lt}
/* har erbjudandet gått ut? (sista giltighetsdag före i dag) */
const leaseExpired=lt=>!!lt.until&&lt.until<new Date().toISOString().slice(0,10);
function leaseCmp(m,mil,pr,rate){
  const L=LEASE[m.id];if(!L)return null;
  const lt=leaseTerms(L),mon=lt.mon,y=mon/12;
  const s=build(m,L.sel,NOW);if(s.p>s.pNew)s.p=s.pNew;
  const k=costs(s,y,mil,Object.assign({},pr,{R:0,I:0}));
  const typ=Math.round(milAge(y)*((MKT[m.id]||{}).mf||1)/100)*100;
  const resid=k.resid;     /* costs() justerar redan restvärdet för körsträckan */
  const same={fuel:k.fuel/mon,ins:k.ins/mon,tax:k.tax/mon};
  const buy=Object.assign({dep:(s.p-resid)/mon,rent:rate/100*(s.p+resid)/2*y/mon,svc:k.svc/mon},same);
  const setup=lt.setup??LEASE_DEF.setup,adm=lt.adm??LEASE_DEF.adm;
  const lease=Object.assign({fee:leaseFee(L,s.pNew,mil),first:(lt.first||0)/mon,fees:setup/mon+adm,svc:(lt.svc?k.rep+k.tyre+k.insp:k.svc)/mon},same,lt.ins?{ins:lt.ins}:{});
  const tot=o=>Object.keys(o).reduce((a,x)=>a+o[x],0);
  buy.month=tot(buy);lease.month=tot(lease);
  return{L,lt,s,k,mon,typ,resid,setup,adm,est:lt.setup==null,buy,lease};
}

/* ---------- Årsmodeller ---------- */
const NOW=2026,OLDEST=2005;
const lastYear=m=>Math.min(NOW,m.to||NOW);
const availIn=(o,y)=>(!o.y||y>=o.y)&&(!o.to||y<=o.to);
/* billigaste nya versionen i dag (grundversionen kan ha slutat säljas ny), till det pris nya bilar annonseras för */
const newFrom=m=>Math.round(m.g.reduce((a,g)=>{const av=g.o.filter(o=>availIn(o,NOW));return a+(av.length?Math.min(...av.map(o=>o.p||0)):0)},m.p)*Math.min(1,(MKT[m.id]||{}).nk||1)/100)*100;
const allYears=m=>{const a=[];for(let y=lastYear(m);y>=Math.max(m.from,OLDEST);y--)a.push(y);return a};
function yearsFor(m,I){return allYears(m).filter(y=>y>=I.minYear&&!(I.cond==="ny"&&y!==NOW)&&!(I.cond==="beg"&&y===NOW))}
/* värdekurva: första året 25 procent mer än dep, sedan 5 procent mindre per år, som lägst 72 procent av dep
   (golvet passar bäst mot hur annonspriserna faller över 2–5 år för samma modell, okt 2026).
   Kontroll (dec 2026) med MKT: annonsernas prisandel (minst 5 annonser, justerad till typiskt miltal) mot k·val per ålder, vägt med roten ur
   antalet annonser: avvikelse 0,6, −0,2, −0,8, 0,2, −0,6 och 2,2 % vid 1–6 år och 3,4 % vid 7–9 år (el: 1,4, −2,1, −0,9, −0,1 och 0,7 % vid 1–5 år).
   Bara bilar 13 år eller äldre ligger klart över (+24 %), där k slår i taket för några modeller, men där bygger inköpspriset på annonserna och
   lutningen år för år stämmer (−11,1 % i annonserna mot −11,9 % i kurvan vid 10 år och äldre), så kurvan ändras inte */
function val(p,dep,a,a0=99){let v=p;for(let i=0;i<a;i++)v*=1-(i<a0?dep:Math.max(dep,DEP_EXT))*(i===0?1.25:1)*Math.max(.72,1-.05*i);return v}
/* bortom den äldsta årsmodellen i annonserna förlängs kurvan med minst den här takten: bilar som är 5 år eller äldre
   tappar 35–40 procent på fyra år i annonserna, så en modell som bara visat låg takt som ny ska inte förlängas rakt fram */
const DEP_EXT=.08;
/* äldsta ålder med annonser (minst 3) för modellen */
/* osäker årsmodell: begagnad med färre än 5 annonser (eller inga) att räkna på */
const thinYear=(m,y)=>{if(y>=NOW)return false;const o=((MKT[m.id]||{}).obs||[]).find(x=>x[0]===y);return !(o&&o[2]>=5)};
const thinMark=()=>`<span class="thin" role="img" aria-label="${esc(t("thinA"))}" title="${esc(t("thinA"))}">⚠\uFE0E</span>`;
const obsAge=mk=>{const a=(mk.obs||[]).filter(o=>o[4]&&o[2]>=3).map(o=>NOW-o[0]);return a.length?Math.max(...a):99};
/* Restvärdet ändras med cirka 2 procent per 1 000 mil som bilen gått mer eller mindre än det typiska för åldern: så mycket
   skiljer annonspriserna för samma modell och årsmodell (1–6 år gamla bilar, 53 grupper med minst 12 annonser, okt 2026).
   Kontroll (nov 2026) med MKT: regression av log(årsmodellens prisandel) på medianmiltalet med fasta effekter för modell och ålder,
   854 årsmodeller med minst 5 annonser, 1–12 år, vägt med roten ur antalet annonser: −2,3 % per 1 000 mil (medelfel 0,2), med egen
   ålderslutning per modell −2,25 %. Bensin −2,2, diesel −2,1, hybrid −2,1, el −2,9 (±0,7), laddhybrid −3,2 (±0,9); 1–3 år −2,0,
   4–6 år −1,8, 7–12 år −2,9. Inget av det skiljer sig säkert från 2 %, så vi behåller värdet */
const RESID_MIL=.02;
/* däck: en uppsättning (fyra däck med montering) för en vanlig familjebil med 16–17-tumsfälg kostar cirka 7 000 kr och håller cirka 4 500 mil,
   alltså runt 1,5 kr per mil (M Sveriges däcktest: 1,2 kr per mil för de mest slitstarka däcken, 2,9 kr för de sämsta). Sommar- och vinterdäck delar
   på körsträckan, men båda åldras: även den som kör lite byter varje uppsättning minst vart 10:e år. Större och dyrare bilar har större och dyrare däck,
   elbilar sliter däcken cirka 25 procent fortare (tyngre, högt vridmoment)
   Kontroll dec 2026, inget ändrat: BilKoll (minbilkoll.se/guide/kopa-dack/, "Köpa däck 2026") anger 600–2 800 kr per däck i 16–18 tum
   (budget 600–1 100, mellan 1 100–1 800, premium 1 600–2 800), montering 200–400 kr per däck, fyra Michelin 205/55 R16 med montering
   cirka 8 000–8 800 kr, och livslängd 4 000–6 000 mil för premium-vinterdäck och 6 000–8 000 mil för sommardäck. PriceRunner (dec 2026):
   sommardäck 205/55 R16 610–2 039 kr, median cirka 1 350 kr (21 modeller). Mellanklass med montering ger 6 000–8 500 kr per uppsättning och
   cirka 1,2–1,6 kr per mil, så 7 000 kr och 4 500 mil (1,56 kr per mil) ligger i övre halvan men inom spannet. Vi ändrar inte */
const TYRE_SET=7000,TYRE_LIFE=4500,TYRE_TYPE={Halvkombi:.85,Sedan:1,Kombi:1,SUV:1.2,Sportbil:1.45};
/* kontrollbesiktning: första gången vid 3 år, sedan vid 5 år och därefter var 14:e månad (Transportstyrelsen). Cirka 450 kr, och cirka 23 procent
   underkänns och betalar en efterkontroll för cirka 300 kr (Transportstyrelsen 2025) */
const INSP=450+.23*300;
/* nybilsgarantins miltak per märke (mil): garantin gäller det antal år modellen har (war) eller tills bilen gått så här långt, det som kommer först.
   Kia 7 år eller 15 000 mil (kia.com/se, obegränsat de tre första åren vid privat bruk), MG 7 år / 15 000 mil, BYD 6 år / 15 000 mil,
   Toyota: 3 år eller 10 000 mil, sedan Toyota Relax till 10 år eller 20 000 mil om bilen servas hos en auktoriserad Toyota-verkstad,
   Mitsubishi 5 år / 10 000 mil, Dacia och Nissan 3 år / 10 000 mil, Polestar 3 år / 10 000 mil, Lynk & Co 4 år / 12 000 mil (de två första
   åren utan miltak), Ford: de flesta modeller 5 år, de två första utan miltak och sedan 10 000–15 000 mil (vi räknar med 10 000).
   Källor: minbilkoll.se/guide/nybilsgaranti (nov 2026) och carup.se (aug 2025). Hyundai har inget miltak. Övriga märken: inget miltak angivet.
   Tillagt dec 2026: Tesla 4 år eller 8 000 mil (80 000 km), "Grundläggande begränsad fordonsgaranti" (tesla.com/sv_se/support/vehicle-warranty,
   läst 6 dec 2026). Lexus Relax som Toyota: förlängs vid varje service hos en auktoriserad Lexus-verkstad tills bilen är 10 år eller har gått
   20 000 mil (Lexus Relax garantivillkor, lexus.se, gäller från 28 nov 2025). Volvos elbilar: 3 år eller 10 000 mil (100 000 km), medan
   bensin- och dieselbilar saknar miltak (volvocars.com/se/l/garantier, läst 6 dec 2026); WAR_MIL_E gäller bara elbilar */
const WAR_MIL={"Kia":15000,"MG":15000,"BYD":15000,"Toyota":20000,"Lexus":20000,"Mitsubishi":10000,"Dacia":10000,"Nissan":10000,"Polestar":10000,"Lynk & Co":12000,"Ford":10000,"Tesla":8000};
const WAR_MIL_E={"Volvo":10000};
/* service för Volkswagen-koncernens elbilar på MEB-plattformen (VW ID.3, ID.4, ID.5, ID.7, ID. Buzz, Skoda Enyaq och Elroq, Cupra Born):
   service vartannat år, cirka 1 300 kr per år. KVD och Autoexperten (kvd.se, 19 maj 2026): ID.4 1 294 kr/år och Enyaq 1 293 kr/år de närmaste
   tre åren för 2021–2022 års bilar. Vi Bilägares nybilstester (jan 2024): ID.4 GTX ungefär en fjärdedel av Ioniq 5:s knappt 16 000 kr på
   tre år / 6 000 mil, alltså cirka 1 300 kr/år. Förut räknade vi med 2 400–2 900 kr. Vi har halverat värdet för alla MEB-modeller, så att de
   större och dyrare fortfarande kostar något mer (uppskattning: källorna gäller ID.4 och Enyaq) */
/* Volvos elbilar EX40 (tidigare XC40 Recharge) och EX30: service var 24:e månad eller 3 000 mil (Volvo Sverige, enligt
   minbilkoll.se/service-kostnader/volvo/ex40, sept 2026). En ordinarie service kostar cirka 2 000–3 200 kr på märkesverkstad och
   bromsvätskebyte 1 200–1 900 kr (minbilkoll.se/guide/service-kostnader-volvo-ex40), alltså cirka 1 600–2 600 kr per år.
   KVD och Autoexperten (kvd.se, 19 maj 2026): XC40 P6 Recharge 1 702 kr/år de närmaste tre åren. Vi räknar med 1 800 kr för EX40
   (förut 2 500) och 1 700 kr för EX30 (förut 2 400; uppskattning, EX30 har samma serviceupplägg men inga egna siffror).
   Toyota Aygo X: KVD anger 3 765 kr/år (Aygo X 1.0) och 3 727 kr/år för Corolla Hybrid. Toyotas service kostar alltså ungefär
   lika mycket för små och mellanstora bilar, och Vi Bilägares nybilstester (jan 2024) ger Toyota 14 356 kr på fyra besök
   (3 år / 6 000 mil), cirka 3 600 kr per besök. Vi räknar med 3 500 kr för Aygo X (förut 2 700), samma som Corolla.
   Toyota Yaris och Yaris Cross: samma 3 500 kr (förut 3 200 och 3 300), eftersom Toyotas pris per besök är ungefär lika för små och
   mellanstora modeller (KVD ovan). BilKoll (minbilkoll.se/service-kostnader/toyota/, aug 2026) anger för Yaris från 2020 liten service
   2 800–3 800 kr och stor service (vartannat år) 4 800–6 500 kr på märkesverkstad, alltså cirka 3 800–5 200 kr per år, och för Yaris Cross
   3 200–5 200 kr för en typisk årsservice hos Toyota (minbilkoll.se/service-kostnader/toyota/yaris-cross/). BilKolls sidor går delvis isär,
   så vi tar samma nivå som Corolla och Aygo X och inte BilKolls högre siffror (uppskattning)
   Volkswagen T-Cross (dec 2026): 3 900 kr (förut 3 400). KVD och Autoexperten (kvd.se, 19 maj 2026) anger 4 651 kr/år de närmaste tre åren
   för en bil från 2021–2022, alltså när bilen är cirka 5–7 år. Med vår uppräkning på 3 procent per år motsvarar det cirka 3 900 kr som ny
   (4 651 / 1,03^6). BilKoll (minbilkoll.se/service-kostnader/volkswagen/t-cross/, läst 19 dec 2026) anger liten service 2 800–4 200 kr och stor
   service (vartannat år) 4 800–7 200 kr på fri verkstad, cirka 4 650 kr per år, och 3 500–5 200 respektive 6 200–9 500 kr på märkesverkstad.
   T-Roc (3 800 kr) har samma motorer (1.0 och 1.5 TSI med DSG), så 3 900 kr ligger också i linje med den. Polo, Kamiq, Fabia och Ibiza har
   samma teknik men inga egna siffror hos KVD, och BilKoll anger lägre belopp för Polo, så de ändras inte */
/* serviceintervall per märke för bensin, diesel, hybrid och laddhybrid: [mil, år], det som kommer först. Modellens servicekostnad (svc)
   räknas som ungefär en service per år. Kör du fler mil per år än intervallet blir det fler servicetillfällen per år, i samma takt som körsträckan.
   Märken med två års intervall (LongLife, CBS) räknas inte ned för den som kör lite.
   Vi tar den övre gränsen när källorna anger ett spann, så att vi inte räknar med fler servicetillfällen än märket kräver:
   Toyota 1 500 mil / 1 år, Kia, Hyundai, Ford, Mazda och Nissan 2 000 mil / 1 år, Peugeot 2 500 mil / 1 år, Mercedes-Benz 2 500 mil / 1 år (ASSYST),
   Volvo, Renault och Dacia 3 000 mil / 1 år, BMW 3 000 mil / 2 år (CBS), Volkswagen, Audi, Skoda, Seat och Cupra 3 000 mil / 2 år (LongLife;
   väljer du fast intervall, 1 500 mil / 1 år, blir det fler). Källor: ngsbilservice.se, "Serviceintervall för olika bilmärken"
   (aug 2026), serviceboken.com/guide/serviceintervall-bil (mars 2026), mollerbil.se/serviceintervall och minbilkoll.se/service-kostnader/volvo.
   Elbilar har tidsbaserad service (oftast vartannat år oavsett körsträcka) och övriga märken saknar uppgift: där räknas som förut */
const SVC_INT={"Toyota":[1500,1],"Kia":[2000,1],"Hyundai":[2000,1],"Ford":[2000,1],"Mazda":[2000,1],"Nissan":[2000,1],"Peugeot":[2500,1],
 "Mercedes-Benz":[2500,1],"Volvo":[3000,1],"Renault":[3000,1],"Dacia":[3000,1],"BMW":[3000,2],"Volkswagen":[3000,2],"Audi":[3000,2],
 "Skoda":[3000,2],"Seat":[3000,2],"Cupra":[3000,2]};
/* servicetillfällen per år jämfört med en per år: körsträckan delat med intervallet i mil (aldrig färre än en, högst 3) */
const svcMilF=(s,mil)=>{const iv=s.f!=="E"&&SVC_INT[s.b];return iv?Math.min(3,Math.max(1,mil/iv[0])):1};
/* försäkringen per år som andel av modellens helförsäkring som ny (s.ins): premien sjunker med bilens värde, men aldrig under
   vad en halvförsäkring kostar så länge bilen är värd mer än cirka 30 000 kr. BilKolls exempel för en 35-åring med maxbonus
   (minbilkoll.se/guide/billigaste-bilforsakringen, aug 2026): halvförsäkring 3 200–6 500 kr/år, 53–60 procent av helförsäkringen
   (5 500–12 000 kr) i samma bilklass, och trafikförsäkring 1 800–3 000 kr/år, 25–33 procent. BilKoll rekommenderar halvförsäkring för
   bilar värda 30 000–150 000 kr och bara trafikförsäkring under 30 000 kr. Vi räknar med golvet INS_HALF (57 procent, snittet av
   BilKolls bilklasser) för bilar värda minst 40 000 kr när året börjar och som förut 35 procent under 20 000 kr, med en jämn övergång
   emellan (vår utjämning kring BilKolls gräns). Gamla bilar som är värda mer än 30 000 kr blev annars billigare att försäkra än en
   trafikförsäkring för samma bilklass */
const INS_HALF=.57,INS_LOW=.35,INS_V0=20000,INS_V1=40000;
/* försäkringsnivå som besökaren väljer (pr.I): helförsäkring (standard) räknas som ovan. Halvförsäkring och trafikförsäkring kostar enligt
   BilKoll (samma källa, aug 2026) 53–60 respektive 25–33 procent av helförsäkringen i samma bilklass, och beror mindre på bilens värde.
   Vi räknar med 57 procent (INS_HALF) och 29 procent (mitten av 25–33) av modellens helförsäkring som ny, men aldrig mer än vad
   helförsäkringen kostar samma år (en gammal bils helförsäkring räknas redan som en halvförsäkring, se ovan). Skador som försäkringen
   då inte betalar (vagnskada, och för trafikförsäkring även stöld, brand och glas) ingår inte i kalkylen. En leasad bil räknas alltid med
   helförsäkring, eftersom leasingavtalen kräver det */
const COV_F={hel:0,halv:INS_HALF,trafik:.29};
const insF=(s,ag,v)=>{const lo=INS_LOW+(INS_HALF-INS_LOW)*Math.max(0,Math.min(1,(v-INS_V0)/(INS_V1-INS_V0)));
  return Math.max(lo,Math.pow(val(s.pNew,s.dep,ag)/s.pNew,.45))};
/* andel av året (ålder ag, miltal m0 till m1) som garantin täcker */
const warShare=(s,ag,m0,m1)=>ag>=s.war?0:!s.warM||m1<=s.warM?1:m0>=s.warM?0:(s.warM-m0)/(m1-m0);
/* publik laddning för elbilar: 87 procent av elbilsägarna laddar oftast hemma (M Sveriges Stora elbilsenkäten 2026, 6 467 svar),
   men även de snabbladdar på längre resor. Vår uppskattning: 15 procent av elen laddas publikt. Pris utan abonnemang ca 6,10 kr/kWh
   (uppskattning): elbilskoll.se/laddpriser, kontrollerat 7 dec 2026, anger Mer 5,10 (dagtid), St1 5,54, OKQ8 5,69 (150–200 kW), Ionity 6,09,
   E.ON Drive 6,19, Allego 6,30, Recharge 6,49 och Circle K 6,69 kr/kWh (300–400 kW), median 6,14. nybil.nu (24 nov 2026) anger OKQ8 5,69,
   Ionity 5,79–6,09 och Circle K 6,09. Förut 5,70 kr/kWh: OKQ8 5,49, Circle K 5,89, Recharge 5,99 och Ionity 5,79–6,09 (hurbra.se, 26 aug 2026),
   så de stora näten har höjt med 20–80 öre sedan dess. Med abonnemang kan priset bli 3,50–4,50 kr/kWh, men det räknas inte. Laddhybrider räknas
   som hemmaladdade. Andelen går att ändra i kalkylatorn (pr.U, procent) */
const PUB_SHARE=15,PUB_EL=6.1;
/* AdBlue (urea) för dieselbilar med SCR-katalysator, liter per 100 mil (1 000 km) och kr/liter. Tillverkarna anger ca 1–1,5 liter
   per 1 000 km enligt TÜV NORD (https://www.tuev-nord.de/en/knowledge/advice-and-tips-mobility/adblue/, sept 2026) och Testkollen
   (https://www.testkollen.se/adblue, jan 2026: 1–1,5 l/100 mil för de flesta personbilar); vi räknar med mitten, 1,25. Priset är en
   uppskattning: en 10-litersdunk kostar ca 25 kr/l (Shell 247 kr, Testkollen jan 2026), och vid pump är det ofta billigare.
   Från 1 september 2019 måste alla nya bilar klara Euro 6d-TEMP i verklig körning (FDM, https://fdm.dk/nyheder/nyt-om-biler/2019-08-renere-biler-fra-1-september),
   och sådana dieselbilar renas typiskt med SCR och AdBlue (DieselNet/ADAC, https://dieselnet.com/news/2019/02adac.php). Därför räknar vi
   med AdBlue för dieselbilar från årsmodell 2019. Många dieselbilar från 2015–2018 har också AdBlue, men inte alla, så de räknas utan */
const ADBLUE_L=1.25,ADBLUE_P=25,ADBLUE_FROM=2019;
const elPrice=(pr,f)=>{if(f!=="E")return pr.E;const u=Math.max(0,Math.min(100,pr.U==null?PUB_SHARE:pr.U))/100;return pr.E*(1-u)+PUB_EL*u};
/* typiskt miltal per årsmodell: annonsernas median, vägd mot det typiska för modellen och åldern efter hur många annonser det finns
   (10 annonser ger halva vikten), och sedan så att en äldre årsmodell alltid har gått minst 500 mil mer per år äldre än en nyare */
const MIL_STEP=500,MIL_CACHE={};
function milByYear(m){
  if(MIL_CACHE[m.id])return MIL_CACHE[m.id];
  const mk=MKT[m.id]||{},mf=mk.mf||1,obs=mk.obs||[];
  const pts=allYears(m).filter(y=>y<NOW).map(y=>{
    const a=NOW-y,typ=milAge(a)*mf,o=obs.find(x=>x[0]===y&&x[3]),n=o?(o[2]||3):0,w=n/(n+10);
    return {y,v:(o?w*o[3]+(1-w)*typ:typ)-MIL_STEP*a,w:1+n};
  });
  /* minsta kvadrat-anpassning som inte minskar med åldern (pool adjacent violators) */
  const bl=[];
  for(const p of pts){bl.push({v:p.v,w:p.w,k:1});
    while(bl.length>1&&bl[bl.length-2].v>bl[bl.length-1].v){const b=bl.pop(),a=bl.pop();bl.push({v:(a.v*a.w+b.v*b.w)/(a.w+b.w),w:a.w+b.w,k:a.k+b.k})}}
  const out={};let i=0;
  for(const b of bl)for(let j=0;j<b.k;j++,i++){const y=pts[i].y;out[y]=Math.max(100,Math.round((b.v+MIL_STEP*(NOW-y))/100)*100)}
  return MIL_CACHE[m.id]=out;
}
/* begagnatpris per årsmodell, som andel av nypriset för samma version: årsmodellens annonser (Blocket-annonser väger tyngst,
   5 annonser ger drygt halva vikten, 40 nästan allt) vägda mot värdeminskningskurvan, justerat till det typiska miltalet.
   Sedan så att en äldre årsmodell alltid kostar minst 2 procent mindre per år än en nyare, och en begagnad bil
   minst 3 procent mindre än vad en ny bil annonseras för. */
const PRICE_STEP=.02,RATIO_CACHE={};
function usedRatios(m,mk,dep,en,pNew){
  const key=m.id+"|"+dep+"|"+en+"|"+pNew;if(RATIO_CACHE[key])return RATIO_CACHE[key];
  const ml=milByYear(m);
  const pts=allYears(m).filter(y=>y<NOW).map(y=>{
    const a=NOW-y,o=(mk.obs||[]).find(x=>x[0]===y&&x[4]);let lr=Math.log(mk.k*val(1,dep,a,obsAge(mk))),w=1;
    /* motorns egna annonser för årsmodellen (minst 3) väger in mot årsmodellens gemensamma kvot: 3 annonser ger halva vikten */
    const v=((mk.vr||{})[y]||{})[en],r=v?Math.exp(v[1]/(v[1]+3)*Math.log(v[0])+3/(v[1]+3)*Math.log(o?o[4]:v[0])):o&&o[4];
    if(o&&o[2]){const ads=r*Math.exp(-RESID_MIL*((ml[y]||o[3]||0)-(o[3]||ml[y]||0))/1000),ww=o[2]/(o[2]+(o[5]?4:10));
      lr=ww*Math.log(ads)+(1-ww)*lr;w=1+o[2]}
    return {y,a,v:lr+PRICE_STEP*a,w};
  });
  /* minsta kvadrat-anpassning som inte ökar med åldern (pool adjacent violators) */
  const bl=[];
  for(const p of pts){bl.push({v:p.v,w:p.w,k:1});
    while(bl.length>1&&bl[bl.length-2].v<bl[bl.length-1].v){const b=bl.pop(),a=bl.pop();bl.push({v:(a.v*a.w+b.v*b.w)/(a.w+b.w),w:a.w+b.w,k:a.k+b.k})}}
  const out={};let i=0,prev=Math.log(.97*Math.min(1,mk.nk||1))+PRICE_STEP;
  for(const b of bl)for(let j=0;j<b.k;j++,i++){const p=pts[i],lr=Math.min(b.v-PRICE_STEP*p.a,prev-PRICE_STEP);out[p.y]=Math.exp(lr);prev=lr}
  /* aldrig under vad de billigare annonserna kostar (lo: 20:e percentilen för motorn, 10:e för hela årsmodellen, vid vanligt miltal),
     och en nyare årsmodell lyfts så att den fortfarande kostar minst 2 procent mer per år */
  /* golvet får inte göra en begagnad bil dyrare än en ny (minst 3 procent under, och 2 procent mer för varje år äldre):
     de billigaste annonserna för nästan nya bilar har oftast mer utrustning än grundversionen */
  const top=Math.log(.97*Math.min(1,mk.nk||1));
  const ys=pts.map(p=>p.y).sort((a,b)=>a-b);let older=-Infinity;
  for(const y of ys){const lo=(mk.lo||{})[y]||{},f=Math.max(lo[en]||0,lo["*"]||0)/pNew,cap=top-PRICE_STEP*(NOW-y-1);
    let lr=Math.log(out[y]);if(f>0)lr=Math.max(lr,Math.min(Math.log(f),cap));lr=Math.max(lr,Math.min(older+PRICE_STEP,cap));out[y]=Math.exp(lr);older=lr}
  return RATIO_CACHE[key]=out;
}
function usedPrice(mk,s,m){const d=s.depBuy||s.dep;return (usedRatios(m,mk,d,s.opts[0].n,s.pNew)[s.year]||mk.k*val(1,d,s.age,s.a0))*s.pNew}
/* Laddhybridens restvärde jämfört med samma modells bensin-, diesel- och hybridversioner, som log-skillnad efter ålder. Kontroll (dec 2026) med
   annonsdatan i MKT (vr: varje motors annonspris som andel av samma motors nypris): 140 årsmodeller där både laddhybriden och en annan motor
   har minst 3 annonser, i modeller där grundversionen inte är laddhybrid. Laddhybriden ligger i median 8 procent lägre vid 1 år (22 årsmodeller,
   vägt snitt −7,7 %) och cirka 11 procent lägre vid 2–6 år (vägt snitt −11,3, −11,2, −12,1, −11,4 och −10,3 % för 2, 3, 4, 5 och 6 år; 109 årsmodeller).
   Skillnaden växer alltså inte med åldern: laddhybriden tappar sitt försprång i nypris de två första åren och följer sedan modellens kurva.
   Förut räknade vi med 1 procentenhet snabbare värdeminskning varje år, vilket gav för lite för en ny laddhybrid (cirka 5 % på fem år) och för mycket
   för en begagnad. Elbilsversioner av bensinmodeller (+2 procentenheter per år) har för få annonser för samma kontroll (12 årsmodeller) och ändras inte */
const PHEV_GAP=a=>a>=2?-.113:a>=1?-.077-.036*(a-1):-.077*a;

/* ---------- Hjälpfunktioner ---------- */
const $=id=>document.getElementById(id);
let nf,nf1,nf2;
function setFormats(){const loc=LANG==="en"?"en-GB":"sv-SE";nf=new Intl.NumberFormat(loc,{maximumFractionDigits:0});nf1=new Intl.NumberFormat(loc,{maximumFractionDigits:1});nf2=new Intl.NumberFormat(loc,{minimumFractionDigits:2,maximumFractionDigits:2})}
const kr=n=>LANG==="en"?"SEK "+nf.format(Math.round(n)):nf.format(Math.round(n))+" kr";
const signKr=n=>{const r=Math.round(n),a=nf.format(Math.abs(r));if(r===0)return LANG==="en"?"±SEK 0":"±0 kr";const sg=r>0?"+":"−";return LANG==="en"?sg+"SEK "+a:sg+a+" kr"};
const distTxt=mil=>LANG==="en"?nf.format(mil*10)+" km":nf.format(mil)+" mil";
function num(s){
  s=String(s).replace(/[\s  ']/g,"");
  if(!s)return 0;
  const lc=s.lastIndexOf(","),ld=s.lastIndexOf(".");
  if(lc>-1&&ld>-1){const dec=lc>ld?",":".";s=s.split(dec===","?".":",").join("").replace(dec,".")}
  else if(lc>-1){if((LANG==="en"&&/^\d{1,3}(,\d{3})+$/.test(s))||/^\d{1,3}(,\d{3}){2,}$/.test(s))s=s.replace(/,/g,"");else s=s.replace(",",".")}
  else if(ld>-1){if((LANG==="sv"&&/^\d{1,3}(\.\d{3})+$/.test(s))||/^\d{1,3}(\.\d{3}){2,}$/.test(s))s=s.replace(/\./g,"")}
  const v=parseFloat(s);return isFinite(v)?v:0;
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const c01=x=>Math.max(0,Math.min(1,x));
const reduced=()=>window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Tillstånd ---------- */
const PAGE=20;
const S={shown:PAGE,sort:"value",fuels:new Set(),sel:{},year:{},userMotor:new Set(),openId:null,cmpId:null,opener:null,showAllOut:false,tips:[],rate:LEASE_RATE};
const byModel=Object.fromEntries(MODELS.map(m=>[m.id,m]));

function effSel(m){
  const s=S.sel[m.id]?[...S.sel[m.id]]:m.g.map(()=>0);
  if(S.fuels.size&&!S.userMotor.has(m.id)){const i=m.g[0].o.findIndex(o=>S.fuels.has(o.f));if(i>=0)s[0]=i}
  return s;
}
function isCustom(id){const s=S.sel[id];return S.userMotor.has(id)||!!S.year[id]||!!(s&&s.slice(1).some(v=>v>0))}

/* ---------- Beräkningar ---------- */
/* Koldioxidvärdet som skatten räknas på. Bilar som blev skattepliktiga första gången senast 31 december 2019 beskattas efter det lägsta av
   WLTP och NEDC (vanligen NEDC), även i fortsättningen, och bilar från 1 januari 2020 efter det högsta (vanligen WLTP): Skatteverket,
   "Fordonsskatt", avsnittet om testmetoden WLTP (skatteverket.se/privat/skatter/bilochtrafik/fordonsskatt, läst 16 dec 2026).
   De flesta av våra modeller har WLTP-förbrukning, så för årsmodell 2019 och äldre räknas värdet om till NEDC. Modeller i listan NEDC räknas
   i stället upp till WLTP från årsmodell 2020. WLTP/NEDC för den lättaste versionen av varje bil (VL) i typgodkännandena 2017–2018: diesel
   1,18, bensin 1,13 och hybrider utan laddsladd 1,18 (få bilar, osäkrare). Källa: JRC, "Impact of WLTP introduction on CO2 emissions from M1
   and N1 vehicles", EUR 30390, 2020 (JRC121850). Snittet för alla nya bilar 2018 var högre (1,25 och 1,19, EEA:s data i samma rapport), men
   VL-kvoten stämmer bättre med våra förbrukningsvärden: kontroll mot brittiska skattelistor för 2015–2018 års bilar (honestjohn.co.uk/road-tax,
   fleetnews.co.uk, läst 16 dec 2026; testcykeln står inte där), g/km i listan mot vårt värde med VL och med snittet: Passat 2.0 TDI 150 DSG
   114–119 mot 108 och 102, Passat 2.0 TDI 190 4Motion 129–132 mot 124 och 117, Audi A4 Avant 1.4/35 TFSI 126–131 mot 131 och 125,
   Audi Q3 35 TFSI 131–140 mot 140 och 133.
   Uppskattning: kvoten skiljer mellan modeller, och årsmodell är inte exakt samma sak som första skattedatum */
const WLTP_NEDC={B:1.13,H:1.18,D:1.18};
const taxCo2=(m,s)=>{const q=WLTP_NEDC[s.f]||1,n=NEDC.has(m.id);return s.year<2020?(n?s.co2:s.co2/q):(n?s.co2*q:s.co2)};
function taxes(s){
  if(s.f==="E"||s.f==="P")return[360,360];
  const co2=s.co2T==null?s.co2:s.co2T;
  const malus=107*Math.max(0,Math.min(co2,125)-75)+132*Math.max(0,co2-125);
  const reg=22*Math.max(0,co2-111);
  /* diesel i trafik före juli 2018: grundbelopp och koldioxidbelopp gånger 2,37 */
  if(s.f==="D"&&s.year<=2018){const old=(360+reg)*2.37+(s.year<2008?500:250);return[old,old]}
  const dsl=s.f==="D"?13.52*co2+250:0;
  return[360+malus+dsl,360+reg+dsl];
}
/* Prisvärdhet A–E: månadskostnaden vägd mot det du får.
   Det du får: 0–5 poäng vardera för kvalitet, design, komfort, lyx, säkerhet, utrymme och prestanda (högst 35).
   Månadskostnaden: ett minuspoäng för varje 10 procent över 1 500 kr.
   Prisvärdhet = det du får − månadskostnadens poäng. Högre är bättre. */
const GRADES=["A","B","C","D","E"];
const TH=[17,15,12,9];
const letterOf=v=>v>=TH[0]?"A":v>=TH[1]?"B":v>=TH[2]?"C":v>=TH[3]?"D":"E";
const clamp5=v=>Math.max(0,Math.min(5,v));
/* Andel bilar med allvarliga fel vid besiktning efter ålder (TÜV-rapporten 2026): cirka 10 % vid 5 år, 22,9 % vid 11 år, 32,9 % vid 15 år */
const DEF_AGE=[[3,6.5],[5,10],[11,22.9],[15,32.9]];
function defRate(a){
  if(a<=DEF_AGE[0][0])return DEF_AGE[0][1];
  for(let i=1;i<DEF_AGE.length;i++){const[x0,y0]=DEF_AGE[i-1],[x1,y1]=DEF_AGE[i];if(a<=x1)return y0+(y1-y0)*(a-x0)/(x1-x0)}
  return 32.9+2.5*(a-15);
}
/* Design 1–5: vår bedömning; vinnare av World Car Design of the Year får 5 */
const DESIGN={"byd-sealion7":3,"ford-explorer":3,"vw-id5":3.5,"volvo-s90":4.5,"mercedes-cla":4.5,"peugeot-5008":3.5,"mercedes-s":4.5,"bmw-7":2.5,"porsche-panamera":4.5,"lr-range-rover":5,"audi-q7":3.5,"tesla-model-x":3.5,"mercedes-g":5,"audi-etron-gt":5,"nissan-leaf-1":2,"dacia-duster":3,"kia-sportage":4,"hyundai-tucson":4,"toyota-rav4":3,"toyota-chr":4,"volvo-xc40":4,"volvo-ex40":4,"volvo-ex30":4,"volvo-xc60":4,"volvo-xc90":4,"tesla-model-y":3,"vw-id4":3,"skoda-kodiaq":3,"skoda-enyaq":3,"skoda-elroq":3,"kia-ev3":4,"nissan-qashqai":3,"bmw-x1":3,"hyundai-kona":3,"byd-atto3":2,"audi-q4":3,"hyundai-ioniq5":5,"kia-ev6":4,"vw-tiguan":3,"vw-t-roc":3,"toyota-yaris-cross":3,"toyota-corolla-cross":2,"toyota-bz4x":2,"ford-kuga":2,"ford-puma":3,"ford-mach-e":4,"mercedes-glc":4,"mercedes-eqa":3,"audi-q3":3,"mazda-cx30":4,"mazda-cx5":4,"skoda-karoq":3,"skoda-kamiq":3,"renault-captur":3,"peugeot-2008":4,"peugeot-3008":4,"dacia-bigster":3,"lynk-01":3,"volvo-ex90":4,"polestar-4":4,"kia-ev9":4,"byd-seal-u":2,"audi-q5":3,"audi-q8-etron":3,"bmw-x3":3,"bmw-x5":3,"bmw-ix":2,"mercedes-gle":3,"lexus-nx":4,"lexus-rx":4,"polestar-3":4,"porsche-macan":4,"porsche-cayenne":4,"lr-rr-sport":4,"lr-evoque":5,"lr-defender":5,"vw-touareg":3,"toyota-land-cruiser":4,"jeep-wrangler":4,"kia-sorento":3,"hyundai-santa-fe":3,"mazda-cx60":4,"nissan-x-trail":3,"cupra-formentor":4,"mitsubishi-outlander-phev":2,"vw-tiguan-2":3,"volvo-xc90-1":3,"volvo-xc60-1":3,"skoda-octavia":3,"toyota-corolla-ts":3,"kia-ceed-sw":3,"mg5":2,"peugeot-308sw":4,"cupra-leon-st":4,"skoda-superb":3,"vw-passat":3,"volvo-v60":4,"vw-id7-tourer":3,"ford-focus-kombi":2,"subaru-outback":2,"mercedes-e-kombi":4,"dacia-jogger":2,"volvo-v90":4,"audi-a4-avant":3,"audi-a6-avant":4,"vw-passat-b8":3,"skoda-octavia-3":2,"toyota-auris-ts":2,"volvo-v70":3,"vw-id-buzz":5,"skoda-superb-3":3,"bmw-5-touring":4,"mercedes-e-kombi-w213":4,"volvo-v70-2":3,"volvo-xc70":3,"volvo-v60-1":3,"volvo-v50":3,"saab-93-sc":3,"saab-95-sc":3,"tesla-model-3":3,"polestar-2":4,"byd-seal":3,"toyota-camry":3,"hyundai-ioniq6":5,"bmw-3":4,"bmw-i4":3,"vw-id7":3,"mercedes-c":4,"bmw-5":3,"volvo-s60":4,"porsche-taycan":5,"volvo-s60-2":3,"volvo-s80":3,"volvo-s40":3,"saab-93":3,"saab-95":3,"dacia-sandero":3,"toyota-aygo-x":3,"renault-clio":4,"peugeot-208":4,"toyota-yaris":3,"vw-polo":3,"mini-cooper":4,"vw-golf":3,"renault-5":4,"mg4":3,"cupra-born":3,"vw-id3":3,"kia-niro":3,"ford-fiesta":3,"hyundai-ioniq":2,"bmw-i3":5,"toyota-corolla":3,"toyota-prius":5,"hyundai-i10":3,"kia-picanto":3,"hyundai-i20":3,"skoda-fabia":3,"skoda-scala":3,"opel-corsa":3,"fiat-500e":5,"mercedes-a":3,"audi-a3":3,"bmw-1":3,"seat-ibiza":3,"suzuki-swift":3,"honda-jazz":2,"byd-dolphin":2,"dacia-spring":2,"nissan-leaf":2,"renault-zoe":3,"vw-e-golf":3,"volvo-v40":4,"vw-golf-7":3,"mazda-3":5,"volvo-c30":4,"porsche-911":5,"mazda-mx5":5,"bmw-z4":4,"ford-mustang":4,"bmw-m2":3,"audi-tt":4,"vw-arteon":4.5,"vw-golf-sc":3,"vw-touran":2,"vw-t-cross":3,"vw-up":3,"hyundai-i30-kombi":3,"kia-xceed":4,"audi-a5-sb":4.5,"audi-q2":3.5,"mercedes-gla":3.5,"mercedes-glb":3,"seat-leon-st":3.5,"seat-ateca":3,"opel-astra-st":4,"peugeot-508sw":4.5,"renault-megane-etech":4,"mazda-6-kombi":4.5,"nissan-juke":4,"ford-mondeo-kombi":3.5,"toyota-avensis-ts":2.5,"tesla-model-s":3.5,"suzuki-vitara":3};
/* Komfort 1–5 för grundutförandet: vår bedömning utifrån tester (fjädring, ljudnivå, säten) */
const COMF={"byd-sealion7":3.5,"ford-explorer":3.5,"vw-id5":4,"volvo-s90":4.5,"mercedes-cla":3,"peugeot-5008":3.5,"mercedes-s":5,"bmw-7":5,"porsche-panamera":4,"lr-range-rover":5,"audi-q7":4.5,"tesla-model-x":3.5,"mercedes-g":3,"audi-etron-gt":4,"nissan-leaf-1":3,"dacia-duster":2.5,"kia-sportage":3.5,"hyundai-tucson":3.5,"toyota-rav4":3,"toyota-chr":3,"volvo-xc40":3.5,"volvo-ex40":3.5,"volvo-ex30":3,"volvo-xc60":4,"volvo-xc90":4.5,"tesla-model-y":2.5,"vw-id4":4,"skoda-kodiaq":4,"skoda-enyaq":4,"skoda-elroq":3.5,"kia-ev3":3.5,"nissan-qashqai":3,"bmw-x1":3.5,"hyundai-kona":3,"byd-atto3":3,"audi-q4":4,"hyundai-ioniq5":4,"kia-ev6":3.5,"vw-tiguan":4,"vw-t-roc":3,"toyota-yaris-cross":2.5,"toyota-corolla-cross":3,"toyota-bz4x":3.5,"ford-kuga":3,"ford-puma":2.5,"ford-mach-e":3,"mercedes-glc":4.5,"mercedes-eqa":4,"audi-q3":3.5,"mazda-cx30":3,"mazda-cx5":3.5,"skoda-karoq":3.5,"skoda-kamiq":3,"renault-captur":3,"peugeot-2008":3,"peugeot-3008":3.5,"dacia-bigster":3,"lynk-01":3,"volvo-ex90":5,"polestar-4":3.5,"kia-ev9":4.5,"byd-seal-u":3.5,"audi-q5":4,"audi-q8-etron":5,"bmw-x3":4,"bmw-x5":4.5,"bmw-ix":5,"mercedes-gle":4.5,"lexus-nx":4,"lexus-rx":4.5,"polestar-3":4,"porsche-macan":3.5,"porsche-cayenne":4,"lr-rr-sport":5,"lr-evoque":3.5,"lr-defender":4,"vw-touareg":4.5,"toyota-land-cruiser":3.5,"jeep-wrangler":1.5,"kia-sorento":4,"hyundai-santa-fe":4,"mazda-cx60":3,"nissan-x-trail":3.5,"cupra-formentor":2.5,"mitsubishi-outlander-phev":3,"vw-tiguan-2":3.5,"volvo-xc90-1":4,"volvo-xc60-1":3.5,"skoda-octavia":3.5,"toyota-corolla-ts":3,"kia-ceed-sw":3,"mg5":3,"peugeot-308sw":3,"cupra-leon-st":2.5,"skoda-superb":4.5,"vw-passat":4.5,"volvo-v60":3.5,"vw-id7-tourer":4.5,"ford-focus-kombi":3,"subaru-outback":4,"mercedes-e-kombi":5,"dacia-jogger":2.5,"volvo-v90":4.5,"audi-a4-avant":4,"audi-a6-avant":4.5,"vw-passat-b8":4,"skoda-octavia-3":3.5,"toyota-auris-ts":3,"volvo-v70":4,"vw-id-buzz":4,"skoda-superb-3":4,"bmw-5-touring":4.5,"mercedes-e-kombi-w213":4.5,"volvo-v70-2":3.5,"volvo-xc70":4,"volvo-v60-1":3.5,"volvo-v50":3,"saab-93-sc":3,"saab-95-sc":3.5,"tesla-model-3":3,"polestar-2":3,"byd-seal":3.5,"toyota-camry":4,"hyundai-ioniq6":4,"bmw-3":3.5,"bmw-i4":4,"vw-id7":4.5,"mercedes-c":4,"bmw-5":4.5,"volvo-s60":3.5,"porsche-taycan":4,"volvo-s60-2":3,"volvo-s80":4,"volvo-s40":3,"saab-93":3,"saab-95":3.5,"dacia-sandero":2.5,"toyota-aygo-x":2,"renault-clio":3,"peugeot-208":3,"toyota-yaris":2.5,"vw-polo":3,"mini-cooper":2.5,"vw-golf":3.5,"renault-5":3,"mg4":3,"cupra-born":3,"vw-id3":3.5,"kia-niro":3.5,"ford-fiesta":2.5,"hyundai-ioniq":3,"bmw-i3":2.5,"toyota-corolla":3,"toyota-prius":3,"hyundai-i10":2,"kia-picanto":2,"hyundai-i20":2.5,"skoda-fabia":3,"skoda-scala":3,"opel-corsa":2.5,"fiat-500e":2.5,"mercedes-a":3.5,"audi-a3":3.5,"bmw-1":3,"seat-ibiza":2.5,"suzuki-swift":2,"honda-jazz":3,"byd-dolphin":3,"dacia-spring":1,"nissan-leaf":3,"renault-zoe":2.5,"vw-e-golf":3.5,"volvo-v40":3,"vw-golf-7":3.5,"mazda-3":3,"volvo-c30":2.5,"porsche-911":3,"mazda-mx5":1.5,"bmw-z4":2.5,"ford-mustang":2.5,"bmw-m2":2,"audi-tt":2,"vw-arteon":4,"vw-golf-sc":3.5,"vw-touran":3.5,"vw-t-cross":3,"vw-up":2,"hyundai-i30-kombi":3,"kia-xceed":3,"audi-a5-sb":3.5,"audi-q2":3,"mercedes-gla":3.5,"mercedes-glb":3.5,"seat-leon-st":3,"seat-ateca":3,"opel-astra-st":3,"peugeot-508sw":3.5,"renault-megane-etech":3,"mazda-6-kombi":3.5,"nissan-juke":2.5,"ford-mondeo-kombi":3.5,"toyota-avensis-ts":3.5,"tesla-model-s":4,"suzuki-vitara":2.5};
function comfortOf(m,opts){
  let c=COMF[m.id]||3;
  m.g.forEach((g,gi)=>{const o=opts[gi];if(!gi||!o)return;
    if(SPORT_TRIM.test(o.n))c-=.5;
    else if(g.k==="Utrustning"&&g.o.length>1)c+=.5*g.o.indexOf(o)/(g.o.length-1);
  });
  if(SPORT_ENG.test(opts[0].n))c-=.5;
  if(opts[0].f==="E")c+=.25;
  return Math.max(1,Math.min(5,c));
}
const qualPts=s=>clamp5(Math.round(s.rel-(defRate(s.age)-6.5)/12));
const safeOld=y=>y<2010?2:y<2016?1:0;
function gradeOf(s,k,I){
  const ePerMil=(s.cr*fuelPrice(I.pr,s.f)+s.er*elPrice(I.pr,s.f))/10;
  /* 1 600 kr: höjt från 1 500 kr när däck och besiktning kom med i kostnaden (i snitt +5 procent), så att betygen betyder samma sak som förut */
  const N=Math.max(0,Math.round(Math.log(k.month/1600)/Math.log(1.1)));
  const neg=[{k:"gMonth",v:k.month,p:N,max:30}];
  const old=safeOld(s.year);
  const pos=[
    {k:"gQual",v:s.rel,age:s.age,p:qualPts(s),max:5},
    {k:"gDesign",v:s.design,p:clamp5(s.design),max:5},
    {k:"gComf",v:s.comf,p:clamp5(Math.round(s.comf)),max:5},
    {k:"gLux",v:s.lux,p:lvlN(s.lux),max:5},
    {k:"gSafety",v:s.ncap,old,p:clamp5((s.ncap==null?3:s.ncap)-old),max:5},
    {k:"gSpace",v:s.trunk,p:s.trunk<250?0:Math.min(5,1+Math.floor((s.trunk-250)/80)),max:5},
    {k:"gPerf",v:s.acc,p:s.acc>=13?0:s.acc>=11?1:s.acc>=9.5?2:s.acc>=8?3:s.acc>=6.5?4:5,max:5}
  ];
  const P=pos.reduce((a,x)=>a+x.p,0),score=P-N;
  return{neg,pos,N,P,score,letter:letterOf(score),ePerMil};
}
/* Lyx och sportighet, 1–5 per utförande.
   Lyx: märke + modelljustering + utrustningsnivå. Sport: acceleration + karosstyp + märke + modell + sportversioner. */
const BRAND_LUX={"Dacia":1,"MG":1.25,"Suzuki":1.5,"Fiat":1.75,"Opel":1.75,"Citroën":1.75,"Seat":1.75,"Renault":1.75,
 "BYD":2,"Skoda":2,"Kia":2,"Hyundai":2,"Toyota":2,"Nissan":2,"Peugeot":2,"Ford":2,"Honda":2,"Subaru":2,"Mitsubishi":2,
 "Mazda":2.25,"Volkswagen":2.25,"Cupra":2.25,"Lynk & Co":2.5,"Tesla":2.75,"Mini":2.75,
 "Volvo":3,"Polestar":3,"Audi":3,"BMW":3,"Saab":2.75,"Jeep":2.5,"Mercedes-Benz":3.25,"Lexus":3.5,"Land Rover":4,"Porsche":4.5};
const LUX_ADJ={"mercedes-s":1.5,"bmw-7":1.5,"lr-range-rover":1,"audi-q7":.75,"tesla-model-x":1,"mercedes-g":1,"audi-etron-gt":.75,"volvo-s90":.75,"mercedes-cla":-.25,"porsche-panamera":.25,"byd-sealion7":.5,"vw-id5":.25,"vw-arteon":.5,"tesla-model-s":.75,"volvo-xc90":1,"volvo-ex90":1.25,"volvo-v90":.5,"volvo-xc60":.25,"volvo-ex30":-.5,"volvo-v40":-.5,
 "bmw-5":1,"bmw-x5":1,"bmw-ix":1.25,"bmw-5-touring":.75,"bmw-x3":.25,"bmw-z4":.25,"bmw-1":-.25,"bmw-i3":-.5,"bmw-m2":-.25,
 "mercedes-e-kombi":1,"mercedes-e-kombi-w213":.75,"mercedes-gle":1,"mercedes-glc":.5,"mercedes-a":-.5,"mercedes-eqa":-.25,
 "audi-a6-avant":.75,"audi-q8-etron":1,"audi-q5":.25,"audi-a3":-.25,
 "lexus-rx":.5,"polestar-3":1,"polestar-4":.75,"porsche-cayenne":.5,"porsche-taycan":.5,"porsche-macan":-.25,
 "lr-rr-sport":.75,"lr-evoque":-1,"lr-defender":-.25,"vw-touareg":1.25,"vw-id-buzz":.25,"vw-passat":.25,"vw-passat-b8":.25,
 "vw-id7":.25,"vw-id7-tourer":.25,"toyota-land-cruiser":1,"toyota-camry":.25,"toyota-prius":.25,"kia-ev9":.75,"kia-sorento":.5,
 "hyundai-santa-fe":.5,"hyundai-ioniq5":.25,"hyundai-ioniq6":.25,"kia-ev6":.25,"mazda-cx60":.5,"skoda-superb":.25,"skoda-superb-3":.25,
 "skoda-kodiaq":.25,"ford-mach-e":.25,"volvo-xc90-1":.75,"volvo-s80":.5,"volvo-xc70":.25,"volvo-xc60-1":.25,"volvo-v50":-.25,"volvo-s40":-.25,"volvo-c30":-.25,"fiat-500e":.25,"hyundai-i10":-.5,"kia-picanto":-.5,"toyota-aygo-x":-.5};
const BRAND_SP={"Porsche":.5,"BMW":.25,"Cupra":.25,"Mazda":.25,"Saab":.25};
const SP_ADJ={"porsche-panamera":.25,"mercedes-g":-.75,"lr-range-rover":-.75,"audi-q7":-.5,"tesla-model-x":-.5,"mercedes-s":-.5,"bmw-7":-.5,"peugeot-5008":-.5,"mazda-mx5":.25,"ford-mustang":.5,"bmw-m2":.5,"kia-ev6":.25,"ford-puma":.25,
 "mini-cooper":.5,"cupra-formentor":.25,"volvo-xc90":-1,"volvo-ex90":-1,"kia-ev9":-1,"vw-id-buzz":-1,"dacia-jogger":-1,"toyota-land-cruiser":-1,
 "skoda-kodiaq":-.5,"lr-defender":-.5,"nissan-x-trail":-.5,"mitsubishi-outlander-phev":-.5,"vw-touareg":-.5,"mercedes-gle":-.5,
 "kia-sorento":-.75,"hyundai-santa-fe":-.75,"hyundai-i10":-.5,"kia-picanto":-.5,"toyota-aygo-x":-.5,"dacia-spring":-.5,
 "fiat-500e":-.25,"toyota-prius":-.25,"honda-jazz":-.5,"volvo-c30":.25,"volvo-xc90-1":-1,"volvo-xc70":-.5,"volvo-v70-2":-.25};
const TYPE_SP={SUV:-.75,Kombi:-.25,Sedan:0,Halvkombi:0,Sportbil:.45};
const SPORT_TRIM=/(sport|\bgt\b|gt-line|r-line|\bamg\b|s line|st-line|\bfr\b|\bvz\b|monte carlo|\bn line\b|race track|dark horse|\brs\b|r-design)/i;
const SPORT_ENG=/(\bgti\b|\bgt\b|\br\b|\brs ?\d*\b|\bs\d\b|\bsq\d\b|\bamg\b|\bm\d{1,3}[a-z]*\b|\bn\b|\bvz\b|\bturbo\b|performance|john cooper works|\baero\b)/i;
function levelsOf(m,opts,year){
  const e=opts[0];let tl=0,tt=0,xs=0;
  m.g.forEach((g,gi)=>{
    const o=opts[gi];if(!gi||!o)return;
    const sp=SPORT_TRIM.test(o.n);
    if(g.k==="Utrustning"&&g.o.length>1)tl=Math.max(tl,.6*g.o.indexOf(o)/(g.o.length-1)*(sp?.5:1));
    if(sp)tt=.25;
    if(o.sp)xs+=o.sp;
  });
  /* sportmärkning på motorn (GTI, M, AMG, RS …) och sportutförande räknas tillsammans som högst 0,4 */
  const ts=Math.min(.4,tt+(SPORT_ENG.test(e.n)?.4:0))+xs+(e.sp||0);
  /* lyx mäts mot dagens bilar: efter tre år sjunker nivån 0,1 per år (som mest 1,5), eftersom utrustning, material och teknik åldras.
     En S80 från 2007 är bekväm i dag, inte lyxig. */
  const ageLux=year?Math.min(1.5,Math.max(0,(NOW-year-3)*.1)):0;
  const lux=(BRAND_LUX[m.b]||2)+(LUX_ADJ[m.id]||0)+tl-ageLux;
  /* acceleration: 1 vid 12 s, 4 vid 4,5 s, lite extra under 4 s. Nivå 5 kräver i praktiken en sportbil eller en av de allra snabbaste versionerna. */
  const acc=e.acc||10;
  const sp=Math.min(4,1+(12-acc)/2.5)+Math.max(0,(4-acc)*.5)+(TYPE_SP[m.t]||0)+(BRAND_SP[m.b]||0)+(SP_ADJ[m.id]||0)+(e.f==="E"?-.5:0)+ts;
  const cl=v=>Math.round(Math.max(1,Math.min(5,v))*100)/100;
  return{lux:cl(lux),sport:cl(sp)};
}
/* Nivå 1–5 som utförandet når (samma gräns används för reglagen) */
const lvlN=v=>Math.max(1,Math.min(5,Math.floor(v+.25+1e-9)));
/* Billigaste utförandet ett visst år som når vald lyx- och sportnivå */
function pickVariant(m,I,year){
  const base=effSel(m),eg=m.g[0].o;
  const ei=eg.map((o,i)=>i).filter(i=>availIn(eg[i],year)&&(!S.fuels.size||S.fuels.has(eg[i].f)));
  const tg=m.g.findIndex((g,gi)=>gi>0&&g.k==="Utrustning");
  const ti=tg<0?[-1]:m.g[tg].o.map((o,i)=>i).filter(i=>availIn(m.g[tg].o[i],year));
  let sel=null,bp=Infinity,luxAny=false,spAny=false,rgAny=false,awdAny=false;
  /* versioner som nästan saknas i annonserna för en begagnad årsmodell väljs bara om ingen annan uppfyller kraven */
  const rare=year<NOW?(((MKT[m.id]||{}).rare||{})[year]||[]):[];
  for(const e of ei)for(const x of ti){
    const sl=[...base];sl[0]=e;if(tg>=0)sl[tg]=x;
    const opts=m.g.map((g,gi)=>g.o[sl[gi]]||g.o[0]);
    const L=levelsOf(m,opts,year),lo=lvlN(L.lux)>=I.lux,so=lvlN(L.sport)>=I.sport;
    /* minsta räckvidd gäller elbilar: räckvidden i dag, med batteriets åldrande, som i bilkortet */
    const ro=!I.minRange||eg[e].f!=="E"||(build(m,sl,year,true).r||0)>=I.minRange,ao=!I.awd||opts.some(o=>o.awd);
    if(lo)luxAny=true;
    if(so)spAny=true;
    if(ro)rgAny=true;
    if(ao)awdAny=true;
    if(!lo||!so||!ro||!ao)continue;
    const p=opts.reduce((a,o)=>a+(o.p||0),0)+(rare.includes(eg[e].n)?1e9:0);
    if(p<bp){bp=p;sel=sl}
  }
  return{sel,luxAny,spAny,rgAny,awdAny};
}
/* ---------- Verklig förbrukning ----------
   Bensin och hybrid 21 %, diesel 17 % över WLTP: EU-kommissionens OBFCM-data (bilarnas egna förbrukningsmätare) för bilar
   registrerade 2022, bensin 21,1 % och diesel 17,1 % (climate.ec.europa.eu, 26 juli 2024). Hybrider utan laddsladd räknas där
   tillsammans med bensinbilarna. För 2021 var det 19,8 % och 18,2 %, och ICCT (2021–2023) fann 18–19 % för bensin, diesel och hybrider ihop.
   Äldre modeller med NEDC-värden: 9 % (2001) till 40 % (2015 och senare) över NEDC (ICCT, From laboratory to road).
   Elbil: 25 % över WLTP, el från uttaget med laddförluster (TNO 2025: 22 % i Nederländerna 2024, 45 000 elbilar; svensk vinter drar mer). Laddhybrid: 2,5 gånger så mycket bensin och 20 % mindre el än WLTP,
   eftersom laddhybrider laddas mer sällan än testet antar (EU-kommissionen: i snitt 3,5 gånger så mycket bensin, mest tjänstebilar;
   ICCT/Fraunhofer 2020: privata laddhybrider i Norge ca 2 gånger och i Tyskland ca 2,5 gånger det officiella värdet). */
const NEDC=new Set(["toyota-avensis-ts","volvo-xc90-1","volvo-xc60-1","volvo-v70","volvo-v70-2","volvo-xc70","volvo-v60-1","volvo-v50","volvo-s60-2","volvo-s80","volvo-s40","volvo-c30","volvo-v40","saab-93","saab-93-sc","saab-95","saab-95-sc","vw-golf-7","skoda-octavia-3","toyota-auris-ts","mitsubishi-outlander-phev"]);
const WLTP_GAP={B:.21,H:.21,D:.17};
const NEDC_GAP=[[2001,.09],[2010,.24],[2014,.35],[2015,.4]];
function nedcGap(y){
  if(y<=NEDC_GAP[0][0])return NEDC_GAP[0][1];
  for(let i=1;i<NEDC_GAP.length;i++){const[x0,g0]=NEDC_GAP[i-1],[x1,g1]=NEDC_GAP[i];if(y<=x1)return g0+(g1-g0)*(y-x0)/(x1-x0)}
  return .4;
}
/* Klimat per elområde: en elbil drar mer el i ett kallare klimat (kupévärme, kallt batteri). Påslaget 25 % ovan gäller SE3 (Stockholm).
   Uppskattning ur två källor:
   1) Förbrukning efter utetemperatur: Puusepp, Jõgi och Lumi, "Climate impact on electric vehicle energy consumption in the Baltic Region",
      Agronomy Research 23(2), 2025 (agronomy.emu.ee), tabell 1: Nissan Leaf 40 kWh med värmepump, 23,6 km slinga nära Tartu, kWh per varv vid
      +20/+10/0/−10/−15 °C: 3,2/3,2/3,9/4,2/4,4 med kupén på 16 °C och 2,9/3,4/4,8/6,3/6,8 med 25 °C. Vi använder snittet av de två,
      interpolerat linjärt (över +20 °C som vid +20, under −15 °C som vid −15).
   2) Månadsmedeltemperatur, normal 1991–2020, SMHI:s månadstabeller (smhi.se/pd/klimat/pdf_stats/month/SMHI_vov_temperature_wind_<mån><år>.pdf),
      jan–dec: Luleå flygplats −8,5 −8,8 −4,2 1,0 7,2 13,1 16,3 14,6 9,5 2,9 −2,5 −6,1; Sundsvalls flygplats −5,9 −5,8 −1,6 3,1 8,5 13,3 16,3 15,0
      10,3 4,2 −0,6 −4,3; Stockholm −0,9 −1,0 1,7 6,3 11,4 15,7 18,6 17,7 13,1 7,7 3,6 0,6; Malmö 1,2 1,2 3,3 7,7 12,3 15,7 18,2 17,9 14,2 9,5 5,5 2,6.
   Årssnitt (lika körning varje månad) jämfört med Stockholm: Luleå +11,0 %, Sundsvall +7,3 %, Malmö −3,1 % (Göteborg −2,5 %, men SE3 räknas
   som Stockholm). Med bara 16 °C i kupén blir det +5/+4/−2 %, med 25 °C +16/+11/−4 %. Bara en bil och en körslinga (snitt 49 km/h), så det är
   en uppskattning. Gäller elbilar. Laddhybrider räknas utan klimatpåslag. */
const CLIM_F={SE1:1.10,SE2:1.07,SE3:1,SE4:.97};
const climF=()=>CLIM_F[ZONE]||1;
/* h = andel av batteriets kapacitet som finns kvar (se Batteriåldring) */
function realCons(m,s,h){
  h=h==null?1:h;
  if(s.f==="E")return[0,s.e*1.25*(1+.25*(1-h))*climF()];
  if(s.f==="P")return[s.c*2.5+s.e*.8*(1-h)*.33,s.e*.8*h];
  return[s.c*(NEDC.has(m.id)?1+nedcGap(s.year):1+(WLTP_GAP[s.f]||.2)),0];
}
/* ---------- Batteriåldring ----------
   Kapacitet kvar = 1 − q × (2,5 % × (1 − e^(−ålder/2)) + 0,9 % per år + 0,45 % per 1 000 mil), lägst 50 %.
   Med q = 1 blir det cirka 85 % efter 8 år och 12 000 mil, nära snittet 1,8 % per år i Geotabs mätningar av över 10 000 elbilar.
   Batterier utan vätskekylning (Nissan Leaf, VW e-Golf, Renault Zoe, Dacia Spring) åldras fortare, LFP-batterier (BYD) och Teslas långsammare.
   Laddhybrider får q = 1,15, eftersom det lilla batteriet laddas ur helt oftare.
   Räckvidden minskar i samma takt som kapaciteten. Ett äldre batteri har högre inre resistans: 0,25 % mer el per procentenhet
   förlorad kapacitet (laddförluster och värme). En laddhybrid kör den el batteriet inte längre rymmer på bensin, 0,33 liter per kWh.
   Batterigaranti (år, mil): 8 år eller 16 000 mil om inget annat anges här. Garantin täcker också kapacitet under omkring 70 %. */
const BATT_Q={"byd-sealion7":.8,"tesla-model-x":.9,"nissan-leaf":1.7,"nissan-leaf-1":1.7,"vw-e-golf":1.3,"renault-zoe":1.3,"dacia-spring":1.3,"mitsubishi-outlander-phev":1.3,
 "tesla-model-3":.9,"tesla-model-y":.9,"hyundai-ioniq":.85,"byd-atto3":.8,"byd-dolphin":.8,"byd-seal":.8,"byd-seal-u":.8};
/* Tesla Model S och X: 8 år eller 24 000 mil (240 000 km) med minst 70 % kapacitet; Model 3 och Y: 8 år / 16 000 mil (RWD) eller 19 200 mil
   (Long Range och Performance). Källa: tesla.com/sv_se/support/vehicle-warranty, läst 6 dec 2026 */
const BATT_W={"tesla-model-s":[8,24000],"tesla-model-x":[8,24000],"byd-sealion7":[8,20000],"bmw-i3":[8,10000],"nissan-leaf-1":[5,10000],"hyundai-ioniq":[8,20000],"toyota-bz4x":[10,100000],"byd-atto3":[8,20000],"byd-dolphin":[8,20000],"byd-seal":[8,20000],"byd-seal-u":[8,20000]};
const sohAt=(q,a,mil)=>Math.max(.5,1-q*(.025*(1-Math.exp(-a/2))+.009*a+.0045*mil/1000));
function battOf(m,s){
  s.bq=BATT_Q[m.id]||(s.f==="P"?1.15:1);
  s.bw=BATT_W[m.id]||(m.b==="Tesla"&&/Long Range|Performance/.test(s.opts[0].n)?[8,19200]:[8,16000]);
  s.soh=s.f==="E"||s.f==="P"?sohAt(s.bq,s.age,s.mil):1;
  /* batteriets storlek: ur versionens namn, annars ur räckvidd och förbrukning */
  const kw=/(\d+(?:,\d)?) kWh/.exec(s.opts[0].n);
  s.kwh=s.f==="E"?(kw?+kw[1].replace(",","."):s.r?s.r*s.e/110:0):0;
  s.rNew=s.r;
  if(s.r){s.r=Math.round(s.r*s.soh/5)*5;s.rReal=Math.round(s.r/1.25/climF()/5)*5}
}
/* ---------- Service och reparationer ----------
   Service: modellens belopp, +3 % per år upp till 15 år.
   Reparationer efter garantin: märkets genomsnitt (RepairPal, USD × 10 till kr) × 0,65, som ökar med åldern som andelen
   bilar med fel i TÜV-rapporten, plus kända fel för modellen och motorn (främst BilKolls köpguider): risk × kostnad. */
const BRAND_REP={"Honda":4280,"Suzuki":4280,"Toyota":4410,"Mazda":4620,"Hyundai":4680,"Kia":4740,"Nissan":5000,"Mitsubishi":5350,
 "Fiat":5380,"Lexus":5510,"Dacia":5500,"Subaru":6170,"Renault":6520,"Peugeot":6520,"Opel":6520,"Citroën":6520,"BYD":6520,"MG":6520,
 "Volkswagen":6760,"Skoda":6760,"Seat":6760,"Cupra":6760,"Saab":7000,"Volvo":7690,"Polestar":7690,"Lynk & Co":7690,"Ford":7750,
 "Tesla":8500,"Mini":8540,"Mercedes-Benz":9080,"BMW":9680,"Audi":9870,"Land Rover":11740,"Jeep":6340,"Porsche":11920};
const BRAND_P=(()=>{const g={};MODELS.forEach(m=>(g[m.b]=g[m.b]||[]).push(m.p));const o={};for(const b in g){const a=g[b].sort((x,y)=>x-y);o[b]=a[Math.floor(a.length/2)]}return o})();
/* Övriga reparationer följer också körsträckan: utgifterna för oplanerade reparationer ökar med cirka 0,68 procent för varje procent längre
   körsträcka per år, vid samma ålder (Bitros, "A theory of maintenance expenditures tested on automobile data from Greece", MPRA Paper 70820,
   2016: regression på 433 bilar, elasticitet 0,681 för årlig körsträcka, t = 3,8, med bilens ålder i samma modell). Underlaget är gammalt
   (enkät 1986) men det enda vi hittat som skiljer körsträcka från ålder, så det är en uppskattning. Jämförelsen är det typiska miltalet per år
   i annonserna (REP_MIL_REF, 29 500 mil på 20 år, alltså cirka 1 475 mil per år), eftersom märkets snitt och andelen fel efter ålder gäller
   bilar som körts så. Faktorn begränsas till 0,5–1,6. Kända fel per motor räknas redan efter miltal (u: "m") och påverkas inte */
const REP_MIL_EL=.68,REP_MIL_REF=MIL_AGE[20]/20;
const repMilF=mil=>Math.max(.5,Math.min(1.6,Math.pow(Math.max(1,mil)/REP_MIL_REF,REP_MIL_EL)));
function repBase(m,s){
  const pf=Math.max(.8,Math.min(1.3,Math.sqrt(s.pNew/(BRAND_P[m.b]||m.p))));
  return (BRAND_REP[m.b]||6520)*.65*pf*(s.f==="E"?.5:s.f==="P"?1.1:1);
}
/* Kända fel: c = reparationskostnad (kr), p = risk att felet inträffar under perioden w, u = "m" (mil) eller "a" (år). */
const FL={
 vol_awd:{n:"Vinkelväxel och Haldex-koppling",ne:"Angle gear and Haldex coupling",c:15000,p:.25,u:"m",w:[10000,30000]},
 vol_haldex:{n:"Haldex-pump (fyrhjulsdrift)",ne:"Haldex pump (AWD)",c:8000,p:.15,u:"m",w:[8000,25000]},
 vol_tf80:{n:"Automatlådan (Aisin TF-80SC) går sönder",ne:"Automatic gearbox (Aisin TF-80SC) fails",c:55000,p:.08,u:"m",w:[12000,30000]},
 vol_aw55:{n:"Automatlådan (AW55) slirar och rycker",ne:"Automatic gearbox (AW55) slips and jerks",c:20000,p:.12,u:"m",w:[12000,30000]},
 vol_d5:{n:"Insprutare och virvelspjäll (femcylindrig diesel)",ne:"Injectors and swirl flaps (five-cylinder diesel)",c:7000,p:.3,u:"m",w:[10000,28000]},
 vol_dmf:{n:"Tvåmassesvänghjul och koppling",ne:"Dual-mass flywheel and clutch",c:19000,p:.1,u:"m",w:[20000,30000]},
 vol_dpf:{n:"Partikelfilter och EGR (diesel)",ne:"Particulate filter and EGR (diesel)",c:9000,p:.3,u:"m",w:[8000,25000]},
 vol_pcv:{n:"Vevhusventilation (PCV) sätts igen",ne:"Clogged crankcase ventilation (PCV)",c:6000,p:.35,u:"m",w:[10000,25000]},
 vol_belt5:{n:"Kamrem och spännare (motorskada om den brister)",ne:"Timing belt and tensioners (engine damage if it snaps)",c:8000,p:.5,u:"m",w:[15000,30000]},
 vol_t6chain:{n:"Kamkedja (sexcylindrig)",ne:"Timing chain (six-cylinder)",c:23000,p:.2,u:"m",w:[10000,25000]},
 vol_d4belt:{n:"Kamrem och vattenpump förstörs av oljeläckage",ne:"Timing belt and water pump ruined by an oil leak",c:11000,p:.15,u:"m",w:[6000,20000]},
 vol_veaoil:{n:"Oljeförbrukning och kamkedjespännare (Drive-E bensin)",ne:"Oil consumption and timing chain tensioner (Drive-E petrol)",c:16000,p:.15,u:"m",w:[6000,20000]},
 vol_d2belt:{n:"Kamremshaveri (1,6-diesel)",ne:"Timing belt failure (1.6 diesel)",c:35000,p:.06,u:"m",w:[10000,25000]},
 vol_d2:{n:"Turbo och insprutartätningar (1,6-diesel)",ne:"Turbo and injector seals (1.6 diesel)",c:12000,p:.15,u:"m",w:[10000,25000]},
 vol_psad:{n:"Partikelfilter och turbo (2,0-diesel)",ne:"Particulate filter and turbo (2.0 diesel)",c:9000,p:.25,u:"m",w:[10000,25000]},
 vol_turbo:{n:"Turbon går sönder",ne:"Turbocharger failure",c:15000,p:.1,u:"m",w:[15000,30000]},
 vol_abs:{n:"ABS/DSTC-modul",ne:"ABS/DSTC module",c:7000,p:.25,u:"a",w:[10,20]},
 vol_rust:{n:"Rost i hjulhus och trösklar",ne:"Rust in wheel arches and sills",c:15000,p:.15,u:"a",w:[12,25]},
 vol_bush:{n:"Länkarmsbussningar och kulleder fram",ne:"Front control arm bushings and ball joints",c:6000,p:.35,u:"m",w:[12000,25000]},
 vol_sensus:{n:"Infotainment och elektronik (Sensus)",ne:"Infotainment and electronics (Sensus)",c:13000,p:.1,u:"a",w:[4,12]},
 vol_air:{n:"Luftfjädring (om bilen har det)",ne:"Air suspension (if fitted)",c:11000,p:.12,u:"a",w:[6,15]},
 vol_erad:{n:"Elektrisk bakaxel (laddhybrid)",ne:"Electric rear axle (plug-in hybrid)",c:45000,p:.08,u:"a",w:[8,16]},
 vol_gasket:{n:"Oljeläckage och oljeförbrukning (tidiga 2,0-motorer)",ne:"Oil leaks and oil consumption (early 2.0 engines)",c:6000,p:.25,u:"m",w:[6000,15000]},
 saab_sludge:{n:"Oljeslam och igensatt sil till oljepumpen",ne:"Oil sludge and clogged oil pump pickup",c:12000,p:.15,u:"m",w:[10000,25000]},
 saab_bal:{n:"Balansaxelkedja och sträckare",ne:"Balance shaft chain and tensioner",c:9000,p:.2,u:"m",w:[10000,25000]},
 saab_tid:{n:"Virvelspjäll, EGR och insugsrör (1,9 TiD)",ne:"Swirl flaps, EGR and intake manifold (1.9 TiD)",c:7000,p:.35,u:"m",w:[8000,25000]},
 saab_dpf:{n:"Partikelfilter (1,9 TiD)",ne:"Particulate filter (1.9 TiD)",c:9000,p:.25,u:"m",w:[10000,25000]},
 saab_v6:{n:"Kamkedjor (2,8 V6 Turbo)",ne:"Timing chains (2.8 V6 Turbo)",c:30000,p:.2,u:"m",w:[10000,25000]},
 saab_di:{n:"Tändkassett",ne:"Ignition cassette",c:3500,p:.4,u:"a",w:[8,20]},
 saab_95sl:{n:"Oljeslam (2,3t)",ne:"Oil sludge (2.3t)",c:30000,p:.06,u:"m",w:[12000,30000]},
 saab_cim:{n:"Rattmodul (CIM) och rattlås",ne:"Steering column module (CIM) and lock",c:5000,p:.25,u:"a",w:[10,20]},
 saab_aw:{n:"Automatlåda",ne:"Automatic gearbox",c:20000,p:.08,u:"m",w:[15000,30000]},
 dq200:{n:"DSG-låda DQ200 (mekatronik, koppling)",ne:"DSG gearbox DQ200 (mechatronics, clutch)",c:20000,p:.1,u:"m",w:[6000,20000]},
 dsgwet:{n:"DSG-låda (mekatronik)",ne:"DSG gearbox (mechatronics)",c:18000,p:.05,u:"m",w:[8000,25000]},
 vw_wp:{n:"Vattenpump och termostathus i plast läcker",ne:"Leaking plastic water pump and thermostat housing",c:6500,p:.35,u:"m",w:[6000,18000]},
 vw_tdi:{n:"EGR och partikelfilter (TDI)",ne:"EGR and particulate filter (TDI)",c:9000,p:.3,u:"m",w:[8000,25000]},
 vw_haldex:{n:"Haldex-pump (fyrhjulsdrift)",ne:"Haldex pump (AWD)",c:7000,p:.2,u:"m",w:[8000,25000]},
 vw_mib3:{n:"Infotainment (MIB3)",ne:"Infotainment (MIB3)",c:10000,p:.12,u:"a",w:[3,10]},
 vw_air:{n:"Luftfjädring",ne:"Air suspension",c:12000,p:.3,u:"a",w:[6,15]},
 audi_st:{n:"S tronic-låda (mekatronik, koppling)",ne:"S tronic gearbox (mechatronics, clutch)",c:32000,p:.1,u:"m",w:[8000,25000]},
 bmw_oil:{n:"Oljeläckage (ventilkåpa, oljefilterhus)",ne:"Oil leaks (valve cover, oil filter housing)",c:5000,p:.4,u:"a",w:[6,15]},
 bmw_dsl:{n:"EGR-kylare och partikelfilter (diesel)",ne:"EGR cooler and particulate filter (diesel)",c:9000,p:.25,u:"m",w:[8000,25000]},
 bmw_turbo:{n:"Turbo (B47-diesel)",ne:"Turbocharger (B47 diesel)",c:20000,p:.08,u:"m",w:[12000,28000]},
 bmw_wp:{n:"Elektrisk vattenpump och termostat",ne:"Electric water pump and thermostat",c:7000,p:.3,u:"m",w:[8000,15000]},
 bmw_xd:{n:"Fördelningslåda (xDrive)",ne:"Transfer case (xDrive)",c:18000,p:.08,u:"m",w:[10000,25000]},
 bmw_bush:{n:"Framvagnsbussningar och länkarmar",ne:"Front bushings and control arms",c:6500,p:.35,u:"a",w:[5,15]},
 bmw_air:{n:"Luftfjädring bak",ne:"Rear air suspension",c:5500,p:.3,u:"a",w:[6,15]},
 bmw_v8:{n:"Oljeförbrukning och kamkedjor (V8)",ne:"Oil consumption and timing chains (V8)",c:30000,p:.12,u:"m",w:[8000,20000]},
 mb_9g:{n:"Automatlåda 9G-Tronic: ventilhus och läckage",ne:"9G-Tronic gearbox: conductor plate and leaks",c:5500,p:.3,u:"m",w:[8000,20000]},
 mb_adb:{n:"AdBlue-system och NOx-givare (diesel)",ne:"AdBlue system and NOx sensors (diesel)",c:6000,p:.35,u:"a",w:[5,12]},
 mb_air:{n:"AIRMATIC luftfjädring (om bilen har det)",ne:"AIRMATIC air suspension (if fitted)",c:8000,p:.15,u:"a",w:[6,15]},
 mb_susp:{n:"Länkarmar och bussningar",ne:"Control arms and bushings",c:6000,p:.3,u:"a",w:[4,12]},
 mb_48v:{n:"48-voltssystem och startgenerator",ne:"48-volt system and starter generator",c:20000,p:.08,u:"a",w:[5,12]},
 mb_dct:{n:"Dubbelkopplingslåda (8G-DCT)",ne:"Dual-clutch gearbox (8G-DCT)",c:18000,p:.06,u:"m",w:[8000,20000]},
 toy_pump:{n:"Elektrisk vattenpump (hybrid)",ne:"Electric water pump (hybrid)",c:6000,p:.25,u:"m",w:[15000,25000]},
 toy_batt:{n:"Hybridbatteriet tappar celler",ne:"Hybrid battery cells fail",c:25000,p:.2,u:"a",w:[15,25]},
 toy_rust:{n:"Rost på broms- och bränsleledningar",ne:"Rusty brake and fuel lines",c:5500,p:.35,u:"a",w:[10,18]},
 toy_cable:{n:"Korroderad högvoltskabel till bakre elmotorn",ne:"Corroded high-voltage cable to the rear e-motor",c:15000,p:.05,u:"a",w:[6,15]},
 toy_d4d:{n:"Partikelfilter och EGR (diesel)",ne:"Particulate filter and EGR (diesel)",c:12000,p:.2,u:"m",w:[10000,25000]},
 nis_cvt:{n:"CVT-växellåda (Xtronic)",ne:"CVT gearbox (Xtronic)",c:35000,p:.1,u:"m",w:[8000,20000]},
 nis_epb:{n:"Elektrisk parkeringsbroms bak",ne:"Rear electric parking brake",c:4000,p:.3,u:"a",w:[6,15]},
 nis_obc:{n:"Laddare ombord (OBC/PDM)",ne:"On-board charger (OBC/PDM)",c:30000,p:.06,u:"a",w:[6,15]},
 nis_brk:{n:"Rostiga bromsskivor och bromsok",ne:"Corroded brake discs and calipers",c:4500,p:.4,u:"a",w:[4,12]},
 hk_dct:{n:"Dubbelkopplingslåda (7DCT)",ne:"Dual-clutch gearbox (7DCT)",c:22000,p:.15,u:"m",w:[6000,20000]},
 hk_tgdi:{n:"Sot på insugsventiler och kamkedja (T-GDI)",ne:"Carbon on intake valves and timing chain (T-GDI)",c:9000,p:.2,u:"m",w:[6000,20000]},
 hk_cal:{n:"Kärvande bromsok bak",ne:"Seized rear brake calipers",c:4000,p:.35,u:"a",w:[5,12]},
 hk_iccu:{n:"Laddenhet (ICCU)",ne:"Charging unit (ICCU)",c:30000,p:.12,u:"a",w:[3,15]},
 ford_belt:{n:"Kamrem i oljebad måste bytas tidigt (EcoBoost)",ne:"Timing belt running in oil needs early replacement (EcoBoost)",c:11000,p:.35,u:"m",w:[8000,16000]},
 ford_eng:{n:"Motorhaveri efter kamremsfel",ne:"Engine failure after belt failure",c:55000,p:.04,u:"m",w:[8000,18000]},
 ford_dsl:{n:"Partikelfilter och AdBlue (diesel)",ne:"Particulate filter and AdBlue (diesel)",c:8000,p:.3,u:"m",w:[8000,25000]},
 psa_belt:{n:"Kamrem i oljebad löses upp (1,2 PureTech)",ne:"Timing belt in oil breaks down (1.2 PureTech)",c:11000,p:.6,u:"m",w:[6000,15000]},
 psa_eng:{n:"Motorhaveri efter kamremsfel",ne:"Engine failure after belt failure",c:50000,p:.05,u:"m",w:[6000,16000]},
 psa_oil:{n:"Oljeförbrukning och sot (1,2 PureTech)",ne:"Oil consumption and carbon (1.2 PureTech)",c:3000,p:.3,u:"m",w:[6000,15000]},
 ren_edc:{n:"EDC-dubbelkopplingslåda",ne:"EDC dual-clutch gearbox",c:16000,p:.15,u:"m",w:[6000,20000]},
 ren_dcdc:{n:"DC/DC-omvandlaren slutar ladda 12-voltsbatteriet",ne:"DC/DC converter stops charging the 12-volt battery",c:15000,p:.15,u:"a",w:[6,14]},
 dac_rust:{n:"Rost på bromsledningar och underrede",ne:"Rust on brake lines and underbody",c:7000,p:.3,u:"a",w:[8,16]},
 tes_arm:{n:"Främre övre länkarmar",ne:"Front upper control arms",c:5000,p:.4,u:"a",w:[3,10]},
 tes_cal:{n:"Bromsok kärvar av vägsalt",ne:"Brake calipers seize from road salt",c:5000,p:.35,u:"a",w:[4,12]},
 tes_lamp:{n:"Kondens i baklyktorna",ne:"Condensation in the rear lights",c:3700,p:.3,u:"a",w:[2,8]},
 lr_air:{n:"Luftfjädring (bälgar, kompressor)",ne:"Air suspension (bellows, compressor)",c:15000,p:.45,u:"a",w:[5,14]},
 lr_ing:{n:"Kamkedja och oljeutspädning (Ingenium-diesel)",ne:"Timing chain and oil dilution (Ingenium diesel)",c:25000,p:.12,u:"m",w:[8000,20000]},
 lr_el:{n:"Elektronik och infotainment",ne:"Electronics and infotainment",c:10000,p:.3,u:"a",w:[4,12]},
 jeep_wob:{n:"Skakningar i styrningen (stel framaxel: styrdämpare, panhardstag)",ne:"Steering shimmy (solid front axle: steering damper, track bar)",c:7000,p:.3,u:"a",w:[3,10]},
 jeep_el:{n:"Elektronik, 12-voltsbatteri och läckande tak",ne:"Electronics, 12-volt battery and leaking roof",c:6000,p:.35,u:"a",w:[2,10]},
 jeep_4xe:{n:"Laddhybridsystemet: högvoltsbatteri och laddning",ne:"Plug-in hybrid system: high-voltage battery and charging",c:20000,p:.12,u:"a",w:[4,12]},
 por_air:{n:"Luftfjädring (bälgar, kompressor)",ne:"Air suspension (bellows, compressor)",c:10000,p:.35,u:"a",w:[6,15]},
 por_oil:{n:"Oljeläckage (ventilkåpor, vakuumpump)",ne:"Oil leaks (valve covers, vacuum pump)",c:8500,p:.3,u:"a",w:[6,15]},
 mz_phev:{n:"Laddhybridsystem och växellåda (tidiga årsmodeller)",ne:"Plug-in hybrid system and gearbox (early model years)",c:15000,p:.12,u:"a",w:[4,12]},
 sub_cvt:{n:"CVT-växellåda (Lineartronic)",ne:"CVT gearbox (Lineartronic)",c:35000,p:.08,u:"m",w:[10000,25000]},
 phev:{n:"Laddhybridsystem (batteri, laddare)",ne:"Plug-in hybrid system (battery, charger)",c:20000,p:.12,u:"a",w:[8,16]},
 /* u = "h": risk per år ur funktionen h(ålder, kapacitet kvar, q), bara när batterigarantin (år och mil) har gått ut.
    Byte: 0,3 % per år plus 2,5 procentenheter för varje 10 procentenheter kapaciteten är under 80 %. Kostar 2 500 kr per kWh + 10 000 kr.
    Reparation (celler, moduler, styrenhet): 0,5 % per år, som ökar med 20 % per år efter 6 år. Kostar 30 % av ett byte. */
 ev_batt:{n:"Batteribyte när kapaciteten sjunkit för mycket",ne:"Battery replacement once capacity has dropped too far",c:60000,p:1,u:"h",h:(a,soh)=>.003+.25*Math.max(0,.8-soh)},
 ev_mod:{n:"Reparation av drivbatteriet (celler, moduler, styrenhet)",ne:"Traction battery repair (cells, modules, management unit)",c:25000,p:1,u:"h",h:(a,soh,q)=>.005*Math.sqrt(q)*(1+.2*Math.max(0,a-6))},
 ev_chg:{n:"Laddsystem (ombordladdare, DC/DC)",ne:"Charging system (on-board charger, DC/DC)",c:25000,p:.08,u:"a",w:[8,16],cov:8}
};
const VWB=(dq,ex)=>[["dq200",dq],["vw_wp",{f:"BP"}],["vw_tdi",{f:"D"}],["vw_haldex",{awd:1,f:"BD"}]].concat(ex||[]);
const VS40=[["vol_psad",{m:/2\.0D/}],["vol_aw55",{m:/T5/,p:.06}],["vol_belt5",{m:/T5/}],["vol_pcv",{m:/T5/}]];
const S93=[["saab_sludge",{m:/1\.8t/}],["saab_bal",{m:/1\.8t/}],["saab_tid",{m:/TiD/}],["saab_dpf",{m:/TiD/}],["saab_v6",{m:/V6/}],["saab_cim"]];
const S95=[["saab_di",{m:/2\.3/}],["saab_95sl",{m:/2\.3/}],["saab_tid",{m:/TiD/}],["saab_dpf",{m:/TiD/}],["saab_aw"]];
const TOYH=[["toy_pump",{f:"HP"}],["toy_batt",{f:"H"}],["toy_rust"]];
const PSA=[["psa_belt",{m:/PureTech|^1\.2/,y:[2014,2023]}],["psa_eng",{m:/PureTech|^1\.2/,y:[2014,2023]}],["psa_oil",{m:/PureTech/,y:[2014,2023]}]];
const FORD=[["ford_belt",{m:/EcoBoost/}],["ford_eng",{m:/EcoBoost/}]];
const MF={
 "volvo-xc90-1":[["vol_awd"],["vol_tf80"],["vol_d5",{m:/D5/}],["vol_pcv",{m:/D5/}],["vol_dpf",{m:/D5/,y:[2006,2014]}],["vol_t6chain",{m:/3\.2/}],["vol_abs"],["vol_rust"],["vol_bush"]],
 "volvo-xc60-1":[["vol_awd",{awd:1}],["vol_tf80",{p:.06}],["vol_d5",{m:/D5|D4/,y:[2009,2013]}],["vol_pcv",{m:/D5/}],["vol_dpf",{f:"D"}],["vol_t6chain",{m:/T6/,y:[2009,2011]}],["vol_d4belt",{m:/D4/,y:[2014,2017]}],["vol_turbo"]],
 "volvo-xc70":[["vol_awd"],["vol_tf80"],["vol_d5",{m:/D5|D4/,y:[2008,2013]}],["vol_pcv",{m:/D5/}],["vol_dpf",{f:"D"}],["vol_dmf",{f:"D"}],["vol_t6chain",{m:/T6/,y:[2008,2011]}],["vol_d4belt",{m:/D4/,y:[2014,2016]}],["vol_turbo"]],
 "volvo-v70":[["vol_d5",{m:/D4/,y:[2008,2013]}],["vol_d4belt",{m:/D4/,y:[2014,2016]}],["vol_dpf",{f:"D"}],["vol_tf80",{p:.05}],["vol_veaoil",{m:/T4/,y:[2014,2016]}],["vol_turbo"]],
 "volvo-v70-2":[["vol_belt5",{m:/2\.4|2\.5T/}],["vol_pcv",{m:/2\.4|2\.5T|D5/}],["vol_d5",{m:/D5/}],["vol_aw55",{p:.1}],["vol_awd",{awd:1}],["vol_abs"],["vol_rust"]],
 "volvo-v60-1":[["vol_d5",{m:/D4/,y:[2011,2013]}],["vol_d4belt",{m:/D4/,y:[2014,2017]}],["vol_dpf",{f:"D"}],["vol_veaoil",{m:/T4/,y:[2014,2018]}],["vol_erad",{f:"P"}]],
 "volvo-s60-2":[["vol_d5",{m:/D4/,y:[2011,2013]}],["vol_d4belt",{m:/D4/,y:[2014,2017]}],["vol_dpf",{f:"D"}],["vol_veaoil",{m:/T4|T6/,y:[2014,2018]}],["vol_t6chain",{m:/T6/,y:[2011,2013]}]],
 "volvo-s80":[["vol_d5",{m:/D5|D4/,y:[2007,2013]}],["vol_pcv",{m:/D5/}],["vol_d4belt",{m:/D4/,y:[2014,2016]}],["vol_dpf",{f:"D"}],["vol_tf80"],["vol_t6chain",{m:/T6/,y:[2007,2011]}],["vol_awd",{awd:1}],["vol_turbo"]],
 "volvo-v50":VS40,"volvo-s40":VS40,
 "volvo-c30":[["vol_d2",{m:/D2/}],["vol_belt5",{m:/T5/}],["vol_pcv",{m:/T5/}]],
 "volvo-v40":[["vol_d2belt",{m:/D2/,y:[2012,2015]}],["vol_dpf",{f:"D"}],["vol_veaoil",{m:/T3/,y:[2015,2019],c:5000}]],
 "volvo-xc90":[["vol_veaoil",{y:[2016,2018]}],["vol_sensus",{y:[2016,2019]}],["vol_air"],["vol_haldex",{awd:1,f:"BD"}],["vol_erad",{f:"P"}]],
 "volvo-xc60":[["vol_sensus",{y:[2018,2019]}],["vol_haldex",{awd:1,f:"BD"}],["vol_erad",{f:"P"}]],
 "volvo-v90":[["vol_gasket",{y:[2016,2018]}],["vol_sensus",{y:[2016,2019]}],["vol_air",{p:.08}],["vol_haldex",{awd:1,f:"BD"}],["vol_erad",{f:"P"}]],
 "volvo-v60":[["vol_erad",{f:"P"}]],"volvo-s60":[["vol_erad",{f:"P"}]],
 "saab-93":S93,"saab-93-sc":S93,"saab-95":S95,"saab-95-sc":S95,
 "vw-golf":VWB({m:/eTSI/,p:.06},[["dsgwet",{m:/GTI|Golf R/}],["vw_mib3",{y:[2020,2021]}]]),
 "vw-golf-7":VWB({m:/1\.4 TSI/,p:.06},[["dsgwet",{m:/GTI/}]]),
 "vw-polo":VWB({m:/DSG/}),"vw-t-roc":VWB({m:/1\.5 TSI 150 DSG/},[["dsgwet",{m:/2\.0 TSI/}]]),
 "vw-tiguan":VWB({m:/eTSI/,p:.08}),"vw-tiguan-2":VWB({m:/1\.5 TSI/,p:.08}),
 "vw-passat":VWB({m:/eTSI/,p:.06},[["dsgwet",{m:/TDI/}]]),"vw-passat-b8":VWB({m:/^x/},[["dsgwet",{m:/TDI/}]]),
 "skoda-octavia":VWB({m:/eTSI/},[["dsgwet",{m:/TDI|RS/}]]),"skoda-octavia-3":VWB({m:/1\.4 TSI/,p:.06},[["dsgwet",{m:/TDI/}]]),
 "skoda-superb":VWB({m:/eTSI/},[["dsgwet",{m:/TDI/}]]),"skoda-superb-3":VWB({m:/^x/},[["dsgwet",{m:/TDI/}]]),
 "skoda-kodiaq":VWB({m:/eTSI/,p:.06}),"skoda-karoq":VWB({m:/1\.5 TSI 150 DSG/},[["dsgwet",{m:/TDI/}]]),
 "skoda-kamiq":VWB({m:/DSG/}),"skoda-scala":VWB({m:/DSG/}),"skoda-fabia":[["dq200",{m:/DSG/}]],"seat-ibiza":[["dq200",{m:/DSG/}]],
 "cupra-formentor":VWB({m:/eTSI/},[["dsgwet",{m:/VZ/}]]),"cupra-leon-st":VWB({m:/eTSI/},[["dsgwet",{m:/2\.0 TSI/}]]),
 "audi-a3":VWB({m:/35 TFSI/,p:.06}),"audi-q3":VWB({m:/35 TFSI/,p:.06}),"audi-tt":[["vw_wp"],["vw_haldex"],["dsgwet"]],
 "audi-a4-avant":[["audi_st"],["vw_wp",{f:"B"}],["vw_tdi",{f:"D"}]],
 "audi-a6-avant":[["audi_st",{m:/TDI|TFSI e/}],["vw_tdi",{f:"D"}],["vw_air",{m:/RS/}]],
 "audi-q5":[["audi_st",{m:/TDI|TFSI e/}],["vw_tdi",{f:"D"}],["vw_wp",{m:/SQ5/}]],
 "audi-q8-etron":[["vw_air"]],"vw-touareg":[["vw_tdi",{f:"D"}],["vw_air",{p:.15}]],
 "bmw-3":[["bmw_oil",{f:"BDP"}],["bmw_dsl",{f:"D"}],["bmw_turbo",{f:"D"}],["bmw_wp",{m:/M340i/}],["bmw_xd",{awd:1,f:"BD"}]],
 "bmw-5-touring":[["bmw_oil"],["bmw_dsl",{f:"D"}],["bmw_turbo",{f:"D"}],["bmw_wp",{m:/540i/}],["bmw_xd",{awd:1,f:"BD"}],["bmw_air"]],
 "bmw-5":[["bmw_oil",{f:"DP"}],["bmw_dsl",{f:"D"}],["bmw_xd",{awd:1,f:"D"}]],
 "bmw-x3":[["bmw_oil",{f:"BDP"}],["bmw_dsl",{f:"D"}],["bmw_turbo",{f:"D"}],["bmw_bush"],["bmw_xd",{f:"BD"}],["bmw_wp",{m:/M50/}]],
 "bmw-x5":[["bmw_oil",{f:"BDP"}],["bmw_dsl",{f:"D"}],["bmw_bush"],["bmw_air"],["bmw_xd",{f:"BD"}],["bmw_v8",{m:/M60i/}]],
 "bmw-x1":[["bmw_oil",{f:"BP"}]],"bmw-1":[["bmw_oil",{f:"BD"}],["bmw_dsl",{f:"D"}]],"bmw-z4":[["bmw_oil"],["bmw_wp",{m:/M40i/}]],"bmw-m2":[["bmw_oil"],["bmw_wp"]],
 "mercedes-c":[["mb_9g"],["mb_adb",{f:"D"}],["mb_susp"],["mb_48v",{m:/C 200|AMG/}]],
 "mercedes-e-kombi":[["mb_9g"],["mb_adb",{f:"D"}],["mb_air",{p:.1}]],
 "mercedes-e-kombi-w213":[["mb_9g"],["mb_adb",{f:"D"}],["mb_air",{p:.12}],["mb_susp"],["mb_48v",{m:/AMG/}]],
 "mercedes-glc":[["mb_9g"],["mb_adb",{f:"D"}],["mb_air"]],
 "mercedes-gle":[["mb_9g"],["mb_adb",{f:"D"}],["mb_air",{p:.25}],["mb_48v",{m:/AMG/}]],
 "mercedes-a":[["mb_adb",{f:"D"}],["mb_dct",{f:"BD"}]],
 "toyota-rav4":TOYH.concat([["toy_cable",{awd:1}]]),"toyota-chr":TOYH,"toyota-yaris-cross":TOYH,"toyota-corolla-cross":TOYH,"toyota-corolla-ts":TOYH,
 "toyota-auris-ts":TOYH,"toyota-camry":TOYH,"toyota-yaris":TOYH,"toyota-corolla":TOYH,"toyota-prius":TOYH,"toyota-aygo-x":TOYH,"lexus-nx":TOYH,"lexus-rx":TOYH,
 "toyota-land-cruiser":[["toy_d4d"],["toy_rust"]],
 "jeep-wrangler":[["jeep_wob"],["jeep_el"],["jeep_4xe",{f:"P"}]],
 "nissan-qashqai":[["nis_cvt",{m:/automat/}],["nis_epb"]],"nissan-x-trail":[["nis_epb"]],"nissan-leaf":[["nis_obc"],["nis_brk"]],"nissan-leaf-1":[["nis_obc"],["nis_brk"]],
 "hyundai-tucson":[["hk_dct",{m:/T-GDI/,p:.08}],["hk_cal"]],"kia-sportage":[["hk_dct",{m:/T-GDI/,p:.08}]],
 "kia-ceed-sw":[["hk_dct",{m:/DCT/}],["hk_tgdi",{m:/1\.0 T-GDI/}]],"hyundai-i20":[["hk_dct",{m:/DCT/}],["hk_tgdi",{m:/T-GDi/}]],
 "hyundai-kona":[["hk_tgdi",{m:/T-GDI/}]],"hyundai-i10":[["hk_tgdi",{m:/T-GDi/}]],
 "hyundai-ioniq5":[["hk_iccu",{cov:15}]],"hyundai-ioniq6":[["hk_iccu",{cov:15}]],"kia-ev6":[["hk_iccu"]],"kia-ev9":[["hk_iccu"]],
 "ford-fiesta":FORD,"ford-puma":FORD,"ford-kuga":FORD,"ford-focus-kombi":FORD.concat([["ford_dsl",{f:"D"}]]),
 "peugeot-208":PSA,"peugeot-2008":PSA,"peugeot-308sw":PSA,"opel-corsa":PSA,
 "renault-captur":[["ren_edc",{m:/automat/}]],"renault-zoe":[["ren_dcdc"]],
 "dacia-duster":[["dac_rust"]],"dacia-bigster":[["dac_rust"]],"dacia-jogger":[["dac_rust"]],"dacia-sandero":[["dac_rust"]],
 "tesla-model-3":[["tes_arm"],["tes_cal"]],"tesla-model-y":[["tes_arm"],["tes_cal"],["tes_lamp"]],
 "lr-rr-sport":[["lr_air"],["lr_ing",{f:"D",c:40000,p:.06}],["lr_el"]],"lr-defender":[["lr_air",{p:.35}],["lr_ing",{f:"D",c:40000,p:.06}],["lr_el"]],
 "lr-evoque":[["lr_ing",{f:"D"}],["lr_el"]],
 "porsche-cayenne":[["por_air"],["por_oil"],["phev",{c:35000}]],"porsche-911":[["por_oil",{p:.2}]],
 "porsche-taycan":[["por_air",{p:.2}]],"porsche-macan":[["por_air",{p:.2}]],
 "mazda-cx60":[["mz_phev",{f:"P",y:[2022,2024]}]],"subaru-outback":[["sub_cvt"]],"mitsubishi-outlander-phev":[["phev",{p:.18}]],
 "vw-arteon":VWB({m:/TSI 150/},[["dsgwet",{m:/TDI|R TSI/}]]),
 "vw-golf-sc":VWB({m:/eTSI/,p:.06},[["vw_mib3",{y:[2021,2021]}]]),
 "vw-touran":VWB({m:/TSI/},[["dsgwet",{m:/TDI/}]]),
 "vw-t-cross":VWB({m:/DSG/}),
 "hyundai-i30-kombi":[["hk_dct",{m:/DCT/}],["hk_tgdi",{m:/T-GDi/}]],
 "kia-xceed":[["hk_dct",{m:/DCT/}],["hk_tgdi",{m:/T-GDi/}]],
 "audi-a5-sb":[["audi_st"],["vw_wp",{f:"B"}],["vw_tdi",{f:"D"}]],
 "audi-q2":VWB({m:/35 TFSI/,p:.06}),
 "mercedes-gla":[["mb_dct",{f:"BP"}]],
 "mercedes-glb":[["mb_dct",{f:"BD"}],["mb_adb",{f:"D"}]],
 "seat-leon-st":VWB({m:/eTSI/},[["dsgwet",{m:/TDI/}]]),
 "seat-ateca":VWB({m:/1\.5 TSI/},[["dsgwet",{m:/2\.0/}]]),
 "opel-astra-st":PSA,
 "peugeot-508sw":PSA,
 "renault-megane-etech":[["ren_dcdc"]],
 "ford-mondeo-kombi":[["ford_dsl",{f:"D"}]],
 "toyota-avensis-ts":[["toy_rust"],["toy_d4d",{f:"D"}]],
 "tesla-model-s":[["tes_arm"],["tes_cal"]]
};
function faultsFor(m,s){
  const list=(MF[m.id]||[]).slice(),has=id=>list.some(x=>x[0]===id);
  if(s.f==="E"){if(!has("ev_batt"))list.push(["ev_batt"]);if(!has("ev_mod"))list.push(["ev_mod"]);if(!has("ev_chg")&&!has("hk_iccu")&&!has("nis_obc")&&!has("ren_dcdc"))list.push(["ev_chg"])}
  if(s.f==="P"&&!has("phev"))list.push(["phev"]);
  const en=s.opts[0].n,out=[];
  for(const[id,cd]of list){
    const f=FL[id];if(!f)continue;
    const c=Object.assign({id},f,cd||{});
    if(c.m&&!c.m.test(en))continue;
    if(c.f&&!c.f.includes(s.f))continue;
    if(c.awd&&!s.awd)continue;
    if(c.y&&(s.year<c.y[0]||s.year>c.y[1]))continue;
    if((id==="ev_batt"||id==="ev_mod"||id==="ev_chg")&&s.f!=="E")continue;
    if(id==="phev"&&s.f!=="P")continue;
    if(c.u==="h"){
      const pack=Math.max(50000,Math.round((s.kwh*2500+10000)/1000)*1000);
      c.c=id==="ev_batt"?pack:Math.max(20000,Math.round(pack*.3/1000)*1000);
      c.cov=s.bw[0];c.covM=s.bw[1];
    }
    if(c.cov==null){c.cov=m.war;c.covM=WAR_MIL[m.b]||0}
    out.push(c);
  }
  return out;
}
function build(m,sel,year,keep){
  year=year||lastYear(m);
  const base=m.g[0].o[0];
  const s={p:m.p,trunk:m.trunk,awd:0,c:0,e:0,r:0,dep:null,res:[]};
  m.g.forEach((g,gi)=>{
    let oi=sel[gi]||0,o=g.o[oi]||g.o[0];
    /* versionen fanns inte det året, eller (om du inte valt motor själv) den finns nästan inte i annonserna för en begagnad årsmodell:
       den billigaste som finns, med valt drivmedel om det finns ett val */
    const rare=gi===0&&year<NOW&&!keep&&!S.userMotor.has(m.id)?(((MKT[m.id]||{}).rare||{})[year]||[]):[];
    if(!availIn(o,year)||rare.includes(o.n)){
      const av0=g.o.map((x,i)=>i).filter(i=>availIn(g.o[i],year)),av1=av0.filter(i=>!rare.includes(g.o[i].n)),av=av1.length?av1:av0;
      const same=gi?[]:av.filter(i=>S.fuels.size?S.fuels.has(g.o[i].f):S.userMotor.has(m.id)&&g.o[i].f===o.f);
      const pool=same.length?same:av;
      oi=pool.length?pool.reduce((a,i)=>(g.o[i].p||0)<(g.o[a].p||0)?i:a):0;o=g.o[oi];
    }
    s.res[gi]=oi;
    s.p+=o.p||0;
    for(const k in o){if(k==="n"||k==="d"||k==="p"||k==="add"||k==="y"||k==="to")continue;s[k]=o[k]}
    if(o.add)for(const k in o.add)s[k]=(s[k]||0)+o.add[k];
  });
  s.opts=m.g.map((g,gi)=>g.o[s.res[gi]]);
  const L=levelsOf(m,s.opts,year);s.lux=L.lux;s.sport=L.sport;s.comf=comfortOf(m,s.opts);s.design=DESIGN[m.id]||3;
  const mk=MKT[m.id]||{k:.95,dep:m.dep,mf:1};
  /* laddhybrid i en modell där grundversionen inte är laddhybrid: samma takt som modellen, men restvärdet ett steg lägre de två första åren
     (PHEV_GAP, se costs). Inköpspriset för en begagnad laddhybrid räknas som förut (depBuy), eftersom det redan bygger på motorns egna annonser */
  s.pg=s.dep==null&&s.f==="P"&&base.f!=="P";
  if(s.dep==null)s.dep=s.f==="E"&&base.f!=="E"?mk.dep+.02:mk.dep;
  s.depBuy=s.pg?mk.dep+.01:s.dep;
  s.k=mk.k;s.nk=mk.nk||1;
  s.ins=m.ins*Math.pow(s.p/m.p,.7);
  s.year=year;s.age=NOW-year;s.pNew=s.p;s.mf=mk.mf||1;s.a0=obsAge(mk);
  s.mil=s.age?(milByYear(m)[year]||Math.round(milAge(s.age)*(mk.mf||1)/100)*100):0;
  /* begagnat: årsmodellens annonspris (i första hand Blocket) i förhållande till nypriset för samma version, gånger valt utförandes nypris
     och justerat för miltalet; ju färre annonser, desto mer vägs värdeminskningskurvan in. Ny: vad nya bilar annonseras för i förhållande till listpriset */
  /* ny bil: aldrig över listpriset (annonser över listpriset har oftast extrautrustning); billiga begagnade avrundas till hundralapp */
  const up=usedPrice(mk,s,m),rd=up<100000?100:1000;
  s.p=s.age?Math.min(Math.round(s.pNew*(up>s.pNew*.97?1:.97)/rd)*rd,Math.round(up/rd)*rd):Math.round(s.pNew*Math.min(1,s.nk)/100)*100;
  s.b=m.b;s.war=m.war;s.warM=(s.f==="E"&&WAR_MIL_E[m.b])||WAR_MIL[m.b]||0;s.warLeft=s.warM&&s.mil>=s.warM?0:Math.max(0,m.war-s.age);
  s.svc=m.svc*(s.f==="E"&&base.f!=="E"?.65:s.f==="P"&&base.f!=="P"?1.12:1)+(s.awd&&!base.awd?300:0);
  s.ncap=m.ncap;s.rel=m.rel;
  s.tyreSet=TYRE_SET*Math.min(2.2,Math.max(.7,(TYRE_TYPE[m.t]||1)*Math.min(1.45,Math.max(.8,Math.pow(s.pNew/330000,.3)))*(s.acc&&s.acc<5?1.15:1)));
  s.tyre=s.tyreSet/(TYRE_LIFE*(s.f==="E"?.8:1));
  s.bigW=m.t==="SUV"||m.t==="Sportbil";
  battOf(m,s);
  [s.cr,s.er]=realCons(m,s,s.soh);s.cyc=NEDC.has(m.id)?"NEDC":"WLTP";
  s.faults=faultsFor(m,s);s.repB=repBase(m,s);
  s.adb=s.f==="D"&&year>=ADBLUE_FROM?ADBLUE_L:0;
  s.co2=s.f==="E"?0:s.f==="P"?30:s.f==="D"?s.c*26.5:s.c*23.2;
  s.co2T=taxCo2(m,s);
  [s.tax3,s.tax]=taxes(s);
  return s;
}
const names=s=>s.opts.map(optName).join(" · ");
function costs(s,y,mil,pr){
  const km=mil*10,mo=y*12,a=s.age,v0=val(s.pNew,s.dep,a,s.a0);
  /* restvärdet följer annonsprisernas kurva; en ny bil tappar även skillnaden mellan listpris och marknadspris */
  const kk=a?s.p/v0:Math.min(1,s.k||1);
  /* körsträckan medan du äger bilen: varje 1 000 mil mer eller mindre än vad modellen typiskt går under samma år ändrar restvärdet
     med cirka 2 procent (miltalet när du köper ingår redan i inköpspriset) */
  const milFn=n=>Math.min(1.25,Math.max(.6,Math.exp(-RESID_MIL*(n*mil-(milAge(a+n)-milAge(a))*(s.mf||1))/1000)));
  const pgF=n=>s.pg?Math.exp(PHEV_GAP(a+n)-PHEV_GAP(a)):1;
  const valAt=n=>n?Math.min(s.p,val(s.pNew,s.dep,a+n,s.a0)*kk*milFn(n)*pgF(n)):s.p;
  /* inbyte hos en bilhandlare (pr.T): du får en del av annonspriset när du säljer (SELL_F) */
  const resid=valAt(y)*Math.min(1,Math.max(.5,(pr&&pr.T)||1)),dep=s.p-resid;
  /* miltalet när du säljer, jämfört med vad modellen typiskt har gått vid samma ålder (visas i bilvyn) */
  const milEnd=s.mil+y*mil,milTyp=Math.round((s.mil+(milAge(a+y)-milAge(a))*(s.mf||1))/100)*100;
  /* ränta på pengarna (valfri, pr.R procent): räntan på bilens värde, varje år snittet av värdet i början och slutet av året.
     Med billån är det ungefär räntan om lånet följer bilens värde, med kontanter vad pengarna annars hade gett */
  const rr=Math.max(0,(pr&&pr.R)||0)/100;let cap=0;
  if(rr)for(let i=0;i<y;i++)cap+=rr*(valAt(i)+valAt(i+1))/2;
  /* verklig förbrukning; för el- och laddhybrider ökar den år för år när batteriet åldras */
  const pf=fuelPrice(pr,s.f),eP=elPrice(pr,s.f),bat=s.f==="E"||s.f==="P";
  let fuel=0,adb=0,ins=0,mnt=0,gen=0,tax=0,tyr=0,insp=0;const rk=s.faults.map(()=>0);
  /* fler servicetillfällen per år när du kör längre än märkets serviceintervall */
  const sf=svcMilF(s,mil);
  /* försäkringens körsträckeklass (INS_MIL) */
  const imf=insMilF(mil);
  /* övriga reparationer efter körsträckan (repMilF) */
  const rmf=repMilF(mil);
  for(let i=0;i<y;i++){
    const ag=a+i,m0=s.mil+i*mil,m1=m0+mil;
    const hb=bat?sohAt(s.bq,ag+.5,m0+mil/2):1,[cr,er]=bat?realCons(null,s,hb):[s.cr,s.er];
    fuel+=km/100*(cr*pf+er*eP);
    /* AdBlue för nyare dieselbilar (ADBLUE_L), räknas in i drivmedel */
    adb+=(s.adb||0)*mil/100*ADBLUE_P;
    const iF=insF(s,ag,valAt(i)),cv=(pr&&pr.I)||0;
    ins+=s.ins*imf*((pr&&pr.A)||1)*((pr&&pr.L)||1)*(cv?Math.min(iF,cv):iF);
    mnt+=s.svc*sf*Math.pow(1.03,Math.min(ag,15));
    /* däcken slits med körsträckan, men två uppsättningar byts ändå minst vart 10:e år */
    tyr+=Math.max(mil*s.tyre,2*s.tyreSet/10);
    /* hjulskifte två gånger om året på verkstad eller däckhotell (pr.W kr/år, WHEEL_F); däckhotellet tar mer för stora hjul */
    if(pr&&pr.W)tyr+=pr.W*(pr.W>=WHEEL_F.hotel&&s.bigW?WHEEL_BIG:1);
    /* besiktningen under året: bilen fyller 3 år (ålder 2→3), 5 år (4→5), sedan var 14:e månad */
    insp+=ag===2||ag===4?INSP:ag>=5?INSP*12/14:0;
    /* övriga reparationer när garantin inte gäller: efter garantins år, eller när bilen passerat garantins miltak */
    gen+=(1-warShare(s,ag,m0,m1))*s.repB*Math.min(1.6,defRate(ag)/25.4)*rmf;
    s.faults.forEach((f,j)=>{
      /* batterifel: risk per år som följer ålder och kapacitet, inte under batterigarantin (år och mil) */
      if(f.u==="h"){if(ag<f.cov&&m1<=f.covM)return;rk[j]=1-(1-rk[j])*(1-f.h(ag+.5,hb,s.bq));return}
      if(ag<f.cov&&(!f.covM||m1<=f.covM))return;
      /* jämn risk inom perioden, halva takten efter den (felet kan komma senare) */
      const w=f.w,lo=f.u==="a"?ag:m0,hi=f.u==="a"?ag+1:m1;
      const h=Math.max(0,Math.min(hi,w[1])-Math.max(lo,w[0]))+.5*Math.max(0,hi-Math.max(lo,w[1]));
      if(h>0)rk[j]+=f.p*h/(w[1]-w[0]);
    });
    tax+=ag<3?s.tax3:s.tax;
  }
  const risk=rk.map((r,j)=>Math.min(s.faults[j].p,r));
  const flt=risk.reduce((t,r,j)=>t+r*s.faults[j].c,0),repc=gen+flt,svc=mnt+repc+tyr+insp;
  fuel+=adb;const run=fuel+ins+tax+svc+cap,total=dep+run;
  return{sf,dep,fuel,adb,ins,tax,svc,cap,mnt,gen,flt,rep:repc,tyre:tyr,insp,risk,run,total,resid,milEnd,milTyp,milF:milFn(y),mo,month:total/mo,depM:dep/mo,runM:run/mo};
}
function inputs(){
  const ty=document.querySelector('input[name=type]:checked');
  const cd=document.querySelector('input[name=cond]:checked');
  const d=num($("mil").value);
  return{years:+$("years").value,maxP:num($("maxPrice").value),maxM:num($("maxMonth").value),mil:LANG==="en"?d/10:d,
    pr:{B:num($("pB").value),D:num($("pD").value),E:num($("pE").value),R:Math.max(0,Math.min(20,num($("rate").value))),U:$("pub").value.trim()===""?PUB_SHARE:Math.max(0,Math.min(100,num($("pub").value))),A:AGE_F[AGE]||1,L:LOC_F[LOC]||1,I:COV_F[COV]||0,T:SELL_F[SELL]||1,W:WHEEL_F[WHEEL]||0,
      tB:OWN.pB?0:taxBack(PRICES.updated,"B"),tD:OWN.pD?0:taxBack(PRICES.updated,"D")},type:ty?ty.value:"Alla",
    cond:cd?cd.value:"alla",minYear:+$("minYear").value||OLDEST,minGrade:$("minGrade").value||"E",lux:+$("lux").value||1,sport:+$("sport").value||1,
    minRange:S.fuels.has("E")?num($("minRange").value)||0:0,awd:$("awdOnly").checked};
}
const SORTS={value:(a,b)=>b.g.score-a.g.score||a.k.month-b.k.month,month:(a,b)=>a.k.month-b.k.month,price:(a,b)=>a.s.p-b.s.p||a.k.month-b.k.month};

function evaluate(I0){
  const I=I0||inputs(),rows=[];
  const fuelTxt=[...S.fuels].map(f=>fuelL(f).toLowerCase()).join(t("or"));
  const pickBy={value:(a,b)=>b.g.score-a.g.score||a.k.month-b.k.month,month:(a,b)=>a.k.month-b.k.month,price:(a,b)=>a.s.p-b.s.p};
  const lvlOn=I.lux>1||I.sport>1,vOn=lvlOn||I.minRange>0||I.awd;
  for(const m of MODELS){
    const sel=effSel(m),anyFuel=!S.fuels.size||m.g[0].o.some(o=>S.fuels.has(o.f));
    const allowed=yearsFor(m,I),fixed=S.year[m.id];
    /* modell som bara finns i äldre årsmodeller än valt: visas utanför ramarna i stället för att döljas */
    const tooOld=!fixed&&!allowed.length&&I.cond!=="ny"&&lastYear(m)<I.minYear;
    const cust=!!(S.sel[m.id]||S.userMotor.has(m.id)),auto=vOn&&!cust;
    let luxAny=false,spAny=false,rgAny=false,awdAny=false;
    /* årsmodeller med för få annonser väljs inte automatiskt; har modellen bara sådana döljs den (den går att söka fram) */
    const sure=allowed.filter(y=>!thinYear(m,y)),thinOnly=!fixed&&allowed.length>0&&!sure.length;
    let cands=(fixed?[fixed]:sure.length?sure:allowed.length?allowed:[allYears(m)[0]]).map(y=>{
      let sl=sel,lv=true;const why=[];
      if(auto){
        const pv=pickVariant(m,I,y);
        if(pv.luxAny)luxAny=true;
        if(pv.spAny)spAny=true;
        if(pv.rgAny)rgAny=true;
        if(pv.awdAny)awdAny=true;
        if(pv.sel)sl=pv.sel;
        else{lv=false;why.push(I.awd&&!pv.awdAny?t("wAwd"):I.minRange&&!pv.rgAny?t("wRange",kmTxt(I.minRange)):I.lux>1&&!pv.luxAny?t("wLux"):I.sport>1&&!pv.spAny?t("wSport"):t("wBoth"))}
      }
      /* en version som valts för att uppfylla dina krav (lyx, sportighet, räckvidd, fyrhjulsdrift) byts inte mot en vanligare */
      const s=build(m,sl,y,auto&&lv),k=costs(s,I.years,I.mil,I.pr);
      if(lvlOn&&cust){if(lvlN(s.lux)<I.lux)why.push(t("wLux"));if(lvlN(s.sport)<I.sport)why.push(t("wSport"))}
      if(cust&&I.minRange&&s.f==="E"&&(s.r||0)<I.minRange)why.push(t("wRange",kmTxt(I.minRange)));
      if(cust&&I.awd&&!s.awd)why.push(t("wAwd"));
      if(anyFuel&&S.fuels.size&&!S.fuels.has(s.f))why.push(t("wFuel",fuelL(s.f).toLowerCase()));
      if(fixed&&!allowed.includes(fixed))why.push(I.cond==="ny"&&fixed!==NOW?t("wUsed"):I.cond==="beg"&&fixed===NOW?t("wNew"):t("wOlder",I.minYear));
      if(I.maxP&&s.p>I.maxP)why.push(t("wPrice",kr(s.p-I.maxP)));
      if(I.maxM&&k.month>I.maxM)why.push(t("wBudget",kr(k.month-I.maxM)));
      const g=gradeOf(s,k,I);
      if(I.minGrade!=="E"&&GRADES.indexOf(g.letter)>GRADES.indexOf(I.minGrade))why.push(t("wGrade",g.letter));
      return{s,k,g,why,lv};
    });
    const pass=cands.filter(c=>c.lv);
    const lvlHide=auto&&!pass.length&&!fixed;
    if(pass.length)cands=pass;
    const fit=cands.filter(c=>!c.why.length);
    const best=fit.length?fit.sort(pickBy[S.sort])[0]:cands.sort((a,b)=>a.k.month-b.k.month)[0];
    const r={m,sel,s:best.s,k:best.k,g:best.g,why:best.why,hide:null,anyFuel,avail:!!(fixed||allowed.length),lvlHide,tooOld,thin:thinYear(m,best.s.year)};
    if(I.type!=="Alla"&&m.t!==I.type)r.hide=t("hType",typeL(m.t).toLowerCase());
    else if(!anyFuel)r.hide=t("hFuel",fuelTxt);
    else if(!fixed&&!allowed.length)r.hide=tooOld?t("hOld",lastYear(m)):I.cond==="beg"?t("hNoUsed"):t("hNoNew");
    else if(I.awd&&!m.g[0].o.some(o=>o.awd)&&!m.g.some(g=>g.o.some(o=>o.awd)))r.hide=t("hAwd");
    else if(lvlHide)r.hide=I.awd&&!awdAny?t("wAwd"):I.minRange&&!rgAny?t("wRange",kmTxt(I.minRange)):I.lux>1&&!luxAny?t("wLux"):I.sport>1&&!spAny?t("wSport"):t("wBoth");
    else if(thinOnly)r.hide=t("hThin");
    rows.push(r);
  }
  const ok=rows.filter(r=>!r.hide&&!r.why.length);
  const out=rows.filter(r=>!r.hide&&r.why.length);
  rows.forEach(r=>{r.pos=null});
  ok.sort(SORTS[S.sort]);ok.forEach((r,i)=>r.pos=i+1);
  out.sort((a,b)=>a.k.month-b.k.month);
  const counts={};TYPES.forEach(x=>counts[x]=0);
  rows.forEach(r=>{if(r.anyFuel&&r.avail&&!r.lvlHide&&!r.why.length){counts[r.m.t]++;counts.Alla++}});
  return{I,rows,ok,out,counts,byId:Object.fromEntries(rows.map(r=>[r.m.id,r]))};
}

/* ---------- Bilillustrationer ----------
   Ritade sidobilder med samma vinkel och bakgrund. Varje modell får egna proportioner (karosstyp, storlek, höjd,
   markfrigång, hjul) och detaljer (takräcke, mörkt tak, plastkanter, fälgar). Inga märkesdetaljer eller logotyper. */
const CS={
 sedan:{H:58,hb:35,hn:27,gc:10,wb:.6,fo:.19,top:[[.006,36,3],[.215,37.5,7],[.395,58,12],[.585,58,8],[.745,33,4],[.988,29,6]],g:[.255,.39,.58,.728],p:"B"},
 fastback:{H:57,hb:35,hn:26,gc:10,wb:.61,fo:.19,top:[[.006,38,3],[.03,39.5,3],[.42,57,16],[.58,57,8],[.735,32,4],[.988,28,6]],g:[.205,.4,.575,.72],p:"B"},
 wagon:{H:59,hb:35,hn:27,gc:10,wb:.6,fo:.19,top:[[.008,55,4],[.055,59,7],[.6,59,8],[.75,33,4],[.988,29,6]],g:[.045,.07,.595,.735],p:"BC",rails:1},
 hatch:{H:61,hb:36,hn:28,gc:10,wb:.62,fo:.17,top:[[.008,44,4],[.1,59.5,8],[.16,61,6],[.575,61,8],[.735,34,4],[.988,30,6]],g:[.105,.155,.57,.72],p:"B"},
 hatch3:{H:59,hb:36,hn:28,gc:10,wb:.63,fo:.16,top:[[.008,44,4],[.1,57.5,8],[.16,59,6],[.56,59,8],[.73,34,4],[.988,30,6]],g:[.11,.16,.555,.715],p:"Q"},
 city:{H:63,hb:37,hn:29,gc:10,wb:.64,fo:.15,top:[[.01,46,5],[.09,61,8],[.14,63,6],[.54,63,9],[.72,34,4],[.985,31,7]],g:[.095,.135,.535,.705],p:"B"},
 cross:{H:67,hb:41,hn:33,gc:13,wb:.61,fo:.18,top:[[.01,58,4],[.075,66,8],[.12,67,6],[.6,67,9],[.76,39,4],[.988,35,7]],g:[.07,.115,.595,.745],p:"BC",rails:1,clad:1},
 suv:{H:72,hb:45,hn:36,gc:15,wb:.6,fo:.18,top:[[.01,66,4],[.06,72,7],[.62,72,9],[.77,43,4],[.988,39,7]],g:[.05,.075,.615,.755],p:"BC",rails:1,clad:1},
 suvcoupe:{H:66,hb:41,hn:33,gc:13,wb:.61,fo:.18,top:[[.008,47,4],[.03,48.5,3],[.33,66,16],[.6,66,9],[.76,39,4],[.988,35,7]],g:[.17,.33,.59,.745],p:"B",clad:1},
 box:{H:74,hb:46,hn:40,gc:16,wb:.58,fo:.17,top:[[.004,72,2],[.015,74,3],[.7,74,4],[.755,46,2],[.99,44,4]],g:[.03,.035,.695,.745],p:"BC",rails:1,clad:1},
 mpv:{H:78,hb:44,hn:36,gc:12,wb:.66,fo:.1,top:[[.006,72,4],[.03,78,7],[.82,78,10],[.93,44,5],[.995,40,8]],g:[.03,.045,.81,.915],p:"BC"},
 coupe:{H:53,hb:31,hn:23,gc:8,wb:.57,fo:.19,top:[[.006,31,3],[.04,33,4],[.36,53,16],[.5,53,8],[.645,29,4],[.988,24,6]],g:[.29,.37,.495,.63],p:"Q",rs:-2},
 roadster:{H:49,hb:31,hn:23,gc:8,wb:.58,fo:.18,top:[[.006,32,3],[.06,33,3],[.38,49,12],[.52,49,8],[.64,29,4],[.988,24,6]],g:[.33,.4,.515,.63],p:"",soft:1,rs:-2}
};
const CSZ={A:[162,14.5],B:[174,15.5],C:[186,16.5],D:[196,17.5],E:[206,18.5],F:[214,19.5]};
const CM={"byd-sealion7":"suvcoupe D norails","ford-explorer":"cross D","vw-id5":"suvcoupe D norails","volvo-s90":"sedan E lux","mercedes-cla":"fastback C lux","peugeot-5008":"suv D","mercedes-s":"sedan E lux","bmw-7":"sedan E lux","porsche-panamera":"fastback E sp","lr-range-rover":"suv E lux tt noclad norails","audi-q7":"suv E lux noclad","tesla-model-x":"suv E noclad norails","mercedes-g":"box E","audi-etron-gt":"fastback E sp h-4","nissan-leaf-1":"hatch C h+3","dacia-duster":"cross C clad","kia-sportage":"cross D","hyundai-tucson":"cross D","toyota-rav4":"suv D","toyota-chr":"suvcoupe C tt","volvo-xc40":"cross C tt","volvo-ex40":"cross C tt","volvo-ex30":"cross B tt","volvo-xc60":"suv D lux noclad","volvo-xc90":"suv E lux noclad","tesla-model-y":"suvcoupe D norails h-2","vw-id4":"cross D","skoda-kodiaq":"suv D","skoda-enyaq":"cross D","skoda-elroq":"cross C","kia-ev3":"cross C","nissan-qashqai":"cross C","bmw-x1":"cross C lux","hyundai-kona":"cross B","byd-atto3":"cross C","audi-q4":"cross D","hyundai-ioniq5":"cross D norails h-3","kia-ev6":"suvcoupe D h-5 g-2","vw-tiguan":"cross D","vw-t-roc":"cross C tt","toyota-yaris-cross":"cross B tt","toyota-corolla-cross":"cross C","toyota-bz4x":"cross D","ford-kuga":"cross D","ford-puma":"cross B","ford-mach-e":"suvcoupe D","mercedes-glc":"suv D lux noclad","mercedes-eqa":"cross C lux","audi-q3":"cross C","mazda-cx30":"cross C","mazda-cx5":"suv D","skoda-karoq":"cross C","skoda-kamiq":"cross B","renault-captur":"cross B tt","peugeot-2008":"cross B","peugeot-3008":"suvcoupe D","dacia-bigster":"cross D clad","lynk-01":"cross C","volvo-ex90":"suv E lux noclad","polestar-4":"suvcoupe D norails","kia-ev9":"suv F","byd-seal-u":"suv D","audi-q5":"suv D lux noclad","audi-q8-etron":"suv E lux noclad","bmw-x3":"suv D lux noclad","bmw-x5":"suv E lux noclad","bmw-ix":"suv E lux noclad norails","mercedes-gle":"suv E lux noclad","lexus-nx":"cross D lux","lexus-rx":"suv E lux noclad","polestar-3":"suv E noclad norails h-3","porsche-macan":"suvcoupe D sp norails noclad","porsche-cayenne":"suv E sp noclad","lr-rr-sport":"suv E lux tt noclad norails h-2","lr-evoque":"cross C tt norails h-3","lr-defender":"box E tt","vw-touareg":"suv E lux noclad","toyota-land-cruiser":"box E","jeep-wrangler":"box E","kia-sorento":"suv E","hyundai-santa-fe":"box E","mazda-cx60":"suv D lux noclad","nissan-x-trail":"suv D","cupra-formentor":"suvcoupe C sp norails h-3 g-2","mitsubishi-outlander-phev":"suv D","vw-tiguan-2":"cross D","volvo-xc90-1":"suv E","volvo-xc60-1":"suv D noclad","skoda-octavia":"wagon C","toyota-corolla-ts":"wagon C","kia-ceed-sw":"wagon C","mg5":"wagon C norails","peugeot-308sw":"wagon C norails","cupra-leon-st":"wagon C sp norails","skoda-superb":"wagon D","vw-passat":"wagon D","volvo-v60":"wagon D lux","vw-id7-tourer":"wagon D norails","ford-focus-kombi":"wagon C","subaru-outback":"wagon D clad g+4 h+3","mercedes-e-kombi":"wagon E lux norails","dacia-jogger":"wagon C clad h+6 g+2","volvo-v90":"wagon E lux","audi-a4-avant":"wagon D lux","audi-a6-avant":"wagon E lux","vw-passat-b8":"wagon D","skoda-octavia-3":"wagon C","toyota-auris-ts":"wagon C norails","volvo-v70":"wagon E","vw-id-buzz":"mpv E tt","skoda-superb-3":"wagon D","bmw-5-touring":"wagon E lux","mercedes-e-kombi-w213":"wagon E lux norails","volvo-v70-2":"wagon D","volvo-xc70":"wagon E clad g+4 h+3","volvo-v60-1":"wagon D norails","volvo-v50":"wagon C norails","saab-93-sc":"wagon D","saab-95-sc":"wagon D","tesla-model-3":"fastback D","polestar-2":"fastback D h+4 g+2","byd-seal":"fastback D","toyota-camry":"sedan D","hyundai-ioniq6":"fastback D h-1","bmw-3":"sedan D lux","bmw-i4":"fastback D lux","vw-id7":"fastback E","mercedes-c":"sedan D lux","bmw-5":"sedan E lux","volvo-s60":"sedan D lux","porsche-taycan":"fastback E sp h-5 g-2","volvo-s60-2":"sedan D","volvo-s80":"sedan E","volvo-s40":"sedan C","saab-93":"sedan D","saab-95":"sedan E","dacia-sandero":"hatch B","toyota-aygo-x":"city A tt clad","renault-clio":"hatch B","peugeot-208":"hatch B","toyota-yaris":"hatch B","vw-polo":"hatch B","mini-cooper":"hatch3 A tt","vw-golf":"hatch C","renault-5":"hatch B","mg4":"hatch C h-2","cupra-born":"hatch C","vw-id3":"hatch C h+2","kia-niro":"cross C norails","ford-fiesta":"hatch B","hyundai-ioniq":"fastback C","bmw-i3":"city B h+5","toyota-corolla":"hatch C","toyota-prius":"fastback C h-3","hyundai-i10":"city A","kia-picanto":"city A","hyundai-i20":"hatch B","skoda-fabia":"hatch B","skoda-scala":"hatch C","opel-corsa":"hatch B","fiat-500e":"city A","mercedes-a":"hatch C lux","audi-a3":"hatch C lux","bmw-1":"hatch C lux","seat-ibiza":"hatch B","suzuki-swift":"hatch A","honda-jazz":"city B h+3","byd-dolphin":"hatch C","dacia-spring":"city A clad","nissan-leaf":"hatch C","renault-zoe":"hatch B","vw-e-golf":"hatch C","volvo-v40":"hatch C","vw-golf-7":"hatch C","mazda-3":"hatch C h-2","volvo-c30":"hatch3 C","porsche-911":"coupe C sp","mazda-mx5":"roadster A sp","bmw-z4":"roadster B sp","ford-mustang":"coupe E sp","bmw-m2":"coupe B sp h+3","audi-tt":"coupe B sp","vw-arteon":"fastback D","vw-golf-sc":"wagon C","vw-touran":"mpv C","vw-t-cross":"cross B tt","vw-up":"city A","hyundai-i30-kombi":"wagon C","kia-xceed":"cross C","audi-a5-sb":"fastback D lux","audi-q2":"cross B","mercedes-gla":"cross C lux","mercedes-glb":"suv C lux","seat-leon-st":"wagon C norails","seat-ateca":"cross C","opel-astra-st":"wagon C norails","peugeot-508sw":"wagon D norails","renault-megane-etech":"hatch C","mazda-6-kombi":"wagon D","nissan-juke":"cross B","ford-mondeo-kombi":"wagon D","toyota-avensis-ts":"wagon D norails","tesla-model-s":"fastback E","suzuki-vitara":"cross B"};
const SHAPES={};
const P2=v=>Math.round(v*10)/10;
/* rundad polylinje genom punkter [x,y,radie] */
function roundPath(pts,close){
  let d=`M${P2(pts[0][0])},${P2(pts[0][1])}`;
  for(let i=1;i<pts.length;i++){
    const p=pts[i],q=pts[i-1],n=pts[i+1]||(close?pts[0]:null),rd=p[2]||0;
    if(!n||!rd){d+=` L${P2(p[0])},${P2(p[1])}`;continue}
    const l1=Math.hypot(p[0]-q[0],p[1]-q[1]),l2=Math.hypot(n[0]-p[0],n[1]-p[1]),k1=Math.min(rd,l1/2)/l1,k2=Math.min(rd,l2/2)/l2;
    d+=` L${P2(p[0]+(q[0]-p[0])*k1)},${P2(p[1]+(q[1]-p[1])*k1)} Q${P2(p[0])},${P2(p[1])} ${P2(p[0]+(n[0]-p[0])*k2)},${P2(p[1]+(n[1]-p[1])*k2)}`;
  }
  return d+(close?" Z":"");
}
function shapeFor(m){
  if(SHAPES[m.id])return SHAPES[m.id];
  const sp=(CM[m.id]||({SUV:"cross C",Kombi:"wagon C",Sedan:"sedan D",Halvkombi:"hatch C",Sportbil:"coupe C sp"})[m.t]).split(" ");
  const st=CS[sp[0]],sz=sp[1]||"C",fl=new Set(sp.slice(2));
  let dh=0,dg=0;fl.forEach(f=>{const x=/^([hg])([+-]\d+)$/.exec(f);if(x){if(x[1]==="h")dh+=+x[2];else dg+=+x[2]}});
  const suvish=/suv|cross|box|mpv/.test(sp[0]);
  if(suvish&&(sz==="E"||sz==="F"))dh+=3;
  const old=!!(m.to&&m.to<=2013),ev=m.g[0].o[0].f==="E";
  const sport=fl.has("sp")||m.t==="Sportbil",lux=fl.has("lux");
  const [L,r0]=CSZ[sz],G=94,x0=120-L/2,x1=120+L/2;
  const r=r0+(suvish?1.5:0)-(old?1:0)+(sport?.5:0)+(st.rs||0);
  const k=(st.H+dh)/st.H,hy=h=>G-h*k,X=u=>x0+u*L;
  const gc=st.gc+dg,yb=G-gc,yw=G-r,ar=r+2.5;
  const dy=yb-yw,dx=Math.sqrt(Math.max(1,ar*ar-dy*dy)),big=dy>0?1:0;
  const xr=x0+L*(1-st.wb-st.fo),xf=xr+L*st.wb;
  const top=st.top.map(([u,h,rd])=>[X(u),hy(h),rd]);
  const outline=[[x0+3,yb-1],[x0+.5,yb-5,3],...top,[x1,hy(st.hn),5],[x1-.5,yb-5,3],[x1-3,yb-1]];
  const arch=x=>` L${P2(x+dx)},${P2(yb)} A${P2(ar)},${P2(ar)} 0 ${big} 0 ${P2(x-dx)},${P2(yb)}`;
  const body=roundPath(outline,false)+arch(xf)+arch(xr)+" Z";
  /* takets höjd längs bilen (linjär mellan profilpunkterna) */
  const ytop=x=>{for(let i=1;i<top.length;i++){const a=top[i-1],b=top[i];if(x<=b[0])return a[1]+(b[1]-a[1])*(x-a[0])/Math.max(.01,b[0]-a[0])}return top[top.length-1][1]};
  const yBelt=hy(st.hb),[g0,g1,g2,g3]=st.g.map(X),gin=3;
  const gpts=[[g0,yBelt,2],[g1,ytop(g1)+gin,4]];
  top.forEach(p=>{if(p[0]>g1+2&&p[0]<g2-2)gpts.push([p[0],p[1]+gin,6])});
  gpts.push([g2,ytop(g2)+gin,4],[g3,yBelt,2]);
  const glass=st.soft?"":roundPath(gpts,true);
  const pillars=[];let xB=null,xC=null,xQ=null;
  if(st.p.includes("B")){xB=g0+(g3-g0)*(sp[0]==="hatch"||sp[0]==="city"?.5:.53);pillars.push([xB,4.5])}
  if(st.p.includes("C")){xC=g0+(xB-g0)*.36;pillars.push([xC,5])}
  if(st.p.includes("Q")){xQ=g0+(g3-g0)*.3;pillars.push([xQ,3])}
  const pil=pillars.map(([x,w])=>[P2(x-w/2),P2(ytop(x)+gin-.5),w,P2(yBelt-ytop(x)-gin+.5)]);
  /* dörrar och handtag */
  const doors=[],handles=[],yS=yb-2.5;
  const xFD=Math.min(g3+1,xf-dx-2);doors.push([xFD,yBelt-1,xFD,yS]);
  if(xB!=null){doors.push([xB,yBelt,xB,yS]);handles.push([xB+(xFD-xB)*.35,yBelt+3.5]);
    const xRD=xC!=null?xC+2:Math.max(g0+3,xr+dx+1);doors.push([xRD,yBelt,xRD,xC!=null?yS:Math.min(yS,yw-ar+2)]);handles.push([xRD+(xB-xRD)*.25,yBelt+3.5])}
  else if(xQ!=null){doors.push([xQ+1.5,yBelt,xQ+1.5,yS]);handles.push([xQ+(xFD-xQ)*.2,yBelt+3.5])}
  const mirror=`M${P2(g3-7)},${P2(yBelt-1)} L${P2(g3+3)},${P2(yBelt-4.5)} L${P2(g3+5)},${P2(yBelt+.5)} L${P2(g3-5)},${P2(yBelt+2)} Z`;
  const ln=hy(st.hn),lh=old?4.5:3;
  const lamp=`M${P2(x1-14)},${P2(ln+1)} L${P2(x1-1)},${P2(ln+2.5)} L${P2(x1-1.5)},${P2(ln+2.5+lh)} L${P2(x1-15)},${P2(ln+1+lh*.7)} Z`;
  const tp=top[0],low=/sedan|coupe|roadster|fastback|suvcoupe/.test(sp[0]),tl=low?tp[1]+2:yBelt-2.5;
  const tail=`M${P2(x0+.3)},${P2(tl)} L${P2(x0+(old?7:10))},${P2(tl-.5)} L${P2(x0+(old?7:9.5))},${P2(tl+(old?6:3.5))} L${P2(x0+.4)},${P2(tl+(old?6.5:4))} Z`;
  const belt=`M${P2(x0+4)},${P2(yBelt+2.5)} C${P2(x0+L*.35)},${P2(yBelt+1)} ${P2(x0+L*.7)},${P2(yBelt+1)} ${P2(x1-5)},${P2(yBelt+3)}`;
  const roofY=hy(st.H),rails=((st.rails&&!fl.has("norails"))||fl.has("rails"))?`M${P2(Math.max(X(.08),g1+2))},${P2(roofY-1.6)} L${P2(g2-4)},${P2(roofY-1.6)}`:"";
  const clad=((st.clad&&!fl.has("noclad"))||fl.has("clad"))?[xf,xr].map(x=>`M${P2(x+dx+1.5)},${P2(yb)} A${P2(ar+1)},${P2(ar+1)} 0 ${big} 0 ${P2(x-dx-1.5)},${P2(yb)}`).concat([`M${P2(xr+dx+2)},${P2(yb-1.5)} L${P2(xf-dx-2)},${P2(yb-1.5)}`]):null;
  /* mörkt tak eller sufflett */
  let roof="";
  if(st.soft)roof=roundPath([[X(.3),yBelt,2],[X(.36),roofY+1,8],[X(.55),roofY,6],[X(.62),yBelt-1,2]],true);
  else if(fl.has("tt"))roof=`M${P2(g1-1)},${P2(ytop(g1)+.6)} L${P2(g2+1)},${P2(ytop(g2)+.6)}`;
  const spoiler=sport&&/hatch|sedan|fastback|coupe/.test(sp[0])?`M${P2(tp[0]+1)},${P2(tp[1]-.5)} L${P2(tp[0]+12)},${P2(tp[1]-1.8)} L${P2(tp[0]+12)},${P2(tp[1]+1)} L${P2(tp[0]+1)},${P2(tp[1]+1.6)} Z`:"";
  const exhaust=sport&&!ev?[x0+5,yb-3.2]:null;
  const chrome=lux&&glass?`M${P2(g0+3)},${P2(yBelt+.6)} L${P2(g3-3)},${P2(yBelt+.6)}`:"";
  const rim=ev?"aero":sport?"sport":lux?"multi":"std";
  const o={body,glass,pil,doors,handles,mirror,lamp,tail,belt,rails,clad,roof,soft:!!st.soft,spoiler,exhaust,chrome,rim,
    w:[[P2(xr),P2(yw)],[P2(xf),P2(yw)]],wr:r,ar,dx,yb,big,ground:G,len:L};
  SHAPES[m.id]=o;return o;
}
function wheel(x,y,r,style){
  const ri=r*(style==="multi"||style==="sport"?.7:.64);
  let sp="";
  if(style==="aero"){
    for(let i=0;i<5;i++){const a=(i*72-90)*Math.PI/180;sp+=`<line x1="${P2(x+Math.cos(a)*ri*.45)}" y1="${P2(y+Math.sin(a)*ri*.45)}" x2="${P2(x+Math.cos(a)*ri*.85)}" y2="${P2(y+Math.sin(a)*ri*.85)}"/>`}
    return `<circle class="tyre" cx="${x}" cy="${y}" r="${P2(r)}"/><circle class="rim aero" cx="${x}" cy="${y}" r="${P2(ri)}"/><g class="spk thin">${sp}</g><circle class="tyre" cx="${x}" cy="${y}" r="${P2(r*.14)}"/>`;
  }
  const n=style==="multi"?10:style==="sport"?10:5,w=style==="std"?"":" thin";
  for(let i=0;i<n;i++){const a=(i*360/n-90)*Math.PI/180;sp+=`<line x1="${P2(x+Math.cos(a)*ri*.28)}" y1="${P2(y+Math.sin(a)*ri*.28)}" x2="${P2(x+Math.cos(a)*ri*.94)}" y2="${P2(y+Math.sin(a)*ri*.94)}"/>`}
  return `<circle class="tyre" cx="${x}" cy="${y}" r="${P2(r)}"/><circle class="rim${style==="sport"?" dk":""}" cx="${x}" cy="${y}" r="${P2(ri)}"/><g class="spk${w}">${sp}</g><circle class="tyre" cx="${x}" cy="${y}" r="${P2(r*.15)}"/>`;
}
function carSvg(m,decorative){
  const h=shapeFor(m),c=m.col,cx=(h.w[0][0]+h.w[1][0])/2;
  const a11y=decorative?'aria-hidden="true" focusable="false"':`role="img" aria-label="${esc(t("illus",fullName(m)))}"`;
  const well=([x])=>`<path class="well" d="M${P2(x-h.dx)},${P2(h.yb)} A${P2(h.ar)},${P2(h.ar)} 0 ${h.big} 1 ${P2(x+h.dx)},${P2(h.yb)} Z"/>`;
  return `<svg viewBox="0 0 240 100" ${a11y}>
<ellipse class="gsh" cx="${P2(cx)}" cy="${h.ground}" rx="${P2(h.len/2+6)}" ry="4.5"/>
${h.w.map(well).join("")}
<path class="bd" d="${h.body}" fill="${c}"/><path d="${h.body}" fill="url(#bk-shade)"/>
${h.glass?`<path class="glass" d="${h.glass}"/>`:""}
${h.pil.map(([x,y,w,hh])=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff" opacity=".18"/>`).join("")}
${h.roof?(h.soft?`<path class="softtop" d="${h.roof}"/>`:`<path class="ttroof" d="${h.roof}"/>`):""}
${h.rails?`<path class="rail" d="${h.rails}"/>`:""}
${h.clad?h.clad.map(d=>`<path class="clad" d="${d}"/>`).join(""):""}
${h.chrome?`<path class="chrome" d="${h.chrome}"/>`:""}
<path class="belt" d="${h.belt}"/>
${h.doors.map(([a,b,c2,d])=>`<path class="seam" d="M${P2(a)},${P2(b)} L${P2(c2)},${P2(d)}"/>`).join("")}
${h.handles.map(([x,y])=>`<rect class="handle" x="${P2(x)}" y="${P2(y)}" width="8.5" height="2" rx="1"/>`).join("")}
<path class="bd" d="${h.mirror}" fill="${c}"/>
${h.spoiler?`<path class="spoil" d="${h.spoiler}"/>`:""}
${h.exhaust?`<rect class="exh" x="${P2(h.exhaust[0])}" y="${P2(h.exhaust[1])}" width="6" height="2.6" rx="1.3"/>`:""}
<path class="lamp" d="${h.lamp}"/><path class="tail" d="${h.tail}"/>
${h.w.map(([x,y])=>wheel(x,y,h.wr,h.rim)).join("")}
</svg>`;
}

/* ---------- Bilbilder ----------
   Foton: fritt licensierade foton från Wikimedia Commons av rätt modell och generation, alla snett framifrån med fronten åt höger.
   Inget foto är spegelvänt. Bilen är frilagd (bakgrunden borttagen) och står på samma markyta med samma skala och skugga,
   så att alla bilar visas mot samma bakgrund som 3D-bilderna: rutans färgtoning.
   Färgen ligger i en JPEG (<id>.jpg 1200×750, <id>-s.jpg 640×400) och genomskinligheten (bil + skugga) i en PNG som används som CSS-mask
   (<id>-m.png för detaljvyn, <id>-ms.png för listan).
   PHOTO: id -> [fotograf, licens, filnamn på Commons]. Fotograf, licens och ändringen visas under bilden i detaljvyn.
   Saknas foto används den datorgenererade 3D-bilden: samma studio, vinkel och bakgrund för alla, byggd från modellens verkliga mått
   (längd, bredd, höjd, hjulbas), karosstyp, hjul och detaljer, utan märkesdetaljer och logotyper.
   Den ritade sidobilden används för egna modeller och om en bild inte går att ladda. */
const IMG_BASE=(SITECFG&&SITECFG.img)||(typeof window!=="undefined"&&window.BK_IMG_BASE)||"img/bilar/";
const PHOTO_BASE=IMG_BASE.replace(/bilar\/$/,"foto/");
const PHOTO={
 "dacia-duster":["Alexander-93","CC BY-SA 4.0","Dacia_Duster_III_GIMS_2024_1X7A2328.jpg"],
 "kia-sportage":["Alexander Migl","CC BY-SA 4.0","Kia_Sportage_Plug-in-Hybrid_(NQ5)_1X7A0317.jpg"],
 "hyundai-tucson":["Alexander-93","CC BY-SA 4.0","Hyundai_Tucson_(NX4,_SWB)_IMG_9135.jpg"],
 "toyota-rav4":["Alexander Migl","CC BY-SA 4.0","Toyota_RAV4_Hybrid_(XA50)_DSC_2709_(cropped).jpg"],
 "toyota-chr":["Harvey Bold","CC BY 4.0","2023_Toyota_C-HR_GR_Sport_-_1987cc_2.0_(197PS)_Petrol_Hybrid_-_Platinum_White_-_02-2024,_Front.jpg"],
 "volvo-xc40":["Alexander Migl","CC BY-SA 4.0","Volvo_XC40_Recharge_Facelift_Leonberg_2022_1X7A0435.jpg"],
 "volvo-ex40":["Vauxford","CC BY-SA 4.0","2021_Volvo_XC40_P8_First_Edition_AWD_Front.jpg"],
 "volvo-ex30":["Alexander-93","CC BY-SA 4.0","Volvo_EX30_1X7A2493.jpg"],
 "volvo-xc60":["Alexander Migl","CC BY-SA 4.0","2026_Volvo_XC60_(SPA)_DSC_2675.jpg"],
 "volvo-xc90":["Alexander Migl","CC BY-SA 4.0","Volvo_XC90_II_IMG_5738.jpg"],
 "tesla-model-y":["Alexander Migl","CC BY-SA 4.0","Tesla_Model_Y_1X7A6211.jpg"],
 "vw-id4":["Alexander Migl","CC BY-SA 4.0","Volkswagen_ID.4_GTX_1X7A0301.jpg"],
 "skoda-kodiaq":["Alexander-93","CC BY-SA 4.0","Škoda_Kodiaq_II_IMG_9433.jpg"],
 "skoda-enyaq":["Alexander-93","CC BY-SA 4.0","Škoda_Enyaq_Coupé_RS_1X7A1973.jpg"],
 "skoda-elroq":["Alexander-93","CC BY-SA 4.0","Škoda_Elroq_Auto_Zuerich_2024_DSC_6550.jpg"],
 "kia-ev3":["Alexander-93","CC BY-SA 4.0","Kia_EV3_GT-Line_Automesse_Ludwigsburg_2024_IMG_1674.jpg"],
 "nissan-qashqai":["LuvsMG481","CC BY-SA 4.0","2025_Nissan_Qashqai_ST-L_facelift_front.jpg"],
 "bmw-x1":["Alexander-93","CC BY-SA 4.0","BMW_U11_1X7A6826.jpg"],
 "hyundai-kona":["Alexander-93","CC BY-SA 4.0","Hyundai_Kona_Electric_(SX2)_1X7A1554.jpg"],
 "byd-atto3":["LuvsMG481","CC BY-SA 4.0","2023_BYD_ATTO_3_Ultra_front.jpg"],
 "audi-q4":["Alexander Migl","CC BY-SA 4.0","Audi_Q4_e-tron_IAA_2021_1X7A0225.jpg"],
 "hyundai-ioniq5":["Alexander-93","CC BY-SA 4.0","Hyundai_Ioniq_5_1X7A0847.jpg"],
 "kia-ev6":["Alexander Migl","CC BY-SA 4.0","Kia_EV6_Auto_Zuerich_2021_IMG_0606.jpg"],
 "vw-tiguan":["Alexander-93","CC BY-SA 4.0","Volkswagen_Tiguan_III_1X7A2498.jpg"],
 "vw-t-roc":["Matti Blume","CC BY-SA 4.0","Volkswagen_press_conference,_IAA_2017,_Frankfurt_(1Y7A1974).jpg"],
 "toyota-yaris-cross":["Alexander-93","CC BY-SA 4.0","Toyota_Yaris_Cross_Hybrid_(XP210)_1X7A1846.jpg"],
 "toyota-corolla-cross":["Alexander-93","CC BY-SA 4.0","Toyota_Corolla_Cross_Hybrid_1X7A1861.jpg"],
 "toyota-bz4x":["TTTNIS","CC0","Toyota_bZ4X_Touring_Z_4WD_front_right.jpg"],
 "ford-kuga":["Vauxford","CC BY-SA 4.0","2020_Ford_Kuga_Titanium_Plug-In_Hybrid_Front.jpg"],
 "ford-puma":["Alexander Migl","CC BY-SA 4.0","Ford_Puma_Gen-E_IAA_2025_DSC_2052.jpg"],
 "ford-mach-e":["Alexander Migl","CC BY-SA 4.0","Ford_Mustang_Mach-E_X_DSC_9357.jpg"],
 "mercedes-glc":["Alexander Migl","CC BY-SA 4.0","Mercedes-Benz_X254_1X7A6138.jpg"],
 "mercedes-eqa":["Alexander-93","CC BY-SA 4.0","Mercedes-Benz_H243_(2023)_IMG_9000.jpg"],
 "audi-q3":["Alexander-93","CC BY-SA 4.0","Audi_RS_Q3_F3_1X7A7091.jpg"],
 "mazda-cx30":["EurovisionNim","CC BY-SA 4.0","Mazda_CX-30_Touring,_2020_front_(cropped).jpg"],
 "mazda-cx5":["Charles01","CC BY-SA 4.0","Mazda_CX-5_Belgium_front_(edited_for_article_use).jpg"],
 "skoda-karoq":["Alexander Migl","CC BY-SA 4.0","Skoda_Karoq_Facelift_1X7A0318.jpg"],
 "skoda-kamiq":["Alexander Migl","CC BY-SA 4.0","Skoda_Kamiq_(2019)_Monte_Carlo_1X7A0412.jpg"],
 "renault-captur":["Alexander-93","CC BY-SA 4.0","2024_Renault_Captur_II_Automesse_Ludwigsburg_2024_IMG_1506.jpg"],
 "peugeot-2008":["Alexander-93","CC BY-SA 4.0","Peugeot_e-2008_Facelift_Autofrühling_Ulm_IMG_9298.jpg"],
 "peugeot-3008":["Alexander-93","CC BY-SA 4.0","Peugeot_3008_C_IMG_9387.jpg"],
 "dacia-bigster":["Alexander Migl","CC BY-SA 4.0","Dacia_Bigster_DSC_8452.jpg"],
 "lynk-01":["Alexander-93","CC BY-SA 4.0","Lynk_&_Co_01_PHEV_1X7A7059.jpg"],
 "volvo-ex90":["Autosdeprimera","CC BY 3.0","2023_Volvo_EX90_(China)_front_view.png"],
 "polestar-4":["Alexander-93","CC BY-SA 4.0","Polestar_4_Auto_Zuerich_2024_DSC_6364.jpg"],
 "kia-ev9":["Alexander-93","CC BY-SA 4.0","Kia_EV9_IAA_2023_1X7A0695.jpg"],
 "byd-seal-u":["Alexander-93","CC BY-SA 4.0","BYD_Seal_U_DM-i_GIMS_2024_1X7A2192.jpg"],
 "audi-q5":["Mr.choppers","CC BY-SA 3.0","2022_Audi_Q5_quattro_Premium_Plus_45TFSI_in_Silver,_front_right.jpg"],
 "audi-q8-etron":["Matti Blume","CC BY-SA 4.0","Audi,_Paris_Motor_Show_2018,_Paris_(1Y7A1756).jpg"],
 "bmw-x3":["Alexander-93","CC BY-SA 4.0","BMW_G01_FL_1X7A1616.jpg"],
 "bmw-x5":["Alexander Migl","CC BY-SA 4.0","BMW_G05_IMG_0434.jpg"],
 "bmw-ix":["Alexander Migl","CC BY-SA 4.0","2025_BMW_iX_DSC_2685.jpg"],
 "mercedes-gle":["Alexander-93","CC BY-SA 4.0","2023_Mercedes-Benz_W167_1X7A1740.jpg"],
 "lexus-nx":["Alexander Migl","CC BY-SA 4.0","Lexus_NX_450h+_(AAZH26)_IMG_6339.jpg"],
 "lexus-rx":["Alexander-93","CC BY-SA 4.0","Lexus_RX_450h+_(AALH16)_1X7A7080.jpg"],
 "polestar-3":["Alexander-93","CC BY-SA 4.0","Polestar_3_Auto_Zuerich_2023_1X7A1307.jpg"],
 "porsche-macan":["Alexander-93","CC BY-SA 4.0","Porsche_Macan_4_DSC_6050.jpg"],
 "porsche-cayenne":["Alexander-93","CC BY-SA 4.0","2023_Porsche_Cayenne_S_IAA_2023_1X7A0025.jpg"],
 "lr-rr-sport":["Alexander-93","CC BY-SA 4.0","Range_Rover_Sport_Series_III_1X7A7071.jpg"],
 "lr-evoque":["Alexander Migl","CC BY-SA 4.0","2023_Range_Rover_Evoque_(L551)_IMG_3588.jpg"],
 "lr-defender":["LuvsMG481","CC BY-SA 4.0","2020_Land_Rover_Defender_P400SE_AWD_front.jpg"],
 "jeep-wrangler":["Elise240SX","CC BY-SA 4.0","2026_Jeep_Wrangler_4-Door_Willys_in_Hydro_Blue_Pearl,_front_right,_2026-06-14.jpg"],
 "vw-touareg":["Alexander-93","CC BY-SA 4.0","Volkswagen_Touareg_(2023)_IMG_8455.jpg"],
 "toyota-land-cruiser":["Ethan Llamas","CC BY-SA 4.0","Toyota_Land_Cruiser_Prado_TJA250_2.4_Turbo_Avant_Garde_Bronze_-_front.jpg"],
 "kia-sorento":["Kevauto","CC BY-SA 4.0","2021_Kia_Sorento_LX,_front_11.10.21.jpg"],
 "hyundai-santa-fe":["Elise240SX","CC BY-SA 4.0","2024_Hyundai_Santa_Fe_Luxury_AWD_in_Hampton_Grey,_front_left,_2024-06-30.jpg"],
 "mazda-cx60":["Alexander Migl","CC BY-SA 4.0","Mazda_CX-60_PHEV_1X7A0373.jpg"],
 "nissan-x-trail":["Alexander-93","CC BY-SA 4.0","Nissan_X-Trail_(T33)_1X7A7199.jpg"],
 "cupra-formentor":["Alexander-93","CC BY-SA 4.0","Cupra_Formentor_VZ5_BAT_1X7A1849.jpg"],
 "mitsubishi-outlander-phev":["Tokumeigakarinoaoshima","CC0","Mitsubishi_OUTLANDER_PLUG-IN_HYBRID_EV_front.JPG"],
 "vw-tiguan-2":["Alexander Migl","CC BY-SA 4.0","Volkswagen_Tiguan_Allspace_FL_1X7A0302.jpg"],
 "volvo-xc90-1":["Rudolf Stricker","Attribution","Volvo_XC90_front_20080811.jpg"],
 "volvo-xc60-1":["M 93","Attribution","Volvo_XC60_2.4D_DRIVe_–_Frontansicht,_26._März_2011,_Ratingen.jpg"],
 "skoda-octavia":["Alexander-93","CC BY-SA 4.0","Škoda_Octavia_IV_Combi_Facelift_DSC_6045.jpg"],
 "toyota-corolla-ts":["Alexander-93","CC BY-SA 4.0","2023_Toyota_Corolla_Touring_Sports_Hybrid_(E210)_IMG_7679.jpg"],
 "kia-ceed-sw":["Vauxford","CC BY-SA 4.0","2018_Kia_Ceed_3_SW_CRDi_ISG_1.6_Front.jpg"],
 "mg5":["Alexander Migl","CC BY-SA 4.0","MG_5_EV_(EP22)_FL_1X7A0338.jpg"],
 "peugeot-308sw":["Alexander Migl","CC BY-SA 4.0","Peugeot_308_C_SW_Leonberg_2022_1X7A0460.jpg"],
 "cupra-leon-st":["Alexander-93","CC BY-SA 4.0","Cupra_Leon_Mk4_ST_1X7A6812.jpg"],
 "skoda-superb":["Alexander-93","CC BY-SA 4.0","Škoda_Superb_IV_Combi_IMG_9982.jpg"],
 "vw-passat":["Alexander-93","CC BY-SA 4.0","Volkswagen_Passat_Variant_B9_1X7A1960.jpg"],
 "volvo-v60":["Alexander Migl","CC BY-SA 4.0","Volvo_V60_(SPA)_1X7A0386.jpg"],
 "vw-id7-tourer":["Alexander-93","CC BY-SA 4.0","Volkswagen_ID.7_Tourer_Automesse_Ludwigsburg_2024_IMG_1466.jpg"],
 "ford-focus-kombi":["Alexander Migl","CC BY-SA 4.0","Ford_Focus_Turnier_Active_Mk_IV_Facelift_1X7A0309.jpg"],
 "subaru-outback":["Gold Pony","CC BY 3.0","2022_Subaru_Outback_Wilderness_(United_States)_front_view_03.png"],
 "mercedes-e-kombi":["M 93","CC BY-SA 3.0 de","Mercedes-Benz_E_450_d_4MATIC_T-Modell_AMG_Line_(S_214)_–_f_13072025.jpg"],
 "dacia-jogger":["DieselFordMondeo","CC BY-SA 4.0","2023_Dacia_Jogger_Expression_-_999cc_110PS_TCe_Petrol_-_Glacier_White_-_01-05-2023_-_Front_Right.jpg"],
 "volvo-v90":["Alexander Migl","CC BY-SA 4.0","Volvo_V90_(SPA)_1X7A0384.jpg"],
 "audi-a4-avant":["Matti Blume","CC BY-SA 4.0","Audi_RS4,_IAA_2017,_Frankfurt_(1Y7A2886).jpg"],
 "audi-a6-avant":["Alexander Migl","CC BY-SA 4.0","Audi_S6_Avant_C8_1X7A0304.jpg"],
 "vw-passat-b8":["Matti Blume","CC BY-SA 4.0","Volkswagen_Passat_Variant_R-Line,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0226).jpg"],
 "skoda-octavia-3":["Matti Blume","CC BY-SA 4.0","Skoda_Octavia,_TWB_2018,_Friedrichshafen_(OW1A0242).jpg"],
 "toyota-auris-ts":["Vauxford","CC BY-SA 4.0","2018_Toyota_Auris_Hybrid_Estate_1.8_Front.jpg"],
 "volvo-v70":["IFCAR","Public domain","2008_Volvo_V70_front_DC.JPG"],
 "vw-id-buzz":["Alexander-93","CC BY-SA 4.0","Volkswagen_ID._Buzz_Cargo_1X7A7381.jpg"],
 "skoda-superb-3":["Vauxford","CC BY-SA 4.0","2019_Skoda_Superb_Laurin_&_Klement_Estate_facelift_2.0_Front.jpg"],
 "bmw-5-touring":["Alexander-93","CC BY-SA 4.0","Alpina_D5_(G31)_Facelift_IMG_8792.jpg"],
 "mercedes-e-kombi-w213":["MB-one","CC BY-SA 4.0","Busworld_Europe_2023,_Brussels_(P1140235).jpg"],
 "volvo-v70-2":["Rudolf Stricker","CC BY-SA 3.0","Volvo_V70_front_20070926.jpg"],
 "volvo-xc70":["Rudolf Stricker","Attribution","Volvo_XC70_front_20080704.jpg"],
 "volvo-v60-1":["VKras","CC BY-SA 4.0","Volvo_(KR_8U222).jpg"],
 "volvo-v50":["M 93","CC BY-SA 3.0","Volvo_V50_1.8F_Facelift_front.jpg"],
 "saab-93-sc":["Rudolf Stricker","CC BY-SA 3.0","Saab_9-3_Sportcombi_front_20071212.jpg"],
 "saab-95-sc":["Luftfahrrad","CC BY-SA 3.0","Saab_9-5_SportCombi_2002-2005_front.JPG"],
 "tesla-model-3":["Alexander-93","CC BY-SA 4.0","Tesla_Model_3_(2023)_IMG_9488_(cropped).jpg"],
 "polestar-2":["Matti Blume","CC BY-SA 4.0","Polestar_2,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0552).jpg"],
 "byd-seal":["Alexander-93","CC BY-SA 4.0","BYD_Seal_IAA_2023_1X7A0371.jpg"],
 "toyota-camry":["Matti Blume","CC BY-SA 4.0","Toyota_Camry_Hybrid,_Ribnitz-Damgarten_(LRM_20200504_165212).jpg"],
 "hyundai-ioniq6":["Elise240SX","CC BY-SA 4.0","2025_Hyundai_IONIQ_6_Preferred_Long_Range_AWD_in_Ultimate_Red,_front_left,_2026-04-12.jpg"],
 "bmw-3":["Alexander Migl","CC BY-SA 4.0","BMW_G20_(2022)_1X7A6120.jpg"],
 "bmw-i4":["Alexander-93","CC BY-SA 4.0","BMW_i4_M50_1X7A7379.jpg"],
 "vw-id7":["Alexander-93","CC BY-SA 4.0","Volkswagen_ID.7_1X7A1777.jpg"],
 "mercedes-c":["M 93","CC BY-SA 3.0 de","Mercedes-Benz_C_300_d_AMG_Line_(W_206)_–_f_10032024.jpg"],
 "bmw-5":["Alexander-93","CC BY-SA 4.0","BMW_G60_550e_1X7A1829.jpg"],
 "volvo-s60":["MoCars","CC0","2021_Volvo_S60_2.0_T8_R_Design_Plus_AWD_(Front).jpg"],
 "porsche-taycan":["Alexander Migl","CC BY-SA 4.0","Porsche_Taycan_GTS_1X7A6509.jpg"],
 "volvo-s60-2":["Arild Vågen","CC BY-SA 3.0","Volvo_S60_2013.jpg"],
 "volvo-s80":["LuvsMG481","CC BY-SA 4.0","2008_Volvo_S80_2.5T_front.jpg"],
 "volvo-s40":["Vauxford","CC BY-SA 4.0","2008_Volvo_S40_S_Diesel_Automatic_2.0_Front.jpg"],
 "saab-93":["Rudolf Stricker","Attribution","Saab_9-3_front_20081126.jpg"],
 "saab-95":["Elise240SX","CC BY-SA 4.0","2005_Saab_9-5_ARC_Sedan_in_Parchment_Silver_Metallic,_front_right,_2026-08-29.jpg"],
 "dacia-sandero":["Alexander Migl","CC BY-SA 4.0","Dacia_Sandero_III_1X7A0382.jpg"],
 "toyota-aygo-x":["Alexander Migl","CC BY-SA 4.0","Toyota_Aygo_X_1X7A0063.jpg"],
 "renault-clio":["Alexander-93","CC BY-SA 4.0","Renault_Clio_V_(2023)_Esprit_Alpine_Automesse_Ludwigsburg_2023_1X7A0012.jpg"],
 "peugeot-208":["Alexander-93","CC BY-SA 4.0","Peugeot_208_B_facelift_Hybrid_Autofrühling_Ulm_IMG_9307.jpg"],
 "toyota-yaris":["Cutlass","CC0","2021_Toyota_Yaris_in_Silver_Metallic,_front_right,_06-05-2025.jpg"],
 "vw-polo":["Alexander-93","CC BY-SA 4.0","Volkswagen_Polo_VI_GTI_DSC_7036.jpg"],
 "mini-cooper":["Alexander-93","CC BY-SA 4.0","Mini_Hatch_(F66)_IMG_8978.jpg"],
 "vw-golf":["Alexander Migl","CC BY-SA 4.0","Volkswagen_Golf_Alltrack_(2020)_1X7A0289.jpg"],
 "renault-5":["Alexander-93","CC BY-SA 4.0","Renault_press_conference_GIMS_2024_1X7A2109.jpg"],
 "mg4":["Alexander Migl","CC BY-SA 4.0","MG4_EV_Automesse_Ludwigsburg_2022_1X7A5920.jpg"],
 "cupra-born":["Alexander Migl","CC BY-SA 4.0","Cupra_Born_IAA_2021_1X7A0212.jpg"],
 "vw-id3":["Alexander Migl","CC BY-SA 4.0","Volkswagen_ID.3_GTX_DSC_9291.jpg"],
 "kia-niro":["Alexander Migl","CC BY-SA 4.0","Kia_Niro_(SG2)_PHEV_1X7A0427.jpg"],
 "ford-fiesta":["Alexander Migl","CC BY-SA 4.0","Ford_Fiesta_MK7_Facelift_Auto_Zuerich_2021_IMG_0403.jpg"],
 "hyundai-ioniq":["Ethan Llamas","CC BY-SA 4.0","2021_Hyundai_Ioniq_1.6_HEV_in_Polar_White,_front_right.jpg"],
 "bmw-i3":["Dietmar Rabich","CC BY-SA 4.0","Nottuln,_Stevertal,_BMW_i3_--_2019_--_7519.jpg"],
 "toyota-corolla":["Alexander Migl","CC BY-SA 4.0","Toyota_Corolla_GR_Sport_Hybrid_Genf_2019_1Y7A5579.jpg"],
 "toyota-prius":["Alexander-93","CC BY-SA 4.0","Toyota_Prius_(XW60)_Plug-in_Hybrid_1X7A1864.jpg"],
 "hyundai-i10":["Vauxford","CC BY-SA 4.0","2022_Hyundai_i10_SE_Connect_MPi_1.0_Front.jpg"],
 "kia-picanto":["LuvsMG481","CC BY-SA 4.0","2025_Kia_Picanto_Sport_front.jpg"],
 "hyundai-i20":["Damian B Oh","CC BY-SA 4.0","Hyundai_i20_1.0_T-GDi_48V_MHEV_BC3_Aurora_Grey_(3).jpg"],
 "skoda-fabia":["Alexander Migl","CC BY-SA 4.0","Skoda_Fabia_IV_1X7A6155.jpg"],
 "skoda-scala":["Vauxford","CC BY-SA 4.0","2019_Skoda_Scala_SE_TDi_1.6_Front_(1).jpg"],
 "opel-corsa":["Alexander Migl","CC BY-SA 4.0","Opel_Corsa_F_IMG_5816.jpg"],
 "fiat-500e":["Alexander Migl","CC BY-SA 4.0","Fiat_500e_(2020)_IMG_3986.jpg"],
 "mercedes-a":["User 3204","CC BY 4.0","2019_Mercedes-Benz_A_250_(front).jpg"],
 "audi-a3":["Alexander Migl","CC BY-SA 4.0","Audi_RS3_8Y_1X7A6091.jpg"],
 "bmw-1":["Alexander Migl","CC BY-SA 4.0","BMW_F40_IMG_4894.jpg"],
 "seat-ibiza":["Alexander Migl","CC BY-SA 4.0","Seat_Ibiza_6F_IMG_3967.jpg"],
 "suzuki-swift":["Mr.choppers","CC BY-SA 3.0","2024_Suzuki_Swift_Hybrid_MX_in_Premium_Silver,_front_right.jpg"],
 "honda-jazz":["Nissangeniss","CC BY-SA 4.0","GAC-Honda_FIT_SPORT_front_202006_(cropped).jpg"],
 "byd-dolphin":["Alexander-93","CC BY-SA 4.0","BYD_Dolphin_IAA_2023_1X7A0634.jpg"],
 "dacia-spring":["Alexander Migl","CC BY-SA 4.0","Dacia_Spring_IAA_2021_1X7A0215.jpg"],
 "nissan-leaf":["Alexander Migl","CC BY-SA 4.0","Nissan_Leaf_(ZE1)_DSC_7096.jpg"],
 "renault-zoe":["WorldGarage","CC BY-SA 4.0","Renault_Zoé_Facelift.jpg"],
 "vw-e-golf":["Elise240SX","CC BY-SA 4.0","2018_Volkswagen_e-Golf_Comfortline_in_Tungsten_Silver_Metallic,_front_left,_2022-06-13.jpg"],
 "volvo-v40":["Herranderssvensson","CC BY-SA 3.0","2012_Volvo_V40_front.jpg"],
 "vw-golf-7":["M 93","CC BY-SA 3.0 de","VW_Golf_1.4_TSI_BlueMotion_Technology_CUP_(VII)_–_Frontansicht,_15._Juni_2014,_Düsseldorf.jpg"],
 "mazda-3":["Alexander Migl","CC BY-SA 4.0","Mazda3_(BP)_X_e-Skyactiv-X_IMG_9015.jpg"],
 "volvo-c30":["Rudolf Stricker","Attribution","Volvo_C30_front_20080727.jpg"],
 "porsche-911":["Alexander Migl","CC BY-SA 4.0","Porsche_992_GT3_1X7A0323.jpg"],
 "mazda-mx5":["Alexander-93","CC BY-SA 4.0","Mazda_MX-5_(ND)_1X7A2479.jpg"],
 "bmw-z4":["Alexander-93","CC BY-SA 4.0","BMW_G29_1X7A1570.jpg"],
 "ford-mustang":["Alexander-93","CC BY-SA 4.0","Ford_Mustang_VII_Convertible_Autofrühling_Ulm_IMG_9339.jpg"],
 "bmw-m2":["Alexander-93","CC BY-SA 4.0","BMW_G87_M2_Motorworld_Munich_1X7A0071.jpg"],
 "audi-tt":["M 93","CC BY-SA 3.0 de","Audi_TT_Coupé_2.0_TFSI_quattro_S-line_(8S)_–_Frontansicht,_3._April_2015,_Düsseldorf_(bearb_Sp_2).jpg"],
 "vw-arteon":["Alexander Migl","CC BY-SA 4.0","Volkswagen_Arteon_Shooting_Brake_1X7A0217.jpg"],
 "vw-golf-sc":["Alexander Migl","CC BY-SA 4.0","Volkswagen_Golf_VIII_Variant_1X7A0357.jpg"],
 "vw-touran":["Tokumeigakarinoaoshima","CC BY-SA 4.0","Volkswagen_Golf_Touran_TSI_R-Line_(DBA-1TCZD)_front.jpg"],
 "vw-t-cross":["Alexander-93","CC BY-SA 4.0","Volkswagen_T-Cross_R-Line_Auto_Zuerich_2023_1X7A1110.jpg"],
 "vw-up":["© M 93","CC BY-SA 3.0 de","VW_e-up!_Style_–_f_08052021.jpg"],
 "hyundai-i30-kombi":["Vauxford","CC BY-SA 4.0","2017_Hyundai_i30_Premium_T-GDi_Estate_1.4_Front.jpg"],
 "kia-xceed":["Alexander-93","CC BY-SA 4.0","Kia_XCeed_(2022)_Ditzingen_Mobil_IMG_9816.jpg"],
 "audi-q2":["Alexander Migl","CC BY-SA 4.0","Audi_S_Q2_Facelift_IMG_4935.jpg"],
 "mercedes-gla":["Alexander Migl","CC BY-SA 4.0","Mercedes-AMG_GLA_35_4MATIC_(H247)_Auto_Zuerich_2021_IMG_0269.jpg"],
 "mercedes-glb":["Alexander Migl","CC BY-SA 4.0","Mercedes-Benz_X247_IMG_2803.jpg"],
 "seat-ateca":["Alexander Migl","CC BY-SA 4.0","SEAT_Ateca_facelift_IMG_4101.jpg"],
 "opel-astra-st":["Alexander-93","CC BY-SA 4.0","Opel_Astra_L_Sports_Tourer_1X7A7238.jpg"],
 "peugeot-508sw":["© M 93","CC BY-SA 3.0 de","Peugeot_508_SW_Allure_(II,_Facelift)_–_f_05072025.jpg"],
 "renault-megane-etech":["Alexander Migl","CC BY-SA 4.0","Renault_Megane_E-Tech_1X7A6190.jpg"],
 "mazda-6-kombi":["Charles from Port Chester, New York","CC BY 2.0","Mazda_6_Sport_Combi_(2017)_(53464793358).jpg"],
 "nissan-juke":["Damian B Oh","CC BY-SA 4.0","Nissan_Juke_F16_Arctic_White_with_Pearl_Black_(2).jpg"],
 "ford-mondeo-kombi":["© M 93","CC BY-SA 3.0 de","Ford_Mondeo_Turnier_2.0_EcoBlue_ST-Line_(V,_Facelift)_–_f_18042021.jpg"],
 "tesla-model-s":["Dllu","CC BY-SA 4.0","2021_Tesla_Model_S_P2_Long_Range_front_right_view.jpg"],
 "suzuki-vitara":["Dinkun Chen","CC BY-SA 4.0","SUZUKI_VITARA_(LY)_China_(8).jpg"],
 "audi-a5-sb":["Johannes Maximilian","CC BY-SA 4.0","Audi_A5_F5_Wien_25_July_2020_JM.jpg"]
};
const noPhoto=new Set();
const CAR_IMG=new Set("audi-a3 audi-a4-avant audi-a6-avant audi-q3 audi-q4 audi-q5 audi-q8-etron audi-tt bmw-1 bmw-3 bmw-5 bmw-5-touring bmw-i3 bmw-i4 bmw-ix bmw-m2 bmw-x1 bmw-x3 bmw-x5 bmw-z4 byd-atto3 byd-dolphin byd-seal byd-seal-u cupra-born cupra-formentor cupra-leon-st dacia-bigster dacia-duster dacia-jogger dacia-sandero dacia-spring fiat-500e ford-fiesta ford-focus-kombi ford-kuga ford-mach-e ford-mustang ford-puma honda-jazz hyundai-i10 hyundai-i20 hyundai-ioniq hyundai-ioniq5 hyundai-ioniq6 hyundai-kona hyundai-santa-fe hyundai-tucson kia-ceed-sw kia-ev3 kia-ev6 kia-ev9 kia-niro kia-picanto kia-sorento kia-sportage lexus-nx lexus-rx lr-defender lr-evoque lr-rr-sport lynk-01 mazda-3 mazda-cx30 mazda-cx5 mazda-cx60 mazda-mx5 mercedes-a mercedes-c mercedes-e-kombi mercedes-e-kombi-w213 mercedes-eqa mercedes-glc mercedes-gle mg4 mg5 mini-cooper mitsubishi-outlander-phev nissan-leaf nissan-qashqai nissan-x-trail opel-corsa peugeot-2008 peugeot-208 peugeot-3008 peugeot-308sw polestar-2 polestar-3 polestar-4 porsche-911 porsche-cayenne porsche-macan porsche-taycan renault-5 renault-captur renault-clio renault-zoe saab-93 saab-93-sc saab-95 saab-95-sc seat-ibiza skoda-elroq skoda-enyaq skoda-fabia skoda-kamiq skoda-karoq skoda-kodiaq skoda-octavia skoda-octavia-3 skoda-scala skoda-superb skoda-superb-3 subaru-outback suzuki-swift tesla-model-3 tesla-model-y toyota-auris-ts toyota-aygo-x toyota-bz4x toyota-camry toyota-chr toyota-corolla toyota-corolla-cross toyota-corolla-ts toyota-land-cruiser toyota-prius toyota-rav4 toyota-yaris toyota-yaris-cross volvo-c30 volvo-ex30 volvo-ex40 volvo-ex90 volvo-s40 volvo-s60 volvo-s60-2 volvo-s80 volvo-v40 volvo-v50 volvo-v60 volvo-v60-1 volvo-v70 volvo-v70-2 volvo-v90 volvo-xc40 volvo-xc60 volvo-xc60-1 volvo-xc70 volvo-xc90 volvo-xc90-1 vw-e-golf vw-golf vw-golf-7 vw-id-buzz vw-id3 vw-id4 vw-id7 vw-id7-tourer vw-passat vw-passat-b8 vw-polo vw-t-roc vw-tiguan vw-tiguan-2 vw-touareg".split(" "));
function carPic(m,decorative,big){
  const sz=big?"(max-width:920px) 92vw, 560px":"(max-width:520px) 122px, (max-width:700px) 172px, 236px";
  if(PHOTO[m.id]&&!noPhoto.has(m.id)){
    const alt=decorative?"":esc(t("photoOf",fullName(m)));
    const mask=`${PHOTO_BASE}${m.id}-${big?"m":"ms"}.png`;
    return `<img class="carimg photo" src="${PHOTO_BASE}${m.id}.jpg" srcset="${PHOTO_BASE}${m.id}-s.jpg 640w, ${PHOTO_BASE}${m.id}.jpg 1200w" sizes="${sz}" width="1200" height="750" style="-webkit-mask-image:url(${mask});mask-image:url(${mask})" ${big?"":'loading="lazy" '}decoding="async" alt="${alt}" data-car="${m.id}"${big?' data-big="1"':""}${decorative?' aria-hidden="true"':""}>`;
  }
  if(!CAR_IMG.has(m.id))return carSvg(m,decorative);
  const alt=decorative?"":esc(t("illus",fullName(m)));
  return `<img class="carimg" src="${IMG_BASE}${m.id}.webp" srcset="${IMG_BASE}${m.id}-s.webp 640w, ${IMG_BASE}${m.id}.webp 1200w" sizes="${sz}" width="1200" height="600" ${big?"":'loading="lazy" '}decoding="async" alt="${alt}" data-car="${m.id}"${decorative?' aria-hidden="true"':""}>`;
}
/* fotograf, licens och ändring under fotot, med länk till filsidan på Commons; för 3D-bilden en upplysning om att den är datorgenererad */
function picCredit(m){
  const ph=PHOTO[m.id];
  if(ph&&!noPhoto.has(m.id))return `<p class="picnote credit">${t("photoBy")}: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(ph[2])}" target="_blank" rel="noopener">${esc(ph[0])}</a> · ${esc(ph[1])} · Wikimedia Commons · ${t("photoEdit")}</p>`;
  return CAR_IMG.has(m.id)?`<p class="picnote">${t("picNote")}</p>`:"";
}
document.addEventListener("error",e=>{
  const el=e.target;
  if(!el||el.tagName!=="IMG"||!el.classList.contains("carimg"))return;
  const m=MODELS.find(x=>x.id===el.dataset.car);
  const note=el.parentElement&&el.parentElement.querySelector(".picnote");if(note)note.remove();
  if(!m)return;
  const dec=el.getAttribute("aria-hidden")==="true";
  /* fotot gick inte att ladda: 3D-bilden i stället, och om den inte heller laddar den ritade */
  if(el.classList.contains("photo")){noPhoto.add(m.id);el.outerHTML=carPic(m,dec,!!el.dataset.big);return}
  el.outerHTML=carSvg(m,dec);
},true);

/* ---------- Text och format ---------- */
const consOf=(c,e,f)=>f==="E"?`${nf1.format(e)} kWh/100 km`:f==="P"?`${nf1.format(c)} l + ${nf1.format(e)} kWh/100 km`:`${nf1.format(c)} l/100 km`;
const cons=s=>consOf(s.cr,s.er,s.f),consOff=s=>consOf(s.c,s.e,s.f);
const kmTxt=r=>nf.format(r)+" km";
const motorDesc=o=>[fuelL(o.f)+(o.awd?t("awdLow"):""),`${o.hp} ${t("hp")}`,o.r?t("range",kmTxt(o.r)):t("accTxt",nf1.format(o.acc))].join(" · ");
const optDesc=o=>o.d?(LANG==="en"?trFeat(o.d):o.d):motorDesc(o);
const condTxt=s=>s.age?t("usedApprox",distTxt(s.mil)):t("newCar");
const signed=v=>(v<0?"\u2212":"")+Math.abs(v);
const gradeEl=(g,lg)=>`<span class="grade${lg?" lg":""}" role="img" aria-label="${esc(t("gradeAria",g.letter))}"><span class="gr-l" aria-hidden="true">${t("gradeLbl")}</span><span class="gr-s" aria-hidden="true">${GRADES.map(x=>`<i class="g-${x}${x===g.letter?" on":""}">${x}</i>`).join("")}</span></span>`;
const energyTxt=v=>LANG==="en"?t("energyU",nf.format(v*10)):t("energyU",nf1.format(v));
function gValTxt(x){switch(x.k){
  case"gMonth":return kr(x.v)+t("mo");
  case"gQual":return t("qualNames")[x.p]+" · "+(x.age?t("yrsOld",x.age):t("newL"));
  case"gDesign":return t("designNames")[x.v-1];
  case"gComf":return t("comfNames")[Math.round(x.v)-1];
  case"gLux":return lvlName("lux",lvlN(x.v));
  case"gSafety":return (x.v==null?t("notTested"):t("stars",x.v))+(x.old?" · "+t("oldCar",x.old):"");
  case"gSpace":return nf.format(x.v)+" l";
  case"gPerf":return t("accTxt",nf1.format(x.v));
}return""}
const lvlName=(k,n)=>t(k==="lux"?"luxNames":"spNames")[n-1];
const lvlOut=(k,v)=>v<=1?t("anyLvl"):lvlName(k,v);
const lvBar=(k,v)=>{const n=lvlN(v);return `<div class="lv"><span class="lv-k">${t(k==="lux"?"rLux":"rSport")}</span><span class="lv-d" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i${i<=n?' class="on"':""}></i>`).join("")}</span><span class="lv-v">${esc(lvlName(k,n))}</span></div>`};
const scaleTxt=()=>{const r=(a,b)=>`${signed(a)}${t("to")}${signed(b)}`;return `A ${signed(TH[0])}${t("orMore")} · B ${r(TH[1],TH[0]-1)} · C ${r(TH[2],TH[1]-1)} · D ${r(TH[3],TH[2]-1)} · E ${signed(TH[3]-1)}${t("orLess")}`};
function gradeSection(g){
  const row=(x,neg)=>`<div class="grow ${neg?"neg":"pos"}"><span class="gk">${t(x.k)}</span><span class="gv">${esc(gValTxt(x))}</span><span class="pb"><i style="width:${Math.round(Math.min(1,x.p/x.max)*100)}%"></i></span><span class="gpts">${neg?"−"+x.p:`${x.p}<small>/${x.max}</small>`}</span></div>`;
  return `<section aria-labelledby="gr-h">
      <div class="sec-h"><div><h3 id="gr-h">${t("grH")}</h3><p>${t("grP")}</p></div></div>
      <div class="gcols">
        <div><h4><span>${t("grPos")}</span><span>${g.P} ${t("ptsWord")}</span></h4>${g.pos.map(x=>row(x,false)).join("")}</div>
        <div><h4><span>${t("grNeg")}</span><span>−${g.N} ${t("ptsWord")}</span></h4>${g.neg.map(x=>row(x,true)).join("")}<p class="gnote">${t("grNegNote")}</p></div>
      </div>
      <p class="gsum"><span><b>${g.P}</b> ${t("posPts")} − <b>${g.N}</b> ${t("negPts")} = <b>${signed(g.score)}</b> ${t("ptsWord")}</span><span>→ ${t("gradeWord")}</span><span class="gl g-${g.letter}">${g.letter}</span></p>
      <p class="gscale">${t("gScale",scaleTxt())}</p>
    </section>`;
}
function faultSection(m,s,k,I){
  const mo=k.mo,fm=v=>kr(v/mo)+t("mo");
  const when=f=>f.u==="m"?t("ftMil",f.w[0],f.w[1]):f.u==="h"?t("ftBatt",f.cov,distTxt(f.covM)):t("ftAge",f.w[0],f.w[1]);
  const rows=s.faults.map((f,j)=>({f,r:k.risk[j]||0,e:(k.risk[j]||0)*f.c})).sort((a,b)=>b.e-a.e||b.f.c*b.f.p-a.f.c*a.f.p);
  const endAge=s.age+I.years,endMil=s.mil+I.years*I.mil;
  const inOwn=f=>f.u==="h"||(f.u==="a"?(f.w[0]<endAge&&f.w[1]>s.age):(f.w[0]<endMil&&f.w[1]>s.mil));
  const st=x=>{if(x.r>0)return `<span class="fp">${t("ftRisk",nf.format(Math.max(1,Math.round(x.r*100))))}</span><span class="fm">${fm(x.e)}</span>`;
    return `<span class="fp">${x.f.u==="h"?t("ftBattW"):inOwn(x.f)?(x.f.cov>m.war?t("ftExt",x.f.cov):t("ftWar")):t("ftLater")}</span>`};
  const li=x=>`<li class="frow${x.r>0?"":" off"}"><div class="fn"><b>${esc(LANG==="en"?x.f.ne:x.f.n)}</b><small>${esc(when(x.f))} · ${esc(t("ftCost",kr(x.f.c)))}</small></div><div class="fr">${st(x)}</div></li>`;
  const genRow=`<li class="frow"><div class="fn"><b>${t("ftGen")}</b><small>${esc(s.age+I.years<=s.war?t("ftGenW"):t("ftGenD"))}</small></div><div class="fr"><span class="fm">${fm(k.gen)}</span></div></li>`;
  return `<section aria-labelledby="ft-h">
      <div class="sec-h"><div><h3 id="ft-h">${t("ftH")}</h3><p>${esc(t("ftP",fm(k.svc),fm(k.mnt),fm(k.rep),fm(k.tyre+k.insp),k.sf>1?SVC_INT[s.b]:0))}</p></div></div>
      <ul class="flist">${rows.map(li).join("")}${genRow}</ul>
      ${rows.length?"":`<p class="note">${esc(t("ftNone"))}</p>`}
      <p class="note">${t("ftNote")}</p>
    </section>`;
}
function mktSection(m,s){
  const mk=MKT[m.id];
  if(!mk||!mk.obs||!mk.obs.length)return `<section aria-labelledby="mk-h"><div class="sec-h"><div><h3 id="mk-h">${t("mkH")}</h3></div></div><p class="note">${esc(t("mkNone"))}</p></section>`;
  /* bl = medianpris i Blocket-annonser (via AutoUncle), au = AutoUncles snittpris, aum = medianpris från AutoUncle, bk = BilKoll, dk/fi = danska/finska annonser omräknade till svensk prisnivå */
  const parts=mk.src.split("+");
  const src=[...new Set(parts.map(x=>x==="bl"?t("srcBl"):x==="bk"?"BilKoll":x==="dk"?t("srcDk"):x==="fi"?t("srcFi"):t(parts.includes("bl")?"srcAuO":"srcAu")))].join(t("and"));
  const ph=mk.src==="au"?t("mkAvg"):parts.includes("au")?t("mkTyp"):t("mkMed");
  const ml=milByYear(m);
  const rows=mk.obs.map(([y,p,n,mil])=>(mil=y<NOW?ml[y]||mil:mil,`<tr${y===s.year?' class="on"':""}><th scope="row">${y}${y===s.year?`<span class="mk-sel">${t("mkSel")}</span>`:""}</th><td>${kr(p)}</td><td>${n?nf.format(n):"&lt;10"}</td><td>${mil?distTxt(mil):"–"}</td></tr>`)).join("");
  return `<section aria-labelledby="mk-h">
      <div class="sec-h"><div><h3 id="mk-h">${t("mkH")}</h3><p>${esc(t("mkP",nf.format(mk.ads),src))}</p></div></div>
      <div class="mwrap"><table class="mkt"><thead><tr><th scope="col"><span class="l">${t("mkYear")}</span><span class="s" aria-hidden="true">${t("mkYearS")}</span></th><th scope="col"><span class="l">${ph}</span><span class="s" aria-hidden="true">${t("mkPriceS")}</span></th><th scope="col"><span class="l">${t("mkAds")}</span><span class="s" aria-hidden="true">${t("mkAdsS")}</span></th><th scope="col">${t("mkMil")}</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="note">${esc(s.age?t("mkNoteUsed",kr(s.p)):t("mkNoteNew",kr(s.p),Math.round((Math.min(1,s.nk)-1)*100)))}</p>
    </section>`;
}
/* Leasa eller köpa: märkets privatleasingerbjudande mot att köpa samma version ny och sälja den när avtalet går ut */
function leaseSection(m,I){
  const c=leaseCmp(m,I.mil,I.pr,S.rate);if(!c)return "";
  const{L,lt,mon,lease:l,buy:b}=c,lm=Math.round(l.month),bm=Math.round(b.month),d=lm-bm,y=mon/12;
  const url=L.u||lt.url,host=url.replace(/^https?:\/\/(www\.)?/,"").split("/")[0];
  const dateY=iso=>{try{return new Date(iso+"T12:00:00").toLocaleDateString(LANG==="en"?"en-GB":"sv-SE",{day:"numeric",month:"long",year:"numeric"})}catch(e){return iso}};
  const cell=v=>v==null?'<td class="n">–</td>':`<td>${kr(v)}</td>`;
  const dif=(a,v)=>{if(a==null||v==null)return '<td class="n"></td>';const x=a-v;return Math.abs(x)<1?`<td class="n">${t("same")}</td>`:`<td class="${x<0?"g":"b"}">${signKr(x)}</td>`};
  const row=(label,a,v,txt)=>`<tr><th scope="row">${label}</th>${txt?`<td>${txt}</td>`:cell(a)}${cell(v)}${dif(a,v)}</tr>`;
  const rows=row(esc(t("lsFee",distTxt(I.mil))),l.fee,null)
    +row(lt.first?t("lsFeesFirst"):t("lsFees"),l.first+l.fees,null)
    +row(t("lDep"),null,b.dep)
    +row(esc(t("lsRent",nf1.format(S.rate))),null,b.rent)
    +row(t("lSvc"),l.svc,b.svc,lt.svc&&l.svc<1?t("lsIncl"):"")
    +row(t("lFuel"),l.fuel,b.fuel)+row(t("lIns"),l.ins,b.ins)+row(t("lTax"),l.tax,b.tax)
    +`<tr class="sum"><th scope="row">${t("totMo")}</th><td>${kr(lm)}</td><td>${kr(bm)}</td>${dif(lm,bm)}</tr>`
    +`<tr><th scope="row">${t("lsTotN",mon)}</th><td>${kr(lm*mon)}</td><td>${kr(bm*mon)}</td>${dif(lm*mon,bm*mon)}</tr>`;
  const near=Math.abs(d)<100;
  const verdict=`<p class="lease-v${near?"":" win"}"><strong>${near?t("lsWinS"):d<0?t("lsWinL"):t("lsWinB")}</strong><span>${esc(near?t("lsSame"):t("lsDiff",kr(Math.abs(d)),kr(Math.abs(d)*mon),mon))}</span></p>`;
  const mil=I.mil>L.mil?t("lsMilUp",distTxt(I.mil-L.mil),kr(l.fee-L.fee),!!L.km):I.mil<L.mil?t("lsMilDown",distTxt(L.mil)):"";
  const offer=esc(t("lsOffer",lt.n,L.v,mon,distTxt(L.mil),lt.first?kr(lt.first):"",lt.svc,lt.fix))+" "+esc(t("lsFeesTxt",kr(c.setup),kr(c.adm),c.est))+" "
    +t("lsSrc",`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(host)}</a>`,esc(dateY(lt.date||LEASE_DATE)),lt.until?esc(dateY(lt.until)):"",leaseExpired(lt));
  return `<section aria-labelledby="ls-h">
      <div class="sec-h"><div><h3 id="ls-h">${t("leaseH")}</h3><p>${esc(t("leaseP",L.v,kr(L.fee),mon,distTxt(L.mil)))}</p></div>
        <label class="cmpsel" for="d-rate">${t("leaseRate")} <input id="d-rate" type="text" inputmode="decimal" value="${nf1.format(S.rate)}" aria-label="${esc(t("leaseRateAria"))}"> %</label></div>
      ${verdict}
      <div class="cmphead" aria-hidden="true"><span>${t("lsLease")}</span><span>${t("lsBuy")}</span><span>${t("diff")}</span></div>
      <div class="twrap"><table><thead><tr><th scope="col"><span class="muted">${t("lsCol")}</span></th><th scope="col">${t("lsLease")}</th><th scope="col">${t("lsBuy")}</th><th scope="col">${t("diff")}</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="note">${mil?esc(mil)+" ":""}${offer}</p>
      <p class="note">${esc(t("lsBuyTxt",kr(c.s.p),kr(c.resid),y,distTxt(y*I.mil),distTxt(c.typ)))} ${esc(lt.ins?t("lsSameIns",kr(lt.ins)):t("lsSameTxt"))}</p>
    </section>`;
}
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

/* ---------- Lista ---------- */
function card(r,i,I,near){
  const{m,s,k}=r,top=i===0&&!near;
  const seg=[["dep",t("sDep"),k.dep],["fuel",t("sFuel"),k.fuel],["svc",t("sSvc"),k.svc],["ins",t("sIns"),k.ins],["tax",t("sTax"),k.tax]];
  if(k.cap)seg.push(["cap",t("sCap"),k.cap]);
  const variants=m.g.reduce((a,g)=>a*g.o.length,1),ny=allYears(m).length;
  const aria=t("costSplit")+": "+seg.map(([,l,v])=>`${l} ${Math.round(v/k.total*100)} %`).join(", ");
  return `<li class="card${top?" top":""}">
  <button type="button" class="pic" data-open="${m.id}" id="pic-${m.id}" aria-label="${esc(t("moreAbout",fullName(m)))}"><span class="rank">${i+1}</span>${carPic(m,true,false)}</button>
  <div class="c-head">
    <div class="c-title"><p class="brand">${esc(m.b)}</p><h3><button type="button" class="tlink" data-open="${m.id}" id="t-${m.id}">${esc(mName(m))}<span class="yr">${s.year}</span>${r.thin?thinMark():""}</button></h3>
      <p class="variant">${esc(names(s))}${isCustom(m.id)?`<span class="tag">${t("custom")}</span>`:""}</p></div>
    <div class="c-cost"><strong>${kr(k.month)}</strong><span>${t("totalPerMonth")}</span>${gradeEl(r.g,false)}</div>
  </div>
  <div class="c-chips">${top?`<span class="badge">${badgeL(S.sort)}</span>`:""}${near?r.why.map(w=>`<span class="chip why">${esc(w)}</span>`).join(""):""}<span class="chip cond">${condTxt(s)}</span><span class="chip">${fuelL(s.f)}</span><span class="chip">${typeL(m.t)}</span>${I.lux>1?`<span class="chip lvl">${t("luxLbl")}: ${esc(lvlName("lux",lvlN(s.lux)))}</span>`:""}${I.sport>1?`<span class="chip lvl">${t("sportLbl")}: ${esc(lvlName("sport",lvlN(s.sport)))}</span>`:""}${s.awd?`<span class="chip">${t("awd")}</span>`:""}${s.r?`<span class="chip">${t("range",kmTxt(s.r))}</span>`:""}${m.to?`<span class="chip">${t("usedOnly")}</span>`:""}${LEASE[m.id]?`<span class="chip">${t("leaseChip",kr(LEASE[m.id].fee))}${t("mo")}</span>`:""}</div>
  <dl class="stats">
    <div><dt>${s.age?t("buyUsed"):t("buyNew")}</dt><dd>${kr(s.p)}</dd></div>
    <div><dt>${t("residAfter",I.years)}</dt><dd>${kr(k.resid)}</dd></div>
    <div><dt>${t("totalN",I.years)}</dt><dd>${kr(k.total)}</dd></div>
    <div><dt>${t("lDep")}</dt><dd>${kr(k.depM)}<small> ${t("mo")}</small></dd></div>
    <div><dt>${t("lRun")}</dt><dd>${kr(k.runM)}<small> ${t("mo")}</small></dd></div>
  </dl>
  <div class="cbar" role="img" aria-label="${esc(aria)}">${seg.map(([n,,v])=>`<i style="width:${(v/k.total*100).toFixed(2)}%;background:var(--c-${n})"></i>`).join("")}</div>
  <div class="c-foot"><span class="muted small">${t("variants",variants,ny)}</span><button type="button" class="more" data-open="${m.id}" id="more-${m.id}">${t("more")}${arrow}</button></div>
</li>`;
}
const outRow=r=>`<li><button type="button" class="orow" id="out-${r.m.id}" data-open="${r.m.id}"><span class="on">${esc(fullName(r.m))} ${r.s.year}${r.thin?thinMark():""}<small>${r.s.age?t("usedS"):t("newS")} · ${esc(names(r.s))}</small></span><span class="ow">${r.why.map(w=>`<span>${esc(w)}</span>`).join("")}</span><span class="om">${kr(r.k.month)}<small> ${t("mo")}</small></span></button></li>`;

/* Förslag att sänka lyx- eller sportnivån: högsta lägre nivå som ger träffar */
function lvlTips(I,tips,fits){
  [["lux","tLux"],["sport","tSport"]].forEach(([key,tk])=>{
    if(I[key]<=1)return;
    for(let lv=I[key]-1;lv>=1;lv--){
      const R=evaluate(Object.assign({},I,{[key]:lv}));
      const n=fits?R.ok.length:R.rows.filter(r=>!r.hide&&(!S.fuels.size||S.fuels.has(r.s.f))).length;
      if(n){tips.push({a:key,v:lv,t:t(tk,lv,fits?n:0)});break}
    }
  });
}
function suggestions(E){
  const I=E.I,tips=[];
  const pool=E.rows.filter(r=>!r.hide&&(!S.fuels.size||S.fuels.has(r.s.f)));
  if(!pool.length){
    if(I.type!=="Alla")tips.push({a:"type",t:t("tAllTypes")});
    if(S.fuels.size)tips.push({a:"fuels",t:t("tAllFuels")});
    if(I.cond!=="alla")tips.push({a:"cond",t:t("tUsed")});
    lvlTips(I,tips,false);
    const cr=[];if(I.type!=="Alla")cr.push(t("cType"));if(S.fuels.size)cr.push(t("cFuel"));if(I.lux>1)cr.push(t("cLux"));if(I.sport>1)cr.push(t("cSport"));
    const x=cr.length>1?cr.slice(0,-1).join(", ")+t("and")+cr[cr.length-1]:cr[0];
    return{t:t("noCombo"),p:cr.length?t("noComboP",x):t("noComboP0"),tips};
  }
  if(I.minGrade!=="E")tips.push({a:"grade",t:t("tGrade")});
  if(I.cond==="ny")tips.push({a:"cond",t:t("tUsed")});
  lvlTips(I,tips,true);
  const fitP=pool.filter(r=>!I.maxP||r.s.p<=I.maxP).sort((a,b)=>a.k.month-b.k.month);
  if(fitP.length){const n=Math.min(3,fitP.length),v=Math.ceil(fitP[n-1].k.month/100)*100;tips.push({a:"month",v,t:t("tMonth",kr(v),n)})}
  const fitM=pool.filter(r=>!I.maxM||r.k.month<=I.maxM).sort((a,b)=>a.s.p-b.s.p);
  if(fitM.length){const n=Math.min(3,fitM.length),v=Math.ceil(fitM[n-1].s.p/5000)*5000;tips.push({a:"price",v,t:t("tPrice",kr(v),n)})}
  for(let y=I.years+1;y<=10;y++){
    const c=pool.filter(r=>(!I.maxP||r.s.p<=I.maxP)&&(!I.maxM||costs(r.s,y,I.mil,I.pr).month<=I.maxM)).length;
    if(c){tips.push({a:"years",v:y,t:t("tYears",y,c)});break}
  }
  if(!fitP.length&&!fitM.length){const b=pool.slice().sort((x,y)=>x.k.month-y.k.month)[0];tips.push({a:"both",p:Math.ceil(b.s.p/5000)*5000,m:Math.ceil(b.k.month/100)*100,t:t("tCheap",fullName(b.m))})}
  return{t:t("noFit"),p:t("noFitP"),tips};
}

function renderSide(E){
  TYPES.forEach(x=>{const el=$("cnt-"+x);if(el)el.textContent=E.counts[x]});
  $("yearsOut").textContent=t("yearsN",E.I.years);
  const I=E.I,n=E.ok.length;
  $("headline").textContent=t("headline",n);
  renderMf();
  $("jump").textContent=t("jump",n);
  const f=S.fuels.size?FUEL_ORDER.filter(x=>S.fuels.has(x)).map(fuelL).join(", "):t("allFuels");
  const cd=I.cond==="ny"?t("onlyNew"):I.cond==="beg"?t("usedFrom",I.minYear):t("bothFrom",I.minYear);
  const lv=[["lux","luxLbl"],["sport","sportLbl"]].filter(([k])=>I[k]>1).map(([k,l])=>" · "+t("lvlSub",t(l),lvlName(k,I[k]),I[k]===5)).join("");
  const ex=(I.minRange?" · "+t("lvlSubRange",kmTxt(I.minRange)):"")+(I.awd?" · "+t("lvlSubAwd"):"");
  $("subline").textContent=`${I.type==="Alla"?t("allTypes"):typeL(I.type)}${lv}${ex} · ${cd} · ${f} · ${t("yearsN",I.years)} · ${t("perYear",distTxt(I.mil))}`;
  ["lux","sport"].forEach(k=>{const o=lvlOut(k,I[k]);$(k+"Out").textContent=o;$(k).setAttribute("aria-valuetext",o)});
  renderPriceBox(I);
}
/* hur långt en bil ligger från dina ramar: hur mycket den går över maxpris och månadsbudget (i andel), plus andra avvikelser */
function nearest(E){
  const I=E.I,d=r=>(I.maxP?Math.max(0,r.s.p/I.maxP-1):0)+(I.maxM?Math.max(0,r.k.month/I.maxM-1):0)+.5*r.why.filter(w=>!/kr/.test(w)).length;
  return E.out.slice().sort((a,b)=>d(a)-d(b)||a.k.month-b.k.month);
}
function renderList(E){
  $("list").innerHTML=E.ok.slice(0,S.shown).map((r,i)=>card(r,i,E.I)).join("");
  const rest=E.ok.length-S.shown,pg=$("pager");
  if(rest>0){pg.innerHTML=`<button type="button" class="more" id="moreCars">${t("moreCars",Math.min(PAGE,rest),rest)}</button>`;pg.hidden=false}else{pg.innerHTML="";pg.hidden=true}
  const em=$("empty");
  if(!E.ok.length){
    const sg=suggestions(E);S.tips=sg.tips;
    em.innerHTML=`<p class="e-t">${esc(sg.t)}</p><p>${esc(sg.p)}</p>${sg.tips.length?`<div class="e-tips">${sg.tips.map((x,i)=>`<button type="button" class="tip" id="tip-${i}" data-tip="${i}">${esc(x.t)}</button>`).join("")}</div>`:""}`;
    em.hidden=false;
  }else{em.hidden=true;em.innerHTML="";S.tips=[]}
  /* inget passar: de bilar som ligger närmast dina ramar som kort, och listan utanför ramarna i samma ordning */
  const near=E.ok.length?[]:nearest(E);
  if(near.length)em.innerHTML+=`<h3 class="near-h">${esc(t("nearH"))}</h3><ul class="cards near">${near.slice(0,3).map((r,i)=>card(r,i,E.I,true)).join("")}</ul>`;
  const out=near.length?near.slice(3):E.out,show=S.showAllOut?out:out.slice(0,5);
  const nOld=E.I.minYear>OLDEST?E.rows.filter(r=>r.tooOld&&r.anyFuel&&(E.I.type==="Alla"||r.m.t===E.I.type)).length:0;
  $("out").innerHTML=(out.length?`<h3>${t("outTitle")} <span class="muted">(${out.length})</span></h3><ul class="olist">${show.map(outRow).join("")}</ul>${out.length>5?`<button type="button" class="link" id="outMore">${S.showAllOut?t("fewer"):t("showAll",out.length)}</button>`:""}`:"")
    +(nOld?`<p class="oldhint"><button type="button" class="link" id="showOld">${t("showOld",nOld,OLDEST)}</button></p>`:"");
}

/* ---------- Detaljvy ---------- */
function defaultCmp(E,id){
  const o=E.ok.find(r=>r.m.id!==id);if(o)return o.m.id;
  const any=E.rows.find(r=>r.m.id!==id&&!r.hide)||E.rows.find(r=>r.m.id!==id);
  return any.m.id;
}
/* När slutar bilen bli billigare? Alla modeller som säljs nya, köpta nya och ägda i 20 år med 1 250 mil per år:
   medianen per bilens ålder av månadskostnaden det året, värdeminskningen och reparationer plus service. */
let AGE_P=null;
function ageProfile(){
  if(AGE_P)return AGE_P;
  const pr={B:FUEL_SNAPSHOT.pB,D:FUEL_SNAPSHOT.pD,E:FUEL_SNAPSHOT.pE},mil=1250,N=20,by=[...Array(N)].map(()=>({t:[],d:[],r:[]})),cross=[];
  const med=a=>{const b=a.slice().sort((x,y)=>x-y),h=b.length>>1;return b.length%2?b[h]:(b[h-1]+b[h])/2};
  for(const m of MODELS){
    if(m.to)continue;
    const s=build(m,m.g.map(()=>0),NOW);let p=null,cx=null;
    for(let i=1;i<=N;i++){
      const c=costs(s,i,mil,pr),d=p?{t:c.total-p.total,d:c.dep-p.dep,r:c.svc-p.svc+c.rep-p.rep}:{t:c.total,d:c.dep,r:c.svc+c.rep};
      by[i-1].t.push(d.t/12);by[i-1].d.push(d.d/12);by[i-1].r.push(d.r/12);
      if(cx==null&&i>1&&d.r>d.d)cx=i-1;p=c;
    }
    cross.push(cx==null?N:cx);
  }
  const rows=by.map((v,a)=>({a,t:med(v.t),d:med(v.d),r:med(v.r)}));
  return AGE_P={rows,cross:Math.round(med(cross)),n:cross.length};
}
function ageHtml(){
  const P=ageProfile(),R=P.rows.slice(1),c=P.rows[P.cross];
  const W=420,H=206,L=46,Rm=8,TP=20,B=28,iw=W-L-Rm,ih=H-TP-B,max=Math.ceil(Math.max(...R.map(x=>x.t))/1000)*1000;
  const X=a=>L+(a-1)/(R.length-1)*iw,Y=v=>TP+ih-v/max*ih;
  let g="";for(let v=0;v<=max;v+=1000)g+=`<line class="ax" x1="${L}" x2="${W-Rm}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text class="axt" x="${L-6}" y="${(Y(v)+3.5).toFixed(1)}" text-anchor="end">${nf.format(v)}</text>`;
  for(const a of [1,5,10,15,R.length])g+=`<text class="axt" x="${X(a).toFixed(1)}" y="${H-10}" text-anchor="middle">${a}</text>`;
  const line=(k,cl)=>`<polyline fill="none" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" style="stroke:${cl}" points="${R.map(x=>X(x.a).toFixed(1)+","+Y(x[k]).toFixed(1)).join(" ")}"/>`;
  const cx=X(P.cross);
  const svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t("ageAria",P.cross))}">${g}<line x1="${cx.toFixed(1)}" x2="${cx.toFixed(1)}" y1="${TP}" y2="${TP+ih}" stroke="var(--muted)" stroke-dasharray="3 3"/>${line("t","var(--ink)")}${line("d","var(--c-dep)")}${line("r","var(--c-svc)")}<text class="axt" x="${W-Rm}" y="${TP-4}" text-anchor="end">${t("ageAxis")}</text></svg>`;
  const lg=[["var(--ink)",t("ageTot")],["var(--c-dep)",t("lDep")],["var(--c-svc)",t("lSvc")]].map(([cl,n])=>`<li><i style="background:${cl}"></i>${esc(n)}</li>`).join("");
  return `<p>${esc(t("ageP",P.cross,kr(c.d),kr(c.r),kr(c.t),kr(P.rows[P.rows.length-1].t),P.n,P.rows[P.rows.length-1].a))}</p>${svg}<ul class="agelg">${lg}</ul>`;
}
function fillAge(){document.querySelectorAll(".agecurve").forEach(el=>{el.innerHTML=ageHtml()})}
function costChart(s,I){
  const vals=[];for(let y=1;y<=10;y++){const c=costs(s,y,I.mil,I.pr);vals.push({y,dep:c.depM,run:c.runM,tot:c.month})}
  const max=Math.max(...vals.map(v=>v.tot));
  const raw=max/3,pw=Math.pow(10,Math.floor(Math.log10(raw))),nm=raw/pw,step=(nm<=1?1:nm<=2?2:nm<=5?5:10)*pw;
  const top=Math.ceil(max/step)*step;
  const W=420,H=210,L=50,R=8,TP=24,B=30,iw=W-L-R,ih=H-TP-B,bw=iw/10*.62;
  let g="";
  for(let v=0;v<=top+1e-6;v+=step){const y=TP+ih-v/top*ih;g+=`<line class="ax" x1="${L}" x2="${W-R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}"/><text class="axt" x="${L-6}" y="${(y+3.5).toFixed(1)}" text-anchor="end">${nf.format(v)}</text>`}
  let bars="";
  vals.forEach((v,i)=>{
    const x=L+i*iw/10+(iw/10-bw)/2,hd=v.dep/top*ih,hr=v.run/top*ih,y0=TP+ih,on=v.y===I.years;
    bars+=`<g opacity="${on?1:.42}"><rect class="cb-dep" x="${x.toFixed(1)}" y="${(y0-hd).toFixed(1)}" width="${bw.toFixed(1)}" height="${hd.toFixed(1)}" rx="1.5"/><rect class="cb-run" x="${x.toFixed(1)}" y="${(y0-hd-hr).toFixed(1)}" width="${bw.toFixed(1)}" height="${hr.toFixed(1)}" rx="1.5"/></g>`;
    bars+=`<text class="axt" x="${(x+bw/2).toFixed(1)}" y="${H-12}" text-anchor="middle"${on?' style="fill:var(--ink);font-weight:600"':""}>${v.y}</text>`;
    if(on){const lx=Math.min(Math.max(x+bw/2,L+34),W-R-34);bars+=`<text class="vlab" x="${lx.toFixed(1)}" y="${(y0-hd-hr-7).toFixed(1)}" text-anchor="middle">${kr(v.tot)}</text>`}
  });
  const desc=t("chDesc",vals.map(v=>`${t("yearsN",v.y)}: ${kr(v.tot)}`).join(", "));
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(desc)}">${g}${bars}<text class="axt" x="${W-R}" y="${H-1}" text-anchor="end">${t("yrAxis")}</text></svg>`;
}
function cmpTable(a,b,I){
  const A=a.s,B=b.s;
  const row=(label,va,vb,fv,better,fd,nt)=>{
    fd=fd||fv;let d='<td class="n">–</td>';
    if(better&&va!=null&&vb!=null){const diff=va-vb;if(Math.abs(diff)<(fv===kr?1:1e-6))d=`<td class="n">${t("same")}</td>`;else{const good=better>0?diff>0:diff<0;d=`<td class="${good?"g":"b"}">${diff>0?"+":"−"}${fd(Math.abs(diff))}</td>`}}
    return `<tr><th scope="row">${label}</th><td>${va==null?(nt||"–"):fv(va)}</td><td>${vb==null?(nt||"–"):fv(vb)}</td>${d}</tr>`;
  };
  const txt=(label,va,vb)=>`<tr><th scope="row">${label}</th><td>${va}</td><td>${vb}</td><td class="n"></td></tr>`;
  let h=txt(t("rYear"),`${A.year} · ${A.age?t("usedL"):t("newL")}`,`${B.year} · ${B.age?t("usedL"):t("newL")}`)
   +row(t("rMil"),A.mil,B.mil,distTxt,-1)
   +row(t("rMonth"),a.k.month,b.k.month,kr,-1)
   +row(t("rPrice"),A.p,B.p,kr,-1)
   +row(t("rResid",I.years),a.k.resid,b.k.resid,kr,1)
   +row(t("rDep"),a.k.depM,b.k.depM,kr,-1)
   +row(t("rRun"),a.k.runM,b.k.runM,kr,-1)
   +row(t("rFuelMo"),a.k.fuel/a.k.mo,b.k.fuel/b.k.mo,kr,-1)
   +row(t("rSvcMo"),a.k.svc/a.k.mo,b.k.svc/b.k.mo,kr,-1)
   +row(t("rTax"),A.age<3?A.tax3:A.tax,B.age<3?B.tax3:B.tax,v=>kr(v)+t("perYr"),-1,kr)
   +txt(t("rFuel"),fuelL(A.f)+(A.awd?", 4x4":""),fuelL(B.f)+(B.awd?", 4x4":""))
   +txt(t("rCons"),cons(A),cons(B));
  if(A.r||B.r)h+=row(t("rRange"),A.r||null,B.r||null,kmTxt,1);
  h+=row(t("rTrunk"),A.trunk,B.trunk,v=>nf.format(v)+" l",1)
   +row(t("rHp"),A.hp,B.hp,v=>nf.format(v)+" "+t("hp"),1)
   +row(t("rAcc"),A.acc,B.acc,v=>nf1.format(v)+" s",-1)
   +row("Euro NCAP",A.ncap,B.ncap,v=>t("of5",v),1,v=>t("stars",v),t("noRating"))
   +row(t("gQual"),qualPts(A),qualPts(B),v=>t("of5",v),1,v=>t("steps",v))
   +row(t("rWar"),A.warLeft,B.warLeft,v=>t("yrs",v),1)
   +row(t("gradeLbl"),a.g.score,b.g.score,v=>`${letterOf(v)} (${signed(v)})`,1,v=>`${v} ${t("ptsWord")}`);
  const lvRow=(k,va,vb)=>{const x=lvlN(va),y=lvlN(vb),d=x-y;return `<tr><th scope="row">${t(k==="lux"?"rLux":"rSport")}</th><td>${esc(lvlName(k,x))}</td><td>${esc(lvlName(k,y))}</td><td class="n">${d?(d>0?"+":"−")+t("steps",Math.abs(d)):t("same")}</td></tr>`};
  const nmRow=(label,x,y,names)=>{const d=x-y;return `<tr><th scope="row">${label}</th><td>${esc(names[x-1])}</td><td>${esc(names[y-1])}</td><td class="${d>0?"g":d<0?"b":"n"}">${d?(d>0?"+":"−")+t("steps",Math.abs(d)):t("same")}</td></tr>`};
  h+=nmRow(t("gDesign"),A.design,B.design,t("designNames"))+nmRow(t("gComf"),Math.round(A.comf),Math.round(B.comf),t("comfNames"))+lvRow("lux",A.lux,B.lux)+lvRow("sport",A.sport,B.sport);
  const an=`${esc(mName(a.m))} ${A.year}`,bn=`${esc(mName(b.m))} ${B.year}`;
  return `<div class="cmphead" aria-hidden="true"><span>${an}</span><span>${bn}</span><span>${t("diff")}</span></div><div class="twrap"><table><thead><tr><th scope="col"><span class="muted">${t("cmp")}</span></th><th scope="col">${an}</th><th scope="col">${bn}</th><th scope="col">${t("diff")}</th></tr></thead><tbody>${h}</tbody></table></div>`;
}
function renderDetail(E){
  const r=E.byId[S.openId];if(!r)return;
  const{m,s,k}=r,I=E.I,dlg=$("dlg"),st=dlg.scrollTop;
  const status=r.hide?{c:"warn",t:t("stNot",r.hide)}:r.why.length?{c:"warn",t:t("stOut",r.why.join(", "))}:{c:"good",t:t("stPlace",r.pos,E.ok.length)+(r.pos===1?" · "+badgeL(S.sort):"")};
  const optX=(as,ak,on)=>{const dp=as.p-s.p,dm=ak.month-k.month;return on?`${kr(as.p)} · ${kr(ak.month)}${t("mo")}`:`<span class="${dp<0?"neg":""}">${signKr(dp)}</span> · <span class="${dm<0?"neg":""}">${signKr(dm)}${t("mo")}</span>`};
  const allowedY=yearsFor(m,I);
  const yearGrp=`<fieldset class="grp"><legend>${t("yearGrp")}</legend><div class="opts">${allYears(m).map(y=>{
      const as=build(m,s.res,y),ak=costs(as,I.years,I.mil,I.pr),on=s.year===y,off=!allowedY.includes(y);
      const d=as.age?t("yUsed",distTxt(as.mil),t("warLeft",as.warLeft)):t("yNew",m.war,WAR_MIL[m.b]||0);
      return `<label class="opt${on?" on":""}${off?" off":""}" for="oy-${y}"><input type="radio" name="yr" id="oy-${y}" value="${y}"${on?" checked":""}><span class="o-top"><span class="o-n">${y}${as.age?"":t("newTag")}${thinYear(m,y)?thinMark():""}</span>${on?`<span class="o-sel">${t("sel")}</span>`:""}</span><span class="o-d">${esc(d)}</span><span class="o-x">${optX(as,ak,on)}</span>${off?`<span class="o-off">${t("outSel")}</span>`:""}</label>`;
    }).join("")}</div></fieldset>`;
  const groups=yearGrp+m.g.map((g,gi)=>`<fieldset class="grp"><legend>${esc(grpL(g.k))}</legend><div class="opts">${g.o.map((o,oi)=>{
      if(!availIn(o,s.year))return `<label class="opt off" aria-disabled="true"><span class="o-top"><span class="o-n">${esc(optName(o))}</span></span><span class="o-d">${esc(optDesc(o))}</span><span class="o-off">${o.y&&s.year<o.y?t("fromYear",o.y):t("toYear",o.to)}</span></label>`;
      const alt=[...s.res];alt[gi]=oi;const as=build(m,alt,s.year),ak=costs(as,I.years,I.mil,I.pr);
      const on=s.res[gi]===oi;
      const off=gi===0&&S.fuels.size>0&&!S.fuels.has(o.f);
      return `<label class="opt${on?" on":""}${off?" off":""}" for="o-${gi}-${oi}"><input type="radio" name="g-${gi}" id="o-${gi}-${oi}" value="${oi}"${on?" checked":""}><span class="o-top"><span class="o-n">${esc(optName(o))}</span>${on?`<span class="o-sel">${t("sel")}</span>`:""}</span><span class="o-d">${esc(optDesc(o))}</span><span class="o-x">${optX(as,ak,on)}</span>${off?`<span class="o-off">${t("outFuel")}</span>`:""}</label>`;
    }).join("")}</div></fieldset>`).join("");
  const parts=[["dep",t("lDep"),k.dep],["fuel",t("lFuel"),k.fuel],["svc",t("lSvc"),k.svc],["ins",t("lIns"),k.ins],["tax",t("lTax"),k.tax]];
  if(k.cap)parts.push(["cap",t("lCap"),k.cap]);
  const pmax=Math.max(...parts.map(p=>p[2]));
  const cmpId=(S.cmpId&&S.cmpId!==m.id&&E.byId[S.cmpId])?S.cmpId:defaultCmp(E,m.id);
  const ref=E.byId[cmpId];
  const inList=E.ok.filter(x=>x.m.id!==m.id),others=E.rows.filter(x=>x.m.id!==m.id&&!inList.includes(x)).sort((a,b)=>fullName(a.m).localeCompare(fullName(b.m),LANG));
  const opt=x=>`<option value="${x.m.id}"${x.m.id===cmpId?" selected":""}>${x.pos?`#${x.pos} `:""}${esc(fullName(x.m))} ${x.s.year}</option>`;
  /* malus bara de år som är kvar av bilens tre första */
  const taxNote=s.tax3===s.tax||s.age>=3?t("taxSame",kr(s.tax)):s.age?t("taxLeft",kr(s.tax3),3-s.age,kr(s.tax)):t("taxDiff",kr(s.tax3),kr(s.tax));
  $("d-in").innerHTML=`
  <div class="d-bar d-wrap">
    <div><p class="brand">${esc(m.b)} · ${typeL(m.t)}</p><h2 id="d-title">${esc(mName(m))}<span class="yr">${s.year}</span>${thinYear(m,s.year)?thinMark():""}</h2>${thinYear(m,s.year)?`<p class="thin-note">${thinMark()} ${esc(t("thinNote",s.year))}</p>`:""}</div>
    <button type="button" class="close" id="d-close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>${t("close")}</button>
  </div>
  <div class="d-body d-wrap">
    <div class="d-hero">
      <div class="d-pic">${carPic(m,false,true)}${picCredit(m)}</div>
      <div>
        <p class="status ${status.c}">${esc(status.t)}</p>
        <div class="d-month"><strong>${kr(k.month)}</strong><span>${t("monthIf",I.years)}</span></div>
        ${gradeEl(r.g,true)}
        <div class="lvls">${lvBar("lux",s.lux)}${lvBar("sport",s.sport)}</div>
        <div class="d-chips"><span class="chip cond">${condTxt(s)}</span>${m.to?`<span class="chip">${t("made",m.from,m.to)}</span><span class="chip">${t("lastNew",kr(s.pNew))}</span>`:s.age?`<span class="chip">${t(s.opts.some(o=>o.to)?"newEquiv":"newToday",kr(s.pNew))}</span>`:""}<span class="chip">${esc(names(s))}</span><span class="chip">${fuelL(s.f)}</span>${s.awd?`<span class="chip">${t("awd")}</span>`:""}<span class="chip">${esc(t("consReal",cons(s)))}</span><span class="chip">${esc(t("consOff",consOff(s),s.cyc))}</span>${s.r?`<span class="chip">${s.r<s.rNew?t("rangeUsed",kmTxt(s.r),kmTxt(s.rNew)):t("range",kmTxt(s.r))}</span>`:""}</div>
        <dl class="dl">
          <div><dt>${s.age?t("priceUsed"):t("priceNew")}</dt><dd>${kr(s.p)}</dd></div>
          <div><dt>${t("residAfter",I.years)}</dt><dd>${kr(k.resid)}</dd></div>
          <div><dt>${t("milEndL")}</dt><dd class="txt">${esc(t("milEndV",distTxt(k.milEnd),distTxt(k.milTyp),k.milF))}</dd></div>
          <div><dt>${t("totalOn",I.years)}</dt><dd>${kr(k.total)}</dd></div>
          <div><dt>${t("gEnergy")}</dt><dd>${energyTxt(r.g.ePerMil)}</dd></div>
          <div><dt>${t("depMo")}</dt><dd>${kr(k.depM)}</dd></div>
          <div><dt>${t("runMo")}</dt><dd>${kr(k.runM)}</dd></div>
          ${k.adb?`<div><dt>${t("adbL")}</dt><dd>${esc(t("adbV",kr(k.adb/k.mo)))}</dd></div>`:""}
          ${s.f==="E"||s.f==="P"?`<div><dt>${t("sohL")}</dt><dd>${t("sohV",Math.round(s.soh*100))}</dd></div><div><dt>${t("bwL")}</dt><dd class="txt">${esc(t("bwV",s.bw[0],distTxt(s.bw[1]),s.age<s.bw[0]&&s.mil<s.bw[1]))}</dd></div>`:""}
          ${s.r?`<div><dt>${t("rNowL")}</dt><dd>${t("approx",kmTxt(s.r))}</dd></div><div><dt>${t("rRealL")}</dt><dd>${t("approx",kmTxt(s.rReal))}</dd></div>`:""}
        </dl>
        ${s.f==="E"||s.f==="P"?`<p class="note">${esc(t(s.f==="E"?"battNoteE":"battNoteP",Math.round(s.soh*100),kmTxt(s.rNew||0)))}</p>`:""}
      </div>
    </div>
    <section aria-labelledby="cfg-h">
      <div class="sec-h"><div><h3 id="cfg-h">${t("cfgH")}</h3><p>${t("cfgP")}</p></div>${isCustom(m.id)?`<button type="button" class="d-reset" id="d-reset">${t("cfgReset")}</button>`:""}</div>
      ${groups}
    </section>
    ${mktSection(m,s)}
    ${gradeSection(r.g)}
    <div class="d-two">
      <section aria-labelledby="brk-h">
        <div class="sec-h"><h3 id="brk-h">${t("brkH")}</h3></div>
        <div class="brk">${parts.map(([c,l,v])=>`<div class="brow"><span>${l}</span><span class="btr"><i style="width:${(v/pmax*100).toFixed(1)}%;background:var(--c-${c})"></i></span><span class="bv">${kr(v/k.mo)}</span></div>`).join("")}<div class="brow sum"><span>${t("totMo")}</span><span></span><span class="bv">${kr(k.month)}</span></div></div>
        <p class="note">${taxNote} ${t("runNote")}${k.cap?" "+t("capNote",nf1.format(I.pr.R)):""}</p>
      </section>
      <section aria-labelledby="ch-h">
        <div class="sec-h"><h3 id="ch-h">${t("chH")}</h3></div>
        <div class="chart">${costChart(s,I)}</div>
        <div class="clg" aria-hidden="true"><span><i style="background:var(--c-dep)"></i>${t("lDep")}</span><span><i style="background:var(--c-run)"></i>${t("lRun")}</span></div>
        <p class="note">${t("chNote")}</p>
      </section>
    </div>
    ${leaseSection(m,I)}
    ${faultSection(m,s,k,I)}
    <section aria-labelledby="cmp-h">
      <div class="sec-h"><h3 id="cmp-h">${t("cmpH")}</h3>
        <label class="cmpsel" for="d-cmp">${t("cmpWith")} <select id="d-cmp">${inList.length?`<optgroup label="${esc(t("inList"))}">${inList.map(opt).join("")}</optgroup>`:""}<optgroup label="${esc(t("others"))}">${others.map(opt).join("")}</optgroup></select></label>
      </div>
      ${cmpTable(r,ref,I)}
    </section>
    <section class="pc" aria-label="${esc(t("proCon"))}">
      <div class="pro"><h4>${t("pro")}</h4><p>${esc(proTxt(m))}</p></div>
      <div class="con"><h4>${t("con")}</h4><p>${esc(conTxt(m))}</p></div>
    </section>
    ${SITECFG&&SITECFG.cars?`<p class="note"><a href="${SITECFG.cars}${m.id}/">${esc(t("factsLink",fullName(m)))}</a></p>`:""}
  </div>`;
  dlg.scrollTop=st;
}
function openDetail(id,opener){
  S.openId=id;S.cmpId=null;S.opener=opener||null;
  renderDetail(E);
  const dlg=$("dlg");
  if(!dlg.open){try{dlg.showModal()}catch(err){dlg.setAttribute("open","")}}
  dlg.scrollTop=0;
  const c=$("d-close");if(c)c.focus({preventScroll:true});
  if(SITECFG){const m=byModel[id];try{history.replaceState(null,"","?bil="+encodeURIComponent(id)+location.hash)}catch(e){}if(m)document.title=fullName(m)+" · CarDep"}
}
function closeDetail(){const dlg=$("dlg");if(dlg.open){if(dlg.close)dlg.close();else{dlg.removeAttribute("open");onClosed()}}}
function onClosed(){
  S.openId=null;S.cmpId=null;
  if(SITECFG){try{history.replaceState(null,"",location.pathname+location.hash)}catch(e){}if(SITECFG.title)document.title=SITECFG.title}
  const o=S.opener&&$(S.opener);S.opener=null;
  if(o)o.focus();
}

/* ---------- Uppdatering ---------- */
let E=null;
function update(){
  const ae=document.activeElement,fid=ae&&ae!==document.body&&ae.id?ae.id:null;
  E=evaluate();
  renderSide(E);renderList(E);
  if(S.openId)renderDetail(E);
  if(fid){const el=$(fid);if(el&&el!==document.activeElement)el.focus({preventScroll:true})}
  if(!$("qlist").hidden)runSearch();
}
const upd=()=>{S.shown=PAGE;update()};

/* ---------- Språkbyte ---------- */
function applyStatic(){
  document.documentElement.lang=LANG;
  document.querySelectorAll("[data-t]").forEach(el=>{el.textContent=t(el.dataset.t)});
  document.querySelectorAll("[data-th]").forEach(el=>{el.innerHTML=t(el.dataset.th)});
  if(!$("how").hidden)fillAge();
  document.querySelectorAll("[data-tp]").forEach(el=>{el.placeholder=t(el.dataset.tp)});
  document.querySelectorAll("[data-ta]").forEach(el=>{el.setAttribute("aria-label",t(el.dataset.ta))});
  try{if(window.matchMedia("(max-width:380px)").matches)$("q").placeholder=t("searchPhS")}catch(e){}
}
function renderChips(){
  const tv=(document.querySelector('input[name=type]:checked')||{}).value||DEF.type;
  const cv=(document.querySelector('input[name=cond]:checked')||{}).value||DEF.cond;
  $("types").innerHTML=TYPES.map(x=>`<label><input type="radio" name="type" id="type-${x}" value="${x}"${x===tv?" checked":""}><span>${typeL(x)}<small class="cnt" id="cnt-${x}"></small></span></label>`).join("");
  $("fuels").innerHTML=FUEL_ORDER.map(f=>`<label><input type="checkbox" name="fuel" id="fuel-${f}" value="${f}"${S.fuels.has(f)?" checked":""}><span>${fuelL(f)}</span></label>`).join("");
  $("conds").innerHTML=COND.map(v=>`<label><input type="radio" name="cond" id="cond-${v}" value="${v}"${v===cv?" checked":""}><span>${condL(v)}</span></label>`).join("");
  const gv=$("minGrade").value||DEF.minGrade;
  $("minGrade").innerHTML=[["E",t("gAll")],["A",t("gOnly","A")],["B",t("gOrBetter","B")],["C",t("gOrBetter","C")],["D",t("gOrBetter","D")]].map(([v,l])=>`<option value="${v}"${v===gv?" selected":""}>${esc(l)}</option>`).join("");
}
function dateTxt(iso){try{return new Date(iso+"T12:00:00").toLocaleDateString(LANG==="en"?"en-GB":"sv-SE",{day:"numeric",month:"short"})}catch(e){return iso}}
function isToday(iso){const d=new Date();return iso===d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function renderPriceBox(I){
  const cell=(k,unit)=>`${nf2.format(I.pr[k])}<small> ${unit}</small>${OWN["p"+k]?`<span class="own">${t("ownPrice")}</span>`:""}`;
  $("fbvB").innerHTML=cell("B",t("curL"));$("fbvD").innerHTML=cell("D",t("curL"));$("fbvE").innerHTML=cell("E",t("curKwh"));
  $("fbStatus").innerHTML=PRICES.live?`<span class="dot" aria-hidden="true"></span>${esc(isToday(PRICES.updated)?t("liveToday"):t("liveAt",dateTxt(PRICES.updated)))}`:esc(t("snapAt",dateTxt(PRICES.updated)));
  const cl=PRICES.chains||[],ch=cl.length>1?cl.slice(0,-1).join(", ")+t("and")+cl[cl.length-1]:cl.join("");
  $("fbSrc").textContent=(ch?t("srcFuel",ch)+", ":"")+t("srcEl",ZONE)+(taxBack(PRICES.updated,"B")?". "+t(PRICES.updated<TAX_STEPS[0][0]?"taxBackN":"taxIdxN"):"");
  $("fbReset").hidden=!(OWN.pB||OWN.pD||OWN.pE);
}
function writeInputs(v){
  $("maxPrice").value=nf.format(v.mp);$("maxMonth").value=nf.format(v.mm);
  $("mil").value=nf.format(Math.round(LANG==="en"?v.mil*10:v.mil));
  $("pB").value=nf2.format(v.pB);$("pD").value=nf2.format(v.pD);$("pE").value=nf2.format(v.pE);
  $("rate").value=nf1.format(v.rate||0);$("pub").value=nf.format(v.pub==null?PUB_SHARE:v.pub);
}
function readInputs(){const I=inputs();return{mp:I.maxP,mm:I.maxM,mil:I.mil,pB:I.pr.B,pD:I.pr.D,pE:I.pr.E,rate:I.pr.R,pub:I.pr.U}}
function setLang(l){
  if(l===LANG)return;
  if(SITECFG&&SITECFG.alt){location.href=SITECFG.alt+(S.openId?"?bil="+encodeURIComponent(S.openId):"");return}
  const v=readInputs();
  LANG=l;setFormats();writeInputs(v);
  try{localStorage.setItem("bk-lang",l)}catch(e){}
  applyStatic();renderChips();closeSearch();update();
}

/* ---------- Sök ---------- */
const q=$("q"),ql=$("qlist");let qItems=[],qActive=-1;
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
MODELS.forEach(m=>{
  const fu=m.g[0].o.flatMap(o=>[FUEL_L.sv[o.f],FUEL_L.en[o.f]]);
  m.hay=norm([m.b,m.n,m.ne||"",m.t,TYPE_L.en[m.t],...m.g.flatMap(g=>g.o.map(o=>o.n)),...fu].join(" "));
  m.nameN=norm(m.b+" "+m.n+" "+(m.ne||""));
});
function qStatus(r){
  if(r.pos)return`<span class="qs good">${t("qPlace",r.pos)}</span>`;
  if(r.hide)return`<span class="qs warn">${t("qNotSel")}</span>`;
  return`<span class="qs warn">${t("qOut")}</span>`;
}
function runSearch(){
  const v=norm(q.value.trim());
  if(!v){closeSearch();return}
  const toks=v.split(/\s+/);
  qItems=MODELS.filter(m=>toks.every(x=>m.hay.includes(x)))
    .sort((a,b)=>(b.nameN.includes(v)-a.nameN.includes(v))||(b.nameN.startsWith(toks[0])-a.nameN.startsWith(toks[0])))
    .slice(0,8);
  /* ingen träff: modellerna vars namn liknar det du skrev mest (stavfel, eller en modell vi inte har men ett märke vi har) */
  let fuzzy=false;
  if(!qItems.length){
    const bg=w=>{const a=[];for(let i=0;i<w.length-1;i++)a.push(w.slice(i,i+2));return a};
    const dice=(x,y)=>{const a=bg(x),b=bg(y);if(!a.length||!b.length)return x===y?1:0;let n=0;const c=b.slice();for(const g of a){const j=c.indexOf(g);if(j>=0){n++;c.splice(j,1)}}return 2*n/(a.length+b.length)};
    const words=m=>m.hay.split(/[^a-z0-9]+/).filter(Boolean);
    qItems=MODELS.map(m=>{const ws=words(m);return[m,toks.reduce((a,x)=>a+Math.max(...ws.map(w=>dice(x,w))),0)/toks.length]})
      .filter(([,sc])=>sc>=.5).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([m])=>m);
    fuzzy=qItems.length>0;
  }
  if(qActive>=qItems.length)qActive=qItems.length-1;
  ql.innerHTML=(fuzzy?`<li class="qhint" role="presentation">${esc(t("qNone",q.value.trim()))}. ${esc(t("qNear"))}</li>`:"")+(qItems.length?qItems.map((m,i)=>{
    const r=E.byId[m.id],fu=[...new Set(m.g[0].o.map(o=>fuelL(o.f)))].join(", ");
    const parts=[typeL(m.t),fu,m.to?t("qUsedOnly",m.from,m.to):t("qNewFrom",kr(newFrom(m)))];
    if(r.s.age)parts.push(t("qShown",r.s.year));
    parts.push(t("gradeShort",r.g.letter));
    return`<li role="option" id="qo-${i}" data-id="${m.id}" aria-selected="${i===qActive}"><span class="qn">${esc(fullName(m))}${r.thin?thinMark():""}</span><span class="qm">${esc(parts.join(" · "))}</span>${qStatus(r)}</li>`;
  }).join(""):`<li class="qempty" role="presentation">${esc(t("qNone",q.value.trim()))}</li>`);
  ql.hidden=false;q.setAttribute("aria-expanded","true");
  if(qActive>=0)q.setAttribute("aria-activedescendant","qo-"+qActive);else q.removeAttribute("aria-activedescendant");
}
function closeSearch(){ql.hidden=true;ql.innerHTML="";qActive=-1;q.setAttribute("aria-expanded","false");q.removeAttribute("aria-activedescendant")}
function pickSearch(id){q.value="";closeSearch();openDetail(id,"q")}
q.addEventListener("input",()=>{qActive=-1;runSearch()});
q.addEventListener("focus",()=>{if(q.value.trim())runSearch()});
q.addEventListener("keydown",e=>{
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){
    if(ql.hidden)runSearch();if(!qItems.length)return;e.preventDefault();
    qActive=e.key==="ArrowDown"?(qActive+1)%qItems.length:(qActive<=0?qItems.length-1:qActive-1);runSearch();
    const a=$("qo-"+qActive);if(a)a.scrollIntoView({block:"nearest"});
  }else if(e.key==="Enter"){
    e.preventDefault();if(qItems.length&&!ql.hidden)pickSearch(qItems[Math.max(0,qActive)].id);
  }else if(e.key==="Escape"){
    if(!ql.hidden){e.preventDefault();closeSearch()}else if(q.value){q.value=""}
  }
});
q.addEventListener("blur",()=>setTimeout(()=>{if(document.activeElement!==q)closeSearch()},120));
ql.addEventListener("mousedown",e=>e.preventDefault());
ql.addEventListener("click",e=>{const li=e.target.closest("li[data-id]");if(li)pickSearch(li.dataset.id)});

/* ---------- Start och händelser ---------- */
setFormats();
writeInputs({mp:DEF.maxPrice,mm:DEF.maxMonth,mil:DEF.mil,pB:PRICES.pB,pD:PRICES.pD,pE:basePrice("pE")});
applyStatic();renderChips();
$("minYear").innerHTML=Array.from({length:NOW-OLDEST},(_,i)=>NOW-1-i).map(y=>`<option value="${y}"${y===DEF.minYear?" selected":""}>${y}</option>`).join("");

$("langBtn").addEventListener("click",()=>setLang(LANG==="en"?"sv":"en"));
["change","input"].forEach(ev=>$("conds").addEventListener(ev,upd));
["change","input"].forEach(ev=>$("minYear").addEventListener(ev,upd));
["pB","pD","pE"].forEach(id=>$(id).addEventListener("input",()=>{OWN[id]=Math.abs(num($(id).value)-basePrice(id))>0.004}));
["years","maxPrice","maxMonth","mil","pB","pD","pE","rate","pub"].forEach(id=>$(id).addEventListener("input",upd));
["change","input"].forEach(ev=>$("minGrade").addEventListener(ev,upd));
$("fbEdit").addEventListener("click",()=>{
  const mf=$("mf");if(!mf.classList.contains("open")){mf.classList.add("open");$("mfBtn").setAttribute("aria-expanded","true");renderMf()}
  const el=$("pB");el.focus({preventScroll:true});el.scrollIntoView({block:"center",behavior:reduced()?"auto":"smooth"});
});
$("fbReset").addEventListener("click",()=>{["pB","pD","pE"].forEach(k=>{OWN[k]=false;$(k).value=nf2.format(basePrice(k))});upd()});
$("zone").value=ZONE;
$("age").value=AGE;
$("loc").value=LOC;
$("cov").value=COV;
$("cov").addEventListener("change",()=>{if($("cov").value in COV_F)COV=$("cov").value;try{localStorage.setItem("bk-cov",COV)}catch(e){}upd()});
$("loc").addEventListener("change",()=>{if($("loc").value in LOC_F)LOC=$("loc").value;try{localStorage.setItem("bk-loc",LOC)}catch(e){}upd()});
$("sell").value=SELL;
$("wheel").value=WHEEL;
$("wheel").addEventListener("change",()=>{if($("wheel").value in WHEEL_F)WHEEL=$("wheel").value;try{localStorage.setItem("bk-wheel",WHEEL)}catch(e){}upd()});
$("sell").addEventListener("change",()=>{if($("sell").value in SELL_F)SELL=$("sell").value;try{localStorage.setItem("bk-sell",SELL)}catch(e){}upd()});
$("age").addEventListener("change",()=>{if($("age").value in AGE_F)AGE=$("age").value;try{localStorage.setItem("bk-age",AGE)}catch(e){}upd()});
$("zone").addEventListener("change",()=>{if(ZONES.includes($("zone").value))ZONE=$("zone").value;try{localStorage.setItem("bk-zone",ZONE)}catch(e){}
  if(!OWN.pE)$("pE").value=nf2.format(basePrice("pE"));upd()});
["maxPrice","maxMonth","mil"].forEach(id=>$(id).addEventListener("blur",()=>{const v=num($(id).value);if(v)$(id).value=nf.format(v)}));
["change","input"].forEach(ev=>$("types").addEventListener(ev,upd));
["lux","sport","minRange"].forEach(id=>$(id).addEventListener("input",upd));
$("awdOnly").addEventListener("change",upd);
/* låga gränser (t.ex. 60 000 kr eller 2 500 kr/mån): finns inga bilar i ditt urval visas alla biltyper och årsmodeller från 2005,
   där de billigaste bilarna finns */
function widenIfEmpty(){
  if(E.ok.length)return;
  const I=inputs();if(I.type==="Alla"&&I.minYear<=OLDEST)return;
  if(!evaluate(Object.assign({},I,{type:"Alla",minYear:OLDEST})).ok.length)return;
  $("type-Alla").checked=true;$("minYear").value=OLDEST;update();
}
["maxPrice","maxMonth"].forEach(id=>$(id).addEventListener("input",widenIfEmpty));
$("minRange").addEventListener("blur",()=>{const v=num($("minRange").value);$("minRange").value=v?nf.format(v):""});
["change","input"].forEach(ev=>$("fuels").addEventListener(ev,()=>{S.fuels=new Set([...document.querySelectorAll("input[name=fuel]:checked")].map(i=>i.value));upd()}));
$("f").addEventListener("submit",e=>e.preventDefault());
$("resetF").addEventListener("click",()=>{
  $("years").value=DEF.years;ZONE="SE3";$("zone").value=ZONE;try{localStorage.removeItem("bk-zone")}catch(e){}
  AGE="31";$("age").value=AGE;try{localStorage.removeItem("bk-age")}catch(e){}
  LOC="avg";$("loc").value=LOC;try{localStorage.removeItem("bk-loc")}catch(e){}
  COV="hel";$("cov").value=COV;try{localStorage.removeItem("bk-cov")}catch(e){}
  SELL="priv";$("sell").value=SELL;try{localStorage.removeItem("bk-sell")}catch(e){}
  WHEEL="self";$("wheel").value=WHEEL;try{localStorage.removeItem("bk-wheel")}catch(e){}
  writeInputs({mp:DEF.maxPrice,mm:DEF.maxMonth,mil:DEF.mil,pB:PRICES.pB,pD:PRICES.pD,pE:basePrice("pE")});
  OWN.pB=OWN.pD=OWN.pE=false;$("minGrade").value=DEF.minGrade;
  $("type-"+DEF.type).checked=true;$("cond-"+DEF.cond).checked=true;$("minYear").value=DEF.minYear;$("lux").value=1;$("sport").value=1;
  $("minRange").value="";$("awdOnly").checked=false;
  document.querySelectorAll("input[name=fuel]").forEach(i=>i.checked=false);S.fuels.clear();upd();
});
document.querySelectorAll(".seg button").forEach(b=>b.addEventListener("click",()=>{
  S.sort=b.dataset.sort;document.querySelectorAll(".seg button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));upd();
}));
$("mfBtn").addEventListener("click",e=>{const o=$("mf").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",String(o));renderMf()});
function renderMf(){
  const I=inputs(),n=(I.cond!=="alla")+(I.minYear!==DEF.minYear)+(S.fuels.size>0)+(Math.round(I.mil)!==DEF.mil)+(I.minGrade!=="E")+(OWN.pB||OWN.pD||OWN.pE)+(I.pr.R>0)+(I.pr.U!==PUB_SHARE)+(ZONE!=="SE3")+(AGE!=="31")+(LOC!=="avg")+(COV!=="hel")+(SELL!=="priv")+(WHEEL!=="self")+(I.lux>1)+(I.sport>1)+(I.minRange>0)+I.awd+(I.years!==DEF.years);
  $("rangeF").hidden=!S.fuels.has("E");
  $("mfBtn").textContent=($("mf").classList.contains("open")?t("mfLess"):t("mfMore"))+(n?t("mfSel",n):"");
}
$("jump").addEventListener("click",()=>{$("headline").scrollIntoView({block:"start",behavior:reduced()?"auto":"smooth"})});
$("howBtn").addEventListener("click",e=>{const p=$("how"),o=p.hidden;p.hidden=!o;e.currentTarget.setAttribute("aria-expanded",String(o));if(o)fillAge()});
document.querySelector(".results").addEventListener("click",e=>{
  const o=e.target.closest("[data-open]");
  if(o){openDetail(o.dataset.open,o.id);return}
  const tb=e.target.closest("[data-tip]");
  if(tb){
    const tip=S.tips[+tb.dataset.tip];if(!tip)return;
    if(tip.a==="month")$("maxMonth").value=nf.format(tip.v);
    else if(tip.a==="price")$("maxPrice").value=nf.format(tip.v);
    else if(tip.a==="years")$("years").value=tip.v;
    else if(tip.a==="type")$("type-Alla").checked=true;
    else if(tip.a==="cond")$("cond-alla").checked=true;
    else if(tip.a==="grade")$("minGrade").value="E";
    else if(tip.a==="lux"||tip.a==="sport")$(tip.a).value=tip.v;
    else if(tip.a==="fuels"){document.querySelectorAll("input[name=fuel]").forEach(i=>i.checked=false);S.fuels.clear()}
    else if(tip.a==="both"){$("maxMonth").value=nf.format(tip.m);$("maxPrice").value=nf.format(tip.p)}
    upd();const h=$("headline");if(h)h.scrollIntoView({block:"nearest",behavior:reduced()?"auto":"smooth"});
    return;
  }
  if(e.target.closest("#moreCars")){S.shown+=PAGE;update();return}
  if(e.target.closest("#outMore")){S.showAllOut=!S.showAllOut;update();return}
  if(e.target.closest("#showOld")){$("minYear").value=OLDEST;upd();const h=$("headline");if(h)h.scrollIntoView({block:"nearest",behavior:reduced()?"auto":"smooth"})}
});
const dlg=$("dlg");
dlg.addEventListener("close",onClosed);
dlg.addEventListener("click",e=>{
  if(e.target===dlg){closeDetail();return}
  if(e.target.closest("#d-close")){closeDetail();return}
  if(e.target.closest("#d-reset")){const id=S.openId;delete S.sel[id];delete S.year[id];S.userMotor.delete(id);update();const c=$("d-close");if(c)c.focus({preventScroll:true})}
});
const onDlgChange=e=>{
  const tg=e.target;
  if(tg.id==="d-cmp"){S.cmpId=tg.value;update();return}
  if(tg.id==="d-rate"){const v=num(tg.value);S.rate=Math.max(0,Math.min(20,Math.round(v*10)/10));update();return}
  if(tg.name==="yr"){S.year[S.openId]=+tg.value;update();return}
  if(tg.name&&tg.name.startsWith("g-")){
    const m=byModel[S.openId],gi=+tg.name.slice(2),oi=+tg.value;
    const r0=E&&E.byId[m.id],cur=r0?[...r0.s.res]:effSel(m);cur[gi]=oi;S.sel[m.id]=cur;if(gi===0)S.userMotor.add(m.id);
    update();
  }
};
let lastDlg="";
["change","input"].forEach(ev=>dlg.addEventListener(ev,e=>{const tg=e.target,key=tg.id+"="+tg.value+":"+(tg.checked??"");if(e.type==="input"&&tg.type!=="radio")return;if(key===lastDlg&&e.type==="change")return;lastDlg=key;onDlgChange(e);setTimeout(()=>{lastDlg=""},0)}));

update();
/* direktlänk till en modell, t.ex. ?bil=volvo-xc60 */
{const id=new URLSearchParams(location.search).get("bil");if(id&&E&&E.byId[id])openDetail(id)}

/* Dagsaktuella bränslepriser: läses från databasen (prices/current) när sidan körs som publicerad sida.
   Utan databas (sparad fil, utloggad besökare) används den inbäddade ögonblicksbilden. */
function validPrices(d){
  if(!d||typeof d!=="object")return null;
  const ok=(x,lo,hi)=>typeof x==="number"&&isFinite(x)&&x>=lo&&x<=hi;
  if(!ok(d.pB,8,45)||!ok(d.pD,8,45)||!ok(d.pE,.2,10))return null;
  if(typeof d.updated!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(d.updated))return null;
  const chains=Array.isArray(d.chains)?d.chains.filter(x=>typeof x==="string"&&x.length>0&&x.length<40).slice(0,6):[];
  const zone=typeof d.zone==="string"&&/^SE[1-4]$/.test(d.zone)?d.zone:"SE3";
  return{pB:d.pB,pD:d.pD,pE:d.pE,updated:d.updated,chains,zone,live:true};
}
function applyPrices(p){
  PRICES=p;
  ["pB","pD","pE"].forEach(k=>{if(!OWN[k])$(k).value=nf2.format(basePrice(k))});
  update();
}
(async()=>{
  let db=null;
  try{if(window.claude&&typeof window.claude.use==="function")db=await window.claude.use("db")}catch(e){db=null}
  if(!db)return;
  try{
    db.doc("prices/current").onSnapshot(snap=>{
      if(!snap||!snap.exists)return;
      const p=validPrices(snap.data());
      if(p)applyPrices(p);
    },()=>{});
  }catch(e){}
})();

;return __export();

function __export(){var I={years:5,mil:1250,pr:{B:FUEL_SNAPSHOT.pB,D:FUEL_SNAPSHOT.pD,E:FUEL_SNAPSHOT.pE},type:"Alla",cond:"alla",minYear:OLDEST,minGrade:"E",lux:1,sport:1,maxP:0,maxM:0};
var o={};MODELS.forEach(function(m){allYears(m).forEach(function(y){var s=build(m,effSel(m),y),k=costs(s,I.years,I.mil,I.pr),g=gradeOf(s,k,I);
o[m.id+" "+y]={m:k.month,g:g.letter,f:s.f}})});return JSON.stringify(o)}
})();
console.log(__OUT);