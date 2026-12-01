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
  us:  { namn: "I Amerika", farg: "#8a5a83", text: "Berglindarna som utvandrade till Minneapolis och Chicago" }
};

const PERSONER = {
  /* ---------- Du och dina närmaste ---------- */
  martin: { n: "Martin Björck", b: 1964, p: ["ake","evab"], g: "sim", liv: true, t: "Sammanställde den här sajten", pl: ["helsingborg"] },
  maria:  { n: "Maria Björck", b: 1966, p: ["ake","evab"], g: "sim", liv: true, t: "Martins syster" },
  ake:    { n: "Åke Björck", b: 1934, p: ["hugo","annaa"], sp: ["evab"], g: "sim", liv: true, t: "Professor emeritus i numerisk analys vid Linköpings universitet. Medförfattare till klassikern ”Numerical Methods” med Germund Dahlquist", h: [["26 december 1934","Född i S:t Görans församling, Stockholm"],["1968","Disputerar vid KTH – avhandling om minstakvadratproblem, handledare Germund Dahlquist"],["1969","”Numeriska metoder” med Germund Dahlquist"],["1970- och 80-talen","Gästprofessor vid Stanford, samarbete med Gene H. Golub"],["1973","Riddare av Nordstjärneorden"],["1974","”Numerical Methods” – en klassiker översatt till flera språk"],["1980–2003","Redaktör och sedan chefredaktör för tidskriften BIT Numerical Mathematics"],["1996","”Numerical Methods for Least Squares Problems” (andra upplagan 2024)"],["2003","Pension – professor emeritus i Linköping"],["2014","Fellow of SIAM"],["2015","”Numerical Methods in Matrix Computations”"]], l: [["Åke Björck på Wikipedia","https://sv.wikipedia.org/wiki/%C3%85ke_Bj%C3%B6rck"],["Åke Björcks hemsida, Linköpings universitet","https://users.mai.liu.se/akebj63/"],["Mathematics Genealogy Project – Åke Björck","https://www.mathgenealogy.org/id.php?id=8493"]], st: ["moten","professorerna"], pl: ["linkoping","stockholm"] },
  evab:   { n: "Eva Birgitta Björck, f. Berglind", b: 1937, p: ["henrik","evak"], sp: ["ake"], g: "ber", liv: true, st: ["moten"] },

  /* ---------- Farfars sida: Björck ---------- */
  hugo:   { n: "Karl Jonas Hugo Björck", b: 1904, d: 1987, p: ["karlb","annamj"], sp: ["annaa"], g: "sim", img: "hugo-bjorck-korkortsbild.jpg", t: "Maskiningenjör och företagsledare inom busstrafiken. Anses ha lanserat ordet ”trådbuss” på svenska. Köpte sommarstugan Lillarp 1964", h: [["19 februari 1904","Född i Lönneberga församling, Kalmar län"],["1923","Studentexamen i Ystad"],["1928","Examen från KTH, maskinbyggnad och mekanisk teknologi. Anställs vid AB Pentaverken i Skövde"],["1930","Gifter sig med Anna från Getinge"],["1931","Anställs vid AB Stockholms Spårvägars bussavdelning – engagerar sig i trådbussarna"],["1937","Verkstadschef för busstrafiken Stockholm–Björknäs–Värmdö och Stockholm–Södertörn"],["1949","Skriver avsnittet om bussar och busstrafik i Handbok i samfärdselteknik"],["1956–1969","VD för Mälaröarnas Omnibuss AB"],["1964","Köper Lillarp av Georg Larsson, sin tidigare chef"],["3 november 1987","Död på Stora Sköndal"]], l: [["Hugo Björck på Wikipedia","https://sv.wikipedia.org/wiki/Hugo_Bj%C3%B6rck"],["Trådbussen gör entré – Spårvägsmuseet (PDF)","https://web.archive.org/web/20210710081608/http://media.sparvagsmuseet.se/Skannade_texter/tradbussen.pdf"],["Vem är vem inom handel och industri 1944–45 (Projekt Runeberg)","https://runeberg.org/vemindu/0070.html"],["Vem är Vem? Stor-Stockholm 1962 (Projekt Runeberg)","https://runeberg.org/vemarvem/sthlm62/0176.html"],["Lillarp – familjens sommarstuga","https://martinbjk.github.io/LILLARP1/"]], st: ["hugo-anna","lillarp"], pl: ["lonneberga","skovde","stockholm","bjorknas","malaroarna","lillarp"] },
  karlb:  { n: "Karl Björck", b: 1866, d: 1923, sp: ["annamj"], g: "sim", l: [["Nämns som ”handlanden K.A.A. Björck” i Wikipedia-artikeln om sonen Hugo","https://sv.wikipedia.org/wiki/Hugo_Bj%C3%B6rck"]], h: [["26 juni 1896","Gifter sig med Anna Maria Jonsson – bröllopsbild med släkt och orkester"]], img: "karl-bjorck-kulturgrav.jpg", t: "Köpman. Vilar i en kulturgrav på Lönneberga kyrkogård", st: ["karl-bjorck"], pl: ["lonneberga"] },
  gotte:  { n: "Karl Gottfrid ”Gotte” Björck", b: 1893, d: 1981, p: ["karlb","annamj"], sp: ["irma"], g: "sim", img: "gottfrid-bjorck-farglagd.jpg", t: "Generalmajor. Inspektör för trängtrupperna 1946–1949 och transportchef för Vita bussarna 1945", h: [["31 maj 1893","Född"],["1945","Transportchef för Vita bussarna, som räddade fångar ur koncentrationslägren"],["1946–1949","Inspektör för trängtrupperna"],["8 juli 1981","Död"]], st: ["gotte-irma","karl-bjorck"] },
  irma:   { n: "Irma Björck, f. Krook", sp: ["gotte"], g: "sim", img: "irma-bjorck-1940-farglagd.jpg", t: "Operasångerska. Sjöng Griegs ”Jeg elsker Dej” på Oscar Swahns bröllop 1941", st: ["gotte-irma","oscar"] },
  flory:  { n: "Flory Björck", b: 1919, d: 1995, p: ["gotte"], g: "sim" },
  svenb:  { n: "Sven Björck", b: 1923, p: ["gotte"], spx: "1) Mona (d. 1988), 2) 2010 Agneta", g: "sim", kids: "Göran, Gunnar" },
  annmarieb: { n: "Ann-Marie Malmqvist, f. Björck", b: 1931, p: ["hugo","annaa"], spx: "Sven Malmqvist", g: "sim", liv: true, t: "Åkes syster" },
  gunilla: { n: "Gunilla Malmqvist", p: ["annmarieb"], g: "sim", liv: true },
  evaam:   { n: "Eva Malmqvist", p: ["annmarieb"], g: "sim", liv: true },
  larsam:  { n: "Lars Malmqvist", p: ["annmarieb"], g: "sim", liv: true },
  lennart: { n: "Karl Erik Lennart Björck", b: 1945, d: 2011, p: ["hugo","annaa"], spx: "Eva", g: "sim", t: "Professor i mjölkproduktlära vid SLU och grundare av Institutionen för livsmedelsvetenskap", h: [["4 juni 1945","Född på Södermalm, Stockholm"],["1972","Agronomexamen (husdjurslinjen)"],["1976","Börjar bygga upp livsmedelsforskningen vid SLU"],["1977","Disputerar vid Lantbrukshögskolan: ”Studies of the antibacterial effect of the lactoperoxidase system on some gram-negative bacteria”"],["1987","Professor i mjölkproduktlära, SLU"],["1990","Förste prefekt för Institutionen för livsmedelsvetenskap"],["2001","Invald i Kungl. Skogs- och Lantbruksakademien"],["8 september 2011","Död i Uppsala, 66 år"]], l: [["Lennart Björck på Wikipedia","https://sv.wikipedia.org/wiki/Lennart_Bj%C3%B6rck"],["Minnesord, Kungl. Skogs- och Lantbruksakademien (PDF)","https://www.ksla.se/wp-content/uploads/2016/01/Minnesord-2011-2012.pdf"]], st: ["professorerna","lillarp"], pl: ["uppsala","lillarp"] },
  karinh: { n: "Karin Henry, f. Björck", p: ["lennart"], g: "sim", liv: true, t: "Släktforskare – skrev ”Syskonen Jonsson från Simnatorp och deras ättlingar” (2014)" },
  helena: { n: "Helena Björck", p: ["lennart"], g: "sim", liv: true },

  /* ---------- Simnatorpssläkten ---------- */
  samuelg: { n: "Samuel Gudmundsson", b: 1743, d: 1805, sp: ["annika"], g: "sim", t: "Simnatorp, Bäckseda", st: ["simnatorp"], pl: ["simnatorp"] },
  annika:  { n: "Annika Johansdotter", b: 1757, sp: ["samuelg"], g: "sim", pl: ["simnatorp"] },
  jonass:  { n: "Jonas Samuelsson", b: 1785, d: "1859/69", p: ["samuelg","annika"], sp: ["kristinad"], spx: "1) okänd hustru", g: "sim", st: ["simnatorp"], pl: ["simnatorp"] },
  kristinad: { n: "Kristina Katarina Danielsdotter", b: 1811, d: 1877, sp: ["jonass"], g: "sim", t: "Gift 1829 med Jonas Samuelsson" },
  samuelj: { n: "Samuel Jonsson", p: ["jonass"], g: "sim", t: "Halvbror. Riksdagsman, Målaregården" },
  halvbror: { n: "Ytterligare en halvbror", p: ["jonass"], g: "sim", t: "Gård utanför Vetlanda", pl: ["vetlanda"] },
  jonasp:  { n: "Jonas Petter Jonsson ”Petter-Gryn”", b: 1832, d: 1911, p: ["jonass","kristinad"], sp: ["lenak"], spx: "2) 1882 Elisabet Hyltengren (1827–1900)", g: "sim", t: "Bonde i Simnatorp. Far till de sju syskonen Jonsson", st: ["simnatorp"], pl: ["simnatorp"] },
  lenak:   { n: "Lena Katarina Carlsdotter", b: 1835, d: 1874, sp: ["jonasp"], g: "sim", t: "Gift 1857 med Jonas Petter. Mor till barnen födda 1858–1874" },
  daniela: { n: "Daniel August Jonsson", b: 1832, d: 1894, p: ["jonass","kristinad"], spx: "Lovisa Söderström (1823–1905)", g: "sim", t: "Tvilling till Jonas Petter. Stensåkra", pl: ["stensakra"] },
  magnusj: { n: "Magnus Jonsson", d: "nära 86 år", p: ["jonass","kristinad"], spx: "1) 1864 Matilda Sofia Danielsdotter, 2) en änka", g: "sim" },
  dotter1: { n: "Dotter (namn okänt)", p: ["jonass","kristinad"], spx: "Söderström, Nävelsjö", g: "sim" },
  dotter2: { n: "Dotter (namn okänt)", p: ["jonass","kristinad"], spx: "Carlsson, Dagsås", g: "sim" },
  ida:     { n: "Ida", p: ["daniela"], spx: "Albin Johansson, Getinge", g: "sim", kids: "August Carlander, Frida Carlander" },
  emilj:   { n: "Emil Jonsson", p: ["daniela"], sp: ["hilda"], g: "sim", t: "Gifte sig 1898 med kusinen Hilda. Stensåkra", pl: ["stensakra"] },
  alfred:  { n: "Alfred", p: ["daniela"], spx: "Matilda Andersson, Nygård", g: "sim" },
  enson:   { n: "En son", p: ["daniela"], g: "sim", t: "Omkom i Stockholm" },
  tvill1:  { n: "Tvillingdotter", p: ["magnusj"], g: "sim", t: "Dog 12 år" },
  tvill2:  { n: "Tvillingdotter", p: ["magnusj"], spx: "Albin Johansson, Getinge", g: "sim", kids: "Axel, Josef och Astrid Albinsson" },

  /* De sju syskonen Jonsson – barn till Jonas Petter */
  josefina: { n: "Josefina Katrina Charlotta", b: 1858, d: 1932, p: ["jonasp","lenak"], spx: "1881 Esaias Svensson, Bröttjehaga (d. 1914)", g: "sim", st: ["simnatorp"] },
  johnb:   { n: "John Gustaf Paulus Brötje", b: 1882, d: 1945, p: ["josefina"], spx: "Hildur Östergren", g: "sim", kids: "Ann-Marie" },
  adina:   { n: "Adina (Karin) Brötje", b: 1884, d: 1970, p: ["josefina"], g: "sim", t: "Lärarinna, ogift" },
  anny:    { n: "Anny Maria Salome Brötje", b: 1887, d: 1966, p: ["josefina"], g: "sim", t: "Husmor, ogift" },
  edit:    { n: "Edit Naemi Sophia Brötje", b: 1889, d: 1970, p: ["josefina"], g: "sim", t: "Skolkökslärarinna, ogift" },
  berta:   { n: "Berta Margaretha Linnea Brötje", b: 1892, d: 1982, p: ["josefina"], g: "sim", t: "Ogift" },
  rut:     { n: "Rut Aina Rebecka Brötje", b: 1894, d: 1953, p: ["josefina"], g: "sim", t: "Lärarinna, ogift" },
  david:   { n: "David Pedro Nathanael Brötje", b: 1898, d: 1957, p: ["josefina"], spx: "Gerd Gunborg (Agelin)", g: "sim", kids: "två döttrar" },

  albert:  { n: "Johan Albert Jonsson", b: 1860, d: 1929, p: ["jonasp","lenak"], spx: "1890 Maria Svahn (f. 1869)", g: "sim", t: "Simnatorp", st: ["simnatorp"], pl: ["simnatorp"] },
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
  annalisa: { n: "Anna-Lisa (Annalisa) Sjöberg", b: 1899, d: 1992, p: ["albert"], spx: "1920 John Sjöberg (1892–1964)", g: "sim", t: "Skrev släktkrönikan ”Simnatorpssläkten”", st: ["simnatorp","kallor"] },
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

  gsvahn:  { n: "Gustaf Svahn", sp: ["stina"], g: "sim", t: "Gift 1884 med Stina från Simnatorp. Bodde senare i Devils Lake, North Dakota, dit döttrarna Ester och Ebba reste 1902", st: ["ebba-carlos"], pl: ["devilslake"] },
  stina:   { n: "Kristina Ottilia (Stina) Svahn-Lidell", b: 1863, d: 1950, p: ["jonasp","lenak"], sp: ["gsvahn"], spx: "2) 1916 Per Fosselius", g: "sim", t: "Dog i sitt hem i Stockholm 26 november 1950", st: ["oscar"], pl: ["stockholm"] },
  ester:   { n: "Ester Kristina Katarina Svahn", b: 1885, d: 1957, p: ["gsvahn","stina"], spx: "Albert Karlsson, affärsman", g: "sim", t: "Reste till Devils Lake i USA och sedan till Sydamerika", st: ["oscar"], pl: ["devilslake","argentina"] },
  oscar:   { n: "Oscar C:son Swahn", b: 1914, p: ["ester"], spx: "1941 Gerd-Gunnel Sjöström", g: "sim", t: "Direktör och racerförare. Född i Argentina", img: "oscar-swahn-portratt.jpg", st: ["oscar"], pl: ["argentina","stockholm","skarpnack","djurgarden"], kids: "en dotter (f. 1942)" },
  stinak:  { n: "Stina", p: ["ester"], g: "sim", t: "Dog ca 14 år gammal" },
  gosta:   { n: "Gösta", p: ["ester"], g: "sim", t: "Oscars bror – okänt öde" },
  erikg:   { n: "Erik Gustaf Emanuel", b: 1886, p: ["gsvahn","stina"], g: "sim", t: "Omkom ung i en olycka" },
  ebba:    { n: "Ebba Gerda Maria Svahn", b: 1888, d: 1975, p: ["gsvahn","stina"], spx: "1914 John J. Townsend", g: "sim", t: "Reste 1902 med systern Ester till fadern i Devils Lake, USA. Gifte sig 1914 med John J. Townsend", h: [["1888","Född"],["1896","Sitter i gräset på bröllopsbilden från Simnatorp"],["1902–1906","Hos fadern i Devils Lake, North Dakota"],["1914","Gifter sig med John J. Townsend"],["1950","Står med i moderns dödsannons: ”Esther och Ebba”"],["1975","Död"]], img: "brollop-karl-bjorck-anna-jonsson-1896.jpg", kids: "Stina Townsend? (osäkert)", st: ["ebba-carlos"], pl: ["devilslake"] },
  doncarlos: { n: "Karl Oskar Fredrik ”Don Carlos” Svahn", b: "1891/92", d: 1961, p: ["gsvahn","stina"], spx: "1941 Elsa Dorothea (1900–1993)", g: "sim", t: "Levde i många år i Argentina och Paraguay som ”Don Carlos från Samaklay”. Troligen pojken som är märkt ”Oscar Swahn” på bröllopsbilden 1896", h: [["1891/92","Född"],["1896","Liten pojke i hatt på bröllopsbilden från Simnatorp"],["1910–40-talen","Många år i Argentina och Paraguay – Estancia Samaklay"],["1941","Gifter sig med Elsa Dorothea"],["1950","Står med i moderns dödsannons: ”Karl och Elsa”"],["1961","Död"]], img: "brollop-karl-bjorck-anna-jonsson-1896.jpg", st: ["ebba-carlos","oscar"], pl: ["argentina","paraguay"] },

  karin:   { n: "Amanda Carolina (Karin)", b: 1865, d: 1952, p: ["jonasp","lenak"], spx: "1) 1893 Johannes Ljungberg, 2) 1903 Axel F. Hansson (d. 1959)", g: "sim" },
  elsam:   { n: "Elsa Margaretha ”Greta”", b: 1893, d: "ca 1896", p: ["karin"], g: "sim" },
  ingeborg: { n: "Ingeborg Karolina", b: 1905, d: 2000, p: ["karin"], spx: "1) Bengt Brusewitz, 2) Fogelström", g: "sim", kids: "Ingeborg Gunilla (dog 25 år)" },
  gostat:  { n: "Gösta Tollius (Hansson)", b: 1907, d: 1978, p: ["karin"], spx: "1) Karin, 2) Elsie Saltus, 3) Margareta (Maggie)", g: "sim", kids: "Margareta, Ingrid (f. 1939), Georg Axel (f. 1947), Thomas Gösta (f. 1949)" },
  gullan:  { n: "Gunhild Sofia (Gullan)", b: 1910, d: 2002, p: ["karin"], spx: "Axel Ericsson, läkare", g: "sim" },

  hilda:   { n: "Hilda Sofia Eugenia", b: 1868, d: 1932, p: ["jonasp","lenak"], sp: ["emilj"], g: "sim", t: "Gifte sig 1898 med kusinen Emil Jonsson, Stensåkra", pl: ["stensakra"] },
  annah:   { n: "Anna", p: ["emilj","hilda"], g: "sim", t: "Dog späd (enligt Annalisa)" },
  elsah:   { n: "Elsa Hildur Margareta ”Greta”", b: 1899, d: 1944, p: ["emilj","hilda"], g: "sim" },
  gustafs: { n: "Gustaf August Gottfrid (Stensåkra)", b: 1903, d: 1994, p: ["emilj","hilda"], spx: "1937 Astrid Noréen", g: "sim", pl: ["stensakra"] },
  dagmar:  { n: "Dagmar Lovisa Katarina", b: 1905, d: 1989, p: ["emilj","hilda"], g: "sim" },
  nilse:   { n: "Nils Ernst Emil", b: 1910, d: 1990, p: ["emilj","hilda"], spx: "1933 Maj Flodin", g: "sim" },
  nilso:   { n: "Nils Ove Lennart", b: 1935, d: 2008, p: ["nilse"], g: "sim" },

  lova:    { n: "Helena Lovisa (Lova)", b: 1871, d: 1946, p: ["jonasp","lenak"], spx: "1893 Gustaf Adolf Johnsson", g: "sim" },
  ludvig:  { n: "Ludvig Gustaf Adolf", b: 1894, d: 1898, p: ["lova"], g: "sim" },
  vera:    { n: "Vera Maria Helena", b: 1896, d: 1992, p: ["lova"], g: "sim", t: "Läkare, ogift" },
  olof:    { n: "Olof Folke Valdemar", b: 1898, d: 1978, p: ["lova"], spx: "1925 Edit Ljungdal", g: "sim", kids: "Bo (barn: Mikael, Katarina, Lotta), Britta (barn: Anna, Peter, Lisa), Lena (barn: Rickard m.fl.)" },
  melker:  { n: "Albert Melker Heribert", b: 1903, d: 1990, p: ["lova"], spx: "1945 Friedel", g: "sim", kids: "Finn (tre barn), Hun" },

  annamj:  { n: "Anna Maria Jonsson", b: 1874, d: 1958, h: [["26 juni 1896","Gifter sig med Karl Björck"],["1914","Gifter om sig med Anders Ljungberg"]], p: ["jonasp","lenak"], sp: ["karlb"], spx: "2) 1914 Anders Ljungberg (d. 1943)", g: "sim", t: "Gifte sig 1896 med köpmannen Karl Björck. Martins farfars mor", st: ["simnatorp","karl-bjorck"], pl: ["simnatorp"] },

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
  evak:    { n: "Eva Matilda Berglind, f. Kardell", b: 1900, sp: ["henrik"], g: "ber", t: "Lärarinna vid Stockholms folkskolor", img: "eva-kardell.jpg", st: ["henrik"], pl: ["stockholm"] },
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
  andersg: { n: "Anders Gustaf Berglind", b: 1862, d: 1937, p: ["perpersson","katarina"], spx: "1) Matilda Bergqvist (d. 1890), 2) 1891 Alida Arvidsson (1869–1951)", g: "us", t: "Utvandrade från Oxelösund till Minneapolis", st: ["amerika"], pl: ["oxelosund","minneapolis"] },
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
  gustafh: { n: "Gustaf Henry Berglind", b: 1890, d: 1969, p: ["andersg"], spx: "Alice Ruth Andersson (1889–1965)", g: "us", t: "Baptistpastor", pl: ["minneapolis"], kids: "Virgie Marie (f. 1918), Elmo Henry (f. 1921), Frances Estelle (f. 1923)" },
  elisabeth: { n: "Elisabeth Alida Challberg, f. Berglind", b: 1892, d: 1982, p: ["andersg"], spx: "Elmer Nathanael Challberg (1886–1948)", g: "us", t: "Familjen Challberg lämnade uppgifter till Fädernet", pl: ["minneapolis"], kids: "Theodore Elmer (1920–1972)" },
  elfrida: { n: "Elfrida Kopperud, f. Berglind", b: 1894, p: ["andersg"], spx: "Melvin Kopperud (1890–1964)", g: "us", pl: ["minneapolis"], kids: "Burton Lyman (f. 1918), Dwight Lauriz (f. 1921), troligen Elisabeth Ann (f. 1932)" },
  walborg: { n: "Walborg Kathryn Berthel", b: 1898, d: 1977, p: ["hannah"], spx: "Gust. Albert Berthel (1898–1976)", g: "us", pl: ["chicago"], kids: "La Vone Kathryn (f. 1923), Jarvis Carl (f. 1928)" },
  naomi:   { n: "Naomi Olive Dahlin", b: 1901, p: ["hannah"], spx: "Arthur Viktor Dahlin (f. 1900)", g: "us", t: "Beställde släktförteckningen tillsammans med Elisabeth Challberg", pl: ["chicago"], kids: "Lois Naomi (f. 1927)" },
  corinne: { n: "Corinne Violet Dahlin", b: 1906, p: ["hannah"], spx: "Carl Axel Dahlin (f. 1904)", g: "us", pl: ["chicago"], kids: "Rodney Carl (f. 1943), David Victor (f. 1948)" }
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
    id: "simnatorp", titel: "Simnatorpssläkten", ar: "1743–idag", g: "sim", img: "simnatorpsslakten-stort-slakttrad.jpg",
    ingress: "En småländsk gård, en far kallad Petter-Gryn och sju syskon som spred sig från Småland till Stockholm, Amerika och Sydamerika.",
    text: [
      "Simnatorp är en gård i Bäckseda socken, någon mil sydväst om Vetlanda i Småland. Här bodde Samuel Gudmundsson (1743–1805) och hans hustru Annika Johansdotter. De är de äldsta kända leden i Simnatorpssläkten, och gården har stannat i släkten sedan dess.",
      "Sonen Jonas Samuelsson (1785–1859/69) var gift två gånger. Med sin första hustru, vars namn vi inte känner, fick han bland andra Samuel Jonsson, som blev riksdagsman och bodde på Målaregården, och en son som fick en gård utanför Vetlanda. 1829 gifte Jonas om sig med Kristina Katarina Danielsdotter (1811–1877). Med henne fick han tvillingarna Jonas Petter och Daniel August 1832, sonen Magnus och två döttrar som gifte sig till Nävelsjö och Dagsås.",
      "Tvillingbrodern Daniel August slog sig ner i Stensåkra. Hans son Emil gifte sig 1898 med sin kusin Hilda från Simnatorp – så möttes de två tvillinggrenarna igen. Daniel Augusts dotter Ida och en av Magnus tvillingdöttrar gifte sig båda med en Albin Johansson i Getinge.",
      "Jonas Petter Jonsson (1832–1911) stannade på Simnatorp och kallades ”Petter-Gryn”. 1857 gifte han sig med Lena Katarina Carlsdotter (1835–1874). Mellan 1858 och 1874 fick de sju barn. Lena Katarina dog 1874, samma år som det yngsta barnet Anna Maria föddes. 1882 gifte Jonas Petter om sig med Elisabet Hyltengren.",
      "De sju syskonen Jonsson spred sig åt alla håll. Josefina gifte sig till Bröttjehaga, och flera av hennes döttrar – syskonen Brötje – blev lärarinnor. Albert tog över gården. Stina gifte sig med Gustaf Svahn, och hennes barn hamnade i Nordamerika och Sydamerika (se berättelsen om Ebba och Don Carlos). Karin fick sonen Gösta Tollius. Hilda gifte sig med kusinen Emil i Stensåkra. Lova fick bland andra dottern Vera, som blev läkare. Den yngsta, Anna Maria, gifte sig 1896 med köpmannen Karl Björck – det är genom henne Björckarna hör till Simnatorpssläkten.",
      "När Anna Maria och Karl Björck gifte sig den 26 juni 1896 samlades nästan hela släkten för en bröllopsbild med musikanter, höga hattar och barnen sittande i gräset. Bilden finns i berättelsen om Karl Björck.",
      "Albert Jonsson (1860–1929) och hans hustru Maria Svahn fick åtta barn. Dottern Annalisa Sjöberg (1899–1992) skrev släktkrönikan ”Simnatorpssläkten”, och hennes son Valle hamnade i Ohio. Sonen Filip köpte Simnatorp 1936, och i dag ägs gården av Filips son Stig – sjunde generationen efter Samuel Gudmundsson.",
      "Allt detta vet vi tack vare Annalisas krönika och Karin Henrys bok ”Syskonen Jonsson från Simnatorp och deras ättlingar” (2014). Hela släktträdet finns som en stor bild under Släktträd → Simnatorp & Björck."
    ],
    bilder: [["brollop-karl-bjorck-anna-jonsson-1896.jpg","Simnatorpssläkten samlad vid Karl Björcks och Anna Jonssons bröllop 1896."]],
    personer: ["samuelg","annika","jonass","kristinad","samuelj","daniela","emilj","jonasp","lenak","josefina","albert","stina","karin","hilda","lova","annamj","annalisa","filip","stigaf"],
    historia: [["Laga skifte","Laga skifte"],["Riksdagens bondestånd","Bondeståndet"],["Småländsk emigration","Emigrationen från Sverige till Nordamerika"]]
  },
  {
    id: "karl-bjorck", titel: "Köpmannen Karl Björck och hans söner", ar: "1866–1981", g: "sim", img: "brollop-karl-bjorck-anna-jonsson-1896.jpg",
    ingress: "En köpman i Småland, en generalmajor och en operasångerska.",
    text: [
      "Karl Björck (1866–1923) var köpman. Han gifte sig den 26 juni 1896 med Anna Maria Jonsson från Simnatorp. På bröllopsbilden står nästan hela Simnatorpssläkten samlad: brudens far Jonas Petter, systrarna Hilda och Josefina, svägerskan Maria Jonsson, kusinerna Brötje och Svahn – och herr Håkansson, som tog över affären i Simnatorp. På den fullständiga bilden syns också en blåsorkester med kornett och tuba till vänster. Paret skildes efter några år. Anna Maria gifte om sig 1914 med Anders Ljungberg.",
      "Karl vilar i en kulturgrav på Lönneberga kyrkogård, som församlingen numera sköter. Gravstenen är en rund granitpelare med texten KARL BJÖRCK 1866–1923. Sonen Hugo föddes i Lönneberga 1904.",
      "Sönerna gick olika vägar. Karl Gottfrid ”Gotte” Björck (1893–1981) blev generalmajor och gifte sig med operasångerskan Irma Krook – läs mer i berättelsen om Gotte och Irma. Hugo (1904–1987) blev Martins farfar."
    ],
    bilder: [["karl-bjorck-kulturgrav.jpg","Karl Björcks kulturgrav på Lönneberga kyrkogård."],["lonneberga-kyrka.jpg","Lönneberga kyrka."],["brollop-1896-hela-bilden.jpg","Bröllopet den 26 juni 1896 – hela bilden, med musikanterna till vänster."],["brollop-karl-bjorck-anna-jonsson-1896.jpg","Karl Björcks och Anna Jonssons bröllop 1896. Pojken märkt ”Oscar Swahn” är troligen Karl Oskar ”Don Carlos” Svahn – racerföraren Oscar föddes först 1914. ”Frida Jonsson” är Frida Albertina (f. 1894), inte Frida i Getinge."]],
    personer: ["karlb","annamj","jonasp","hilda","josefina","albert","ester","ebba","erikg","doncarlos","gerda","einar","fridaa","adina","anny","berta","gotte","hugo"],
    historia: [["Lönneberga kyrka","Lönneberga kyrka"],["Kulturgravar","Kulturgrav"]]
  },
  {
    id: "gotte-irma", titel: "Gotte och Irma – generalen och operasångerskan", ar: "1893–1981", g: "sim", img: "gottfrid-bjorck-farglagd.jpg",
    ingress: "Farfars storebror ledde transporterna när Vita bussarna hämtade fångar ur Nazitysklands läger 1945.",
    text: [
      "Karl Gottfrid Björck – i släkten kallad Gotte – föddes den 31 maj 1893, som son till köpmannen Karl Björck och Anna Maria Jonsson från Simnatorp. Han var storebror till Martins farfar Hugo.",
      "Gotte blev officer i armén. Våren 1945 var han transportchef för Vita bussarna, den svenska räddningsaktionen som hämtade tusentals fångar ur koncentrationsläger i Tyskland och förde dem till Sverige. 1946–1949 var han inspektör för trängtrupperna, och han slutade som generalmajor. Han dog den 8 juli 1981.",
      "Gotte var gift med operasångerskan Irma Björck, född Krook. Det signerade porträttet av henne är daterat 15 september 1940. Året därpå sjöng hon Griegs ”Jeg elsker Dej” vid Oscar Swahns bröllop i Adolf Fredriks kyrka.",
      "Gotte hade barnen Flory (1919–1995) och Sven (f. 1923). Vet du mer om Irma – var hon sjöng, vilka roller hon hade? Tipsa gärna!"
    ],
    bilder: [["gottfrid-bjorck-major.jpg","Gottfrid Björck som major. (Wikipedia)"],["gottfrid-bjorck-farglagd.jpg","Samma porträtt, färglagt."],["irma-bjorck-1940-farglagd.jpg","Irma Björck, signerat 15 september 1940. Färglagt."]],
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
    id: "lillarp", titel: "Lillarp – sommarstugan sedan 1964", ar: "1948–idag", g: "get", img: "lillarp-huset.jpg",
    ingress: "Ett hus byggt av två små hus, en stor bok på gräsmattan och sextio somrar i familjen.",
    text: [
      "Lillarp ligger strax norr om Halmstad, nära kusten vid Ringenäs. Huset stod färdigt 1948 och byggdes av Georg Larsson, grundaren av Björknäsbolagets busstrafik i Nacka. Det var efterkrigstid med ransonering och materialbrist, och man fick inte bygga hur stort som helst – så två mindre hus byggdes ihop till ett.",
      "På 1950-talet planterades den stora boken på gräsmattan framför huset. Den står kvar än i dag.",
      "1964 köpte Hugo Björck huset. Hugo hade från 1937 varit verkstadschef för busstrafiken Stockholm–Björknäs–Värmdö, där Georg Larsson var hans chef. Sedan dess har Lillarp varit familjens sommarställe – drygt en mil söder om Getinge, där Hugos svärmor Frida en gång drev sitt mejeri.",
      "I dag förvaltar Hugos barn och deras familjer stugan tillsammans, och somrarna delas upp i perioder mellan dem. Huset har knappt förändrats sedan 1948."
    ],
    bilder: [["bjorknas-bussdepan-1937.jpg","Björknäsbolagets depå 1937 – där Hugo Björck och Georg Larsson arbetade."],["lillarp-huset.jpg","Lillarp i dag."],["lillarp-tradgarden.jpg","Trädgården vid Lillarp."]],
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
    text: [
      "Karl Jonas Hugo Björck föddes den 19 februari 1904 i Lönneberga i Småland – samma socken där fadern, handlanden Karl Björck, ligger begravd. Han tog studenten i Ystad 1923 och blev maskiningenjör vid KTH 1928.",
      "Hugo började på Pentaverken i Skövde 1928 och kom 1931 till Stockholms Spårvägars bussavdelning. Där blev han särskilt intresserad av trådbussar – elektriska bussar som drevs från luftledningar – och han anses vara den som lanserade ordet ”trådbuss” på svenska.",
      "1937 blev han verkstadschef för busstrafiken Stockholm–Björknäs–Värmdö och Stockholm–Södertörn. Bussbolaget hade startats av Georg Larsson från Ektorp – enligt sammanställningen tillsammans med Karl Gustav Blom på Björknäs, 1920, med små bussar för 18 passagerare. Depån låg på Björknäs gård i Nacka. Gården köptes in av bolaget 1925, ladugården byggdes om till garage och stallet till verkstad – det var alltså i det gamla stallet som Hugo hade sin verkstad. Ett flygfoto av depån finns från just 1937. Där var Georg Larsson, Björknäsbussarnas grundare, hans chef – samme Georg som byggde Lillarp. 1956–1969 var Hugo VD för Mälaröarnas Omnibuss AB. Han satt i styrelser för bussbranschens organisationer och skrev om bussar och motorteknik i facktidskrifter.",
      "Hugo gifte sig 1930 med Anna Andersson från Getinge (1903–1988). De fick tre barn: Ann-Marie (1931), Åke (1934) och Lennart (1945). Ann-Marie gifte sig med Sven Malmqvist och fick barnen Gunilla, Eva och Lars.",
      "1964 köpte Hugo sommarstugan Lillarp utanför Halmstad av sin gamle chef – läs mer i berättelsen om Lillarp. Hugo dog den 3 november 1987 på Stora Sköndal, Anna året därpå."
    ],

    bilder: [["bjorknas-bussdepan-1937.jpg","Björknäsbolagets depå på Björknäs gård: flygfoto 1937 (restaurerat) jämfört med i dag, karta från 1930-talet och en buss från 1920-talet. Stallet (3) blev verkstad – Hugos arbetsplats från 1937. Bolaget startades av Georg Larsson, som släkten bekräftar; övriga årtal enligt sammanställningen."],["frida-med-barnen-1970-talet.jpg","Anna (stående till höger) med systern Thea (till vänster), modern Frida och brodern Gustav, troligen 1970-talet."],["hugo-bjorck-korkortsbild.jpg","Hugo Björck som ung – bilden från hans körkort."],["anna-bjorck-portratt.jpg","Anna Björck, f. Andersson, från Getinge – Hugos hustru. Färglagd."]],
    personer: ["hugo","annaa","annmarieb","ake","lennart","karinh"],
    historia: [["Trådbussar i Sverige","Trådbuss"],["Stockholms Spårvägar","AB Stockholms Spårvägar"],["Saltsjöbanan (Järnvägs AB Stockholm–Saltsjön)","Saltsjöbanan"],["Pentaverken","Pentaverken"]]
  },
  {
    id: "oscar", titel: "Oscar Swahn – racerföraren", ar: "1914–1961", g: "sim", img: "oscar-swahn-jaguar-c-type-1953.jpg",
    ingress: "Född i Argentina, uppvuxen i Stockholm och en av Sveriges främsta racerförare efter kriget. Åkes syssling.",
    text: [
      "Oscar Herbert Alberto Swahn föddes 1914 i Argentina. Mamma Ester Svahn var dotter till Stina från Simnatorp – syster till Anna Maria Jonsson. Oscar och Åke Björck var alltså sysslingar.",
      "Släkten hade långa band till Amerika. Ester reste som 17-åring till sin far i Devils Lake, North Dakota, och 1910 vidare till Sydamerika där hon gifte sig med affärsmannen Albert Karlsson. Hennes bror Karl blev ”Don Carlos” på en estancia i Paraguay.",
      "Efter kriget var Oscar en av de första i Skandinavien med en Cooper i den nya formel 3-klassen – 1948 vann han fyra lopp. Han körde sedan Jaguar XK120 och vann Skarpnäcksloppet 1953 med en Jaguar C-type inför omkring 40 000 åskådare.",
      "Natten till den 3 juli 1961 kraschade han med sin nya Aston Martin DB4 mot ett träd vid Listonhill på Djurgården. Han åtalades, men KAK:s tekniker visade att kopplingskåpan hade brustit och åtalet lades ned. Bilen är i dag renoverad och rullar igen.",
      "Oscar gifte sig 1941 i Adolf Fredriks kyrka med Gerd-Gunnel Sjöström. Det finns öppna frågor: när dog han, och vad gjorde företaget AB Licenssystem?"
    ],
    bilder: [["oscar-swahn-portratt.jpg","Oscar Swahn i racinghjälm, omkring 1948–49. Ur Karin Henrys släktforskning."],["oscar-swahn-cooper-500.jpg","Oscar i sin Cooper 500 (formel 3), omkring 1948–49."],["oscar-swahn-brollop-1941.jpg","Bröllopsannonsen i Svenska Dagbladet, 30 november 1941."]],
    personer: ["oscar","ester","stina","doncarlos","ebba"],
    lankar: [["500race.org – Oscar Swahn","https://www.500race.org/"],["Svenska tidningar (KB) – sök ”Oscar Swahn”","https://tidningar.kb.se/search?q=%22Oscar%20Swahn%22"]],
    historia: [["Formel 3","Formel 3"],["Jaguar C-type","Jaguar C-Type"],["Aston Martin DB4","Aston Martin DB4"],["Skarpnäcksloppet","Skarpnäcks flygfält"],["Oscar Swahn (sportskytten – ej släkt)","Oscar Swahn"]]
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
    bilder: [["per-johan-berglind-runa-1949.jpg","Tidningsrunan över Per Johan Berglind, 1949."],["tant-rosa-och-eva.jpg","”Tant Rosa och Eva” – fotografi ur Fädernet. Vilka är de? Tipsa gärna!"]],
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
    id: "ebba-carlos", titel: "Ebba och Don Carlos – Stinas barn ut i världen", ar: "1884–1975", g: "sim", img: "brollop-karl-bjorck-anna-jonsson-1896.jpg",
    ingress: "Från Simnatorp till prärien i North Dakota och en estancia i Paraguay – Svahn-syskonen som inte stannade hemma.",
    text: [
      "Stina Jonsson från Simnatorp (1863–1950), syster till Martins farfars mor Anna Maria, gifte sig 1884 med Gustaf Svahn. De fick fyra barn: Ester (1885), Erik (1886), Ebba (1888) och Karl Oskar Fredrik (1891/92). Erik omkom ung i en olycka.",
      "På bröllopsbilden från Simnatorp den 26 juni 1896 sitter Svahn-barnen i gräset framför brudparet: Ester i ljus klänning, Ebba och Erik bredvid, och längst till höger en liten pojke i hatt som är märkt ”Oscar Swahn”. Det kan inte vara racerföraren Oscar, som föddes 1914 – det är nästan säkert Karl Oskar, som då var fyra eller fem år.",
      "Fadern Gustaf Svahn hamnade i Devils Lake i North Dakota, en småstad på den amerikanska prärien dit många skandinaver sökte sig. 1902 reste Ester, sjutton år, och Ebba, fjorton, över Atlanten till honom. De stannade i fyra år.",
      "Ebba gifte sig 1914 med John J. Townsend. Hon kan ha fått en dotter som döptes till Stina efter mormodern, men det är osäkert. Ebba levde till 1975.",
      "Karl Oskar drog längre bort. Han levde i många år i Argentina och Paraguay och blev känd som ”Don Carlos från Samaklay”, efter sin estancia – en stor gård med boskap – i Paraguay. Systern Ester reste också till Sydamerika 1910, gifte sig med affärsmannen Albert Karlsson och fick sonen Oscar i Argentina 1914 – den blivande racerföraren. Oscars andranamn Alberto är ett minne från de åren.",
      "Karl gifte sig 1941 med Elsa Dorothea (1900–1993) och dog 1961.",
      "Stina gifte om sig 1916 och kallades Stina Svahn-Lidell. När hon dog i sitt hem i Stockholm den 26 november 1950 undertecknades dödsannonsen av ”Esther och Ebba, Karl och Elsa, Oscar och Gerd-Gunnel, Pia och Lars”. Syskonen som spridits över tre kontinenter samlades alltså kring sin mor till slut.",
      "Mycket är okänt. Var bodde Ebba och John Townsend? Vad hände med Gustaf Svahn i Amerika? Hur såg livet ut på Estancia Samaklay? Tipsa gärna!"
    ],
    bilder: [["brollop-karl-bjorck-anna-jonsson-1896.jpg","Svahn-barnen sitter i gräset på bröllopsbilden 1896: Ester, Ebba, Erik och lille Karl Oskar (märkt ”Oscar Swahn”)."],["oscar-swahn-portratt.jpg","Esters son Oscar Swahn, född i Argentina 1914."]],
    personer: ["stina","gsvahn","ester","erikg","ebba","doncarlos","oscar","annamj"],
    lankar: [["Devils Lake, North Dakota","https://sv.wikipedia.org/w/index.php?search=Devils+Lake+North+Dakota&go=G%C3%A5"]],
    historia: [["Svensk emigration till Nordamerika","Emigrationen från Sverige till Nordamerika"],["Svenskar i Argentina","Svensk invandring till Argentina"],["Estancia","Estancia"],["Paraguay","Paraguay"]]
  },
  {
    id: "fadernet", titel: "Fädernet – Henriks släktbok", ar: "1914–1971", g: "ber", img: "henrik-berglind.jpg",
    ingress: "Hur en 17-åring i Skultuna fick tag på släktens papper från 1600-talet – och skrev klart boken 57 år senare.",
    text: [
      "Sommaren 1914 var Henrik Berglind sjutton år. Den juli fick han ett rikhaltigt material med födelse- och dödsuppgifter ända från 1600-talet från Landsarkivet i Uppsala. Papperen hade kommit dit från Stiftsbiblioteket i Västerås. Han skrev ner de äldsta leden – bergsmännen i Västerbyhytta och Tunkarlsbo – och lade undan arbetet.",
      "Över femtio år senare hörde släktingarna i Amerika av sig. Naomi Dahlin i Chicago och Elisabeth Challberg i Minneapolis, barnbarn till Per Johans syskon som utvandrat, ville veta var de kom ifrån. Henrik, då pensionerad rektor, samlade in nya uppgifter under 1970 – från USA och från släkten Boberg i Stockholm och Västerås.",
      "I maj 1971 renskrev han allt och kallade förteckningen ”Fädernet”. Förordet är daterat Skeppargatan 57 i Stockholm, juni 1971. Han numrerade släktleden med romerska siffror från I (Lars Anders Berg) till XVI (Carl Erik Boberg). Efter honom har flera personer fyllt i datum och rättelser för hand i marginalen.",
      "Förteckningen innehåller sex generationer bönder och bergsmän i Västmanland, Per Johans familj i Skultuna, de två amerikanska grenarna i Minneapolis och Chicago med barn och barnbarn, och släkten Boberg. Carl Erik Boberg (1871–1960) var soldat för Boberga i Dingtuna och sedan byggmästare. Hur Bobergarna hänger ihop med Berglindarna vet vi inte – sidan med generation XIV saknas.",
      "I november 2026 skannade Martin Björck förteckningen, skrev av den och rättade den mot originalsidorna. Det är grunden för hela mors sida på den här sajten. Vill du se avskriften eller originalet? Hör av dig."
    ],
    bilder: [["henrik-berglind.jpg","Henrik Berglind (1897–1977), som skrev Fädernet."],["per-johan-berglind-runa-1949.jpg","Tidningsrunan över Per Johan Berglind, som ingår i förteckningen."],["tant-rosa-och-eva.jpg","”Tant Rosa och Eva” – ett av fotografierna i Fädernet."]],
    personer: ["henrik","perjohan","larsanders","andersg","hannah","naomi","elisabeth"],
    lankar: [["Riksarkivet – Landsarkivet i Uppsala","https://riksarkivet.se/uppsala"]],
    historia: [["Släktforskning","Släktforskning"],["Landsarkivet i Uppsala","Landsarkivet i Uppsala"],["Bergsman","Bergsman"],["Indelta soldater","Indelningsverket"]]
  },
  {
    id: "amerika", titel: "Berglindarna i Amerika", ar: "1900-talet", g: "us",
    ingress: "Två syskon lämnade Oxelösund för Minneapolis och Chicago – och deras ättlingar bad om släktförteckningen.",
    text: [
      "Anders Gustaf Berglind (1862–1937) och hans syster Hannah Katarina (1875–1960) utvandrade från Oxelösund i början av 1900-talet. Anders Gustaf slog sig ner i Minneapolis, Hannah i Chicago.",
      "Anders Gustafs son Gustaf Henry blev baptistpastor. Hans döttrar gifte in sig i familjerna Challberg och Kopperud. Hannahs döttrar gifte sig Berthel och Dahlin.",
      "Det var Naomi Dahlin i Chicago och Elisabeth Challberg i Minneapolis som 1970 bad Henrik Berglind sammanställa släkten. Fädernet innehåller många fler namn på amerikanska ättlingar – de finns i originalet."
    ],
    personer: ["andersg","hannah","gustafh","elisabeth","elfrida","walborg","naomi","corinne"],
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
  uppsala:   { n: "Uppsala – SLU", lat: 59.817, lng: 17.66, t: "Lennart Björck byggde upp livsmedelsforskningen här", wp: "Sveriges lantbruksuniversitet", q: "SLU Ultuna Uppsala" },
  lillarp:   { n: "Lillarp, Halmstad", lat: 56.688361, lng: 12.737528, t: "Familjens sommarstuga sedan 1964, byggd 1948", wp: "Halmstad", q: "56.688361,12.737528" },
  linkoping: { n: "Linköpings universitet", lat: 58.398, lng: 15.576, t: "Där Åke Björck var professor", wp: "Linköpings universitet" },
  skultuna:  { n: "Skultuna bruk", lat: 59.716, lng: 16.425, t: "Per Johan Berglind arbetade här i över 40 år", wp: "Skultuna Messingsbruk", q: "Skultuna bruk" },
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
  [1780, "Hans Johan Berg flyttar från Bergslagen till Dingtuna", "hansjohan"],
  [1809, "Sverige förlorar Finland", null, "Finska kriget"],
  [1832, "Tvillingarna Jonas Petter och Daniel August föds i Simnatorp", "jonasp"],
  [1842, "Folkskolestadgan – allmän skolplikt införs", null, "Folkskolestadgan"],
  [1859, "Per Johan Berglind föds i Skultuna", "perjohan"],
  [1867, "Nödåren börjar – massemigrationen till Amerika tar fart", null, "Nödåren 1867–1869"],
  [1874, "Anna Maria Jonsson föds i Simnatorp", "annamj"],
  [1877, "Frida föds i Hjellö, Södra Fågelås", "frida"],
  [1896, "Anna Maria Jonsson gifter sig med köpmannen Karl Björck", "karlb"],
  [1896, "26 juni: Karl Björck och Anna Maria Jonsson gifter sig", "annamj"],
  [1897, "Henrik Berglind föds", "henrik"],
  [1900, "Frida gifter sig med Karl Ludvig Andersson i Getinge", "frida"],
  [1904, "Hugo Björck föds i Lönneberga", "hugo"],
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
  ["Kerstin Margaretas födelseår", "Bara 30/12 står i Fädernet."],
  ["Per Johan Berglinds födelsedag", "5/12 1859 i Fädernet, 15 december i tidningsrunan."],
  ["Per Persson Berglinds far", "Troligen Per Hansson Berg – står inte uttryckligen."],
  ["Namnbytet till Berglind", "1837 eller 1857 – troligen 1857."],
  ["Jonas Petters barns mor", "Lena Katarina Carlsdotter, enligt barnens födelseår (1858–1874)."],
  ["Gotte Björcks födelse", "Född 31 maj 1893 – tre år före föräldrarnas bröllop 26 juni 1896. Född före äktenskapet, eller fel i någon källa?"],
  ["Oscar Swahns dödsår", "Okänt. Sök i Sveriges dödbok."],
  ["”Tant Rosa och Eva”", "Vilka är de på fotot?"],
  ["Släkten Boberg", "Finns i Fädernet men kopplingen till Berglind saknas (generation XIV)."]
];

const HISTORISKA_LANKAR = [
  ["Riksarkivet – sök i arkiven", "https://sok.riksarkivet.se/"],
  ["Svenska dagstidningar (KB)", "https://tidningar.kb.se/"],
  ["ArkivDigital – kyrkböcker", "https://www.arkivdigital.se/"],
  ["Svenska gravar", "https://www.svenskagravar.se/"],
  ["Rötter – Sveriges släktforskarförbund", "https://www.rotter.se/"],
  ["Utvandrarnas hus", "https://www.utvandrarnashus.se/"]
];
