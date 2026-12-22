# Bildatabasen

Allt som är data om bilar ligger här. Kalkylatorns kod, texter och formler ligger i `kalkylator/bilkalkyl.html`.
`python3 bygg.py` sätter ihop dem till `app/bilkalkyl.html` (en genererad fil, ändra aldrig i den) och bygger sajten.

| Fil | Innehåll |
|---|---|
| `modeller/<märke>.js` | Bilmodellerna, en fil per märke |
| `marknad/<märke>.js` | Annonsdata per modell: begagnatpriser, värdeminskning, miltal (`MKT`) |
| `leasing.js` | Privatleasingerbjudanden |
| `foton.js` | Fotograf, licens och filnamn för bilfotona |
| `kallor/skv-nybilspriser.tsv.gz` | Skatteverkets nybilsprislista (personbilar, tillverkningsår 2008–2026) |

Skatter, avgifter och bränslepriser står i `kalkylator/bilkalkyl.html` (sök på `taxes`, `REG_FEE`, `FUEL_SNAPSHOT`), med källa i kommentaren bredvid.

## Verktyg

```
python3 verktyg/kontrollera.py              # kontrollerar hela databasen (körs också av bygg.py)
python3 verktyg/kontrollera.py bmw-x6       # bara en modell
python3 verktyg/nypriser.py BMW X6          # Skatteverkets listpriser för BMW-modeller med "X6" i namnet
python3 verktyg/nypriser.py BMW X6 --ar 2020-2026 --min
python3 verktyg/annonser.py marke BMW       # vilka annonssidor AutoUncle har för märket
python3 verktyg/annonser.py modell BMW/X6 --ar 2020-2026     # annonser per årsmodell, vilka motorer som är vanliga
python3 verktyg/marknad.py bmw-x6           # räknar fram annonsdata och skriver in den i marknad/bmw.js
python3 verktyg/marknad.py bmw-x6 --visa    # visar bara resultatet
python3 verktyg/ogonblicksbild.py fore.json # sparar alla kalkylens siffror; --jamfor fore.json efter.json visar skillnaden
```

## En modell

En generation av en bil är en modell. Kommer en ny generation blir det en ny modell, och den gamla får `to`.

```js
 {id:"bmw-x7",b:"BMW",n:"X7",t:"SUV",from:2019,p:1106100,col:"#33404d",dep:.15,ins:15600,svc:7200,trunk:750,ncap:null,rel:4,war:3,
  design:3.5,comf:5,luxAdj:1.5,shape:"suv E lux noclad",tr:"A",au:"BMW/X7",
  pro:"Sju riktiga sittplatser och mycket hög komfort.",con:"Mycket dyr att köpa, försäkra och köra.",
  pe:"Seven proper seats and very high comfort.",ce:"Very expensive to buy, insure and run.",
  g:[{k:"Motor",o:[{n:"xDrive40i 381",f:"B",c:9.8,hp:381,acc:5.8,awd:1,y:2023,skv:"2026 X7 xDrive40i"},
                   {n:"xDrive40d 352",p:40000,f:"D",c:8.1,hp:352,acc:5.9,awd:1,y:2023,skv:"2026 X7 xDrive40d"},
                   {n:"xDrive30d 265",p:-13000,f:"D",c:8.3,hp:265,acc:7.0,awd:1,to:2020,skv:"2020 X7 xDrive30d | 2020 X7 xDrive40i"}]}]},
```

(Hela exemplet med alla motorer står i `modeller/bmw.js`.)

Varje modell slutar med `},` och ligger i sitt märkes fil. Raderna får delas upp hur som helst.

| Fält | Betydelse |
|---|---|
| `id` | Unikt, små bokstäver, siffror och bindestreck. Ändra aldrig ett id som är publicerat (det är sidans adress och fotots filnamn). Äldre generationer får generationens nummer sist: `vw-golf-7`, `volvo-xc60-1`, `skoda-octavia-3`. Är id:t utan nummer redan upptaget av en äldre generation får den nya generationen numret: `peugeot-5008-3` |
| `b`, `n` | Märke och modellnamn som de visas. Två modeller får inte ha samma märke och namn: den äldre generationen får romersk siffra i namnet, som i `"V60 I"`, `"Octavia Kombi III"`, `"Golf VII"`. `ne` är namnet på engelska när det skiljer sig (`"3-serie Touring"` → `"3 Series Touring"`, `"Kombi"` → `"Estate"`) |
| `t` | Kaross: `SUV`, `Kombi`, `Sedan`, `Halvkombi` eller `Sportbil` |
| `from`, `to` | Första och sista årsmodell (`from` tidigast 2008, där Skatteverkets lista börjar). En modell som säljs ny i dag har inget `to`. Två generationer av samma modell får inte dela årsmodell: den nya börjar året efter att den gamla slutar |
| `p` | Nypris i kronor med moms för grundmotorn (den motor som saknar eget `p`), från Skatteverkets lista: senaste årsmodellens listpris. För en modell som slutat säljas: listpriset sista året den såldes |
| `col` | Färg på den ritade bilen (hex) |
| `dep` | Uppskattad årlig värdeminskning för bilklassen (0,08–0,22). Används bara när annonsdata saknas. Liknande modeller har: småbilar och Toyota 0,11–0,13, vanliga bensin- och dieselbilar 0,13–0,15, premium 0,15–0,17, elbilar 0,17–0,22 |
| `ins` | Helförsäkring för en ny bil, kr per år. Uppskattning: utgå från en liknande modell i samma märke och prisklass (omkring 1,7–2,0 procent av `p` för vanliga bilar, lägre andel för dyra). Kalkylatorn räknar själv ned premien för begagnade bilar |
| `svc` | Service, kr per år för en ny bil. Uppskattning: samma nivå som modellens andra generationer eller en liknande modell i samma märke. Kalkylatorn räknar själv upp den med bilens ålder |
| `trunk` | Bagage i liter med sätena uppe (tillverkarens uppgift). En motor kan ha eget `trunk` (laddhybrider har ofta mindre) |
| `ncap` | Euro NCAP-stjärnor, `null` om bilen inte är testad eller du inte vet |
| `rel` | Driftsäkerhet 1–5. Uppskattning: utgå från märkets övriga modeller |
| `war` | Nybilsgaranti i år |
| `design`, `comf` | Design och komfort 1–5 (halva steg går bra). Uppskattning |
| `luxAdj`, `spAdj` | Justering av lyx- och sportnivån mot märkets nivå (valfritt) |
| `shape` | Den ritade bilens form: kaross (`suv`, `cross`, `wagon`, `sedan`, `fastback`, `hatch`, `city`, `coupe`, `roadster`, `van`), storlek (`A`–`E`) och valfria ord (`lux`, `sp`, `noclad`, `tt`). Kopiera från en liknande modell |
| `nedc:1` | Sätts på modeller vars förbrukning (`c`) är mätt enligt NEDC: generationer som slutade säljas senast 2019, och generationer som såldes några år till men där de flesta motorerna bara har NEDC-värden (då ska alla motorer i modellen ha NEDC-värden). Den verkliga förbrukningen räknas då upp mer. Skatten räknas på NEDC-värdet till och med årsmodell 2019 och på NEDC-värdet × 1,21 från 2020, eftersom de bilarna beskattas på WLTP-värdet |
| `dr` | Drivning för motorer utan `awd`: `"F"` framhjulsdrift, `"R"` bakhjulsdrift. Kan också stå på en motor |
| `tr` | Växellåda: `"A"` automat, `"M"` manuell. Står på motorn (eller på modellen om alla motorer har samma). Finns motorn med båda: ange den som är vanligast i annonserna (`verktyg/marknad.py` skriver ut fördelningen) och ta priset för den växellådan. Elbilar och laddhybrider räknas alltid som automat. Utelämna om du inte vet |
| `bq`, `bw` | Batterikvalitet och batterigaranti `[år, mil]` för elbilar (valfritt) |
| `pro`, `con`, `pe`, `ce` | En mening för och en emot, på svenska och engelska |
| `au` | Annonssidorna hos AutoUncle som `verktyg/marknad.py` läser, t.ex. `"BMW/X6"` eller `"BMW/318,BMW/320,BMW/330e"`. Följs inte med till appen |
| `g` | Valen. Första gruppen är motorerna (`k:"Motor"`, eller `"Batteri och motor"` för rena elbilar). Sedan valfritt `Utrustning` med nivåer `{n, p, d}` |

### En motor

| Fält | Betydelse |
|---|---|
| `n` | Namn som det visas, med hästkrafter sist om det inte framgår: `"320d xDrive 190"`. Laddhybrider har ordet `laddhybrid` i namnet |
| `p` | Pristillägg mot grundmotorn (kan vara negativt). Grundmotorn har inget `p`. Modellens `p` + motorns `p` ska vara motorns listpris |
| `f` | `B` bensin, `D` diesel, `H` hybrid som inte laddas, `P` laddhybrid, `E` el |
| `c` | Förbrukning blandad körning, l/100 km (WLTP, eller NEDC om modellen har `nedc:1`). För laddhybrider det officiella viktade värdet, se Laddhybrider nedan |
| `e` | Elförbrukning kWh/100 km. För laddhybrider det officiella viktade värdet, se Laddhybrider nedan |
| `r` | Räckvidd i km (elbilar, WLTP). Laddhybrider har `elr` i stället |
| `hp`, `acc` | Hästkrafter (systemeffekt) och 0–100 km/h i sekunder |
| `awd:1` | Fyrhjulsdrift |
| `y`, `to` | Första och sista årsmodell för motorn, om den inte fanns hela tiden. Varje årsmodell av modellen måste ha minst en motor |
| `skv` | Källan för priset: `"<år> <modellnamn precis som i Skatteverkets lista>"`. `kontrollera.py` slår upp raden och stoppar bygget om modellens `p` + motorns `p` inte är radens pris. För en motor som slutat säljas medan modellen finns kvar anges två rader, `"2020 X7 xDrive30d \| 2020 X7 xDrive40i"`: motorns `p` ska då vara skillnaden mellan motorn och grundmotorn samma år. Följs inte med till appen |

### Laddhybrider

En laddhybrid har de här fälten utöver de vanliga. Fyll i dem med verktyget, inte för hand:

    python3 verktyg/laddhybrider.py volvo-xc60            # visa värdena och hur de är framtagna
    python3 verktyg/laddhybrider.py volvo-xc60 --skriv    # skriv in dem i data/modeller/

En ny laddhybrid läggs först in i `MOTORER` (och vid behov `RDW`) i verktyget, med förbränningsmotorns effekt i kW per generation.

| Fält | Betydelse |
|---|---|
| `c`, `e` | Officiell viktad förbrukning av bränsle och el för nyaste årsmodellen |
| `elr` | Elräckvidd i km (WLTP, eller NEDC med `nc:1`) |
| `cs` | Förbrukning med tomt batteri, l/100 km. Kalkylen bygger på `cs` och `elr`, inte på `c` |
| `g` | Registrerat CO2-värde (g/km) för bilar från 2026. Avgör om bilen får malus |
| `tid` | Äldre årsmodeller med andra värden: `[[till och med årsmodell, c, e, elr, cs], …]`. Ett sjätte värde `1` betyder NEDC |
| `nc:1` | Motorn har bara NEDC-värden |
| `dp:1` | Laddhybrid med dieselmotor |

- EU ändrade viktningen: samma bil har ett högre `c` och lägre `e` om den registreras från 2026 (viktning 2 200 km i stället för 800 km, förordning 2023/443). Från 2028 gäller 4 260 km för alla nya bilar (2027 för nya typer). Då behövs en rad till i `tid` och ett nytt värde på `UF_NEW` i kalkylatorn.
- Källa: RDW (nederländska fordonsregistrets öppna data) för `c`, `e`, `elr` och `g`. `cs` kommer ur svenska annonsers registeruppgifter när minst 5 bilar har den (verktyget skriver ut antalet), annars är den uträknad ur `c` och `elr` med EU:s formel.
- `verktyg/registervarden.py` visar vad svenska annonser har för värden, som jämförelse.
- Uträknade i stället för registrerade för 2026 (inga registrerade bilar med ny viktning i källan): Jeep Wrangler 4xe och Kia XCeed.

## Regler för siffrorna

1. **Priser** kommer alltid från Skatteverkets lista (`verktyg/nypriser.py --tabell`) och får en `skv`-hänvisning. Gissa aldrig ett pris. Finns ingen rad för motorn: ta inte med motorn.
   - Modellens `p` är grundmotorns listpris senaste årsmodellen (2026 för en modell som säljs i dag, sista säljåret för en modell med `to`). Välj den billigaste vanliga versionen som grundmotor, inte en specialutgåva.
   - Övriga motorer som säljs samma år: `p` = motorns listpris minus grundmotorns, med hänvisning till motorns egen rad samma år.
   - En motor som slutade säljas tidigare än grundmotorn: `p` = skillnaden mot grundmotorn det sista år båda såldes, med två rader i `skv`. Då står motorn i rätt förhållande till grundmotorn, och begagnatpriserna räknas mot dagens prisnivå.
   - Samma motor finns ofta i flera utföranden i listan (utrustningsnivåer, "miljöbil", "Tillval …"). Ta grundutförandet: den vanliga raden med lägst pris för motorn det året. Kampanj- och specialutgåvor ("Edition", "Business", "Launch") räknas inte som grundutförande, även när de är billigare.
   - Laddhybrider och hybrider annonseras ofta med bensinmotorns effekt i stället för systemeffekten. Sådana annonser kan hamna på en bensinmotor med samma hästkrafter: lämna då annonssidan utanför `au` eller filtrera bort dem.
2. **Motorer** väljs efter vad som faktiskt finns i annonserna (`verktyg/annonser.py modell … --ar …` visar vanliga motorer med hästkrafter och växellåda). Ta med de motorer som har många annonser, och gärna grundmotorn och toppversionen. Tre till fem motorer räcker för de flesta modeller.
3. **Förbrukning, effekt, acceleration, räckvidd och bagage** är tillverkarens officiella uppgifter. Ta bara med värden du är säker på. Är du osäker på en motors förbrukning: ta inte med motorn.
4. **`ins`, `svc`, `rel`, `design`, `comf`, `dep`** är uppskattningar och ska ligga nära jämförbara modeller som redan finns (samma märke, storlek och prisklass). De visas som uppskattningar på sajten.
5. **Annonsdata** räknas alltid fram med `verktyg/marknad.py`, aldrig för hand.
6. Kör `python3 verktyg/kontrollera.py` efter varje ändring. Noll fel krävs.
7. Kör inte `verktyg/marknad.py` på en modell som redan har annonsdata om du inte har ändrat modellens årsmodeller eller motorer: den äldre datan innehåller även golvpriser (`lo`) som verktyget inte räknar fram.
8. Gruppen `Utrustning` är valfri. Ta bara med den när nivåernas pristillägg går att läsa ut ur Skatteverkets lista.

## Lägga till en modell, steg för steg

1. `python3 verktyg/nypriser.py <Märke> <modell> --ar <år>` och `python3 verktyg/annonser.py modell <Märke>/<Modell> --ar <år>`: se vilka versioner som finns och vad de kostade.
2. Skriv modellen i `modeller/<märke>.js` enligt mallen ovan, med `skv` på varje motor och `au` på modellen.
3. `python3 verktyg/kontrollera.py <id>` tills det inte finns några fel.
4. `python3 verktyg/marknad.py <id>`: läs utskriften. Står det att många annonser inte passade någon motor saknas en vanlig motor (lägg till den) eller så har en motor fel hästkrafter.
5. `python3 verktyg/kontrollera.py` och `python3 bygg.py`.

Foto: se Bilfoton i `DRIFT.md`. Utan foto visas den ritade bilen.

Nytt märke: lägg också till märket i `BRAND_REP` (reparationskostnad) och `BRAND_P` (märkets typiska nypris) i `kalkylator/bilkalkyl.html`. `BRAND_P` är en fast tabell som inte räknas om när modeller läggs till, så att en ny modell inte ändrar de andra modellernas kostnader.

## Annonsdata (`marknad/`)

En rad per modell: `"id":{k, dep, mf, src, dat, ads, obs, rare, vr, lo, nk, nads},`

- `obs`: `[årsmodell, medianpris, antal annonser, medianmiltal, prisandel av nypriset för samma version, 1 om Blocket-annonser]`
- `k`, `dep`: värdekurvan som bäst följer prisandelarna (kalkylatorns `val`). Takten `dep` räknas ur hur varje drivmedel för sig faller med åldern när annonserna räcker till (annars ur årsmodellernas gemensamma prisandelar), nivån `k` ur årsmodellernas gemensamma prisandelar. `mf`: modellens miltal jämfört med det typiska för åldern.
- `vr`: varje motors egen prisandel per årsmodell `[andel, antal]`. `rare`: motorer som nästan saknas i annonserna. `lo`: golvpris. `nk`: vad nya bilar annonseras för jämfört med listpriset.
- `src`: `bl` Blocket-annonser (via AutoUncle), `aum` andra svenska annonser på AutoUncle, äldre data även `bk`, `au`, `dk`, `fi`.
- `dat`: månaden annonserna hämtades (`"2026-12"`), sätts av `verktyg/marknad.py`. Poster utan `dat` är från insamlingen augusti–oktober 2026.

Annonserna hämtas från AutoUncle, som samlar svenska bilannonser och anger källan. Bara sidor som AutoUncles robots.txt tillåter hämtas, en i taget med paus. Blocket hämtas aldrig direkt (blocket.se tillåter inte automatisk hämtning).

## Årsskifte och ny annonsinsamling

Kalkylatorn har två årtal (`kalkylator/bilkalkyl.html`, sök på `const NOW`):

- `NOW`: årsmodellen som säljs ny. Höj den när nästa årsmodell börjar säljas (vanligen vid årsskiftet).
- `AD_YEAR`: året då annonsdatan samlades in. Bilarnas ålder räknas från det året. Höj den **bara** tillsammans med ny annonsdata för alla modeller (kör `verktyg/marknad.py` för varje modell), annars stämmer inte priser och ålder med varandra.

Efter ändringen: `python3 verktyg/kontrollera.py` och jämför med `verktyg/ogonblicksbild.py` före och efter.

Skatteverket lägger ut nästa års prislista under året: `python3 verktyg/nypriser.py --uppdatera` hämtar den.
