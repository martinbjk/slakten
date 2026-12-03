/* =========================================================
   SLÄKTEN BJÖRCK · BERGLIND — all data för sajten
   ---------------------------------------------------------
   Här ändrar du allt innehåll. Ingen programmering behövs:
   lägg till en person genom att kopiera en rad och ändra den.

   Fält för personer:
     n    = namn
     b, d = född, död (år eller text)
     p    = föräldrar (lista med id)
     sp   = make/maka som finns i listan (lista med id)
     spx  = make/maka som text (om personen inte har egen post)
     g    = gren: sim (Simnatorp/Björck), get (Getinge),
            ber (Berglind), us (Amerika)
     t    = kort beskrivning (yrke, gård m.m.)
     kids = barn som bara är kända till namnet (text)
     img  = bild i mappen bilder/
     st   = berättelser personen hör till (id)
     pl   = platser personen hör till (id)
     liv  = true för levande personer (bara födelseår visas)
   ========================================================= */

const CONFIG = {
  titel: "Släkten Björck · Berglind",
  undertitel: "Simnatorp, Getinge och Bergslagen – tre rötter, en släkt",
  // Ändra till din egen e-post. Tips från släkten kommer hit.
  kontaktEpost: "martinbjk@gmail.com",
  // Ditt GitHub-användarnamn/repo, t.ex. "martinbjk/slakten"
  githubRepo: "martinbjk/slakten",
  // Valfritt: länk till en delad mapp (Google Drive/Dropbox) där släkten kan ladda upp bilder.
  // Lämna tom "" om du bara vill ta emot bilder via e-post.
  bildmapp: "",
  huvudperson: "martin",
  sammanstallt: "Sammanställt av Martin Björck, december 2026"
};

const GRENAR = {
  sim: { namn: "Simnatorp & Björck", farg: "#b8860b", text: "Farfars sida – Jonssons från Simnatorp i Småland och köpmannen Karl Björck" },
  get: { namn: "Getinge", farg: "#5d8a4e", text: "Farmors sida – Frida och familjen Andersson i Halland" },
  ber: { namn: "Berglind & Bergmark", farg: "#3f6c99", text: "Mors sida – bergsmän, bönder och brukets folk i Västmanland" },
  mal: { namn: "Malmqvist", farg: "#9a5b3c", text: "Gunillas, Evas och Lars far Sven Malmqvists släkt – småländska bönder från Malmbäck och Norra Ljunga sedan 1700-talet" },
  us:  { namn: "I Amerika", farg: "#8a5a83", text: "Berglindarna som utvandrade till Minneapolis och Chicago" }
};

const PERSONER = {
  /* ---------- Du och dina närmaste ---------- */
  martin: { n: "Martin Björck", b: 1964, p: ["ake","evab"], g: "sim", liv: true, t: "Sammanställde den här sajten", pl: ["helsingborg"] },
  maria:  { n: "Maria Björck", b: 1966, p: ["ake","evab"], g: "sim", liv: true, t: "Martins syster" },
  ake:    { n: "Åke Björck", b: 1934, p: ["hugo","annaa"], sp: ["evab"], img: "ake-bjorck-student.jpg", g: "sim", liv: true, t: "Professor emeritus i numerisk analys vid Linköpings universitet. Medförfattare till klassikern ”Numerical Methods” med Germund Dahlquist", h: [["26 december 1934","Född i S:t Görans församling, Stockholm"],["1968","Disputerar vid KTH – avhandling om minstakvadratproblem, handledare Germund Dahlquist"],["1969","”Numeriska metoder” med Germund Dahlquist"],["1970- och 80-talen","Gästprofessor vid Stanford, samarbete med Gene H. Golub"],["1973","Riddare av Nordstjärneorden"],["1974","”Numerical Methods” – en klassiker översatt till flera språk"],["1980–2003","Redaktör och sedan chefredaktör för tidskriften BIT Numerical Mathematics"],["1996","”Numerical Methods for Least Squares Problems” (andra upplagan 2024)"],["2003","Pension – professor emeritus i Linköping"],["2014","Fellow of SIAM"],["2015","”Numerical Methods in Matrix Computations”"]], l: [["Åke Björck på Wikipedia","https://sv.wikipedia.org/wiki/%C3%85ke_Bj%C3%B6rck"],["Åke Björcks hemsida, Linköpings universitet","https://users.mai.liu.se/akebj63/"],["Mathematics Genealogy Project – Åke Björck","https://www.mathgenealogy.org/id.php?id=8493"]], st: ["moten","professorerna"], pl: ["linkoping","stockholm"] },
  evab:   { n: "Eva Birgitta Björck, f. Berglind", b: 1937, p: ["henrik","evak"], sp: ["ake"], g: "ber", liv: true, st: ["moten"] },

  /* ---------- Malmqvist (Gunillas, Evas och Lars farssida) ---------- */
  svenm:    { n: "Sven Malmqvist", p: ["axel"], sp: ["annmarieb"], g: "mal", liv: true, t: "Gift med Ann-Marie Björck. Far till Gunilla, Eva och Lars", st: ["malmqvist"] },
  axel:     { n: "Axel Ruben Malmqvist", b: 1896, d: 1985, p: ["sgt","emmab"], g: "mal", t: "Svens far – farfar till Gunilla, Eva och Lars", st: ["malmqvist"] },
  sgt:      { n: "Sven Gabriel Teodor Malmqvist", b: 1856, d: 1933, p: ["ottom","christinag"], sp: ["emmab"], g: "mal", st: ["malmqvist"] },
  emmab:    { n: "Emma Mathilda Björklund", b: 1854, d: 1958, p: ["gustafb","hjertsall"], sp: ["sgt"], g: "mal", t: "Blev 103–104 år gammal", st: ["malmqvist"] },
  gustafb:  { n: "Gustaf Björklund, f. Hansson", b: 1815, d: 1892, p: ["hansq","britastina"], sp: ["hjertsall"], g: "mal" },
  hjertsall: { n: "… Hjertsäll", b: "1816?", d: 1907, sp: ["gustafb"], g: "mal", t: "Förnamnet är avskuret på bilden från MyHeritage" },
  hansq:    { n: "Hans? (osäker)", sp: ["britastina"], g: "mal", t: "Osäker i Gunillas släktträd" },
  britastina: { n: "Brita Stina Petersdotter", b: 1790, d: 1856, sp: ["hansq"], g: "mal" },
  ottom:    { n: "Otto Svensson Malmqvist", b: 1822, p: ["svenpm","sarab"], sp: ["christinag"], g: "mal", st: ["malmqvist"] },
  christinag: { n: "Christina Gabrielsdotter", b: 1822, d: 1902, p: ["gabrielj","christinai"], sp: ["ottom"], g: "mal" },
  jacobfm:  { n: "Jacob Fredrik Malmqvist", p: ["svenpm","sarab"], g: "mal", t: "Ottos bror. Årtalen (1801?–1875?) är svårlästa på bilden" },
  svenpm:   { n: "Sven Pehrsson Malmqvist", b: 1767, d: 1835, p: ["pehrj","kerstinsv"], sp: ["sarab"], g: "mal", t: "Den äldste kände Malmqvist", h: [["12 april 1767","Född på Slätteryd Norregård, Malmbäck, Jönköpings län"],["17 april 1835","Död i Norra Ljunga, 68 år"]], st: ["malmqvist"], pl: ["malmback","norraljunga"] },
  sarab:    { n: "Sara Jacobsdotter Bergström", b: 1782, d: 1854, p: ["jacobokand","elisabetht"], sp: ["svenpm"], g: "mal" },
  gabrielj: { n: "Gabriel Jacobsson", b: 1780, d: 1851, p: ["jacobj","brittas"], sp: ["christinai"], g: "mal" },
  christinai: { n: "Christina Israelsdotter", b: 1795, d: 1880, p: ["israelp","ingridj"], sp: ["gabrielj"], g: "mal" },
  pehrj:    { n: "Pehr Jacobsson", sp: ["kerstinsv"], g: "mal" },
  kerstinsv: { n: "Kerstin Svensdotter", sp: ["pehrj"], g: "mal" },
  jacobokand: { n: "Jacob (efternamn okänt)", sp: ["elisabetht"], g: "mal" },
  elisabetht: { n: "Elisabeth Thorsdotter", sp: ["jacobokand"], g: "mal" },
  jacobj:   { n: "Jacob Jacobsson", sp: ["brittas"], g: "mal" },
  brittas:  { n: "Britta Svensdotter", p: ["svena","marian"], sp: ["jacobj"], g: "mal" },
  svena:    { n: "Sven Andersson", sp: ["marian"], g: "mal" },
  marian:   { n: "Maria Nilsdotter", sp: ["svena"], g: "mal" },
  israelp:  { n: "Israel Pehrsson", p: ["pehrp","gunnels"], sp: ["ingridj"], g: "mal" },
  ingridj:  { n: "Ingrid Jönsdotter", p: ["jonsj","csvensd"], sp: ["israelp"], g: "mal" },
  pehrp:    { n: "Pehr Pehrsson", sp: ["gunnels"], g: "mal" },
  gunnels:  { n: "Gunnel Svensdotter", sp: ["pehrp"], g: "mal" },
  jonsj:    { n: "Jöns Jönsson", sp: ["csvensd"], g: "mal" },
  csvensd:  { n: "C. Svensdotter", sp: ["jonsj"], g: "mal", t: "Förnamnet förkortat i trädet" },

  /* ---------- Farfars sida: Björck ---------- */
  hugo:   { n: "Karl Jonas Hugo Björck", b: 1904, d: 1987, p: ["karlb","annamj"], sp: ["annaa"], g: "sim", img: "hugo-bjorck-korkortsbild.jpg", t: "Maskiningenjör och företagsledare inom busstrafiken. Anses ha lanserat ordet ”trådbuss” på svenska. Köpte sommarstugan Lillarp 1964", h: [["19 februari 1904", "Född i Lönneberga församling, Kalmar län"], ["1914", "Flyttar med modern till Ystad"], ["1923", "Studentexamen i Ystad"], ["1928", "Examen från KTH, maskinbyggnad och mekanisk teknologi. Anställs vid AB Pentaverken i Skövde"], ["31 december 1930", "Gifter sig med Anna från Getinge"], ["1931", "Anställs vid AB Stockholms Spårvägars bussavdelning – engagerar sig i trådbussarna"], ["1937", "Verkstadschef för busstrafiken Stockholm–Björknäs–Värmdö och Stockholm–Södertörn"], ["Andra världskriget", "Placerad vid gränsen; hem 1944"], ["1949", "Skriver avsnittet om bussar och busstrafik i Handbok i samfärdselteknik"], ["1956–1969", "VD för Mälaröarnas Omnibuss AB"], ["1964", "Köper Lillarp av Georg Larsson, sin tidigare chef"], ["3 november 1987", "Död på Stora Sköndal"]], l: [["Hugo Björck på Wikipedia","https://sv.wikipedia.org/wiki/Hugo_Bj%C3%B6rck"],["Trådbussen gör entré – Spårvägsmuseet (PDF)","https://web.archive.org/web/20210710081608/http://media.sparvagsmuseet.se/Skannade_texter/tradbussen.pdf"],["Vem är vem inom handel och industri 1944–45 (Projekt Runeberg)","https://runeberg.org/vemindu/0070.html"],["Vem är Vem? Stor-Stockholm 1962 (Projekt Runeberg)","https://runeberg.org/vemarvem/sthlm62/0176.html"],["Lillarp – familjens sommarstuga","https://martinbjk.github.io/LILLARP1/"]], st: ["hugo-anna","lillarp"], pl: ["lonneberga", "ystad", "skovde", "stockholm", "bjorknas", "malaroarna", "lillarp"] },
  karlb:  { n: "Karl Björck", b: 1866, d: 1923, sp: ["annamj"], g: "sim", l: [["Nämns som ”handlanden K.A.A. Björck” i Wikipedia-artikeln om sonen Hugo","https://sv.wikipedia.org/wiki/Hugo_Bj%C3%B6rck"]], h: [["1866", "Född"], ["26 juni 1896", "Gifter sig med Anna Maria Jonsson – bröllopsbild med släkt och orkester"], ["1904", "Sonen Hugo föds"], ["1909", "Gottfrid legaliseras som hans son"], ["1910", "Skilsmässa"], ["1923", "Död"]], img: "karl-bjorck-kulturgrav.jpg", t: "Diversehandlare i Haddarp, Lönneberga. Vilar i en kulturgrav på Lönneberga kyrkogård", st: ["karl-bjorck"], pl: ["lonneberga"] },
  gotte:  { n: "Karl Gottfrid ”Gotte” Björck", b: 1893, d: 1981, p: ["annamj"], sp: ["irma"], g: "sim", img: "gottfrid-bjorck-uniform.jpg", t: "Generalmajor och adjutant åt Gustaf V. Ledde transporterna i Vita bussarna 1945. Legaliserad 1909 som Karl Björcks son – biologisk far okänd", h: [["31 maj 1893", "Född"], ["1909", "Legaliseras som Karl Björcks son"], ["1945", "Transportchef för Vita bussarna"], ["1946–1949", "Inspektör för trängtrupperna"], ["8 juli 1981", "Död"]], st: ["gotte-irma","karl-bjorck"] },
  irma:   { n: "Irma Björck, f. Krook", sp: ["gotte"], g: "sim", img: "irma-bjorck-1940-farglagd.jpg", t: "Operasångerska. Sjöng Griegs ”Jeg elsker Dej” på Oscar Swahns bröllop 1941", st: ["gotte-irma","oscar"] },
  flory:  { n: "Flory Björck", b: 1919, d: 1995, p: ["gotte"], img: "flory-bjorck.jpg", t: "Född i Skövde. Ogift, bodde på Östermalm. Vid begravningen 1995 sjöngs opera", st: ["gotte-irma"], g: "sim" },
  svenb:  { n: "Sven G:son Björck", b: 1923, d: 2026, p: ["gotte"], spx: "1) Mona (d. 1988), 2) 2010 Agneta", h: [["16 juni 1923", "Född"], ["2010", "Gifter sig med Agneta i Spanien, 87 år gammal"], ["29 oktober 2026", "Död, 103 år gammal. Minnesstund i kretsen av de närmaste"]], t: "Överste, en tid militärattaché i Oslo. Gifte sig med Agneta 2010 i Spanien, 87 år gammal. Hjälpte Karin Henry med foton. Blev 103 år", img: "sven-och-mona-bjorck-1970.jpg", st: ["gotte-irma"], g: "sim", kids: "Göran, Gunnar" },
  annmarieb: { n: "Ann-Marie Malmqvist, f. Björck", b: 1931, p: ["hugo","annaa"], sp: ["svenm"], img: "ann-marie-bjorck-student.jpg", g: "sim", liv: true, t: "Åkes syster. Civilingenjör på SAAB. Bodde 2014 i Linköping" },
  gunilla: { n: "Gunilla Malmqvist", p: ["svenm","annmarieb"], g: "sim", liv: true },
  evaam:   { n: "Eva Malmqvist", p: ["svenm","annmarieb"], g: "sim", liv: true },
  larsam:  { n: "Lars Malmqvist", p: ["svenm","annmarieb"], g: "sim", liv: true },
  lennart: { n: "Karl Erik Lennart Björck", b: 1945, d: 2011, p: ["hugo","annaa"], spx: "Eva", img: "lennart-och-eva-bjorck-brollop.jpg", g: "sim", t: "Professor i mjölkproduktlära vid SLU och grundare av Institutionen för livsmedelsvetenskap. Arbetade med mjölkhygien i bl.a. Kenya och Kina. Växte upp på Katarinabangatan på Söder", h: [["4 juni 1945","Född på Södermalm, Stockholm"],["1972","Agronomexamen (husdjurslinjen)"],["1976","Börjar bygga upp livsmedelsforskningen vid SLU"],["1977","Disputerar vid Lantbrukshögskolan: ”Studies of the antibacterial effect of the lactoperoxidase system on some gram-negative bacteria”"],["1987","Professor i mjölkproduktlära, SLU"],["1990","Förste prefekt för Institutionen för livsmedelsvetenskap"],["2001","Invald i Kungl. Skogs- och Lantbruksakademien"],["8 september 2011","Död i Uppsala, 66 år"]], l: [["Lennart Björck på Wikipedia","https://sv.wikipedia.org/wiki/Lennart_Bj%C3%B6rck"],["Minnesord, Kungl. Skogs- och Lantbruksakademien (PDF)","https://www.ksla.se/wp-content/uploads/2016/01/Minnesord-2011-2012.pdf"]], st: ["professorerna","lillarp"], pl: ["uppsala","lillarp"] },
  karinh: { n: "Karin Henry, f. Björck", p: ["lennart"], g: "sim", liv: true, t: "Släktforskare – skrev ”Syskonen Jonsson från Simnatorp och deras ättlingar” (2014)" },
  helena: { n: "Helena Björck", p: ["lennart"], g: "sim", liv: true },

  /* ---------- Simnatorpssläkten ---------- */
  samuelg: { n: "Samuel Gudmundsson", b: 1743, d: 1805, sp: ["annika"], h: [["28 mars 1743", "Född i Simnatorp"], ["16 januari 1805", "Död på Simnatorps norregård"]], g: "sim", t: "Simnatorp, Bäckseda", st: ["simnatorp"], pl: ["simnatorp"] },
  annika:  { n: "Annika Johansdotter", b: 1757, sp: ["samuelg"], g: "sim", pl: ["simnatorp"] },
  jonass:  { n: "Jonas Samuelsson", b: 1785, d: "1859/69", p: ["samuelg","annika"], sp: ["kristinad"], spx: "1) okänd hustru", h: [["1 februari 1785", "Född"], ["30 juni 1829", "Gifter sig (troligen andra gången) med Kristina Katarina Danielsdotter"], ["1855", "Undantagskontrakt med sönerna"], ["1857", "Gården delas mellan tvillingsönerna"]], g: "sim", st: ["simnatorp"], pl: ["simnatorp"] },
  kristinad: { n: "Kristina Katarina ”Stina-Karin” Danielsdotter", b: 1811, d: 1877, sp: ["jonass"], h: [["10 maj 1811", "Född"], ["30 juni 1829", "Gift med Jonas Samuelsson"], ["25 december 1877", "Död"]], g: "sim", t: "Gift 1829 med Jonas Samuelsson" },
  samuelj: { n: "Samuel Jonsson", p: ["jonass"], st: ["tvillingarna"], g: "sim", t: "Halvbror. Riksdagsman, Målaregården – en av Vetlandas grundare" },
  halvbror: { n: "Ytterligare en halvbror", p: ["jonass"], g: "sim", t: "Gård utanför Vetlanda", pl: ["vetlanda"] },
  jonasp:  { n: "Jonas Petter Jonsson ”Petter-Gryn”", b: 1832, d: 1911, p: ["jonass","kristinad"], sp: ["lenak"], spx: "2) 1882 Elisabet Hyltengren (1827–1900)", img: "jonas-petter-och-lena-katarina.jpg", h: [["24 september 1832", "Född i Simnatorp, tvilling med Daniel August"], ["juni 1857", "Gifter sig med Lena Katarina Carlsdotter; tar över södra halvan av gården"], ["1870", "Bygger handelsboden"], ["11 mars 1874", "Hustrun Lena dör"], ["9 november 1882", "Gifter om sig med Elisabet Hyltengren"], ["1901", "Sonen Albert tar över gården; Petter flyttar till Vetlanda"], ["11 januari 1911", "Död på Vetlanda sjukstuga, 78 år"]], g: "sim", t: "Bonde i Simnatorp. Far till de sju syskonen Jonsson", st: ["petter-gryn", "simnatorp", "sju-syskonen"], pl: ["simnatorp", "vetlanda", "backseda"] },
  lenak:   { n: "Lena Katarina Carlsdotter", b: 1835, d: 1874, sp: ["jonasp"], img: "jonas-petter-och-lena-katarina.jpg", h: [["10 mars 1835", "Född i Dagsås, Bäckseda"], ["juni 1857", "Gift med Jonas Petter"], ["11 mars 1874", "Död, 39 år, två veckor efter Annas födelse"]], st: ["petter-gryn"], g: "sim", t: "Gift 1857 med Jonas Petter. Mor till barnen födda 1858–1874" },
  daniela: { n: "Daniel August Jonsson", b: 1832, d: 1894, p: ["jonass","kristinad"], spx: "Lovisa Söderström (1823–1905)", h: [["24 september 1832", "Född i Simnatorp"], ["25 februari 1894", "Död av slaganfall"]], st: ["tvillingarna"], img: "harjen-stensakra.jpg", g: "sim", t: "Tvilling till Jonas Petter. Byggde såg och grynkvarn i Stensåkra och blev förmögen", pl: ["stensakra"] },
  magnusj: { n: "Magnus Jonsson", d: "nära 86 år", p: ["jonass","kristinad"], spx: "1) 1864 Matilda Sofia Danielsdotter, 2) en änka", t: "Stillsam och försiktig, skötte Simnatorps norregård. Den av bröderna som levde längst", st: ["tvillingarna"], g: "sim" },
  dotter1: { n: "Dotter (namn okänt)", p: ["jonass","kristinad"], spx: "Söderström, Nävelsjö", g: "sim" },
  dotter2: { n: "Dotter (namn okänt)", p: ["jonass","kristinad"], spx: "Carlsson, Dagsås", g: "sim" },
  ida:     { n: "Ida", p: ["daniela"], spx: "Albin Johansson, Getinge", g: "sim", kids: "August Carlander, Frida Carlander" },
  emilj:   { n: "Emil Jonsson", p: ["daniela"], sp: ["hilda"], img: "harjen-stensakra.jpg", g: "sim", t: "Gifte sig 1898 med kusinen Hilda. Tog över Stensåkra 1900 – gryn, såg, kvarn och elverk", pl: ["stensakra"] },
  alfred:  { n: "Alfred", p: ["daniela"], spx: "Matilda Andersson, Nygård", g: "sim" },
  enson:   { n: "En son", p: ["daniela"], g: "sim", t: "Omkom i Stockholm" },
  tvill1:  { n: "Tvillingdotter", p: ["magnusj"], g: "sim", t: "Dog 12 år" },
  tvill2:  { n: "Tvillingdotter", p: ["magnusj"], spx: "Albin Johansson, Getinge", g: "sim", kids: "Axel, Josef och Astrid Albinsson" },

  /* De sju syskonen Jonsson – barn till Jonas Petter */
  josefina: { n: "Josefina Katrina Charlotta", b: 1858, d: 1932, p: ["jonasp","lenak"], spx: "1881 Esaias Svensson, Bröttjehaga (d. 1914)", h: [["12 september 1858", "Född i Simnatorp"], ["25 oktober 1881", "Gifter sig med Gustaf Esaias Svensson i Bröttjehaga, Flisby"], ["1914", "Änka"], ["15 juli 1932", "Död i Bröttjehaga"]], pl: ["brottjehaga"], g: "sim", st: ["sju-syskonen"] },
  johnb:   { n: "John Gustaf Paulus Brötje", b: 1882, d: 1945, p: ["josefina"], spx: "Hildur Östergren", g: "sim", kids: "Ann-Marie" },
  adina:   { n: "Adina (Karin) Brötje", b: 1884, d: 1970, p: ["josefina"], g: "sim", t: "Lärarinna, ogift" },
  anny:    { n: "Anny Maria Salome Brötje", b: 1887, d: 1966, p: ["josefina"], g: "sim", t: "Husmor, ogift" },
  edit:    { n: "Edit Naemi Sophia Brötje", b: 1889, d: 1970, p: ["josefina"], g: "sim", t: "Skolkökslärarinna, ogift" },
  berta:   { n: "Berta Margaretha Linnea Brötje", b: 1892, d: 1982, p: ["josefina"], g: "sim", t: "Ogift" },
  rut:     { n: "Rut Aina Rebecka Brötje", b: 1894, d: 1953, p: ["josefina"], g: "sim", t: "Lärarinna, ogift" },
  david:   { n: "David Pedro Nathanael Brötje", b: 1898, d: 1957, p: ["josefina"], spx: "Gerd Gunborg (Agelin)", g: "sim", kids: "två döttrar" },

  albert:  { n: "Johan Albert Jonsson", b: 1860, d: 1929, p: ["jonasp","lenak"], spx: "1890 Maria Svahn (f. 1869)", h: [["5 oktober 1860", "Född"], ["1 november 1890", "Gifter sig med Maria Svahn"], ["1895", "Arrendator på Simnatorp"], ["1901", "Ägare av Simnatorp"], ["1929", "Död, 69 år"]], g: "sim", t: "Tog över Simnatorp. Kommunalstämmans ordförande i 30 år. Gift med Maria Svahn, halvsyster till Stinas man", st: ["sju-syskonen", "simnatorp", "vardagen"], pl: ["simnatorp"] },
  gerda:   { n: "Gerda Helena Maria", b: 1891, d: 1990, p: ["albert"], spx: "1914 Sigfrid Norlén", g: "sim" },
  maj:     { n: "Maj", b: 1916, p: ["gerda"], spx: "Alf Jonsson (f. 1906)", g: "sim", kids: "Gerd, Ann" },
  einar:   { n: "Johan Einar", b: 1893, d: 1967, p: ["albert"], spx: "Eva Ströberg", g: "sim", t: "Barnlös" },
  fridaa:  { n: "Frida Albertina", b: 1894, d: 1981, p: ["albert"], spx: "1919 Rudolf Dahl (d. 1927)", g: "sim" },
  akedahl: { n: "Åke Dahl", p: ["fridaa"], spx: "Dagny", g: "sim", liv: true, kids: "Anneli, Ryno" },
  margit:  { n: "Margit", p: ["fridaa"], spx: "Verner Freij", g: "sim", liv: true, kids: "Anders" },
  hilma:   { n: "Hilma Katarina (Karin)", b: 1896, d: 1973, p: ["albert"], spx: "1919 Gustaf Adolf Dahn", g: "sim" },
  annagreta: { n: "Anna-Greta", p: ["hilma"], spx: "2) Gunnar Grandin", g: "sim", liv: true, t: "Inga barn" },
  stigdahn: { n: "Stig Dahn", p: ["hilma"], g: "sim", liv: true, kids: "två döttrar" },
  ullabritta: { n: "Ulla-Britta", p: ["hilma"], spx: "tandläkare Böcker", g: "sim", liv: true, kids: "två döttrar" },
  annalisa: { n: "Anna-Lisa (Annalisa) Sjöberg", b: 1899, d: 1992, p: ["albert"], spx: "1920 John Sjöberg (1892–1964)", g: "sim", t: "Skrev släktkrönikan ”Simnatorpssläkten”", st: ["simnatorp", "vardagen", "sju-syskonen"] },
  svens:   { n: "Sven Sjöberg", b: 1921, d: 2005, p: ["annalisa"], spx: "Christiane Boehnke", g: "sim", kids: "Raimund (f. 1955)" },
  hakans:  { n: "Håkan Sjöberg", b: 1923, p: ["annalisa"], spx: "Wic (f. 1924)", g: "sim", kids: "Per, Lena, Magnus" },
  kerstins: { n: "Kerstin Sjöberg", b: 1924, p: ["annalisa"], spx: "Kaje Gottfries", g: "sim", kids: "Kristina, Cecilia, Johan" },
  olles:   { n: "Olle Sjöberg", b: 1926, p: ["annalisa"], spx: "Gertrud Lindström", g: "sim", t: "Inga barn" },
  valle:   { n: "Valdemar (Valle) Sjöberg", b: 1928, p: ["annalisa"], spx: "2) Mary Ellen", g: "sim", t: "Ohio, USA", kids: "Sven-Erik, Kerstin Elisabet" },
  larss:   { n: "Lars Sjöberg", b: 1935, p: ["annalisa"], spx: "Kerstin Andersson", g: "sim", liv: true, kids: "Anders, Henrik, Magnus" },
  lilly:   { n: "Lilly (Lillie) Margaretha", b: 1901, d: 2000, p: ["albert"], spx: "1925 Hjalmar Roos", g: "sim", t: "Inga barn" },
  bertac:  { n: "Berta Charlotta", b: 1903, d: 1990, p: ["albert"], spx: "Karl Gustaf Roos", g: "sim" },
  annmarier: { n: "Ann-Marie Roos", b: 1930, p: ["bertac"], spx: "Gösta Beskow", g: "sim", liv: true, kids: "Göran" },
  karljohanr: { n: "Karl-Johan Roos", b: 1932, p: ["bertac"], spx: "Mona", g: "sim", liv: true, kids: "Anna" },
  filip:   { n: "Filip Jonas", b: 1906, d: 1993, p: ["albert"], spx: "1936 Eva Ingrid Johansson", g: "sim", t: "Köpte Simnatorp 1936", st: ["simnatorp"], pl: ["simnatorp"] },
  gerdi:   { n: "Gerd Ingrid Maria", b: 1933, p: ["filip"], spx: "Lidbom", g: "sim", liv: true },
  stigaf:  { n: "Stig Albert Filip", b: 1936, p: ["filip"], spx: "Birgit", g: "sim", liv: true, t: "Äger Simnatorp", kids: "Ulf, Mikael", pl: ["simnatorp"] },
  lisbeth: { n: "Lisbeth Lillie Margit", b: 1938, p: ["filip"], spx: "Kronberg", g: "sim", liv: true },
  barbro:  { n: "Barbro och Gunnel", p: ["filip"], g: "sim", liv: true },

  gsvahn:  { n: "Gustaf Svahn", sp: ["stina"], g: "sim", t: "Fabrikör, ägde ett garveri i Storebro. Reste till Amerika och kom aldrig tillbaka – bosatte sig i Devils Lake, North Dakota. Skild från Stina 1903", st: ["ebba-carlos"], pl: ["storebro", "devilslake"] },
  stina:   { n: "Kristina Ottilia (Stina) Svahn-Lidell", b: 1863, d: 1950, p: ["jonasp","lenak"], sp: ["gsvahn"], spx: "2) 1916 Per Fosselius", h: [["20 januari 1863", "Född"], ["1884", "Gifter sig med Gustaf Svahn, Storebro"], ["1899", "Köper bostad på Esplanaden 21 i Kalmar"], ["1903", "Skild från Gustaf"], ["1916–1918", "Gift med Per Fosselius, Örebro"], ["26 november 1950", "Död i Stockholm som Stina Swahn-Lidell"]], g: "sim", t: "Barnmorska och massörska. Dog i sitt hem i Stockholm 26 november 1950", st: ["ebba-carlos", "sju-syskonen", "oscar"], pl: ["stockholm"] },
  ester:   { n: "Ester Kristina Katarina Svahn", b: 1885, d: 1957, p: ["gsvahn","stina"], spx: "Albert Karlsson, affärsman", g: "sim", t: "Reste till Devils Lake i USA och sedan till Sydamerika", st: ["oscar"], pl: ["devilslake","argentina"] },
  oscar:   { n: "Oscar C:son Swahn", b: 1914, p: ["ester"], spx: "1941 Gerd-Gunnel Sjöström", g: "sim", t: "Direktör och racerförare. Född i Argentina", img: "oscar-swahn-portratt.jpg", st: ["oscar"], pl: ["argentina","stockholm","skarpnack","djurgarden"], kids: "en dotter (f. 1942)" },
  stinak:  { n: "Stina", p: ["ester"], g: "sim", t: "Dog ca 14 år gammal" },
  gosta:   { n: "Gösta", p: ["ester"], g: "sim", t: "Oscars bror – okänt öde" },
  erikg:   { n: "Erik Gustaf Emanuel", b: 1886, p: ["gsvahn","stina"], g: "sim", t: "Omkom ung i en olycka" },
  ebba:    { n: "Ebba Gerda Maria Svahn", b: 1888, d: 1975, p: ["gsvahn","stina"], spx: "1914 John J. Townsend", g: "sim", t: "Lång, mörkt rödhårig och blåögd. Gifte sig 1914 i New York med domaren John J. Townsend. Änka, flyttade hem till Stockholm, sommarställe i Solsidan", h: [["1888", "Född"], ["1896", "Sitter i gräset på bröllopsbilden från Simnatorp"], ["1902–1906", "Hos fadern i Devils Lake, North Dakota"], ["1914", "Gifter sig i New York med domaren John J. Townsend, 30 år äldre"], ["1915–1921", "Passfoton som Ebba Swahn Townsend"], ["1950", "Står i moderns dödsannons: ”Esther och Ebba”"], ["1975", "Död"]], img: "ebba-och-john-townsend-passfoton.jpg", kids: "Stina Townsend? (osäkert)", st: ["ebba-carlos"], pl: ["devilslake"] },
  doncarlos: { n: "Karl Oskar Fredrik ”Don Carlos” Svahn", b: "1891/92", d: 1961, p: ["gsvahn","stina"], spx: "1941 Elsa Dorothea (1900–1993)", g: "sim", t: "Levde i många år i Argentina och Paraguay som ”Don Carlos från Samaklay”. Troligen pojken som är märkt ”Oscar Swahn” på bröllopsbilden 1896", h: [["1891/92", "Född i Selånger"], ["1896", "Liten pojke i hatt på bröllopsbilden från Simnatorp"], ["1906", "Skeppsgosse i Karlskrona"], ["1907", "Rymmer från korvetten Saga i Amsterdam"], ["1908–09", "Långfärd med pansarkryssaren Fylgia till Sydamerika och Västindien"], ["ca 1912", "Till Argentina – blir mayordomo på en estancia"], ["1915–1918", "Hemma i Sverige, mobiliserad"], ["1920-talet", "Driver boskap till Chaco; anlägger Estancia Samaklay, 17 000 hektar"], ["1941", "Gifter sig med Elsa Dorothea"], ["1959", "Värd för ”Fylgiapojkar 1908” på af Chapman"], ["1961", "Död i Stockholm"]], img: "passidor-e-och-carlos-swahn.jpg", st: ["ebba-carlos","oscar"], pl: ["kalmar", "karlskrona", "argentina", "samaklay"] },

  karin:   { n: "Amanda Carolina (Karin)", b: 1865, d: 1952, p: ["jonasp","lenak"], spx: "1) 1893 Johannes Ljungberg, 2) 1903 Axel F. Hansson (d. 1959)", h: [["21 juni 1865", "Född"], ["1893", "Gifter sig med Johannes Ljungberg, Växjö"], ["1903", "Gifter om sig med Axel F. Hansson"], ["1952", "Död, 87 år"]], st: ["sju-syskonen"], g: "sim" },
  elsam:   { n: "Elsa Margaretha ”Greta”", b: 1893, d: "ca 1896", p: ["karin"], g: "sim" },
  ingeborg: { n: "Ingeborg Karolina", b: 1905, d: 2000, p: ["karin"], spx: "1) Bengt Brusewitz, 2) Fogelström", g: "sim", kids: "Ingeborg Gunilla (dog 25 år)" },
  gostat:  { n: "Gösta Tollius (Hansson)", b: 1907, d: 1978, p: ["karin"], spx: "1) Karin, 2) Elsie Saltus, 3) Margareta (Maggie)", g: "sim", kids: "Margareta, Ingrid (f. 1939), Georg Axel (f. 1947), Thomas Gösta (f. 1949)" },
  gullan:  { n: "Gunhild Sofia (Gullan)", b: 1910, d: 2002, p: ["karin"], spx: "Axel Ericsson, läkare", g: "sim" },

  hilda:   { n: "Hilda Sofia Eugenia", b: 1868, d: 1932, p: ["jonasp","lenak"], sp: ["emilj"], st: ["sju-syskonen", "tvillingarna"], g: "sim", t: "Gifte sig 1898 med kusinen Emil Jonsson, Stensåkra", pl: ["stensakra"] },
  annah:   { n: "Anna", p: ["emilj","hilda"], g: "sim", t: "Dog späd (enligt Annalisa)" },
  elsah:   { n: "Elsa Hildur Margareta ”Greta”", b: 1899, d: 1944, p: ["emilj","hilda"], g: "sim" },
  gustafs: { n: "Gustaf August Gottfrid (Stensåkra)", b: 1903, d: 1994, p: ["emilj","hilda"], spx: "1937 Astrid Noréen", g: "sim", pl: ["stensakra"] },
  dagmar:  { n: "Dagmar Lovisa Katarina", b: 1905, d: 1989, p: ["emilj","hilda"], g: "sim" },
  nilse:   { n: "Nils Ernst Emil", b: 1910, d: 1990, p: ["emilj","hilda"], spx: "1933 Maj Flodin", g: "sim" },
  nilso:   { n: "Nils Ove Lennart", b: 1935, d: 2008, p: ["nilse"], g: "sim" },

  lova:    { n: "Helena Lovisa (Lova)", b: 1871, d: 1946, p: ["jonasp","lenak"], spx: "1893 Gustaf Adolf Johnsson", h: [["4 november 1871", "Född"], ["7 oktober 1893", "Gifter sig med Gustaf Adolf Johnsson, Göteborg"], ["1946", "Död i Göteborg"]], st: ["sju-syskonen"], g: "sim" },
  ludvig:  { n: "Ludvig Gustaf Adolf", b: 1894, d: 1898, p: ["lova"], g: "sim" },
  vera:    { n: "Vera Maria Helena", b: 1896, d: 1992, p: ["lova"], g: "sim", t: "Läkare, ogift" },
  olof:    { n: "Olof Folke Valdemar", b: 1898, d: 1978, p: ["lova"], spx: "1925 Edit Ljungdal", g: "sim", kids: "Bo (barn: Mikael, Katarina, Lotta), Britta (barn: Anna, Peter, Lisa), Lena (barn: Rickard m.fl.)" },
  melker:  { n: "Albert Melker Heribert", b: 1903, d: 1990, p: ["lova"], spx: "1945 Friedel", g: "sim", kids: "Finn (tre barn), Hun" },

  annamj:  { n: "Anna Maria Ljungberg, f. Jonsson", b: 1874, d: 1958, h: [["28 februari 1874", "Född i Simnatorp; modern dör två veckor senare"], ["1893", "Sonen Karl Gottfrid föds"], ["26 juni 1896", "Gifter sig med Karl Björck, flyttar till Lönneberga"], ["1904", "Sonen Hugo föds"], ["juni 1910", "Skilsmässan fastställs av Linköpings domkapitel"], ["1914", "Gifter om sig i Ystad med Anders Ljungberg"], ["1943", "Änka; flyttar till Stockholm"], ["januari 1958", "Död"]], p: ["jonasp","lenak"], sp: ["karlb"], spx: "2) 1914 Anders Ljungberg (d. 1943)", img: "anna-maria-ljungberg.jpg", g: "sim", t: "Martins farfars mor. Gifte sig 1896 med Karl Björck, skilde sig 1910, gifte om sig 1914 i Ystad", st: ["karl-bjorck", "sju-syskonen", "simnatorp"], pl: ["simnatorp", "lonneberga", "ystad", "stockholm"] },

  /* ---------- Farmors sida: Getinge ---------- */
  annaa:   { n: "Anna Maria Björck, f. Andersson", b: 1903, d: 1988, p: ["karll","frida"], sp: ["hugo"], g: "get", img: "anna-bjorck-portratt.jpg", h: [["20 juli 1903","Född i Hörsås, Getinge, Halland"],["1930","Gifter sig med Hugo Björck"],["1988","Död i Stockholm"]], t: "Född i Hörsås i Getinge. Gifte sig med Hugo Björck och flyttade till Stockholm. Martins farmor", st: ["frida","hugo-anna"], pl: ["getinge","stockholm"] },
  karll:   { n: "Karl Ludvig Andersson", b: 1870, d: 1935, sp: ["frida"], g: "get", h: [["20 december 1900","Gifter sig med Frida i Getinge"],["29 september 1935","Död i Getinge"]], t: "Maskinist på tegelbruket i Getinge", st: ["frida"], pl: ["getinge"] },
  frida:   { n: "Maria Gottfrida ”Frida” Johansdotter", b: 1877, d: 1979, p: ["johanl","mathilda"], sp: ["karll"], g: "get", img: "frida-med-barnen-1970-talet.jpg", t: "Drev ett mejeri i Getinge. Blev nästan 102 år", h: [["23 december 1877","Född i Hjellö, Södra Fågelås, Skaraborg"],["20 december 1900","Gifter sig med Karl Ludvig Andersson i Getinge"],["28 februari 1901","Sonen Karl Gustaf föds i Getinge"],["20 juli 1903","Dottern Anna Maria föds i Hörsås, Getinge"],["20 november 1905","Dottern Elin Althea ”Thea” föds i Hörsås, Getinge"],["1918","Stänger mejeriet under spanska sjukan"],["23 juni 1928","Fadern Johan Ludvig dör i Grevbäck"],["29 september 1935","Maken Karl Ludvig dör i Getinge"],["8 augusti 1936","Modern Mathilda dör i Grevbäck"],["12 december 1979","Död i Getinge, elva dagar före sin 102-årsdag"]], st: ["frida"], pl: ["hjello","varsas","hors","getinge"] },
  gustav:  { n: "Karl Gustaf (Gustav) Andersson", b: 1901, d: 1979, p: ["karll","frida"], g: "get", img: "frida-med-barnen-1970-talet.jpg", h: [["28 februari 1901","Född i Getinge"]], t: "Elektriker", st: ["frida"], pl: ["getinge"] },
  thea:    { n: "Elin Althea ”Thea” Andersson", b: 1905, d: 1992, p: ["karll","frida"], g: "get", img: "frida-med-barnen-1970-talet.jpg", h: [["20 november 1905","Född i Hörsås, Getinge"]], pl: ["hors"], t: "Bar familjens minnen", st: ["frida"] },
  johanl:  { n: "Johan Ludvig Larsson", b: 1849, d: 1928, sp: ["mathilda"], g: "get", img: "fridas-foraldrar.jpg", t: "Torpare, Hästhagen, Djurström, Värsås", h: [["23 juni 1928","Död i Grevbäck, Skaraborg"]], st: ["frida"], pl: ["varsas","grevback"] },
  mathilda: { n: "Mathilda Andersdotter", b: 1854, d: 1936, sp: ["johanl"], g: "get", img: "fridas-foraldrar.jpg", h: [["8 augusti 1936","Död i Grevbäck, Skaraborg"]], st: ["frida"], pl: ["varsas","grevback"] },
  ellen:   { n: "Ellen Augusta Johansdotter", b: 1879, d: 1955, p: ["johanl","mathilda"], g: "get", t: "Stannade i Västergötland", h: [["7 november 1879","Född på torpet Hästhagen, Djurström, Värsås"],["27 september 1955","Död i Djurström 3:5, Fagerberg, Värsås"]], pl: ["varsas"] },
  hjalmar: { n: "Gustaf Hjalmar Johansson", b: 1883, d: 1959, p: ["johanl","mathilda"], g: "get", t: "Stannade i Västergötland", h: [["7 juni 1883","Född på torpet Hästhagen, Djurström, Värsås"],["2 juni 1959","Död i Fridene, Skaraborg"]], pl: ["varsas","fridene"] },
  hildal:  { n: "Hilda Sofia Johansdotter", b: 1887, d: 1984, p: ["johanl","mathilda"], g: "get", t: "Stannade i Västergötland", h: [["23 juli 1887","Född på torpet Hästhagen, Djurström, Värsås"]], pl: ["varsas"] },

  /* ---------- Mors sida: Berglind & Bergmark ---------- */
  henrik:  { n: "Johan Henrik Berglind", b: 1897, d: 1977, p: ["perjohan","tekla"], sp: ["evak"], h: [["23 juli 1897", "Född"], ["1914", "Får släktuppgifter från 1600-talet via Landsarkivet i Uppsala"], ["1933–1949", "Intendent vid Sveriges Radio"], ["1949–1963", "Rektor vid Hedvig Eleonora skola, Stockholm"], ["1971", "Renskriver släktförteckningen Fädernet"], ["21 januari 1977", "Död"]], g: "ber", t: "Intendent vid Sveriges Radio 1933–1949, rektor vid Hedvig Eleonora skola 1949–1963. Skrev släktförteckningen ”Fädernet” 1971", img: "henrik-berglind.jpg", st: ["henrik","berglind","fadernet"], pl: ["stockholm","skultuna"] },
  evak:    { n: "Eva Matilda Berglind, f. Kardell", b: 1900, d: 1993, sp: ["henrik"], g: "ber", t: "Lärarinna vid Stockholms folkskolor", img: "eva-kardell.jpg", st: ["henrik"], pl: ["stockholm"] },
  kerstin: { n: "Kerstin Margareta Kängström, f. Berglind", p: ["henrik","evak"], sp: ["larserik"], g: "ber", liv: true, t: "Lärarinna. Henriks barn – Evas syster" },
  larserik: { n: "Lars-Erik Petrus Kängström", b: 1934, p: ["petrus"], sp: ["kerstin"], g: "ber", liv: true, t: "Legitimerad veterinär, framför allt för hundar och katter. Arbetade på Agria Djurförsäkring från 1963 och vidareutbildade sig i ögonsjukdomar i Cambridge", st: ["kangstrom"], pl: ["malmo","stockholm"] },
  petrus:   { n: "Petrus Kängström", b: 1897, d: 1973, g: "ber", t: "Missionär i Östturkestan (Kashgar). Far till Lars-Erik", st: ["kangstrom"], pl: ["kashgar"] },
  carin:   { n: "Carin Kängström", b: 1958, p: ["larserik","kerstin"], g: "ber", liv: true },
  marianne: { n: "Marianne Kängström", b: 1965, p: ["larserik","kerstin"], g: "ber", liv: true },
  monica:  { n: "Monica Kängström", b: 1969, p: ["larserik","kerstin"], g: "ber", liv: true },

  perjohan: { n: "Per Johan Berglind", b: 1859, d: 1949, p: ["perpersson","katarina"], sp: ["tekla"], h: [["december 1859", "Född på Frövi gård i Skultuna (5/12 enligt Fädernet, 15/12 enligt runan)"], ["1883", "Tillbaka i Skultuna – börjar i brukets valsverk"], ["1899", "Går med i Skultuna missionsförsamling, senare kassör i 36 år"], ["1902", "Hustrun Tekla dör; systern Mina tar hand om hemmet"], ["1910/1913–1928", "Förman på verkstädernas förråd"], ["7 juli 1949", "Död i Skultuna"]], g: "ber", t: "Valsverksförman och förrådsförman vid Skultuna bruk i över fyrtio år", img: "per-johan-berglind-runa-1949.jpg", st: ["berglind"], pl: ["skultuna"] },
  tekla:   { n: "Tekla Amanda Wallin", b: 1865, d: 1902, sp: ["perjohan"], h: [["oktober 1865", "Född"], ["26 november 1902", "Död, från barnen Signe och Henrik"]], g: "ber", pl: ["skultuna"] },
  signe:   { n: "Signe Amanda Berglind", b: 1891, d: 1981, p: ["perjohan","tekla"], g: "ber", t: "Lärarinna i Dingtuna 1912, Tillinge 1915 och Lillhärad 1924–1943", pl: ["lillharad","dingtuna"] },
  mina:    { n: "Christina Wilhelmina ”faster Mina” Berglind", b: 1864, d: 1959, p: ["perpersson","katarina"], h: [["1 oktober 1864", "Född"], ["1902–1949", "Husföreståndarinna hos brodern Per Johan i Skultuna"], ["7 augusti 1959", "Död"]], g: "ber", t: "Skötte Per Johans hem i Skultuna 1902–1949", st: ["berglind"], pl: ["skultuna"] },
  andersg: { n: "Anders Gustaf Berglind", b: 1862, d: 1937, p: ["perpersson","katarina"], spx: "1) Matilda Bergqvist (d. 1890), 2) 1 november 1891 Alida Arvidsson (1869–1951)", g: "us", t: "Utvandrade från Oxelösund till Minneapolis", st: ["amerika"], pl: ["oxelosund","minneapolis"] },
  hannah:  { n: "Hannah Katarina Berglind", b: 1875, d: 1960, p: ["perpersson","katarina"], spx: "Carl Otto Mellquist (1869–1934)", g: "us", t: "Utvandrade från Oxelösund till Chicago", st: ["amerika"], pl: ["oxelosund","chicago"] },

  perpersson: { n: "Per Persson Berglind", b: 1823, d: 1905, p: ["perhansson","annamats"], sp: ["katarina"], h: [["1823", "Född"], ["1857 (troligen)", "Tar namnet Berglind"], ["9 september 1905", "Död"]], g: "ber", t: "Befallningsman på Brottberga gård vid Västerås, på äldre dagar brevbärare. Tog namnet Berglind", st: ["berglind"], pl: ["vasteras","skerike"] },
  katarina: { n: "Katarina Kristina Bergmark", b: 1839, d: 1928, p: ["andersjohan","sarastina"], sp: ["perpersson"], h: [["17 februari 1839", "Född"], ["1919–1928", "Bor på vintrarna hos sonen Per Johan och faster Mina i Skultuna"], ["29 september 1928", "Död"]], g: "ber", t: "Bodde på vintrarna hos sonen Per Johan i Skultuna", st: ["berglind"], pl: ["skultuna","svedvi"] },
  andersjohan: { n: "Anders Johan Bergmark", b: 1811, d: 1889, p: ["karljohan","christinaj"], sp: ["sarastina"], g: "ber", t: "Hemmansägare i Svedvi socken", pl: ["svedvi"] },
  sarastina: { n: "Sara Stina Wahlström", b: 1815, d: 1900, sp: ["andersjohan"], g: "ber" },
  johang:  { n: "Johan Gustaf Bergmark", b: 1838, d: 1884, p: ["andersjohan","sarastina"], spx: "Maria Eriksdotter (1840–1892)", g: "ber", t: "Hemmansägare, Fastön, Svedvi", pl: ["svedvi"] },
  andersp: { n: "Anders Petter Bergmark", b: 1841, d: 1890, p: ["andersjohan","sarastina"], spx: "Lotta Karlsdotter från Munktorp (1844–1896)", g: "ber", t: "Hemmansägare, Svedvi", pl: ["svedvi"] },
  brita:   { n: "Brita Bergmark", b: 1836, d: 1912, p: ["andersjohan","sarastina"], g: "ber", t: "Bodde i en liten stuga i Tunkarlsby och vårdade släktingar" },
  karljohan: { n: "Karl Johan Bergmark", b: 1784, d: 1852, p: ["hansjohan","karinbrita"], sp: ["christinaj"], g: "ber", t: "Gård i Fastön, Svedvi socken", pl: ["svedvi"] },
  christinaj: { n: "Christina Jonsdotter", b: 1789, d: 1849, sp: ["karljohan"], g: "ber" },
  perhansson: { n: "Per Hansson Berg", b: 1790, d: 1867, p: ["hansjohan","karinbrita"], sp: ["annamats"], g: "ber", t: "Arrendegård i Svedvi socken. (Troligen far till Per Persson Berglind)", pl: ["svedvi"] },
  annamats: { n: "Anna Matsdotter", b: 1795, d: 1860, sp: ["perhansson"], g: "ber" },
  hansjohan: { n: "Hans Johan Berg", b: 1733, d: 1805, p: ["larsanders","stinabrita"], sp: ["karinbrita"], g: "ber", t: "Bergsman i Tunkarlsbo. Flyttade till Dingtuna 1780 på grund av dåliga tider i Bergslagen", st: ["berglind"], pl: ["dingtuna"] },
  karinbrita: { n: "Karin Brita Jonsdotter", b: 1744, d: 1800, sp: ["hansjohan"], g: "ber" },
  larsanders: { n: "Lars Anders Berg", b: 1678, d: 1749, sp: ["stinabrita"], g: "ber", t: "Bergsman, Västerbyhytta. Äldsta kända led på mors sida", st: ["berglind"], pl: ["bergslagen"] },
  stinabrita: { n: "Stina Brita Karlsdotter", b: 1680, d: 1749, sp: ["larsanders"], g: "ber" },

  /* ---------- Berglindarna i Amerika ---------- */
  gustafh: { n: "Gustaf Henry Berglind", b: 1890, d: 1969, p: ["andersg"], spx: "Alice Ruth Andersson (1889–1965)", g: "us", t: "Baptistpastor", pl: ["minneapolis"], },
  virgie:  { n: "Virgie Marie Holmgren, f. Berglind", b: 1918, p: ["gustafh"], spx: "Pastor Ned Henry Holmgren (f. 1915)", g: "us" },
  elmo:    { n: "Elmo Henry Berglind", b: 1921, p: ["gustafh"], spx: "Dorothy Coral Rutherford (f. 1921)", g: "us" },
  frances: { n: "Frances Estelle Conrad, f. Berglind", b: 1923, p: ["gustafh"], spx: "Walter Francis Conrad (1919–1979)", g: "us" },
  elisabeth: { n: "Elisabeth Alida Challberg, f. Berglind", b: 1892, d: 1982, p: ["andersg"], spx: "Elmer Nathanael Challberg (1886–1948)", g: "us", t: "Dotter till Anders Gustaf och Alida Arvidsson. Familjen Challberg lämnade uppgifter till Fädernet", pl: ["minneapolis"] },
  elfrida: { n: "Elfrida Kopperud, f. Berglind", b: 1894, p: ["andersg"], spx: "Melvin Kopperud (1890–1964)", g: "us", pl: ["minneapolis"], t: "Dotter till Anders Gustaf och Alida Arvidsson" },
  walborg: { n: "Walborg Kathryn Berthel", b: 1898, d: 1977, p: ["hannah"], spx: "Gust. Albert Berthel (1898–1976)", g: "us", pl: ["chicago"] },
  naomi:   { n: "Naomi Olive Dahlin", b: 1901, p: ["hannah"], spx: "Arthur Viktor Dahlin (f. 1900)", g: "us", t: "Beställde släktförteckningen tillsammans med Elisabeth Challberg", pl: ["chicago"] },
  corinne: { n: "Corinne Violet Dahlin", b: 1906, p: ["hannah"], spx: "Carl Axel Dahlin (f. 1904)", g: "us", pl: ["chicago"] },
  us_paul: { n: "Paul Douglas Holmgren", b: 1941, p: ["virgie"], spx: "Erika Erna Raitel, från Hof i Tyskland", g: "us", liv: true },
  us_janice: { n: "Janice Marie Holmgren", b: 1943, p: ["virgie"], spx: "Jodel Omar Shuquem", g: "us", liv: true },
  us_johnm: { n: "John Marrill Holmgren", b: 1945, p: ["virgie"], g: "us", liv: true },
  us_nancy: { n: "Nancy Ellen Holmgren", b: 1948, p: ["virgie"], spx: "Michael Clifford Grimes", g: "us", liv: true },
  us_stephan: { n: "Stephan Paul Holmgren", b: 1964, p: ["us_paul"], g: "us", liv: true },
  us_tanya: { n: "Tanya Raquel Holmgren", b: 1968, p: ["us_paul"], g: "us", liv: true },
  us_darien: { n: "Darien Omar Shuquem", b: 1969, p: ["us_janice"], g: "us", liv: true },
  us_michaeljr: { n: "Michael Clifford Grimes Jr", b: 1967, p: ["us_nancy"], g: "us", liv: true },
  us_johnr: { n: "John Randell Berglind", b: 1947, p: ["elmo"], spx: "Shelagh Margaret McLennan (f. 1948)", g: "us", liv: true },
  us_kimberley: { n: "Kimberley Heather Berglind", b: 1968, p: ["us_johnr"], g: "us", liv: true },
  us_stevenc: { n: "Steven Berglind Conrad", b: 1945, p: ["frances"], spx: "Patricia Jane Guyett (f. 1946)", g: "us", liv: true },
  us_theodore: { n: "Theodore Elmer Challberg", b: 1920, d: 1972, p: ["elisabeth"], spx: "Marcella Amelia Anshus (f. 1920)", g: "us" },
  us_adele: { n: "Adele Kynn Challberg", b: 1948, p: ["us_theodore"], spx: "Robert William Lenehan (f. 1946)", g: "us", liv: true },
  us_darlene: { n: "Darlene Kay Challberg", b: 1951, p: ["us_theodore"], g: "us", liv: true },
  us_burton: { n: "Burton Lyman Kopperud", b: 1918, p: ["elfrida"], spx: "Gertrude True (f. 1917)", g: "us" },
  us_dwight: { n: "Dwight Lauriz Kopperud", b: 1921, p: ["elfrida"], spx: "Lillian Sverson (f. 1920)", g: "us" },
  us_elisann: { n: "Elisabeth Ann Kopperud", b: 1932, p: ["elfrida"], spx: "Earl F. Winkler (f. 1926)", g: "us", liv: true },
  us_kent: { n: "Kent Lyman Kopperud", b: 1953, p: ["us_burton"], g: "us", liv: true },
  us_kurt: { n: "Kurt Losey Kopperud", b: 1953, p: ["us_burton"], g: "us", liv: true },
  us_craig: { n: "Craig Allan Kopperud", b: 1949, p: ["us_dwight"], g: "us", liv: true },
  us_stevenl: { n: "Steven Lee Kopperud", b: 1951, p: ["us_dwight"], g: "us", liv: true },
  us_dean: { n: "Dean Conrad Kopperud", b: 1952, p: ["us_dwight"], g: "us", liv: true },
  us_brian: { n: "Brian Kendall Kopperud", b: 1959, p: ["us_dwight"], g: "us", liv: true },
  us_christy: { n: "Christy Lynn Winkler", b: 1954, p: ["us_elisann"], g: "us", liv: true },
  us_greg: { n: "Greg Sterling Winkler", b: 1957, p: ["us_elisann"], g: "us", liv: true },
  us_lavone: { n: "La Vone Kathryn Holt, f. Berthel", b: 1923, p: ["walborg"], spx: "John Holt", g: "us" },
  us_jarvis: { n: "Jarvis Carl Berthel", b: 1928, p: ["walborg"], spx: "Lynnette Miriam Carlsson", g: "us", liv: true },
  us_jana: { n: "Jana Lynn Holt", b: 1952, p: ["us_lavone"], g: "us", liv: true },
  us_douglas: { n: "Douglas John Holt", b: 1955, p: ["us_lavone"], g: "us", liv: true },
  us_stevec: { n: "Steve Cary Berthel", b: 1955, p: ["us_jarvis"], g: "us", liv: true },
  us_sherryl: { n: "Sherryl Lynn Berthel", b: 1956, p: ["us_jarvis"], g: "us", liv: true },
  us_kristin: { n: "Kristin Sue Berthel", b: 1958, p: ["us_jarvis"], g: "us", liv: true },
  us_patricia: { n: "Patricia Ann Berthel", b: 1962, p: ["us_jarvis"], g: "us", liv: true },
  us_scott: { n: "Scott Andrew Berthel", b: 1965, p: ["us_jarvis"], g: "us", liv: true },
  us_jonathanm: { n: "Jonathan Micheal Berthel", b: 1967, p: ["us_jarvis"], g: "us", liv: true },
  us_lois: { n: "Lois Naomi Nelson, f. Dahlin", b: 1927, p: ["naomi"], spx: "Donald L. Nelson", g: "us", liv: true },
  us_carol: { n: "Carol Joy Nelson", b: 1951, p: ["us_lois"], spx: "Gerald Curtis Nelson", g: "us", liv: true },
  us_barbara: { n: "Barbara Naomi Sperry, f. Nelson", b: 1953, p: ["us_lois"], spx: "Gregory Lawrence Sperry", g: "us", liv: true },
  us_holly: { n: "Holly Ruth Nelson", b: 1958, p: ["us_lois"], g: "us", liv: true },
  us_jonathanp: { n: "Jonathan Peter Nelson", b: 1976, p: ["us_carol"], g: "us", liv: true },
  us_christopher: { n: "Christopher Eric Nelson", b: 1978, p: ["us_carol"], g: "us", liv: true },
  us_andrew: { n: "Andrew James Nelson", b: 1982, p: ["us_carol"], g: "us", liv: true },
  us_susan: { n: "Susan Joy Sperry", b: 1979, p: ["us_barbara"], g: "us", liv: true },
  us_stevenm: { n: "Steven Matthew Sperry", b: 1981, p: ["us_barbara"], g: "us", liv: true },
  us_rodney: { n: "Rodney Carl Dahlin", b: 1943, p: ["corinne"], spx: "Barbara Ruth Lindquist", g: "us", liv: true },
  us_davidv: { n: "David Victor Dahlin", b: 1948, p: ["corinne"], spx: "Susan Finke", g: "us", liv: true },
  us_thomas: { n: "Thomas Carl Dahlin", b: 1972, p: ["us_rodney"], g: "us", liv: true },
  us_stevenr: { n: "Steven Rodney Dahlin", b: 1974, p: ["us_rodney"], g: "us", liv: true },
  us_james: { n: "James Gordon Dahlin", b: 1977, p: ["us_rodney"], g: "us", liv: true },
  us_david2: { n: "David Victor Dahlin II", b: 1974, p: ["us_davidv"], g: "us", liv: true },
  us_stephanie: { n: "Stephanie Michelle Dahlin", b: 1977, p: ["us_davidv"], g: "us", liv: true }
};

/* ---------- BERÄTTELSER ---------- */
const BERATTELSER = [
  {
    id: "moten", titel: "Två släkter möts", ar: "1678–idag", g: "sim", img: "brollop-1896-hela-bilden.jpg",
    ingress: "Tre rötter – Simnatorp i Småland, Getinge i Halland och Bergslagen i Västmanland – möts i en familj i Stockholm.",
    text: [
      "På farfars sida går släkten tillbaka till Samuel Gudmundsson (1743–1805) på gården Simnatorp i Bäckseda socken utanför Vetlanda. Hans barnbarnsbarn Anna Maria Jonsson gifte sig 1896 med köpmannen Karl Björck. Deras son Hugo blev Martins farfar.",
      "På farmors sida finns Frida i Getinge – en torpardotter från Västergötland som drev eget mejeri i Halland och levde till 101 år. Hennes dotter Anna gifte sig med Hugo Björck och flyttade till Stockholm.",
      "På mors sida finns bergsmannen Lars Anders Berg, född 1678, och efter honom sex generationer bergsmän, bönder och brukets folk i Västmanland. Morfar Henrik Berglind samlade allt i släktförteckningen ”Fädernet” 1971.",
      "Linjerna möts när Åke Björck och Eva Birgitta Berglind gifter sig. Deras barn är Martin (f. 1964) och Maria (f. 1966)."
    ],
    personer: ["martin","maria","ake","evab","hugo","annaa","henrik","evak"],
    historia: [["Emigrationen från Sverige","Emigrationen från Sverige till Nordamerika"],["Industrialiseringen i Sverige","Industrialiseringen i Sverige"]]
  },
  {
    id: "simnatorp",
    titel: "Gården Simnatorp",
    ar: "1743–idag",
    g: "sim",
    img: "simnatorp-familjen-ca-1900.jpg",
    ingress: "En småländsk gård i samma släkt sedan 1700-talet – med kvarnar, såg, handelsbod och en by som växte fram runt den.",
    text: ["Simnatorp – i äldre tid Simonstorp – ligger i Bäckseda socken utanför Vetlanda i Jönköpings län. Gården har varit i samma släkts ägo troligen sedan början av 1700-talet. Byggnaderna har legat på samma boplats genom alla generationer, även om de byggts om efter tidens krav. Gården var ingen herrgård i egentlig mening men kallades allmänt för Simnatorps herrgård.", "En gammal byggnad till vänster om huvudbyggnaden kallades ”farmors stuga”. Där bodde flera generationer av Simnatorpsbönder. Den revs när Albert och Maria byggde sitt ålderdomshem – timret, säkert ett par hundra år gammalt, var så friskt att det kunde återanvändas. Petter Jonsson bodde i stugan vid sitt giftermål 1857 men tyckte den var för trång och lät bygga den mangårdsbyggnad som fortfarande är gårdens huvudbyggnad.", "När Jonas Samuelsson lämnade över gården delades den 1857 mellan tvillingsönerna. Enligt Annalisa fick Daniel August den norra halvan och Jonas Petter den södra; den tredje sonen Magnus fick gården Nygård. Efter några år bytte Daniel August bort sin halva mot Nygård, och Magnus flyttade in på Simnatorps norregård.", "Petter betalade 6 000 kronor för fädernegården. Då skördades omkring 80 tunnor spannmål om året. När han lämnade över till sonen Albert hade skörden stigit till 200–300 tunnor, och Albert köpte gården för 40 000 kronor – ett bra pris, ansågs det.", "## Kvarnar, såg och handelsbod", "I Hjärtån, som rinner förbi gården, finns två mindre vattenfall. Vid det övre lät Petter bygga en mjölkvarn med grovmäldstenar och grynkvarn samt en stickhyvel; där fanns redan en såg. Vid det nedre fallet låg en gammal ”sågtullskvarn”. Tillsammans med en smedja blev det en liten industri – och av gårdarna och stugorna växte en by fram.", "Handelsboden byggdes 1870 och sköttes alltid av någon av Petters döttrar. Familjen drev den själv fram till 1898, då familjen Håkansson tog över rörelsen men hyrde lokalen av syskonen Jonsson. Här fanns allt från knappnålar och verktyg till kaffe, socker, mjöl, gryn och kryddor. Boden finns kvar med originalinredning – och är nationellt känd: scenerna från Sjökvists affär i de första Åsa-Nisse-filmerna spelades in här.", "## Gården i senare tid", "Sågverket var i gång i mer än hundra år men lades ner på 1940-talet; grynkvarnen revs 1931, och mjölkvarnen och kraftverket såldes samma år till mjölnaren Ivar Adolfsson. Det gamla såghuset föll ihop av snötyngd våren 1977.", "1936 köpte Filip Jonsson gården av det Jonssonska sterbhuset. Hans son Stig Jonsson och hustrun Birgit köpte 1970 även norregården, som sålts i flera led utanför släkten. Gården är därmed åter en enhet, omkring 190 hektar, och Stig driver med sönerna Ulf och Mikael skogsföretaget Simnatorps skog.", "## Källorna", "Allt detta vet vi tack vare Annalisa Sjöbergs släktkrönika ”Simnatorpssläkten”, skriven efter egna minnen och berättelser från Gustaf och Vera Johnsson, och Karin Henrys ”Syskonen Jonsson från Simnatorp och deras ättlingar” (2014), som bygger på kyrkböcker, husförhörslängder, emigrationsregister och tidningsklipp. Kyrkböckerna förvaras i landsarkivet i Vadstena."],
    bilder: [["simnatorp-familjen-ca-1900.jpg", "Familjen samlad i Bäckseda runt år 1900. Längst bak fr.v.: Albert, Emil Jonsson (Hildas man och kusin), Axel F. Hansson (Karins man), Gustaf Johnsson (Lovisas man). Mitten fr.v.: Maria Swahn (Alberts fru), Hilda med dottern Greta, Karin, Jonas Petter, Josefina, Stina, Lovisa. Längst fram: Olle Johnsson, Vera Johnsson och Einar Jonsson."], ["simnatorp-handelsboden.jpg", "Simnatorps handelsbod, byggd 1870 av Petter Jonsson. Här spelades scenerna från Sjökvists affär in i den första Åsa-Nisse-filmen."], ["simnatorp-norregard-ovanifran.jpg", "Simnatorps norregård i dag, sedd från ovan (Google Maps)."], ["simnatorp-sju-generationer.jpg", "Sju generationer: från Samuel Gudmundsson i Simnatorp till Martin Björck."], ["brollop-1896-hela-bilden.jpg", "Släkten samlad vid Karl Björcks och Anna Jonssons bröllop 26 juni 1896."], ["simnatorpsslakten-stort-slakttrad.jpg", "Hela Simnatorpssläkten som ett stort släktträd."]],
    personer: ["samuelg", "annika", "jonass", "jonasp", "lenak", "albert", "filip", "stigaf", "annalisa", "annamj"],
    historia: [["Åsa-Nisse-filmerna", "Åsa-Nisse"], ["Bäckseda socken", "Bäckseda socken"], ["Vetlanda", "Vetlanda"], ["Laga skifte", "Laga skifte"]]
  },
  {
    id: "petter-gryn",
    titel: "Jonas Petter – ”Petter-Gryn”",
    ar: "1832–1911",
    g: "sim",
    img: "jonas-petter-och-lena-katarina.jpg",
    ingress: "Sträng far, gästfri patron och bygdens starke man – med kalas för 150 gäster och böter för ordet ”flåbuse”.",
    text: ["Jonas Petter Jonsson föddes den 24 september 1832 i Simnatorp. Han kallades allmänt ”Petter-Gryn” efter havregrynen han tillverkade. Han ansågs vara en dugande lantbrukare: han odlade upp de stora mossarna, som förut legat till ingen nytta, plockade bort sten från åkrarna och anlade trädgårdar och diken på alla gårdar han kom att äga. Trädgården hemma låg honom särskilt varmt om hjärtat.", "Skogen vårdade han noga – ingen skog fick avverkas på hans egen gård. Virket till sågen köptes från andra gårdar, och samma princip följde sonen Albert. Gryn och sågat virke kördes före järnvägens tid den långa vägen till Sävsjö; körsvennen fick sitta på lasset redan klockan tre på morgonen för att hinna fram och tillbaka samma dag. Albert har berättat hur han som liten pojke bands fast på ett av lassen och fick hålla i tömmarna, med ett lass framför och ett bakom sig.", "Petter handlade också med gödboskap. Djuren köptes på marknaderna, göddes och drevs sedan i stora drifter ända till Stockholm, där de såldes till slakt. Man övernattade på bondgårdar längs vägen och lät djuren beta på dikesrenarna.", "## Karaktären", "Han levde enkelt: inga dyra stadsresor, ingen sprit eller tobak, och han gick aldrig i borgen för ”fina herrar som smickrade honom”. Men vid helg ville han visa vad huset förmådde, och han var mycket gästfri – handelsresande fick alltid kost och logi. Han höll av de kringresande predikanterna men övergav aldrig sin kyrka. Vinsterna investerade han i nya gårdar som han köpte när priserna var låga.", "Mot barnen var han sträng: ovillkorlig lydnad och hårt arbete, även för döttrarna i ladugård, på åker och äng. Lova skickades redan som 12-åring till Ekornahult, en halvmil bort, som hushållerska för tjänstefolket. Folket på bygden tyckte att han var alltför hård. Men när han väl ställts inför ett faktum var han lojal mot de nya familjerna, och han var intresserad av barnbarnens utbildning. Barnbarnen fick ofta var sin enkrona av honom – mycket pengar på den tiden.", "## Födelsedagskalasen den 24 september", "På födelsedagen måste alla barnen infinna sig, helst med makar; hade de inte råd betalade han resan. Var och en fick en minnessak, helst av gammalt silver – nysilver avskydde han. Svärsonen Gustaf skriver att det kunde komma upp till 150 gäster (Annalisa ville ”reducera till 50 %”). Det bjöds på smörgåsbord, fisk- och kötträtter och ostkaka. Mågarna inkvarterades i det så kallade ”trumpetarbostället”, döttrarna på tredje våningen i rummet som kallades ”hönshimmelen”. Maten köpte Petter själv – rätter han älskade, som hare och ål, och alltid alldeles för mycket.", "## Några historier", "Flåbusen. En nitisk kronofogde instämde Petter till tinget för att han hade fler fat fotogen i magasinet än tillåtet. Petter kallade honom ”flåbuse”, vilket kostade 50 kronor i böter. Han upprepade ordet inför domaren – och fick betala 50 kronor till, men sade att det brydde han sig inte om, bara folk fick veta hur karln var. Domaren och de församlade kunde inte låta bli att le.", "Klöverfältet. När två slåttermän bara hunnit halva klöveråkern på en dag tyckte Petter att de gjort väldigt lite. Den ene klagade på dagsverket, och Petter lovade då att själv slå den lilla biten vid sågen. Nästa kväll låg lien slängd i diket efter några få skåror – och patron låg pustande på soffan: det var besvärligare än han trott.", "Lyftet. Petter var känd för sina kroppskrafter. När en berusad man hotade honom i handelsboden lyfte han helt enkelt ut honom genom dörren och sprang sedan efter Albert för att få hjälp. ”Orkade far ensam lyfta ut honom, kan väl far ensam klå upp honom”, svarade sonen.", "Förskottet. Bad någon om förskott visade han sin tomma, mässingsbeslagna pung. Men alla visste att han slarvigt stoppade sedlar i andra fickor – och till slut gick han alltid ut i tamburen och hämtade en sedelbunt ur kappan. Det gällde bara att vara envis. Dikesgrävaren ”Svente på Fälla” fick på samma sätt 50 öre alnen i stället för de erbjudna 25.", "## Lena Katarina (1835–1874)", "Lena Katarina Carlsdotter föddes den 10 mars 1835 i Dagsås i Bäckseda, där fadern ägde en gård. Hon gifte sig med Petter i juni 1857, 22 år gammal. Av fotografier och eftermäle att döma hade hon ”både kroppens och hjärtats skönhet”. I det nya hemmet väntade svärföräldrarna, och särskilt svärmoderns barskhet har omvittnats. Lena dog den 11 mars 1874, bara 39 år gammal, två veckor efter att yngsta dottern Anna fötts. Hon lämnade sju minderåriga barn och sörjdes av hela bygden för sin godhet, inte minst mot de fattiga.", "## Styvmodern Elisabet Hyltengren (1827–1900)", "Den 9 november 1882 gifte Petter om sig med Elisabet Olivia Johanna Hyltengren, dotter till prosten Johan Zakarias Hyltengren – grundare av en av Smålands första nykterhetsföreningar. Äktenskapet blev ingen glädje. Hon omgav sig med sin egen släkt, som döttrarna fick passa upp; hon åkte till kyrkan med maken medan barnen fick gå den halvmilen. Till slut byggde Petter ett hus åt henne, Jarrohill nära Stensåkra, dit hon flyttade med ett par mamseller. Vid kalas hämtade han henne ändå. Hon dog den 19 december 1900.", "## Undantagskontraktet 1855", "När sönerna tog över gården skulle föräldrarna Jonas Samuelsson och Stina-Karin leva på undantag – försörjas ”in natura” av båda halvgårdarna gemensamt. Kontraktet är daterat den 24 september 1855. Där ingick bland annat inkomsten från gårdens tullkvarn, säd och ett ”gott svinkreatur fullt vägande 5 lispund fläsk” (cirka 42 kilo), skjuts till kyrka och kvarn, och hästfoder när barn och släktingar kom på besök. Föräldrarna förbehöll sig också ”beskedlighet och barnslig omvårdnad och skötsel på vår ålderdom”.", "## Åldern och döden", "Flera år före sin död överlät Petter fädernegården till Albert och flyttade till ett hus på Lasarettsgatan i Vetlanda, där han drev speceri- och senare järnhandel. Han köpte bland annat Östanå, som blev sommarbostad. Vid nyåret 1911 fick han ett svindelanfall och kort därefter en hjärnblödning. Han dog på Vetlanda sjukstuga den 11 januari 1911, 78 år, 3 månader och 17 dagar gammal. Jordfästningen skedde i Vetlanda kyrka och stoftet fördes till familjegraven på Bäckseda kyrkogård.", "> Svärsonen Gustaf berättade i sin släktkrönika att han väcktes klockan halv tre på natten av en röst som sade ”Nu dog svärfar” – och på morgonen fick han veta att Petter dött just då."],
    bilder: [["jonas-petter-och-lena-katarina.jpg", "Jonas Petter Jonsson (1832–1911) och Lena Katarina Carlsdotter (1835–1874)."], ["trad-sju-syskonen.jpg", "Släktträd: Jonas Petter och hans sju barn."]],
    personer: ["jonasp", "lenak", "jonass", "kristinad", "albert", "lova", "annamj"],
    historia: [["Undantag (försörjning)", "Undantag"], ["Nykterhetsrörelsen", "Nykterhetsrörelsen i Sverige"], ["Sävsjö", "Sävsjö"]]
  },
  {
    id: "tvillingarna",
    titel: "Tvillingarna, Magnus och riksdagsmannen",
    ar: "1743–1945",
    g: "sim",
    img: "harjen-stensakra.jpg",
    ingress: "Två bröder så lika att deras egna barn inte kunde skilja dem åt – och en halvbror som var med och grundade Vetlanda.",
    text: ["## Anorna", "Den äldste kände ägaren av Simnatorp är Samuel Gudmundsson, född i Simnatorp den 28 mars 1743, död på Simnatorps norregård den 16 januari 1805, gift med Annika Johansdotter (född 1757 i Bäckseda). Sonen Jonas Samuelsson föddes den 1 februari 1785 och gifte sig – troligen för andra gången – den 30 juni 1829 med Kristina Katarina ”Stina-Karin” Danielsdotter (1811–1877). De blev föräldrar till tvillingarna Jonas Petter och Daniel August, till Magnus och till två döttrar. Ur Jonas Samuelssons första äktenskap fanns två söner, varav en blev riksdagsman.", "## Daniel August och Stensåkra", "Tvillingarna var varandras avbilder till kropp och själ – så lika att till och med deras egna barn hade svårt att skilja dem åt. August ansågs lite mer gemytlig och skämtsam, Petter mer rättfram. Båda startade sågverk och grynkvarn. August flyttade från Nygård till Stensåkra nära Vetlanda. Där var vattenfallet för litet, så han lät gräva en kanal till en sänka som blev en stor damm, med ett konstgjort fall som drev både såg och grynkvarn.", "Anläggningen höll på att ruinera honom – han hade ”i bokstavlig mening tagit sig vatten över huvudet”. Brodern Magnus vägrade gå i borgen för banklånet, men Petter svek honom inte. Snart strömmade pengarna in och August blev en förmögen man. Han var gift med Lovisa Söderström (1823–1905) och fick tre söner och en dotter.", "Bröderna träffades nästan dagligen. Trotjänarinnan Soffi ska en gång ha framfört budet:", "> ”Jag skulle hälsa från patron att patron ska komma till patron, men om inte patron kan komma till patron, så kommer patron till patron.”", "En annan gång, när Augusts ångpanna exploderat, skickade han två arbetare till Simnatorp för att hämta Petters nyinköpta panna – medan Petter var bortrest. Vänskapen tog ingen skada.", "August dog av ett slaganfall den 25 februari 1894. Petter skrev: ”Jag känner mig nu så ensam.” Han fick leva sjutton år till med den ensamheten. Augusts son Emil tog 1900 över Stensåkra med industrierna Fredriksfors, Nyafors kvarn och sågen vid Harjen. Gottfrid Jonsson sålde Stensåkra till Vetlanda stad 1945.", "## Magnus Jonsson", "Den tredje brodern, Magnus, var stillsam och försiktig och skötte helt sin gård, Simnatorps norregård. Han gifte sig den 21 december 1864 med Matilda Sofia Danielsdotter från Vetlanda socken, som dog redan 1869 och lämnade två små tvillingdöttrar. På äldre dagar gifte han om sig med en änka och sålde – till Alberts stora sorg, trots löfte om förköp – fädernegården utanför släkten. Han dog nära 86 år gammal och blev den av bröderna som levde längst.", "## Halvbrodern Samuel Jonsson, riksdagsman", "Ur Jonas Samuelssons första äktenskap kom Samuel Jonsson i Målaregården. Han satt i kommunalstyrelsen och var drivande för att få järnväg (Vetlanda–Sävsjö), industrier och banker till Vetlanda, som då mest var en marknadsplats. Han blev riksdagsman och nämns i ortens historia som en av Vetlandas grundare. Han efterträddes i riksdagen av en annan släkting, nykterhetskämpen August Jonsson i Hökhult."],
    bilder: [["harjen-stensakra.jpg", "Harjen med virkesupplag, såg, hyvleri och grynkvarn – under Stensåkra."], ["trad-anorna-och-brodernas-familjer.jpg", "Släktträd: Simnatorps ägare från 1700-talet och Jonas Samuelssons barn i båda äktenskapen, med Daniel Augusts och Magnus familjer."]],
    personer: ["samuelg", "annika", "jonass", "kristinad", "jonasp", "daniela", "magnusj", "samuelj", "emilj"],
    historia: [["Vetlanda", "Vetlanda"], ["Vetlanda–Sävsjö järnväg", "Sävsjö–Vetlanda järnväg"], ["Tvåkammarriksdagen", "Tvåkammarriksdagen"]]
  },
  {
    id: "sju-syskonen",
    titel: "De sju syskonen Jonsson",
    ar: "1858–1958",
    g: "sim",
    img: "simnatorp-familjen-ca-1900.jpg",
    ingress: "Sex döttrar och en son som växte upp moderlösa med en sträng far – och som höll ihop livet igenom.",
    text: ["Petter och Lena fick sju barn: sex döttrar och en son. Döttrarna växte upp moderlösa med en sträng far och en kylig styvmor. Enligt Stig Jonsson gifte sig alla döttrarna utom Hilda mot faderns vilja – men de flesta äktenskapen blev i stort sett lyckliga, och syskonen höll ihop livet igenom.", "## Josefina (1858–1932)", "Josefina, den förstfödda, föddes den 12 september 1858. Hon förlorade sin mor vid 16 års ålder och fick säkert ta hand om de yngre syskonen. Den 25 oktober 1881 gifte hon sig med hemmansägaren Gustaf Esaias Svensson i Bröttjehaga, Flisby socken. Esaias var nämndeman, häradsdomare, landstingsman, kyrkoråd och skolrådsordförande. Han dog 1914, och Josefina bodde kvar i Bröttjehaga till sin död den 15 juli 1932.", "Paret fick sju barn som alla levde till vuxen ålder och tog efternamnet Brötje efter gården. Påfallande nog förblev alla fem döttrarna ogifta – flera blev lärarinnor – medan båda sönerna gifte sig. Barnen konfirmerades i Bäckseda, ett tecken på nära kontakt med Simnatorp.", "## Albert (1860–1929)", "Albert, född den 5 oktober 1860, var ende sonen. Den 1 november 1890 gifte han sig med Maria Svahn (född 1869), halvsyster till systern Stinas förste man. De bodde först i Slättsnärle, flyttade 1895 till Simnatorp som arrendatorer och tog över ägandet 1901. Albert var mer affärsman än bonde: han malde havregryn, köpte skog och sågade virke i stor skala. Han var kommunalstämmans ordförande i 30 år och satt i kyrko- och skolråd i ett 25-tal år. Maria beskrivs som en hjärtegod ”Käramor” som gärna hjälpte behövande, särskilt vid jul. Paret fick åtta barn som alla levde till vuxen ålder:", "Gerda (1891–1990) gifte sig 1914 med folkskolläraren Sigfrid Norlén i Åseda – den ”vilt främmande karl” som småsystrarna först inte tålde. Einar (1893–1967) arrenderade Simnatorp 1922–36, drev sågen i stor skala och körde grus till Vetlanda med egen lastbil; hustrun Eva startade ett ostmejeri i statarstugan, och paret reste till Paris utan att kunna franska – och beställde fläsk genom att säga ”nöff nöff”. Frida (1894–1981) gifte sig midsommarafton 1919 med köpmannen Rudolf Dahl i Skede och drev handelsboden i cirka 15 år. Hilma, kallad Karin (1896–1973), gifte sig samma midsommarafton med trävarufabrikören Gustaf Adolf Dahn. Anna-Lisa (1899–1992), krönikans författare, gifte sig 1920 med prästen John Sjöberg. Lillie (1901–2000) gifte sig med Hjalmar Roos, Berta (1903–1990) med agronomen Karl Gustaf Roos, och Filip (1906–1993) köpte Simnatorp 1936 och gifte sig samma år med Ingrid Johansson från Dagsås söregård – farmor Lenas barndomsgård.", "## Stina (1863–1950)", "Stina, född den 20 januari 1863, gifte sig 1884 med fabrikören Gustaf Svahn och flyttade till Storebro, där han ägde ett garveri. Gustaf reste två gånger till Amerika och kom den andra gången aldrig tillbaka. Stina klarade sig själv som barnmorska och massörska – läs hela hennes och barnens historia i berättelsen om Ebba och Don Carlos.", "## Karin (1865–1952)", "Amanda, som alltid kallades Karin, föddes den 21 juni 1865 och bodde hemma till 28 års ålder. 1893 gifte hon sig – mot faderns vilja – med fabrikören Johannes Ljungberg i Växjö. Han dömdes till fängelse för bedrägeri, och familjen flyttade till Göteborg, där dottern dog av tuberkulos tre år gammal och mannen strax därefter av samma sjukdom.", "Som 34-årig änka träffade hon civilingenjören Axel F. Hansson från Stockholm, och de gifte sig 1903. Han ledde företag i jäst- och spritbranschen och blev mycket förmögen. Paret bodde senare på Skeppargatan i Stockholm, ett stenkast från Stina. Sonen Gösta tog namnet Tollius, registrerade 1930 varumärket ”Vinett” och flyttade till Florida. Han var gift tre gånger, bland annat med Elsie Saltus, dotter till den amerikanske författaren Edgar Saltus. Karin dog 87 år gammal 1952.", "## Hilda (1868–1932)", "Hilda var den enda dotter vars giftermål Petter lyckades bestämma över. 1898 gifte hon sig med sin kusin Emil Jonsson, son till Petters tvillingbror August – något båda bröderna hade önskat. Ungdomarna hade bevakats noga så att de inte skulle träffa andra. Annalisa minns att Hilda var mycket förbittrad och hade ”ett annat tycke”.", "Emil tog 1900 över Stensåkra och var driftig: havre- och korngryn som såldes över hela landet, timmersåg och stickhyvel vid Harjen, kvarn och ett elverk från 1915. 40–50 personer var knutna till rörelsen, och familjen bodde i Gillesgården, det största huset i Vetlandabygden. Han syntes dagligen vandra runt verksamheten med sin sankt bernhardshund Max. Släktskapen var dock för nära, och barnen fick lida för det: två av dem var döva från födseln. Sonen Nils, som kallades ”Döven”, utbildade sig ändå och blev tillskärare på Nobelkläder i Vetlanda.", "## Lova (1871–1946)", "Lovisa föddes den 4 november 1871 och gifte sig den 7 oktober 1893 med folkskolläraren Gustaf Adolf Johnsson i Göteborg. Petter godtog inte valet och förbjöd henne att besöka hemmet i fyra år. När hon till slut kom tillbaka med äldste sonen Ludvig dog pojken av hjärnhinneinflammation under besöket. Han ligger begravd bredvid sin morfar på Bäckseda kyrkogård.", "Med tiden vann Gustaf svärfaderns respekt – de blev väl förtrogna med varandra – och familjen tillbringade somrar på Östanå. Gustaf var en ypperlig berättare, och det är hans egen släktkrönika som Annalisa ofta citerar. Barnen blev läkare, stadsläkare och docent. Lovisa dog 75 år gammal på Kungsportsavenyn i Göteborg.", "## Anna Maria (1874–1958)", "Den yngsta, Anna Maria, var bara två veckor gammal när modern dog. Hon blev Martins farfars mor – läs hennes historia i berättelsen om Anna Maria och Karl Björck."],
    bilder: [["trad-sju-syskonen.jpg", "Släktträd: de sju syskonen."], ["trad-josefina.jpg", "Josefinas gren – familjen Brötje."], ["esaias-svensson-landstingsman-1895.jpg", "Esaias Svensson i Bröttjehaga vald till landstingsman (Östergötlands veckoblad, 2 september 1895)."], ["esaias-svensson-norska-fragan-1897.jpg", "Esaias Svensson ordförande vid ett möte om den norska frågan (Östgötaposten, 14 maj 1897)."], ["rimforsa-hushallsskola-1906.jpg", "Hushållsskolan i Rimforsa, där Edit Brötje blev lärarinna (Östgötaposten 1906)."], ["trad-albert.jpg", "Alberts gren."], ["trad-annalisa.jpg", "Anna-Lisa Sjöberg, som skrev ner släktkrönikan, med barn och barnbarn."], ["trad-stina.jpg", "Stinas gren – familjen Svahn/Swahn."], ["trad-karin.jpg", "Karins gren – familjerna Ljungberg och Hansson."], ["trad-hilda.jpg", "Hildas gren – familjen Jonsson (Stensåkra)."], ["trad-lova.jpg", "Lovisas gren – familjen Johnsson i Göteborg och Lund."], ["trad-anna-maria-gotte-hugo.jpg", "Anna Marias gren – familjen Björck."]],
    personer: ["josefina", "albert", "stina", "karin", "hilda", "lova", "annamj", "annalisa", "filip", "emilj", "gostat"],
    historia: [["Unionsupplösningen 1905 (den norska frågan)", "Unionsupplösningen"], ["Folkskollärare", "Folkskola"], ["Tuberkulos i Sverige", "Tuberkulos"]]
  },
  {
    id: "karl-bjorck",
    titel: "Anna Maria och Karl Björck",
    ar: "1866–1958",
    g: "sim",
    img: "anna-maria-ljungberg.jpg",
    ingress: "Hon växte upp moderlös, fick ett barn utom äktenskapet, gifte sig mot sin fars vilja och skilde sig när det nästan var otänkbart.",
    text: ["Anna Maria Jonsson föddes den 28 februari 1874 i Simnatorp och var två veckor gammal när modern dog i barnsängsfeber. Storasystrarna fick ta hand om henne. Vid 19 års ålder, 1893, fick hon en son utom äktenskapet, Karl Gottfrid, och vägrade uppge vem fadern var.", "Den 26 juni 1896 gifte hon sig – troligen mot faderns vilja – med diversehandlaren Karl Björck (1866–1923) och flyttade till Lönneberga, där han öppnade diversehandel i Haddarp. På bröllopsbilden står nästan hela Simnatorpssläkten samlad: brudens far Jonas Petter, systrarna Hilda och Josefina, svägerskan Maria Jonsson, kusinerna Brötje och Svahn, herr Håkansson som tog över affären i Simnatorp – och en blåsorkester med kornett och tuba. Petter kom med tiden då och då på besök i Lönneberga.", "1904 föddes deras gemensamma son Karl Jonas Hugo – Martins farfar. Karl var snäll men drack periodvis. 1909 vistades Anna på Sophiahemmet i Stockholm. Karl lovade skriftligen att sluta dricka, men fick återfall vid julen 1909. Anna lämnade då hemmet och reste via Göteborg till Köpenhamn. I mars 1910 anklagade Karl henne inför häradsrätten för att ”i ondska och ovilja” ha övergett honom; skilsmässan fastställdes av Linköpings domkapitel i juni 1910.", "1914 gifte Anna om sig i Ystad med järnvägskontrollören Anders Ljungberg och bodde där tills han dog 1943 – därför tog Hugo studenten i Ystad. Därefter flyttade hon till Stockholm, nära sönerna och systrarna Karin och Stina. Barnbarnen minns henne som en allvarlig och ”fin dam” med höga krav på att bli väl betjänad – ett arv, menar Karin Henry, från faderns gigantiska kalas. Hon dog i januari 1958.", "> Hon växte upp moderslös med en sträng far och en otrevlig styvmor, fick ett barn utom äktenskapet, gifte sig mot sin fars vilja och skilde sig när det nästan var otänkbart. — Karin Henry om Anna Maria", "## Karl Björck", "Karl Björck vilar i en kulturgrav på Lönneberga kyrkogård, som församlingen numera sköter. Gravstenen är en rund granitpelare med texten KARL BJÖRCK 1866–1923. I Wikipedia-artikeln om sonen Hugo kallas han ”handlanden K.A.A. Björck”.", "## Sönerna", "Gottfrid, ”Gotte”, legaliserades 1909 som Karls son och ärvde på samma villkor som Hugo; hans biologiske far är okänd. Ingen i familjen visste att bröderna ”bara” var halvbröder förrän Karin Henry började släktforska. Gotte blev generalmajor och adjutant åt Gustaf V – läs mer i berättelsen om Gotte och Irma. Hugo blev maskiningenjör och bussman – se berättelsen om Hugo."],
    bilder: [["anna-maria-ljungberg.jpg", "Anna Maria Ljungberg, född Jonsson."], ["karl-bjorck-kulturgrav.jpg", "Karl Björcks kulturgrav på Lönneberga kyrkogård."], ["lonneberga-kyrka.jpg", "Lönneberga kyrka."], ["brollop-1896-hela-bilden.jpg", "Bröllopet den 26 juni 1896 – hela bilden, med musikanterna till vänster."], ["brollop-karl-bjorck-anna-jonsson-1896.jpg", "Bröllopsbilden med namn. Pojken märkt ”Oscar Swahn” är troligen Karl Oskar ”Don Carlos” Svahn – racerföraren Oscar föddes först 1914. ”Frida Jonsson” är Frida Albertina (f. 1894)."], ["hugo-och-annas-album.jpg", "Ur Hugo och Annas album. I soffan, fjärde från vänster: Anna Ljungberg, född Jonsson. Längst fram: Åke och Ann-Marie. Vilka de övriga damerna är – kanske Stina och Karin – är okänt."], ["trad-anna-maria-gotte-hugo.jpg", "Anna Marias gren – familjen Björck."]],
    personer: ["annamj", "karlb", "gotte", "hugo", "jonasp", "lenak"],
    historia: [["Lönneberga kyrka", "Lönneberga kyrka"], ["Skilsmässa i Sverige – historia", "Äktenskapsskillnad"], ["Sophiahemmet", "Sophiahemmet"], ["Kulturgravar", "Kulturgrav"]]
  },
  {
    id: "gotte-irma", titel: "Gotte och Irma – generalen och operasångerskan", ar: "1893–1981", g: "sim", img: "gottfrid-bjorck-farglagd.jpg",
    ingress: "Farfars storebror ledde transporterna när Vita bussarna hämtade fångar ur Nazitysklands läger 1945.",
    text: ["Karl Gottfrid Björck – i släkten kallad Gotte – föddes den 31 maj 1893. Hans mor Anna Maria Jonsson från Simnatorp var då 19 år och vägrade uppge vem fadern var. När hon 1896 gifte sig med handlanden Karl Björck följde Gotte med, och 1909 legaliserades han som Karls son och ärvde på samma villkor som halvbrodern Hugo. Ingen i familjen visste att bröderna ”bara” var halvbröder förrän Karin Henry började släktforska.", "Gotte gick den militära banan och blev adjutant åt kung Gustaf V. Våren 1945 var han transportchef för Vita bussarna, den svenska räddningsaktionen som hämtade tusentals fångar ur koncentrationsläger i Tyskland och förde dem till Sverige. 1946–1949 var han inspektör för trängtrupperna, och han slutade som generalmajor. Han dog den 8 juli 1981.", "Gotte var gift med operasångerskan Irma Björck, född Krook. Det signerade porträttet av henne är daterat 15 september 1940. Året därpå sjöng hon Griegs ”Jeg elsker Dej” vid Oscar Swahns bröllop i Adolf Fredriks kyrka. Gotte och Irma bodde i Stora Sköndal – grannar med Hugo.", "## Barnen", "Dottern Flory (1919–1995), född i Skövde, gifte sig aldrig. Ett obekräftat rykte säger att hon träffade en man som föräldrarna inte godkände. Hon bodde på Östermalm i Stockholm, och vid hennes begravning 1995 sjöngs opera, följt av lunch på Filmhuset.", "Sonen Sven (född 1923 i Stockholm) gick liksom fadern den militära banan och blev överste, en tid militärattaché i Oslo. I första äktenskapet med Mona, som gick bort 1988, fick han sönerna Göran och Gunnar. Med tiden träffade han Agneta, och efter tio års samlevnad gifte de sig 2010 i Spanien – Sven var då 87 år. Han hjälpte Karin Henry genom att skanna foton och diabilder till släktforskningen.", "Vet du mer om Irma – var hon sjöng, vilka roller hon hade? Tipsa gärna!"],
    bilder: [["gottfrid-bjorck-uniform.jpg", "Gottfrid Björck i uniform."], ["gottfrid-bjorck-major.jpg", "Gottfrid Björck som major. (Wikipedia)"], ["gottfrid-bjorck-farglagd.jpg", "Samma porträtt, färglagt."], ["irma-bjorck-1940-farglagd.jpg", "Irma Björck, signerat 15 september 1940. Färglagt."], ["flory-bjorck.jpg", "Gottes dotter Flory Björck."], ["sven-och-mona-bjorck-1970.jpg", "Sven Björck och hans hustru Mona (Svensk Damtidning 1970), när Sven blivit militärattaché i Oslo."], ["trad-anna-maria-gotte-hugo.jpg", "Släktträd: Anna Marias gren – Gotte, Hugo och deras barn."]],
    personer: ["gotte","irma","karlb","annamj","hugo","flory","svenb","oscar"],
    lankar: [["Gottfrid Björck på Wikipedia","https://sv.wikipedia.org/w/index.php?search=Gottfrid+Bj%C3%B6rck&go=G%C3%A5"]],
    historia: [["Vita bussarna","Vita bussarna"],["Trängtrupperna","Trängtrupperna"],["Folke Bernadotte","Folke Bernadotte"],["Kungliga Operan","Kungliga Operan"]]
  },
  {
    id: "professorerna", titel: "Bröderna Åke och Lennart – två professorer", ar: "1934–idag", g: "sim",
    ingress: "Hugo och Annas söner blev forskare på var sitt håll – den ene i matematik, den andre i mjölk.",
    text: [
      "Åke Björck föddes 1934 i S:t Görans församling i Stockholm. Han disputerade vid KTH 1968 med Germund Dahlquist som handledare, på en avhandling om minstakvadratproblem – ett ämne han sedan ägnade hela sin forskargärning. Han var med och byggde upp matematiken vid det nya Linköpings universitet och var professor där till pensionen 2003. Han var gästprofessor vid Stanford och arbetade nära Gene H. Golub, och var i över tjugo år redaktör och chefredaktör för tidskriften BIT Numerical Mathematics.",
      "Åke och Germund Dahlquist skrev ”Numeriska metoder” (1969), som blev ”Numerical Methods” (1974) – en klassiker med tusentals citeringar, översatt till flera språk. Hans egen ”Numerical Methods for Least Squares Problems” (1996) kom i andra upplaga 2024. Han blev riddare av Nordstjärneorden 1973 och Fellow of SIAM 2014.",
      "Lillebror Karl Erik Lennart Björck föddes den 4 juni 1945 på Södermalm. Efter Sjökrigsskolan blev han reservofficer i kustartilleriet och tog sedan agronomexamen 1972. Hans doktorsavhandling 1977 handlade om hur mjölkens eget försvar, laktoperoxidassystemet, kan hålla bakterier borta – kunskap som användes för att mjölk skulle hålla längre utan kylning, till exempel i Kenya.",
      "Från 1976 byggde Lennart upp livsmedelsforskningen vid SLU i Uppsala. Han blev professor i mjölkproduktlära 1987 och förste prefekt för Institutionen för livsmedelsvetenskap 1990. Han var med och startade livsmedelsutbildningar i Uppsala och Skara och ledde en kommission i Internationella mejerifederationen 1992–1996.",
      "Lennart seglade, åkte motorcykel och älskade familjens sommarhus utanför Halmstad – Lillarp, som hans far Hugo köpte 1964, inte långt från Getinge där hans mormor Frida drev sitt mejeri. Han dog i Uppsala den 8 september 2011. Hans dotter Karin Henry blev släktens forskare."
    ],
    personer: ["ake","lennart","hugo","annaa","karinh","frida"],
    lankar: [["Åke Björck på Wikipedia","https://sv.wikipedia.org/wiki/%C3%85ke_Bj%C3%B6rck"],["Lennart Björck på Wikipedia","https://sv.wikipedia.org/wiki/Lennart_Bj%C3%B6rck"],["Minnesord över Lennart Björck, KSLA (PDF)","https://www.ksla.se/wp-content/uploads/2016/01/Minnesord-2011-2012.pdf"]],
    historia: [["Numerisk analys","Numerisk analys"],["Germund Dahlquist","Germund Dahlquist"],["Sveriges lantbruksuniversitet","Sveriges lantbruksuniversitet"],["Linköpings universitet","Linköpings universitet"]]
  },
  {
    id: "vardagen",
    titel: "Vardagen på Simnatorp – Annalisas minnen",
    ar: "ca 1900",
    g: "sim",
    img: "simnatorp-handelsboden.jpg",
    ingress: "Skomakare som stannade tills alla fått skor, tvätt som klappades vid kvarnen och kvällar vid brasan med äpplen från vinden.",
    text: ["Annalisa Sjöberg växte upp på Simnatorp bland åtta syskon och beskriver ett hushåll där nästan allt gjordes hemma. Hennes minnen ger en levande bild av hur en storgård i Småland fungerade kring sekelskiftet 1900.", "## Hantverkarna kom till gården", "Skomakaren och hans gesäller stannade tills alla hade fått skor och stövlar – av läder från gården – och förmedlade nyheter och spökhistorier från gård till gård. Sömmerskorna, fröknarna Holmgren, kom vår och höst; senare sydde Frida i Stensåkra, dotter till kokerskan ”Kocka-Tilda”.", "## Tvätten", "Tvätten var det tyngsta arbetet. Vatten bars från brunnen med ok över axlarna. Tvätten lades i lut med björkaska och lut östes över den hela natten – ett nöje för traktens ungdomar. Därefter klappades den ren vid kvarnen, även vintertid, och manglades i den tunga stenmangeln.", "## Bakning, slakt och dricka", "Bakningen skedde i den stora bakugnen, som rymde omkring 15 runda limpor; skorpor torkades i eftervärmen. Till jul slaktades ofta en kviga och två grisar. Maten saltades och röktes; medvurst och köttbullar förvarades i stenkrukor under ett fettlager. Farfaderns järnhandel gav mor en köttkvarn och en korvpip. Dricka bryggdes av enbär och malt till högtiderna; enbären repades med ett ”rissel”.", "## Lek och gemenskap", "Far Albert lekte blindbock med barnen, och kvällarna vid brasan med äpplen från vinden är bland de käraste minnena. Ungdomar fick alltid tas med hem.", "> Ja, det är nu länge sedan dess och så många som betydde så mycket för oss är nu borta, men de lever i kärt minne tillika med den gamla gården. — Annalisa Sjöberg"],
    bilder: [["simnatorp-handelsboden.jpg", "Handelsboden på Simnatorp."], ["simnatorp-familjen-ca-1900.jpg", "Familjen samlad runt år 1900 – i mitten Jonas Petter, längst fram lille Einar Jonsson."]],
    personer: ["annalisa", "albert", "jonasp", "einar"],
    historia: [["Bondesamhället i Sverige", "Bondesamhället"], ["Byk (tvätt)", "Byk"], ["Svagdricka", "Svagdricka"]]
  },
  {
    id: "lillarp", titel: "Lillarp – sommarstugan sedan 1964", ar: "1948–idag", g: "get", img: "lillarp-huset.jpg",
    ingress: "Ett hus byggt av två små hus, en stor bok på gräsmattan och sextio somrar i familjen.",
    text: [
      "Lillarp ligger strax norr om Halmstad, nära kusten vid Ringenäs. Huset stod färdigt 1948 och byggdes av Georg Larsson, grundaren av Björknäsbolagets busstrafik i Nacka. Det var efterkrigstid med ransonering och materialbrist, och man fick inte bygga hur stort som helst – så två mindre hus byggdes ihop till ett.",
      "På 1950-talet planterades den stora boken på gräsmattan framför huset. Den står kvar än i dag.",
      "1964 köpte Hugo Björck huset. Hugo hade från 1937 varit verkstadschef för busstrafiken Stockholm–Björknäs–Värmdö, där Georg Larsson var hans chef. Sedan dess har Lillarp varit familjens sommarställe – drygt en mil söder om Getinge, där Hugos svärmor Frida en gång drev sitt mejeri.",
      "I dag förvaltar Hugos barn och deras familjer stugan tillsammans, och somrarna delas upp i perioder mellan dem. Huset har knappt förändrats sedan 1948."
    ],
    bilder: [["hugo-bjorck-aldre.jpg","Hugo Björck."],["ann-marie-bjorck-student.jpg","Ann-Marie som student."],["ake-bjorck-student.jpg","Åke som student."],["lennart-och-eva-bjorck-brollop.jpg","Lennart med hustrun Eva på bröllopsdagen."],["hugo-och-annas-album.jpg","Ur Hugo och Annas album. I soffan, fjärde från vänster: Anna Ljungberg, född Jonsson (Hugos mor). Längst fram: Åke och Ann-Marie."],["bjorknas-bussdepan-1937.jpg","Björknäsbolagets depå 1937 – där Hugo Björck och Georg Larsson arbetade."],["lillarp-huset.jpg","Lillarp i dag."],["lillarp-tradgarden.jpg","Trädgården vid Lillarp."]],
    personer: ["hugo","annaa","ake","lennart","annmarieb","gunilla","evaam","larsam","martin"],
    lankar: [["Lillarps egen sida – historia, karta, väder och bilder","https://martinbjk.github.io/LILLARP1/"]],
    historia: [["Björknäs (Nacka)","Björknäs"],["Ransoneringen i Sverige","Ransonering i Sverige"],["Halmstad","Halmstad"]]
  },
  {
    id: "frida", titel: "Frida – mejeristen i Getinge", ar: "1877–1979", g: "get", img: "frida-med-barnen.jpg",
    ingress: "Från torpet i Västergötland till eget mejeri i Halland – ett liv som sträckte sig från fotogenlampan till månlandningen.",
    text: [
      "Maria Gottfrida ”Frida” Johansdotter föddes den 23 december 1877 i Hjellö i Södra Fågelås, Skaraborg. Föräldrarna Johan Ludvig Larsson och Mathilda Andersdotter var torpare i Hästhagen under Djurström i Värsås. Frida var äldst av fyra syskon: Ellen, Gustaf Hjalmar och Hilda.",
      "Den 20 december 1900 gifte hon sig med Karl Ludvig Andersson i Getinge i Halland. Karl var maskinist på tegelbruket. De fick tre barn: Gustav (1901), som blev elektriker, Anna (1903) och Elin ”Thea” (1905).",
      "Familjen bodde i Hörsås i Getinge, där Anna föddes den 20 juli 1903 och Thea den 20 november 1905. Gustav föddes den 28 februari 1901.",
      "Frida drev ett eget mejeri i Getinge – ovanligt för en kvinna på den tiden. Under första världskriget var det familjens livlina, men under spanska sjukan 1918 tvingades hon stänga.",
      "Hemma hos Anna hängde ett inramat porträtt av ett äldre par, taget hos fotografen Hildur Sandahl i Tidaholm. Allt talar för att det är Fridas föräldrar. Föräldrarna slutade sina dagar i Grevbäck i Skaraborg, inte långt från Tidaholm – Johan Ludvig 1928 och Mathilda 1936. Karl Ludvig dog i Getinge den 29 september 1935. Dottern Anna gifte sig med Hugo Björck och flyttade till Stockholm.",
      "Det finns en bild av Frida tillsammans med alla tre barnen på äldre dagar – Frida, över nittio, i fåtöljen bredvid sonen Gustav, och döttrarna Thea och Anna stående bakom. Samma fyra som på bilden från 1910-talet, sextio år senare.",
      "Frida dog i Getinge den 12 december 1979, elva dagar före sin 102-årsdag – samma år som sonen Gustav. Hon föddes när telefonen var ny och levde tills människan hade gått på månen."
    ],
    personer: ["frida","karll","annaa","gustav","thea","johanl","mathilda"],
    bilder: [["frida-med-barnen-1970-talet.jpg","Frida med sina tre barn på äldre dagar, troligen 1970-talet. Stående: Thea till vänster och Anna till höger. Sittande: Frida och Gustav. Färglagd."],["frida-med-barnen.jpg","Frida med barnen Gustav, Anna och Thea, omkring 1914–1916. Den äldre flickan till höger är troligen Anna, den yngre Thea. Fotograf: Eder Frick, Östersund."],["frida-portratt.jpg","Frida på äldre dagar. (Ur Ancestry – har du en bättre kopia? Skicka gärna!)"],["fridas-foraldrar.jpg","Troligen Fridas föräldrar Mathilda och Johan Ludvig. Kortet hängde inramat hemma hos farmor Anna. Fotograf: Hildur Sandahl, Tidaholm."]],
    lankar: [["Frida på Ancestry (kräver konto)","https://www.ancestry.se/"]],
    historia: [["Spanska sjukan","Spanska sjukan"],["Hungerkravallerna 1917","Hungerkravallerna 1917"],["Kvinnlig rösträtt i Sverige","Kvinnlig rösträtt i Sverige"],["Torpare","Torpare"],["Mejerier i Sverige","Mejeri"]]
  },
  {
    id: "hugo-anna", titel: "Hugo – trådbussarnas man", ar: "1904–1988", g: "sim", img: "hugo-bjorck-korkortsbild.jpg",
    ingress: "Sonen till handlanden i Lönneberga blev bussingenjör i Stockholm, myntade ordet trådbuss och gifte sig med mejeristens dotter från Getinge.",
    lankar: [["Hugo Björck på Wikipedia","https://sv.wikipedia.org/wiki/Hugo_Bj%C3%B6rck"],["Trådbussen gör entré – Spårvägsmuseet (PDF)","https://web.archive.org/web/20210710081608/http://media.sparvagsmuseet.se/Skannade_texter/tradbussen.pdf"]],
    text: ["Karl Jonas Hugo Björck föddes den 19 februari 1904 i Lönneberga i Småland – samma socken där fadern, handlanden Karl Björck, ligger begravd. Han tog studenten i Ystad 1923 och blev maskiningenjör vid KTH 1928.", "Hugo växte upp i Lönneberga och, från tio års ålder, i Ystad dit modern flyttat med sin nye man – men talade enligt barnbarnen neutral stockholmska.", "Hugo började på Pentaverken i Skövde 1928 och kom 1931 till Stockholms Spårvägars bussavdelning. Där blev han särskilt intresserad av trådbussar – elektriska bussar som drevs från luftledningar – och han anses vara den som lanserade ordet ”trådbuss” på svenska.", "1937 blev han verkstadschef för busstrafiken Stockholm–Björknäs–Värmdö och Stockholm–Södertörn. Bussbolaget hade startats av Georg Larsson från Ektorp – enligt sammanställningen tillsammans med Karl Gustav Blom på Björknäs, 1920, med små bussar för 18 passagerare. Depån låg på Björknäs gård i Nacka. Gården köptes in av bolaget 1925, ladugården byggdes om till garage och stallet till verkstad – det var alltså i det gamla stallet som Hugo hade sin verkstad. Ett flygfoto av depån finns från just 1937. Där var Georg Larsson, Björknäsbussarnas grundare, hans chef – samme Georg som byggde Lillarp. 1956–1969 var Hugo VD för Mälaröarnas Omnibuss AB. Han satt i styrelser för bussbranschens organisationer och skrev om bussar och motorteknik i facktidskrifter.", "Hugo gifte sig på nyårsafton 1930 med Anna Andersson från Getinge (1903–1988). De fick tre barn: Ann-Marie (1931), Åke (1934) och Lennart (1945). Under kriget var Hugo placerad vid gränsen. Efter hemkomsten 1944 föddes Lennart i juni 1945 och växte upp på Söder i Stockholm, på Katarinabangatan.", "Barnen fick en gedigen utbildning: Ann-Marie blev civilingenjör på SAAB och gifte sig med Sven Malmqvist; de fick barnen Gunilla, Eva och Lars. Åke blev civilingenjör och professor i numerisk analys och bodde en period i Kalifornien. Lennart ville bli veterinär men läste till agronom på Ultuna och blev professor i mjölkproduktlära vid SLU; på 80- och 90-talen arbetade han med hygien i mjölkhantering i bland annat Kenya och Kina.", "1964 köpte Hugo sommarstugan Lillarp utanför Halmstad av sin gamle chef – läs mer i berättelsen om Lillarp. Hugo dog den 3 november 1987 på Stora Sköndal, Anna året därpå."],

    bilder: [["bjorknas-bussdepan-1937.jpg","Björknäsbolagets depå på Björknäs gård: flygfoto 1937 (restaurerat) jämfört med i dag, karta från 1930-talet och en buss från 1920-talet. Stallet (3) blev verkstad – Hugos arbetsplats från 1937. Bolaget startades av Georg Larsson, som släkten bekräftar; övriga årtal enligt sammanställningen."],["frida-med-barnen-1970-talet.jpg","Anna (stående till höger) med systern Thea (till vänster), modern Frida och brodern Gustav, troligen 1970-talet."],["hugo-bjorck-korkortsbild.jpg","Hugo Björck som ung – bilden från hans körkort."],["anna-bjorck-portratt.jpg","Anna Björck, f. Andersson, från Getinge – Hugos hustru. Färglagd."]],
    personer: ["hugo","annaa","annmarieb","ake","lennart","karinh"],
    historia: [["Trådbussar i Sverige","Trådbuss"],["Stockholms Spårvägar","AB Stockholms Spårvägar"],["Saltsjöbanan (Järnvägs AB Stockholm–Saltsjön)","Saltsjöbanan"],["Pentaverken","Pentaverken"]]
  },
  {
    id: "oscar", titel: "Oscar Swahn – racerföraren", ar: "1914–1961", g: "sim", img: "oscar-swahn-jaguar-c-type-1953.jpg",
    ingress: "Född i Argentina, uppvuxen i Stockholm och en av Sveriges främsta racerförare efter kriget. Åkes syssling.",
    text: ["Oscar Herbert Alberto Swahn föddes 1914 i Argentina och växte upp i Stockholm. Han var son till Ester Svahn (1885–1957), dotter till Stina från Simnatorp, och affärsmannen Albert Karlsson, som en tid gjorde affärer i Sydamerika och senare ägde en biograf i Stockholm. Därav namnformen Oscar C:son Swahn – C:son står för Carlsson. Oscar och Åke Björck var sysslingar: Oscars mor Ester och Åkes far Hugo var kusiner.", "I släkten minns man honom framför allt för bilarna. Karin Henry berättar att hennes pappa Lennart och farbror Åke som unga var fascinerade av Oscar och hans Jaguar C-type – men bilkörningen var inte hans huvudsysselsättning. Han kallades direktör redan 1941, och 1960 drev han företaget AB Licenssystem på Ehrensvärdsgatan 2 i Stockholm.", "## Bröllopet 1941", "Lördagen den 29 november 1941 gifte sig direktör Oscar C:son Swahn med fröken Gerd-Gunnel Sjöström, dotter till redaktör Gunnar Sjöström. Vigseln hölls i Adolf Fredriks kyrka och förrättades av prosten Caspar Börjeson från Saltsjöbaden. Irma Björck – Gottes hustru – sjöng Griegs ”Jeg elsker Dej”. Kyrkomarskalkar var löjtnant Sven Broman och herr Torsten Grafford. Paret fick en dotter 1942.", "## Formel 3 med Cooper (1948–1951)", "När bilsporten tog fart igen efter kriget saknade Sverige riktiga banor, så man körde på travbanor, flygfält och is. Oscar var en av de första i Skandinavien som köpte en Cooper – en ny Mk II med 500 cc motor – och 1948 blev hans stora år med fyra segrar. Konkurrenterna var framför allt de hembyggda Swebe- och Effyh-bilarna.", "På Stockholms Grand Prix 1948 körde Oscar i samma fält som de internationella stjärnorna prins Bira och baron de Graffenried med sina Maserati – loppet där Bira först diskvalificerades för att prins Bertil hjälpt till att putta igång hans bil. Hela resultatlistan finns i tabellen längre ner.", "## Jaguar XK120 (1950–1953)", "I maj 1950 exporterades en svart Jaguar XK120 med chassinummer 660066 – den åttonde XK120 med stålkaross som byggdes – till den svenska importören Fredlund i Stockholm, och den hamnade hos Oscar. Med den tävlade han i Skandinavien. Bilen såldes troligen 1953 till Gunnar Andersson, senare känd rallyförare för Volvo. Den finns kvar i dag och har återvänt till England.", "## Jaguar C-type (1953)", "Hösten 1953 fick Oscar en Jaguar C-type, chassi XKC 044. C-typen var Jaguars tävlingsbil som vunnit Le Mans, och bara 53 exemplar byggdes. Den 13 september 1953 vann Oscar med startnummer 5 klassen för produktionsbilar över 1 500 cc i Skarpnäcksloppet, med drygt 21 sekunders marginal inför omkring 40 000 åskådare. Redan 1954 kördes bilen av Arne Fredlund och 1955 av Curt Lincoln, så Oscars tid med den blev kort. Bilen finns också kvar.", "## Aston Martin DB4 och olyckan på Djurgården (1960–1961)", "Våren 1960 var Oscar anmäld till det holländska Tulpanrallyt och behövde en ny bil i all hast. Han köpte en Aston Martin DB4, chassi DB4/276/L, lackad i Desert White med svart läder, till sitt företag. Han fick den den 22 april 1960 – bara tio dagar före starten. I rallyt körde han ner i ett dike, och troligen fick kopplingskåpan då en skada.", "Natten till måndagen den 3 juli 1961 tog Oscar med sin engelske affärsbekant Stephen Proctor på en tur över Djurgården. Mittemot egendomen Listonhill går vägen över ett blint krön mitt i en skarp vänsterkurva. Där slog bilen in i ett stort träd. Oscar, 47 år, fick kraftig hjärnskakning och benbrott; passageraren ett höftledsbrott. Ingen av dem hade bälte – trots att Proctor representerade Britax säkerhetsbälten.", "Oscar åtalades för vårdslöshet i trafik. Men fyra tekniker från KAK plockade isär bilen skruv för skruv och kom fram till att kopplingskåpan brast när Oscar trampade ur kopplingen, så att gasspjällen öppnades. Åtalet lades ned. Bilen byggdes upp igen och rullar i dag som en av Sveriges mest berömda Aston Martin-bilar. Stephen Proctor blev 1971 VD för hela Britax-koncernen.", "## Förväxla inte", "Den kände sportskytten Oscar Swahn (1847–1927), olympisk guldmedaljör 1908 och 1912, har ingen känd koppling till Simnatorpssläkten. Det är också osäkert om vår Oscar var Jaguars generalagent – andra källor anger Åke Fredlund som importör.", "Det finns öppna frågor: när och var dog Oscar, och vad sysslade AB Licenssystem med?"],
    bilder: [["oscar-swahn-c-type-nr5.jpg", "Oscar Swahn i sin Jaguar C-type (nr 5) – troligen Skarpnäcksloppet 13 september 1953, som han vann."], ["oscar-swahn-jaguar-c-type-1953.jpg", "Jaguar C-type, startnummer 5. Ur Karin Henrys släktforskning."], ["oscar-swahn-portratt.jpg", "Oscar Swahn i racinghjälm och glasögon, omkring 1948–49."], ["oscar-swahn-cooper-500.jpg", "Oscar i sin Cooper 500 (formel 3), omkring 1948–49."], ["oscar-swahn-brollopsannons-svd-1941.jpg", "Bröllopsannonsen i SvD, 30 november 1941. Bland gästerna fanns Irma Björck, som sjöng."], ["oscar-swahn-brollop-1941.jpg", "Bröllopsannonsen och notisen i Svenska Dagbladet."]],
    personer: ["oscar","ester","stina","doncarlos","ebba"],
    lankar: [["500race.org – Oscar Swahn","https://www.500race.org/"],["Svenska tidningar (KB) – sök ”Oscar Swahn”","https://tidningar.kb.se/search?q=%22Oscar%20Swahn%22"]],
    historia: [["Formel 3","Formel 3"],["Jaguar C-type","Jaguar C-Type"],["Aston Martin DB4","Aston Martin DB4"],["Skarpnäcksloppet","Skarpnäcks flygfält"],["Oscar Swahn (sportskytten – ej släkt)","Oscar Swahn"]],
    tabeller: [{"rubrik": "Oscars tävlingsresultat", "kol": ["Datum", "Tävling", "Bil", "Resultat"], "rader": [["12 maj 1948", "Solvalla", "Cooper 500 (F3)", "1:a"], ["23 maj 1948", "Strängnäs", "Cooper 500 (F3)", "1:a"], ["29–30 maj 1948", "Stockholms Grand Prix, Skarpnäck", "Cooper 500 (F3)", "Bröt efter 24 varv"], ["9 juli 1948", "Handen, Stockholm", "Cooper 500 (F3)", "1:a"], ["1 aug 1948", "Gävle travbana", "Cooper 500 (F3)", "1:a"], ["5 sep 1948", "Malmö", "Cooper 500 (F3)", "2:a"], ["24 okt 1948", "Solvalla", "Cooper 500 (F3)", "2:a"], ["8 maj 1949", "Helsingfors", "Cooper 500 (F3)", "1:a"], ["25 maj 1949", "Skarpnäck", "Cooper 500 (F3)", "Bröt"], ["10 juli 1949", "Hedemora", "Cooper 500 (F3)", "1:a"], ["28 aug 1949", "Gardermoen, Oslo", "Cooper 500 (F3)", "Bröt"], ["7 maj 1950", "Helsingfors", "Cooper 500 (F3)", "7:a"], ["6 maj 1951", "Helsingfors", "Cooper 500 (F3)", "Bröt"], ["maj 1951", "Eläintarhanajo (Djurgårdsloppet), Helsingfors", "Jaguar XK120", "4:a"], ["mars 1952", "Varpenloppet, isen på sjön Varpen", "Jaguar XK120", "9:a"], ["1953", "Varpenloppet", "Jaguar XK120", "6:a"], ["13 sep 1953", "Skarpnäcksloppet, sportvagnar över 1 500 cc", "Jaguar C-type nr 5", "1:a – 21 s marginal"], ["2–7 maj 1960", "Tulpanrallyt, Nederländerna", "Aston Martin DB4", "Körde i diket"]]}]
  },
  {
    id: "berglind", titel: "Från bergsman till brukets folk", ar: "1678–1949", g: "ber", img: "tant-rosa-och-eva.jpg",
    ingress: "Mors sida: sju generationer i Västmanland – från hyttan i Bergslagen, via bondgårdarna vid Mälaren, till valsverket i Skultuna.",
    text: [
      "Mors sida börjar i Bergslagen. Den äldsta kända anan är bergsmannen Lars Anders Berg (1678–1749) vid Västerbyhytta, gift med Stina Brita Karlsdotter. En bergsman ägde andel i en hytta där järnmalm smältes – ett hårt men respekterat arbete.",
      "Sonen Hans Johan Berg (1733–1805) var bergsman i Tunkarlsbo. 1780 flyttade han med familjen ner till slättbygden i Dingtuna, eftersom det var dåliga tider i Bergslagen. Hans söner blev bönder i Svedvi socken vid Mälaren: Karl Johan, som tog namnet Bergmark och fick en gård i Fastön, och Per Hansson Berg, som arrenderade en gård.",
      "De två brödernas grenar möttes igen två generationer senare. Karl Johans sondotter Katarina Kristina Bergmark (1839–1928) gifte sig med Per Persson (1823–1905), troligen son till Per Hansson Berg. Per Persson tog namnet Berglind, troligen 1857. Han var befallningsman på Brottberga gård, en halv kilometer från Västerås, och på äldre dagar brevbärare. Han bodde sina sista år i en stuga vid Skerike kyrka.",
      "Deras son Per Johan Berglind föddes i december 1859 på Frövi gård i Skultuna. Efter ungdomsår på olika håll i Västmanland och Uppland kom han tillbaka 1883 och började i messingsbrukets valsverk. Han blev valsverksförman och sedan förman för verkstädernas förråd till 1928 – mer än fyrtio år vid bruket.",
      "Per Johan var en stöttepelare i bygden. Han gick med i Skultuna missionsförsamling 1899 och var dess kassör i 36 år. Han satt länge i styrelsen för ortens sjukkassa och i allmänna nykterhetskommittén. Tidningsrunan 1949 kallade honom en av brukets gamla hedersmän.",
      "1902 dog hustrun Tekla Amanda Wallin och lämnade två barn: Signe, elva år, och Henrik, fem år. Per Johans syster Christina Wilhelmina – faster Mina – flyttade in och skötte hemmet i 47 år, ända till Per Johans död 1949. Även hans mor Katarina bodde hos dem på vintrarna 1919–1928. På somrarna bodde hon i en egen stuga som Per Johan hade gett henne.",
      "Signe blev lärarinna i Dingtuna, Tillinge och Lillhärad. Henrik blev intendent vid Sveriges Radio och rektor i Stockholm – och den som till slut skrev ner hela släkten. Två andra syskon, Anders Gustaf och Hannah, utvandrade från Oxelösund till Amerika.",
      "Marginalanteckningar i Fädernet nämner en familjegrav i Västerås och Kyrkogårdsförvaltningen där – kanske vilar flera av Berglindarna där."
    ],
    bilder: [["skultuna-messingsbruk-1873.jpg","Skultuna messingsbruk, litografi från 1873 – tio år innan Per Johan Berglind började i brukets valsverk. Forsen driver verken, och herrgården syns på höjden i bakgrunden."],["per-johan-berglind-runa-1949.jpg","Tidningsrunan över Per Johan Berglind, 1949."],["tant-rosa-och-eva.jpg","”Tant Rosa och Eva” – fotografi ur Fädernet. Vilka är de? Tipsa gärna!"]],
    personer: ["larsanders","hansjohan","karljohan","perhansson","andersjohan","katarina","perpersson","perjohan","tekla","mina","signe","henrik","brita"],
    lankar: [["Skultuna Messingsbruk – historia","https://www.skultuna.com/"]],
    historia: [["Bergslagen","Bergslagen"],["Bergsman","Bergsman"],["Skultuna messingsbruk","Skultuna Messingsbruk"],["Väckelserörelsen","Väckelserörelsen"],["Nykterhetsrörelsen","Nykterhetsrörelsen i Sverige"]]
  },
  {
    id: "henrik", titel: "Morfar Henrik – radioman och rektor", ar: "1897–1977", g: "ber", img: "henrik-berglind.jpg",
    ingress: "Mannen som samlade släkten på papper.",
    text: [
      "Johan Henrik Berglind (1897–1977) var son till Per Johan Berglind i Skultuna. Han var intendent vid Sveriges Radio 1933–1949, under radions stora genombrott, och sedan rektor vid Hedvig Eleonora skola i Stockholm 1949–1963.",
      "Han var gift med Eva Matilda Kardell (f. 1900), lärarinna vid Stockholms folkskolor. De fick döttrarna Kerstin och Eva Birgitta. Kerstin gifte sig med veterinären Lars-Erik Kängström, son till missionären Petrus Kängström, och fick döttrarna Carin, Marianne och Monica. Eva Birgitta gifte sig med Åke Björck.",
      "Redan 1914, som 17-åring, fick Henrik uppgifter om släkten från 1600-talet via Landsarkivet i Uppsala. 1970–71 sammanställde han allt i ”Fädernet” på uppdrag av släktingar i USA. Förteckningen är grunden för hela mors sida på den här sajten."
    ],
    bilder: [["henrik-berglind.jpg","Johan Henrik Berglind."],["eva-kardell.jpg","Eva Matilda Berglind, f. Kardell."]],
    personer: ["henrik","evak","kerstin","evab","signe"],
    historia: [["Sveriges Radio – historia","Radiotjänst"],["Hedvig Eleonora skola","Hedvig Eleonora församling"],["Folkskolan","Folkskola"]]
  },
  {
    id: "kangstrom", titel: "Lars-Erik – veterinären med rötter i Kashgar", ar: "1897–idag", g: "ber",
    ingress: "Mostern Kerstins man: son till en missionär i Centralasien och veterinär i över sextio år.",
    text: [
      "Lars-Erik Petrus Kängström föddes 1934. Hans far Petrus Kängström (1897–1973) var missionär i Östturkestan – i dag Xinjiang i västra Kina – med staden Kashgar som centrum. Svenska missionärer verkade där från 1890-talet fram till 1930-talet.",
      "Lars-Erik valde djuren i stället. Han blev legitimerad veterinär och arbetade på Agria Djurförsäkring från 1963, senare som biträdande chefveterinär. Han har också arbetat kliniskt på bland annat Albano, Bagarmossens djursjukhus och Strömsholms regiondjursjukhus, med både smådjur och hästar.",
      "Han vidareutbildade sig i ögonsjukdomar vid veterinärskolan i Cambridge. Därifrån kommer också hans kåseri ”En ovanlig djurägare” i Svensk Veterinärtidning 2018 – om när han undersökte ögonen på en häst på Sandringham, som tillhörde den brittiska kungafamiljen.",
      "Lars-Erik gifte sig med Kerstin Margareta Berglind, Henrik Berglinds dotter. De har döttrarna Carin, Marianne och Monica. Enligt Fädernet bodde familjen i Malmö 1971."
    ],
    personer: ["larserik","petrus","kerstin","carin","marianne","monica"],
    lankar: [["Svensk Veterinärtidning","https://www.svf.se/"]],
    historia: [["Missionsförbundets mission i Östturkestan","Svenska missionen i Östturkestan"],["Kashgar","Kashgar"],["Östturkestan","Östturkestan"],["Strömsholm","Strömsholms slott"]]
  },
  {
    id: "ebba-carlos",
    titel: "Ebba och Don Carlos – Stinas barn ut i världen",
    ar: "1884–1993",
    g: "sim",
    img: "passidor-e-och-carlos-swahn.jpg",
    ingress: "En barnmorska i Kalmar, en domarhustru i New York och en skeppsgosse som blev boskapskung i Paraguays Chaco.",
    text: ["## Stina – barnmorskan", "Stina Jonsson från Simnatorp, född den 20 januari 1863, gifte sig 1884 med fabrikören Gustaf Svahn och flyttade till Storebro, där han ägde ett garveri. Två månader före tredje barnets födelse reste Gustaf till Nordamerika. Han kom tillbaka omkring 1889 och familjen flyttade till Selånger, där sonen Karl föddes – men 1892 reste Gustaf åter till Amerika och kom aldrig tillbaka. Han bosatte sig i Devils Lake, North Dakota.", "Stina klarade sig själv: hon blev barnmorska och massörska, bodde i Linderås och Vetlanda och köpte 1899 en bostad på Esplanaden 21 i Kalmar. Äldste sonen Erik omkom i en olycka i Vetlanda. 1903 skilde sig Stina och Gustaf. 1916 gifte hon om sig med bankkassören Per Fosselius i Örebro, men skilde sig igen 1918 och flyttade till Stockholm. Hon dog i november 1950 och kallade sig då Stina Swahn-Lidell – varifrån namnet Lidell kom vet ingen.", "## Ester och Ebba", "1902 reste Ester, sjutton år, och Ebba, fjorton, till fadern i Devils Lake och stannade i fyra år. 1910 for Ester vidare till Sydamerika, gifte sig med affärsmannen Albert Karlsson och fick sonen Oscar i Argentina 1914 – den blivande racerföraren.", "Ebba – lång, mörkt rödhårig och blåögd – gifte sig 1914 i New York med den 30 år äldre domaren John J. Townsend. Passfotona från 1915, 1919 och 1921 visar en elegant dam i stora hattar. Hon blev senare änka, flyttade hem till Stockholm och hade sommarställe i Solsidan i Saltsjöbaden. Göran Björck är hennes gudson. Hon dog 1975.", "## Don Carlos från Samaklay", "Karl Oskar Fredrik Svahn, Stinas yngste son och kusin till Hugo och Gotte, blev i Sydamerika ”Don Carlos”. Historien om honom finns i artikeln ”Don Carlos från Samaklay – en svensk som gjorde sin lycka i Paraguays vilda urskogar”, Bilaga 2 till brev nr 24, skriven av Martin Danielsson och Emil Johansson omkring 1962. Den bygger på ett möte i en gatukorsning i Stockholm en sommardag. Han beskrivs som frodig och massiv med ett solbränt, vänligt ansikte, och talade spanska som sitt modersmål – men utan skymten av utländsk brytning på svenska. Båda sidorna av brevet finns här nedanför.", "Kyrkböckerna visar att Karl flyttade till amiralitetsförsamlingen i Karlskrona 1906 och 1912 stod som sjöman hemma hos modern. 1917 reste ”Carlos” hem från La Plata i Argentina via New York; signalementet beskriver honom då som smal, cirka 183 cm, rödhårig och gråögd.", "## Skeppsgosse och rymling", "Vid 14 år blev stugan i Kalmar för trång och han skrev in sig i skeppsgossekåren i Karlskrona. 1907 rymde han från korvetten Saga i Amsterdam och luffade i Holland, tills han med svenska konsulatets hjälp fick återvända – och straffades med tre dagars arrest och skyldighet att betala tillbaka 12 kronor, en ansenlig summa när en skeppsgosse tjänade 10 öre om dagen. Vintern 1908–09 var han inmönstrad på pansarkryssaren Fylgia under en långfärd till Sydamerika och Västindien, och var trots frestelserna med vid avmönstringen i Karlskrona.", "## Ut på campen", "I 20-årsåldern reste han på egen hand till Argentina och landsteg i Buenos Aires pank, utan jobb och utan ett ord spanska. Efter tre nätter på en parksoffa hamnade han i ett handgemäng med två italienare och fördes till polisen. Kommissarien trodde på hans ärliga småländska uppsyn, bjöd honom på pochero och skaffade honom arbete på en estancia. Där blev han snart mayordomo och lärde sig allt om boskapsskötsel av en gaucho.", "## Chaco och Estancia Samaklay", "Under krigsåren 1915–18 reste han hem och blev mobiliserad. Efter freden återvände han, tog tåg till Andernas fot och red på mulåsna till en svensk ranchägare, som blev hans kompanjon. De drev boskap genom rövar- och indianområden ner till Chacos slätter. Till slut anlade Don Carlos Estancia Samaklay, djupt inne i Paraguays Chaco norr om Pilcomayofloden: 17 000 hektar med omkring 1 500 nötkreatur. Enligt artikeln ligger den där Chacokriget rasat – i skogarna runt Samaklay vitnar benen efter 12 000 bolivianska soldater som dog av törst.", "Faror saknades inte: jaguarer och pumor, boskapstjuvar, korallormar och gräshoppssvärmar som förmörkade himlen. En gång kröp han efter en skadskjuten jaguar in i ett buskage och sköt den med kula. En annan gång drog en boskapstjuv och han revolvrarna samtidigt; Don Carlos fick en farlig träff genom låret och låg tre veckor till sängs. Ändå sade han att människorna där var fredligare än i Stockholm. I brevet har någon för hand skrivit in efter ordet ”boskapstjuvar”: ”numera kallade befrielsekämpar”.", "Bland de välkomna gästerna på Samaklay fanns Paraguays president, som kom med helikopter och – eftersom han läst att vikingarna alltid hade förning med sig – tog med en säck socker, en säck salt och en säck mjöl. Artikeln nämner också en annan svensk i Chaco, förre reservofficeren Alberto Berg, som stred som frivillig på Paraguays sida i Chacokriget och blev hedersmedborgare i Paraguay.", "## Samaklay i historien", "Estancia Samaklay finns kvar i dag, och vid infarten från grusvägen hänger fortfarande en skylt med namnet under en krokig trädgren. Den ligger i departementet Presidente Hayes i paraguayanska Chaco, omkring 120 meter över havet, och har på 1990-talet använts av forskare som samlat in fladdermöss och gnagare.", "Namnet Samaklay har en dramatisk bakgrund. Det var också namnet på ett paraguayanskt fort, Fortín Samaklay, som grundades den 23 november 1928 omkring 15 kilometer väster om Fortín Nanawa. I början av september 1931 lämnade de paraguayanska trupperna fortet eftersom vattnet tagit slut, och den 6 september 1931 tog bolivianska trupper det och döpte om det till Fortín Agua Rica. När Paraguay försökte ta tillbaka det den 25 september misslyckades anfallet.", "Händelsen fick stora följder. Den 23 oktober 1931 demonstrerade studenter i Asunción för att Chaco skulle försvaras, och palatsvakterna sköt mot demonstranterna. Bara ett år senare bröt Chacokriget ut. Samaklay förblev i boliviansk hand tills Paraguay vann vid Campo Vía i december 1933, då fortet föll tillbaka till Paraguay.", "Det passar med det som står i brevet om Don Carlos: att Samaklay låg där Chacokriget rasat, och att skogarna runt gården var fulla av benen efter bolivianska soldater som dött av törst. Kanske anlade Carlos sin estancia efter kriget 1935, på mark vid det gamla fortet – eller så fanns hans gård där redan och fortet fick namn efter platsen. Det vet vi inte ännu.", "Ingen annan text om Carlos har gått att hitta på nätet. Mer kan finnas i svenska tidningsarkiv (sök på ”Swahn” och ”Paraguay” på tidningar.kb.se), i Riksarkivets passjournaler från Överståthållarämbetet, i Marinmusei rullor för Fylgias långfärd 1908–09, och kanske i paraguayanska fastighetsregister över Samaklay.", "## Personerna i brevet", "Presidenten som kom med helikopter nämns inte vid namn, men besöken skedde omkring 1959–61. Då var Alfredo Stroessner (1912–2006) Paraguays president – diktator från 1954 till 1989. Han hade själv stridit i Chacokriget, bland annat vid Boquerón 1932, vilket kan förklara besöken i de gamla krigsbygderna.", "Gustaf Forselius (1882–1941), ”den ansedde pionjären”, var en ingenjör från Bräcke som gjorde den första båtfärden nerför Pilcomayo efter 1912 och ägde egendomen Laguna Blanca i Chaco. Enligt brevet tog Alberto Berg över hans ranch när kriget bröt ut. Kanske var det Forselius eller någon i hans krets som var Carlos svenske kompanjon – det är inte bekräftat. Att namnet liknar Fosselius, Stinas andra man, är troligen en slump.", "Alberto Berg, svensk reservofficer, kavallerichef på Paraguays sida och sedan hedersmedborgare, har inte gått att hitta i några andra källor. Kanske hette han Albert Berg i Sverige.", "”Moros” var ett gammalt öknamn på ayoreo, ett ursprungsfolk i norra Chaco. Chacokriget förde in 100 000 soldater och nya sjukdomar på deras land, och deras första fredliga möte med det paraguayanska samhället skedde omkring 1962 – samma tid som brevet skrevs. Brevets bild av dem som farliga speglar nybyggarnas fördomar.", "Brevets författare Martin Danielsson och Emil Johansson var skeppskamrater från Fylgia 1908. Efterskriften nämner Richard Lewau och 55-årsmönstringen i Karlskrona 1963, så ”brev nr 24” var troligen ett cirkulärbrev till 1908 års skeppsgossekull. Viejo var Carlos vita häst. Brevet säger att Chacokriget var på 1860-talet – det rätta är 1932–35.", "## Hem till Stockholm", "Brevets författare träffade honom 1959 vid ett kafferep med ett 20-tal ”Fylgiapojkar 1908” ombord på af Chapman vid Skeppsholmen, där Don Carlos var värd, och sista gången vid ett sjukhusbesök i Stockholm 1961. Samma år dog han. Han hade 1941 gift sig med Elsa Dorothea, född 1900 i Stockholm, som efter hans död flyttade till Kalmar och dog där 1993.", "När Stina dog 1950 undertecknades dödsannonsen av ”Esther och Ebba, Karl och Elsa, Oscar och Gerd-Gunnel, Pia och Lars”. Syskonen som spridits över tre kontinenter samlades kring sin mor till slut."],
    bilder: [["estancia-samaklay-entre.jpg", "Entrén till Estancia Samaklay i modern tid. På skylten under står ”Prohibido cazar – Propiedad privada” (jakt förbjuden – privat egendom). Skärmbild från Google Maps."], ["don-carlos-brev-sida1.jpg", "”Don Carlos från Samaklay”, sida 1 (Bilaga 2 till brev nr 24). Tryck för att läsa i full storlek."], ["don-carlos-brev-sida2.jpg", "Sida 2. Notera den handskrivna tillskriften efter ”boskapstjuvar”: ”numera kallade befrielsekämpar”."], ["passidor-e-och-carlos-swahn.jpg", "Passidor för E. Swahn (överst) och Carlos Swahn (nederst), båda giltiga för ”alla länder”. Det övre passet är utfärdat av Överståthållarämbetet i Stockholm, har en stämpel från Argentinas generalkonsulat och är stämplat ”MAKULERAS”."], ["ebba-och-john-townsend-passfoton.jpg", "Passfoton: Ebba Swahn Townsend 1915, 1919 och 1921, samt hennes man John J. Townsend 1916."], ["stina-svahn-lidell-dodsannons-1950.jpg", "Stina Swahn-Lidells dödsannons 1950. Bland de sörjande: ”Esther och Ebba, Karl och Elsa, Oscar och Gerd-Gunnel”."], ["trad-stina.jpg", "Släktträd: Stinas gren – familjen Svahn/Swahn."], ["brollop-karl-bjorck-anna-jonsson-1896.jpg", "Svahn-barnen på bröllopsbilden 1896 – lille Karl Oskar i hatt är märkt ”Oscar Swahn”."]],
    personer: ["stina", "gsvahn", "ester", "erikg", "ebba", "doncarlos", "oscar"],
    historia: [["Chacokriget", "Chacokriget"], ["Fortín Nanawa", "Fortín Nanawa"], ["Slaget vid Campo Vía", "Slaget vid Campo Vía"], ["Gran Chaco", "Gran Chaco"], ["HMS Fylgia", "HMS Fylgia"], ["Skeppsgossekåren i Karlskrona", "Skeppsgossekåren i Karlskrona"], ["af Chapman", "af Chapman"], ["Svensk emigration till Nordamerika", "Emigrationen från Sverige till Nordamerika"]],
    lankar: [["Fortín Samaklay och incidenten 1931 (Algo más sobre Historia, spanska)", "https://amshistoria.blogspot.com/2018/12/la-guerra-del-chaco-19321935-2da-parte.html"], ["Chacokrigets tidslinje (Portal Guaraní, spanska)", "https://www.portalguarani.com/detalles_museos_exposiciones.php?id=27&id_exposicion=131"], ["Fortín Nanawa i dag (ABC Color, spanska)", "https://www.abc.com.py/edicion-impresa/interior/el-mitico-fortin-nanawa-fue-restaurado-1495834.html"], ["Svenska dagstidningar – sök ”Swahn Paraguay”", "https://tidningar.kb.se/search?q=Swahn%20Paraguay"], ["Fylgias resa till Sydamerika 1908–09 (RPSL, engelska)", "https://rpsl.org.uk/rpsl/Displays/Exhibits/DISP_20150604/files/basic-html/page108.html"], ["Alfredo Stroessner (Wikipedia)", "https://sv.wikipedia.org/wiki/Alfredo_Stroessner"], ["Ayoreofolket (Wikipedia, engelska)", "https://en.wikipedia.org/wiki/Ayoreo"], ["60 år sedan första fredliga mötet med ayoreo (ABC Color, spanska)", "https://www.abc.com.py/edicion-impresa/suplementos/cultural/2022/10/23/hace-60-anos-en-el-chaco/"]]
  },
  {
    id: "fadernet", titel: "Fädernet – Henriks släktbok", ar: "1914–1971", g: "ber", img: "henrik-berglind.jpg",
    ingress: "Hur en 17-åring i Skultuna fick tag på släktens papper från 1600-talet – och skrev klart boken 57 år senare.",
    text: [
      "Sommaren 1914 var Henrik Berglind sjutton år. Den juli fick han ett rikhaltigt material med födelse- och dödsuppgifter ända från 1600-talet från Landsarkivet i Uppsala. Papperen hade kommit dit från Stiftsbiblioteket i Västerås. Han skrev ner de äldsta leden – bergsmännen i Västerbyhytta och Tunkarlsbo – och lade undan arbetet.",
      "Över femtio år senare hörde släktingarna i Amerika av sig. Naomi Dahlin i Chicago och Elisabeth Challberg i Minneapolis, barnbarn till Per Johans syskon som utvandrat, ville veta var de kom ifrån. Henrik, då pensionerad rektor, samlade in nya uppgifter under 1970 – från USA och från släkten Boberg i Stockholm och Västerås. I förordet, daterat den 24 juni 1971, tackar han fyra kvinnor: Mrs Elmer N. Challberg i Minneapolis, Mrs Arthur V. Dahlin – som då bott vidare till Sawyer i Michigan – fru Vivan Boberg i Johanneshov och fru Lilie Larsson, född Boberg, i Västerås.",
      "I maj 1971 renskrev han allt och kallade förteckningen ”Fädernet”. Förordet är daterat Skeppargatan 57 i Stockholm, juni 1971. Han numrerade släktleden med romerska siffror från I (Lars Anders Berg) till XVI (Carl Erik Boberg). Efter honom har flera personer fyllt i datum och rättelser för hand i marginalen.",
      "Förteckningen innehåller sex generationer bönder och bergsmän i Västmanland, Per Johans familj i Skultuna, de två amerikanska grenarna i Minneapolis och Chicago med barn och barnbarn, och släkten Boberg. Carl Erik Boberg (1871–1960) var soldat för Boberga i Dingtuna och sedan byggmästare. Hur Bobergarna hänger ihop med Berglindarna vet vi inte – sidan med generation XIV saknas.",
      "I november 2026 skannade Martin Björck förteckningen, skrev av den och rättade den mot originalsidorna. Det är grunden för hela mors sida på den här sajten. Vill du se avskriften eller originalet? Hör av dig."
    ],
    bilder: [["henrik-berglind.jpg","Henrik Berglind (1897–1977), som skrev Fädernet."],["fadernet-forord-1971.jpg","Förordet till Fädernet, undertecknat av Henrik Berglind på Skeppargatan 57 i Stockholm den 24 juni 1971."],["fadernet-sida1-led-I-X.jpg","Fädernets första uppslag: släktleden I–X, från bergsmannen Berg-Lars Anders (1678–1749) i Västerbyhyttan till syskonen Bergmark i Svedvi."],["per-johan-berglind-runa-1949.jpg","Tidningsrunan över Per Johan Berglind, som ingår i förteckningen."],["tant-rosa-och-eva.jpg","”Tant Rosa och Eva” – ett av fotografierna i Fädernet."]],
    personer: ["henrik","perjohan","larsanders","andersg","hannah","naomi","elisabeth"],
    lankar: [["Riksarkivet – Landsarkivet i Uppsala","https://riksarkivet.se/uppsala"]],
    historia: [["Släktforskning","Släktforskning"],["Landsarkivet i Uppsala","Landsarkivet i Uppsala"],["Bergsman","Bergsman"],["Indelta soldater","Indelningsverket"]]
  },
  {
    id: "malmqvist",
    titel: "Malmqvist – kusinernas farssida",
    ar: "1767–idag",
    g: "mal",
    ingress: "Gunilla, Eva och Lars Malmqvist har en egen släkt bakåt i Småland – från Slätteryd i Malmbäck 1767 till Sven, som gifte sig med Ann-Marie Björck.",
    text: ["När Ann-Marie Björck gifte sig med Sven Malmqvist knöts en ny släkt till Björckarna. Svens far var Axel Ruben Malmqvist (1896–1985), och Gunilla Malmqvist har byggt ett släktträd på MyHeritage med över 800 personer bakåt i hans släkt.", "Axels mor Emma Mathilda Björklund föddes 1854 och dog 1958 – hon blev alltså 103 eller 104 år, ännu äldre än Frida i Getinge. Hennes far Gustaf Björklund (1815–1892) var född Hansson men tog namnet Björklund. Modern hette … Hjertsäll och dog 1907.", "Axels far Sven Gabriel Teodor Malmqvist (1856–1933) var son till Otto Svensson Malmqvist (född 1822) och Christina Gabrielsdotter (1822–1902).", "Den äldste som bär namnet Malmqvist är Ottos far Sven Pehrsson Malmqvist. Han föddes den 12 april 1767 på Slätteryd Norregård i Malmbäck socken i Jönköpings län och dog den 17 april 1835 i Norra Ljunga, 68 år gammal. Hans far hette Pehr Jacobsson – namnet Malmqvist kommer troligen av Malmbäck, som var vanligt när bondsöner tog släktnamn. Sven var gift med Sara Jacobsdotter Bergström (1782–1854).", "Malmbäck och Norra Ljunga ligger bara några mil från Simnatorp i Bäckseda. Släkterna Malmqvist och Jonsson levde alltså i samma småländska bygd under 1700- och 1800-talen – långt innan Ann-Marie och Sven möttes.", "## Osäkra uppgifter", "Uppgifterna kommer från en skärmbild av Gunillas solfjäderträd. Förnamnet på Emma Björklunds mor (… Hjertsäll) är avskuret, Gustaf Björklunds far står som ”Hans?”, och årtalen för Ottos bror Jacob Fredrik är svårlästa. Gunilla kan säkert fylla i!"],
    personer: ["svenm", "axel", "emmab", "sgt", "gustafb", "ottom", "christinag", "svenpm", "sarab", "gunilla", "evaam", "larsam", "annmarieb"],
    lankar: [["MyHeritage – Malmqvist Family Tree (kräver inloggning)", "https://www.myheritage.se/"]],
    historia: [["Malmbäcks socken", "Malmbäcks socken"], ["Norra Ljunga socken", "Norra Ljunga socken"], ["Svenska släktnamn", "Svenska efternamn"]]
  },
  {
    id: "amerika", titel: "Berglindarna i Amerika", ar: "1900-talet", g: "us",
    ingress: "Två syskon lämnade Oxelösund för Minneapolis och Chicago – och deras ättlingar bad om släktförteckningen.",
    text: [
      "Anders Gustaf Berglind (1862–1937) och hans syster Hannah Katarina (1875–1960) utvandrade från Oxelösund i början av 1900-talet. Anders Gustaf slog sig ner i Minneapolis, Hannah i Chicago.",
      "Anders Gustafs son Gustaf Henry (1890–1969), från första äktenskapet, blev baptistpastor. Hans barn Virgie, Elmo och Frances gifte sig Holmgren, Rutherford och Conrad. Med andra hustrun Alida Arvidsson fick Anders Gustaf döttrarna Elisabeth och Elfrida, som gifte in sig i familjerna Challberg och Kopperud. Hannahs döttrar Walborg, Naomi och Corinne gifte sig Berthel och Dahlin.", "En sida i Fädernet, märkt XV-A, är skriven på en annan skrivmaskin och tillagd senare. Den följer Naomis och Corinnes barnbarn fram till 1982 – släktboken fortsatte alltså att växa i ett decennium efter att Henrik skrivit klart den.",
      "Det var Naomi Dahlin i Chicago och Elisabeth Challberg i Minneapolis som 1970 bad Henrik Berglind sammanställa släkten. Alla amerikanska ättlingar som står i Fädernet finns nu med i släktträdet ”I Amerika” – drygt femtio barn, barnbarn och barnbarnsbarn, de yngsta födda 1982."
    ],
    personer: ["andersg","hannah","gustafh","virgie","elmo","frances","elisabeth","elfrida","walborg","naomi","corinne"],
    lankar: [["Utvandrarnas hus, Växjö","https://www.utvandrarnashus.se/"]],
    historia: [["Svenskamerikaner","Svenskamerikaner"],["Emigrationen till Nordamerika","Emigrationen från Sverige till Nordamerika"],["Minneapolis","Minneapolis"]]
  }
];

/* ---------- PLATSER (koordinaterna är ungefärliga) ---------- */
const PLATSER = {
  simnatorp: { n: "Simnatorp, Bäckseda", lat: 57.38, lng: 15.00, t: "Släktgården i Småland sedan 1700-talet", wp: "Bäckseda socken", q: "Simnatorp Bäckseda Vetlanda" },
  vetlanda:  { n: "Vetlanda", lat: 57.428, lng: 15.078, t: "Staden närmast Simnatorp", wp: "Vetlanda" },
  stensakra: { n: "Stensåkra", lat: 57.42, lng: 15.05, t: "Daniel Augusts och Hilda & Emils gård", wp: "Stensåkra", q: "Stensåkra Vetlanda" },
  lonneberga: { n: "Lönneberga kyrka", img: "lonneberga-kyrka.jpg", lat: 57.546, lng: 15.700, t: "Karl Björcks kulturgrav. Hugo Björck föddes i Lönneberga 1904", wp: "Lönneberga kyrka", q: "Lönneberga kyrka" },
  getinge:   { n: "Getinge, Halland", lat: 56.822, lng: 12.735, t: "Fridas mejeri och tegelbruket där Karl Ludvig var maskinist", wp: "Getinge" },
  hjello:    { n: "Södra Fågelås", lat: 58.21, lng: 14.15, t: "Frida föddes i byn Hjellö 1877", wp: "Södra Fågelås socken", q: "Fågelås Hjo" },
  hors:      { n: "Hörsås, Getinge", lat: 56.83, lng: 12.75, t: "Här bodde Frida och Karl Ludvig. Anna och Thea föddes här", wp: "Getinge", q: "Hörsås Getinge Halland" },
  grevback:  { n: "Grevbäck", lat: 58.14, lng: 14.18, t: "Fridas föräldrar dog här 1928 och 1936", wp: "Grevbäcks socken", q: "Grevbäcks kyrka" },
  fridene:   { n: "Fridene", lat: 58.09, lng: 13.84, t: "Fridas bror Gustaf Hjalmar dog här 1959", wp: "Fridene socken", q: "Fridene kyrka" },
  varsas:    { n: "Värsås", lat: 58.36, lng: 14.03, t: "Fridas föräldrars torp Hästhagen under Djurström", wp: "Värsås socken", q: "Värsås kyrka" },
  stockholm: { n: "Stockholm", lat: 59.334, lng: 18.063, t: "Hugo och Anna, Henrik och Eva, Oscar Swahn", wp: "Stockholm" },
  djurgarden: { n: "Listonhill, Djurgården", lat: 59.329, lng: 18.123, t: "Platsen för Oscar Swahns olycka 1961", wp: "Listonhill", q: "Listonhill Djurgården" },
  skarpnack: { n: "Skarpnäck", lat: 59.27, lng: 18.13, t: "Oscar vann Skarpnäcksloppet 1953", wp: "Skarpnäcks flygfält", q: "Skarpnäck Stockholm" },
  skovde:    { n: "Skövde – Pentaverken", lat: 58.39, lng: 13.845, t: "Hugo Björcks första arbetsplats som ingenjör, 1928", wp: "Pentaverken", q: "Skövde" },
  bjorknas:  { n: "Björknäs, Nacka", img: "bjorknas-bussdepan-1937.jpg", lat: 59.315, lng: 18.23, t: "Busstrafiken Stockholm–Björknäs–Värmdö där Hugo var verkstadschef från 1937", wp: "Björknäs", q: "Björknäs Nacka" },
  malaroarna: { n: "Mälaröarna", lat: 59.29, lng: 17.81, t: "Hugo var VD för Mälaröarnas Omnibuss AB 1956–1969", wp: "Mälaröarna", q: "Ekerö" },
  ystad:     { n: "Ystad", lat: 55.43, lng: 13.82, t: "Anna Maria bodde här med Anders Ljungberg 1914–1943. Hugo tog studenten här 1923", wp: "Ystad" },
  kalmar:    { n: "Kalmar – Esplanaden 21", lat: 56.663, lng: 16.36, t: "Stina köpte en bostad här 1899; Carlos växte upp här. Elsa Dorothea dog här 1993", wp: "Kalmar", q: "Esplanaden 21 Kalmar" },
  karlskrona: { n: "Karlskrona", lat: 56.161, lng: 15.586, t: "Carlos var skeppsgosse här från 1906", wp: "Skeppsgossekåren i Karlskrona", q: "Karlskrona" },
  storebro:  { n: "Storebro", lat: 57.59, lng: 15.85, t: "Gustaf Svahns garveri; Stina och Gustaf bodde här efter 1884", wp: "Storebro", q: "Storebro" },
  backseda:  { n: "Bäckseda kyrka", lat: 57.40, lng: 15.03, t: "Familjegraven där Jonas Petter, Lena Katarina och lille Ludvig vilar", wp: "Bäckseda kyrka", q: "Bäckseda kyrka" },
  brottjehaga: { n: "Bröttjehaga, Flisby", lat: 57.70, lng: 14.85, t: "Josefina och Esaias Svenssons gård", wp: "Flisby socken", q: "Flisby" },
  samaklay:  { n: "Estancia Samaklay, Presidente Hayes", img: "estancia-samaklay-entre.jpg", lat: -23.48, lng: -59.807, t: "Don Carlos estancia i paraguayanska Chaco – 17 000 hektar, 1 500 nötkreatur. Finns kvar i dag", wp: "Presidente Hayes (departement)", q: "-23.48,-59.807" },
  malmback:  { n: "Slätteryd, Malmbäck", lat: 57.58, lng: 14.47, t: "Sven Pehrsson Malmqvist föddes på Slätteryd Norregård 1767", wp: "Malmbäcks socken", q: "Slätteryd Malmbäck" },
  norraljunga: { n: "Norra Ljunga", lat: 57.40, lng: 14.66, t: "Sven Pehrsson Malmqvist dog här 1835", wp: "Norra Ljunga socken", q: "Norra Ljunga kyrka" },
  uppsala:   { n: "Uppsala – SLU", lat: 59.817, lng: 17.66, t: "Lennart Björck byggde upp livsmedelsforskningen här", wp: "Sveriges lantbruksuniversitet", q: "SLU Ultuna Uppsala" },
  lillarp:   { n: "Lillarp, Halmstad", lat: 56.688361, lng: 12.737528, t: "Familjens sommarstuga sedan 1964, byggd 1948", wp: "Halmstad", q: "56.688361,12.737528" },
  linkoping: { n: "Linköpings universitet", lat: 58.398, lng: 15.576, t: "Där Åke Björck var professor", wp: "Linköpings universitet" },
  skultuna:  { n: "Skultuna bruk", img: "skultuna-messingsbruk-1873.jpg", lat: 59.716, lng: 16.425, t: "Per Johan Berglind arbetade här i över 40 år", wp: "Skultuna Messingsbruk", q: "Skultuna bruk" },
  vasteras:  { n: "Västerås – Brottberga", lat: 59.61, lng: 16.55, t: "Per Persson Berglind var befallningsman på Brottberga gård", wp: "Västerås", q: "Brottberga Västerås" },
  skerike:   { n: "Skerike kyrka", lat: 59.66, lng: 16.66, t: "Per Persson bodde i en stuga vid kyrkan", wp: "Skerike kyrka", q: "Skerike kyrka" },
  svedvi:    { n: "Svedvi socken & Fastön", lat: 59.57, lng: 16.14, t: "Bergmarks gårdar under 1800-talet", wp: "Svedvi socken", q: "Svedvi kyrka" },
  dingtuna:  { n: "Dingtuna", lat: 59.57, lng: 16.37, t: "Hans Johan Berg flyttade hit 1780", wp: "Dingtuna" },
  lillharad: { n: "Lillhärad", lat: 59.70, lng: 16.36, t: "Signe Berglind var lärarinna här 1924–1943", wp: "Lillhärad" },
  bergslagen: { n: "Bergslagen – Västerbyhytta", lat: 59.95, lng: 15.80, t: "Lars Anders Berg var bergsman här på 1600–1700-talet", wp: "Bergslagen", q: "Västerbyhyttan" },
  oxelosund: { n: "Oxelösund", lat: 58.670, lng: 17.100, t: "Härifrån utvandrade Anders Gustaf och Hannah", wp: "Oxelösund" },
  malmo:     { n: "Malmö", lat: 55.605, lng: 13.003, t: "Kerstin och Lars-Erik Kängström bodde här 1971", wp: "Malmö" },
  kashgar:   { n: "Kashgar, Östturkestan", lat: 39.47, lng: 75.99, t: "Petrus Kängström var missionär här", wp: "Kashgar" },
  helsingborg: { n: "Helsingborg", lat: 56.046, lng: 12.694, t: "Martin bor här", wp: "Helsingborg" },
  minneapolis: { n: "Minneapolis, USA", lat: 44.978, lng: -93.265, t: "Anders Gustaf Berglinds familj", wp: "Minneapolis" },
  chicago:   { n: "Chicago, USA", lat: 41.878, lng: -87.630, t: "Hannah Mellquists familj", wp: "Chicago" },
  devilslake: { n: "Devils Lake, North Dakota", lat: 48.113, lng: -98.865, t: "Ester och Ebba Svahn hos sin far Gustaf 1902–1906", wp: "Devils Lake, North Dakota" },
  argentina: { n: "Argentina", lat: -34.60, lng: -58.38, t: "Oscar Swahn föddes här 1914", wp: "Argentina" },
  paraguay:  { n: "Paraguay", lat: -25.26, lng: -57.58, t: "”Don Carlos” Svahns estancia Samaklay", wp: "Paraguay" }
};

/* ---------- TIDSLINJE: släkt + historia ---------- */
const TIDSLINJE = [
  [1678, "Lars Anders Berg föds – äldsta kända ana på mors sida", "larsanders"],
  [1743, "Samuel Gudmundsson föds – Simnatorpssläktens stamfar", "samuelg"],
  [1767, "Sven Pehrsson Malmqvist föds på Slätteryd i Malmbäck", "svenpm"],
  [1780, "Hans Johan Berg flyttar från Bergslagen till Dingtuna", "hansjohan"],
  [1809, "Sverige förlorar Finland", null, "Finska kriget"],
  [1832, "Tvillingarna Jonas Petter och Daniel August föds i Simnatorp", "jonasp"],
  [1855, "Undantagskontraktet skrivs på Simnatorp", "jonass"],
  [1857, "Simnatorp delas mellan tvillingarna; Petter gifter sig med Lena Katarina", "jonasp"],
  [1870, "Handelsboden på Simnatorp byggs – senare Sjökvists affär i Åsa-Nisse", "jonasp"],
  [1842, "Folkskolestadgan – allmän skolplikt införs", null, "Folkskolestadgan"],
  [1859, "Per Johan Berglind föds i Skultuna", "perjohan"],
  [1867, "Nödåren börjar – massemigrationen till Amerika tar fart", null, "Nödåren 1867–1869"],
  [1874, "Anna Maria Jonsson föds i Simnatorp; modern Lena dör två veckor senare", "annamj"],
  [1894, "Daniel August dör – ”Jag känner mig nu så ensam”, skriver Petter", "daniela"],
  [1877, "Frida föds i Hjellö, Södra Fågelås", "frida"],
  [1896, "26 juni: Anna Maria Jonsson gifter sig med handlanden Karl Björck – bröllopsbild med hela Simnatorpssläkten", "annamj"],
  [1897, "Henrik Berglind föds", "henrik"],
  [1900, "Frida gifter sig med Karl Ludvig Andersson i Getinge", "frida"],
  [1904, "Hugo Björck föds i Lönneberga", "hugo"],
  [1907, "Carlos rymmer från korvetten Saga i Amsterdam", "doncarlos"],
  [1908, "Carlos på långfärd med pansarkryssaren Fylgia", "doncarlos"],
  [1910, "Anna Maria och Karl Björck skiljer sig", "annamj"],
  [1911, "Jonas Petter ”Petter-Gryn” dör i Vetlanda", "jonasp"],
  [1928, "Hugo blir maskiningenjör vid KTH och börjar på Pentaverken i Skövde", "hugo"],
  [1931, "Hugo kommer till Stockholms Spårvägar – trådbussarna", "hugo", "Trådbuss"],
  [1937, "Hugo blir verkstadschef för Björknäsbussarna", "hugo"],
  [1902, "Ester och Ebba Svahn reser till fadern i Devils Lake, USA", "ebba"],
  [1914, "Henrik Berglind, 17 år, får släktens papper från 1600-talet", "henrik"],
  [1914, "Oscar Swahn föds i Argentina", "oscar"],
  [1914, "Första världskriget bryter ut", null, "Första världskriget"],
  [1917, "Hungerkravaller i Sverige", null, "Hungerkravallerna 1917"],
  [1918, "Spanska sjukan – Frida tvingas stänga mejeriet", "frida", "Spanska sjukan"],
  [1921, "Kvinnor röstar för första gången i riksdagsval", null, "Kvinnlig rösträtt i Sverige"],
  [1925, "Radiotjänst börjar sända", null, "Radiotjänst"],
  [1930, "Hugo Björck gifter sig med Anna från Getinge", "hugo"],
  [1933, "Henrik Berglind blir intendent vid Sveriges Radio", "henrik"],
  [1934, "Åke Björck föds", "ake"],
  [1936, "Filip Jonsson köper Simnatorp", "filip"],
  [1937, "Eva Birgitta Berglind föds", "evab"],
  [1939, "Andra världskriget bryter ut", null, "Sverige under andra världskriget"],
  [1945, "Lennart Björck föds på Södermalm", "lennart"],
  [1928, "Fortín Samaklay grundas i Chaco", "doncarlos"],
  [1931, "Bolivia tar Fortín Samaklay – en av gnistorna till Chacokriget", "doncarlos", "Chacokriget"],
  [1932, "Chacokriget börjar", null, "Chacokriget"],
  [1933, "Paraguay vinner vid Campo Vía – Samaklay åter paraguayanskt", "doncarlos"],
  [1948, "Oscar Swahn vinner fyra formel 3-lopp med sin Cooper", "oscar"],
  [1959, "Don Carlos värd för Fylgiapojkarna på af Chapman", "doncarlos"],
  [1945, "Gotte Björck är transportchef för Vita bussarna", "gotte", "Vita bussarna"],
  [1949, "Per Johan Berglind dör i Skultuna, 89 år gammal", "perjohan"],
  [1953, "Oscar Swahn vinner Skarpnäcksloppet med Jaguar C-type", "oscar"],
  [1961, "Oscar Swahns krasch på Djurgården", "oscar"],
  [1963, "Lars-Erik Kängström börjar som veterinär på Agria", "larserik"],
  [1948, "Lillarp byggs utanför Halmstad", "hugo"],
  [1956, "Hugo blir VD för Mälaröarnas Omnibuss AB", "hugo"],
  [1973, "Åke Björck blir riddare av Nordstjärneorden", "ake"],
  [1987, "Hugo Björck dör på Stora Sköndal", "hugo"],
  [1964, "Hugo Björck köper sommarstugan Lillarp", "hugo"],
  [1964, "Martin Björck föds", "martin"],
  [1968, "Åke Björck disputerar i matematik vid KTH", "ake"],
  [1974, "”Numerical Methods” av Dahlquist och Björck ges ut", "ake"],
  [1987, "Lennart Björck blir professor i mjölkproduktlära vid SLU", "lennart"],
  [2011, "Lennart Björck dör i Uppsala", "lennart"],
  [1966, "Maria Björck föds", "maria"],
  [1969, "Månlandningen", null, "Apollo 11"],
  [1971, "Henrik Berglind renskriver släktförteckningen ”Fädernet”", "henrik"],
  [1979, "Frida dör i Getinge den 12 december, nästan 102 år gammal", "frida"],
  [2014, "Karin Henry ger ut ”Syskonen Jonsson från Simnatorp”", "karinh"],
  [2026, "Sven G:son Björck, Gottes son, dör den 29 oktober – 103 år gammal", "svenb"],
  [2026, "Den här släktsajten skapas", "martin"]
];

/* ---------- KÄLLOR ---------- */
const KALLOR = [
  "Henrik Berglind: Fädernet – en släktförteckning, Stockholm 1971 (maskinskriven, med handskrivna tillägg).",
  "Annalisa Sjöberg: Simnatorpssläkten (släktkrönika).",
  "Karin Henry: Syskonen Jonsson från Simnatorp och deras ättlingar, 2014.",
  "Fridas liv och historiska händelser (familjens sammanställning).",
  "Ancestry Family Trees: Maria Gottfrida Frida Johansdotter (1877–1979).",
  "Martin Björck: Oscar C:son Swahn – artikel, november 2026. Bygger bl.a. på KAK Magasin nr 3/2020, 500race.org och Svensk Motortidning 1962.",
  "Martin Björck: Simnatorpssläkten – stort släktträd, november 2026.",
  "Biografi över Lars-Erik Kängström (familjens sammanställning, 2025).",
  "Lillarp – Vår Sommarstuga (martinbjk.github.io/LILLARP1).",
  "Martin Björck: Simnatorpssläkten – sammanställning av Annalisa Sjöbergs krönika, Karin Henrys släktforskning och dokumenten om Don Carlos (november 2026).",
  "Martin Danielsson och Emil Johansson: Don Carlos från Samaklay, Bilaga 2 till brev nr 24 (ca 1962).",
  "Wikipedia: Hugo Björck, Åke Björck och Lennart Björck. Kungl. Skogs- och Lantbruksakademien: Minnesord 2011–2012 (Lennart Björck).",
  "Wikipedia: Gottfrid Björck. Färglagda porträtt gjorda med Palette.fm."
];

const ATT_KONTROLLERA = [
  ["Hur träffades Hugo och Anna?", "Hugo arbetade i Skövde 1928 – nära Värsås och Grevbäck där Annas morföräldrar bodde. En slump, eller vägen till Getinge?"],
  ["Petrus Kängström och ”Åter till Kashgar”", "Biografin säger att han skildras i litteratur med den titeln – behöver kontrolleras."],
  ["Fotot på Fridas föräldrar", "Stämpeln säger Hildur Sandahl, Tidaholm. Paret ser äldre ut än 1890 – troligen taget ca 1905–1925. Identiteten bygger på uteslutning."],
  ["Pojken ”Oscar Swahn” på bröllopsbilden 1896", "Kan inte vara racerföraren (f. 1914). Troligen Karl Oskar ”Don Carlos” Svahn (f. 1891/92)."],
  ["Gruppbilden med Frida och barnen", "Fotografens stämpel säger Eder Frick, Östersund – långt från Getinge. Var familjen på resa, eller är det en annan familj?"],
  ["Stinas andra äktenskap", "Simnatorpsträdet säger gift 1916 med Per Fosselius, men hon kallades Stina Svahn-Lidell. Vem var Lidell?"],
  ["Ebbas dotter", "Fick Ebba och John J. Townsend en dotter Stina? Osäkert i källorna."],
  ["Björknäsbolagets historia", "Att Georg Larsson startade bolaget är bekräftat av släkten. Karl Gustav Blom som medgrundare, starten 1920 och köpet av Björknäs gård 1925 kommer från en bildsammanställning – kan bekräftas via Nacka lokalhistoriska arkiv."],
  ["Malmqvist-grenen", "Förnamnet på Emma Björklunds mor (… Hjertsäll), Gustaf Björklunds far (”Hans?”) och Jacob Fredrik Malmqvists årtal är otydliga på bilden från MyHeritage."],
  ["Kerstin Margaretas födelseår", "Bara 30/12 står i Fädernet."],
  ["Per Johan Berglinds födelsedag", "5/12 1859 i Fädernet, 15 december i tidningsrunan."],
  ["Per Persson Berglinds far", "Troligen Per Hansson Berg – står inte uttryckligen."],
  ["Namnbytet till Berglind", "1837 eller 1857 – troligen 1857."],
  ["Jonas Petters barns mor", "Lena Katarina Carlsdotter, enligt barnens födelseår (1858–1874)."],
  ["Simnatorps norregård", "Annalisa: Petter fick södra halvan. Karin Henry: Petters familj bodde på norregården."],
  ["Två Albin Johansson i Getinge?", "Både Daniel Augusts dotter Ida och Magnus tvillingdotter sägs ha gift sig med en Albin Johansson i Getinge."],
  ["Elsa Dorothea Swahn", "Född 1900 i Stockholm – född Schylander, som Annalisa skriver?"],
  ["Estancia Samaklay", "När anlade Carlos gården – före eller efter Chacokriget? Vem äger den i dag? Läge enligt forskningsrapporter: 23°29′S 59°48′V, Presidente Hayes."],
  ["Damerna i Hugo och Annas album", "Kanske Stina och Karin?"],
  ["Oscar Swahns dödsår", "Okänt. Sök i Sveriges dödbok."],
  ["”Tant Rosa och Eva”", "Vilka är de på fotot?"],
  ["Släkten Boberg", "Generation XVI i Fädernet: Carl Erik Boberg (1871–1960), soldat för Boberga i Dingtuna och byggmästare, g.m. 1) Anna Sofia Hedberg (1869–1914), 2) Maja Elisabet (1888–1939). Barn bl.a. Carl Erik (1894–1963), Alida Sofia (1895–1913), Gustav Adolf (1896–1958, byggnadsingenjör i Stockholm), Elin Sofia (1898–1961), Lilie Wilhelmina (f. 1905), Gullan Linnea (f. 1917) och Anna Stina (f. 1922). Barnen gifte sig bl.a. Nilsson, Wickerman, Sundén, Larsson, Eklund och Silfwerbrand. Barnbarn: Brita Viola (f. 1923, rödakorssyster vid Karolinska) och Per Gösta Boberg (f. 1925, byggnadsingenjör) – Gustav Adolfs barn; Sten Wilhelm Larsson (f. 1940, drätselkamrer i Vingåker) – Lilies son; Gunnar Teodorf (f. 1954, siffran svårläst) och Åke Erland (f. 1955) – Anna Stinas söner. Under Gustav Adolfs gren står också Kerstin Margareta (f. 1941), g.m. Gunnar Olof Magnusson, med barnen Anna Karin (f. 1965) och Per Olof (f. 1967) – vems dotter hon är framgår inte tydligt. Boberg-grenen var med och lämnade uppgifter: i förordet tackar Henrik fru Vivan Boberg och fru Lilie Larsson, f. Boberg – samma Lilie Wilhelmina. Hur Boberg hänger ihop med Berglind står ändå inte i förteckningen – kanske via Dingtuna, dit Berg-Hans Johan flyttade 1780 och där Signe Berglind var lärarinna."]
];

const HISTORISKA_LANKAR = [
  ["Riksarkivet – sök i arkiven", "https://sok.riksarkivet.se/"],
  ["Svenska dagstidningar (KB)", "https://tidningar.kb.se/"],
  ["ArkivDigital – kyrkböcker", "https://www.arkivdigital.se/"],
  ["Svenska gravar", "https://www.svenskagravar.se/"],
  ["Rötter – Sveriges släktforskarförbund", "https://www.rotter.se/"],
  ["Utvandrarnas hus", "https://www.utvandrarnashus.se/"]
];
