const questions = [
  // ================= E A S Y   ( 2 0   P I T A N J A ) =================
  {
    question: "U kojoj se europskoj državi nalaze poznate vjetrenjače i nepregledna polja tulipana?",
    difficulty: "easy",
    answers: [
      { text: "Belgija", correct: false },
      { text: "Nizozemska", correct: true },
      { text: "Danska", correct: false },
      { text: "Švicarska", correct: false }
    ]
  },
  {
    question: "Koji je glavni grad Španjolske?",
    difficulty: "easy",
    answers: [
      { text: "Barcelona", correct: false },
      { text: "Sevilla", correct: false },
      { text: "Valencia", correct: false },
      { text: "Madrid", correct: true }
    ]
  },
  {
    question: "Koja poznata rijeka protječe kroz London?",
    difficulty: "easy",
    answers: [
      { text: "Temza", correct: true },
      { text: "Seina", correct: false },
      { text: "Rajna", correct: false },
      { text: "Dunav", correct: false }
    ]
  },
  {
    question: "U kojem se američkom gradu nalazi poznati veliki crveni most 'Golden Gate'?",
    difficulty: "easy",
    answers: [
      { text: "Los Angeles", correct: false },
      { text: "San Francisco", correct: true },
      { text: "New York", correct: false },
      { text: "Las Vegas", correct: false }
    ]
  },
  {
    question: "Koji je glavni grad susjedne države Austrije?",
    difficulty: "easy",
    answers: [
      { text: "Salzburg", correct: false },
      { text: "Beč (Vienna)", correct: true },
      { text: "Graz", correct: false },
      { text: "Innsbruck", correct: false }
    ]
  },
  {
    question: "Koja je službena valuta i sredstvo plaćanja u Japanu?",
    difficulty: "easy",
    answers: [
      { text: "Yuan", correct: false },
      { text: "Jen (Yen)", correct: true },
      { text: "Won", correct: false },
      { text: "Baht", correct: false }
    ]
  },
  {
    question: "Koji je najmanji kontinent na svijetu po kvadratnoj površini?",
    difficulty: "easy",
    answers: [
      { text: "Europa", correct: false },
      { text: "Južna Amerika", correct: false },
      { text: "Antarktika", correct: false },
      { text: "Australija", correct: true }
    ]
  },
  {
    question: "U kojoj se američkoj saveznoj državi nalazi poznata filmska industrija Hollywood?",
    difficulty: "easy",
    answers: [
      { text: "Teksas", correct: false },
      { text: "Florida", correct: false },
      { text: "Kalifornija", correct: true },
      { text: "Nevada", correct: false }
    ]
  },
  {
    question: "Kojem kontinentu prvenstveno pripada država Egipat?",
    difficulty: "easy",
    answers: [
      { text: "Europa", correct: false },
      { text: "Azija", correct: false },
      { text: "Afrika", correct: true },
      { text: "Južna Amerika", correct: false }
    ]
  },
  {
    question: "Koja je boja horizontalno prva odozgora na zastavi Republike Hrvatske?",
    difficulty: "easy",
    answers: [
      { text: "Plava", correct: false },
      { text: "Bijela", correct: false },
      { text: "Crvena", correct: true },
      { text: "Zelena", correct: false }
    ]
  },
  {
    question: "Koji se ogromni ocean nalazi zapadno od obiju Američkih kontinenata, a istočno od Azije?",
    difficulty: "easy",
    answers: [
      { text: "Atlantski ocean", correct: false },
      { text: "Tihi ocean (Pacifik)", correct: true },
      { text: "Indijski ocean", correct: false },
      { text: "Sjeverno ledeno more", correct: false }
    ]
  },
  {
    question: "Kako se zove slavni ogromni spomenik koji prikazuje podignutu baklju i nalazi se uz obale New Yorka?",
    difficulty: "easy",
    answers: [
      { text: "Kip slobode", correct: true },
      { text: "Mali olovni vojnik", correct: false },
      { text: "Spomenik Washingtonu", correct: false },
      { text: "Mt. Rushmore", correct: false }
    ]
  },
  {
    question: "U kojoj se državi i regiji Srednje Europe smjestio grad Prag?",
    difficulty: "easy",
    answers: [
      { text: "Poljska", correct: false },
      { text: "Češka", correct: true },
      { text: "Slovačka", correct: false },
      { text: "Njemačka", correct: false }
    ]
  },
  {
    question: "U kojoj se azijskoj državi nalazi zid dugačak tisućama kilometara sagrađen kao obrambeni bedem?",
    difficulty: "easy",
    answers: [
      { text: "Japan", correct: false },
      { text: "Koreja", correct: false },
      { text: "Indija", correct: false },
      { text: "Kina", correct: true }
    ]
  },
  {
    question: "Kako se naziva poznati umjetnički muzej staklene piramide u Parizu unutar kojeg leži Da Vincijeva 'Mona Lisa'?",
    difficulty: "easy",
    answers: [
      { text: "Muzej Prado", correct: false },
      { text: "Tate Modern", correct: false },
      { text: "Louvre", correct: true },
      { text: "British Museum", correct: false }
    ]
  },
  {
    question: "'Velika Jabuka' (The Big Apple) je jedan od najslavnijih svjetskih nadimaka za koji američki grad?",
    difficulty: "easy",
    answers: [
      { text: "Boston", correct: false },
      { text: "Chicago", correct: false },
      { text: "New York", correct: true },
      { text: "Seattle", correct: false }
    ]
  },
  {
    question: "Koja velika zapadna država za simbol na svojoj prepoznatljivoj zastavi koristi javorov list?",
    difficulty: "easy",
    answers: [
      { text: "Sjedinjene Američke Države", correct: false },
      { text: "Novi Zeland", correct: false },
      { text: "Irska", correct: false },
      { text: "Kanada", correct: true }
    ]
  },
  {
    question: "U kojem se zapadnoeuropskom gradu smjestilo srce Europskog parlamenta i raznih institucija Europske unije?",
    difficulty: "easy",
    answers: [
      { text: "Strasbourg", correct: false },
      { text: "Bruxelles", correct: true },
      { text: "Amsterdam", correct: false },
      { text: "Ženeva", correct: false }
    ]
  },
  {
    question: "Koja je najmanja od 50 američkih saveznih država po prostornoj površini?",
    difficulty: "easy",
    answers: [
      { text: "Teksas", correct: false },
      { text: "Rhode Island", correct: true },
      { text: "Delaware", correct: false },
      { text: "Connecticut", correct: false }
    ]
  },
  {
    question: "Koji je glavni grad kopnenog nam susjeda Mađarske u kojem se ističe prekrasna zgrada Parlamenta?",
    difficulty: "easy",
    answers: [
      { text: "Debrecen", correct: false },
      { text: "Pečuh", correct: false },
      { text: "Budimpešta", correct: true },
      { text: "Szeged", correct: false }
    ]
  },

  // ================= M E D I U M   ( 2 0   P I T A N J A ) =================
  {
    question: "Koji impresivni južnoamerički planinski lanac važi za okosnicu kontinenta u njegovom zapadnom dijelu?",
    difficulty: "medium",
    answers: [
      { text: "Himalaja", correct: false },
      { text: "Alpe", correct: false },
      { text: "Ande", correct: true },
      { text: "Kordiljeri", correct: false }
    ]
  },
  {
    question: "Koja je država po svojoj kopnenoj veličini odmah na drugom mjestu u Južnoj Americi, odmah iza Brazila?",
    difficulty: "medium",
    answers: [
      { text: "Peru", correct: false },
      { text: "Čile", correct: false },
      { text: "Kolumbija", correct: false },
      { text: "Argentina", correct: true }
    ]
  },
  {
    question: "Koji atraktivni otočni arhipelag vulkanskog postanka, smješten srednjim Pacifikom, danas čini 50. američku saveznu državu?",
    difficulty: "medium",
    answers: [
      { text: "Bahami", correct: false },
      { text: "Maldivi", correct: false },
      { text: "Uskršnji otoci", correct: false },
      { text: "Havaji", correct: true }
    ]
  },
  {
    question: "Crveni trg te oblije lepezaste kupole crkve Svetog Vasilija Blaženog neizostavni su vizualni simbol kojeg slavenskog grada?",
    difficulty: "medium",
    answers: [
      { text: "Sankt Peterburg", correct: false },
      { text: "Kijev", correct: false },
      { text: "Minsk", correct: false },
      { text: "Moskva", correct: true }
    ]
  },
  {
    question: "Koji to proslavljeni planinski sustav na Azijskom kontinentu visinski odvaja indijski potkontinent od surovije visoravni Tibeta?",
    difficulty: "medium",
    answers: [
      { text: "Kavkaz", correct: false },
      { text: "Karakorum", correct: false },
      { text: "Ural", correct: false },
      { text: "Himalaja", correct: true }
    ]
  },
  {
    question: "Najduža sjevernoamerička rijeka svrstava se obično u ogromni hidrosustav zajedno s pritokom Missouri. Kako se zove?",
    difficulty: "medium",
    answers: [
      { text: "Rio Grande", correct: false },
      { text: "Colorado", correct: false },
      { text: "Mississippi", correct: true },
      { text: "Yukon", correct: false }
    ]
  },
  {
    question: "Unutar kojeg se morskog bazena nalaze poznati popularni turistički 'Balearski otoci', uključujući Mallorcu i Ibizu?",
    difficulty: "medium",
    answers: [
      { text: "Jadransko more", correct: false },
      { text: "Sredozemno more (Mediteran)", correct: true },
      { text: "Crveno more", correct: false },
      { text: "Egejsko more", correct: false }
    ]
  },
  {
    question: "Morski kanal preko kojeg spaja i plovi promet razdvajajući Ujedinjeno Kraljevstvo od zapadne obale europskog kopna, zove se:",
    difficulty: "medium",
    answers: [
      { text: "Bospor", correct: false },
      { text: "Keltsko more", correct: false },
      { text: "La Manche (Engleski kanal)", correct: true },
      { text: "Gibraltarski tjesnac", correct: false }
    ]
  },
  {
    question: "Koji sjevernoeuropski poluotok fizički pokrivaju i geografski ispunjavaju države Norveška na zapadu i Švedska na istoku?",
    difficulty: "medium",
    answers: [
      { text: "Iberski poluotok", correct: false },
      { text: "Balkanski poluotok", correct: false },
      { text: "Talijanski poluotok", correct: false },
      { text: "Skandinavski poluotok", correct: true }
    ]
  },
  {
    question: "Kako se zove glavni grad suverene Republike Irske (koja zauzima veći obujam istoimenog otoka)?",
    difficulty: "medium",
    answers: [
      { text: "Belfast", correct: false },
      { text: "Cork", correct: false },
      { text: "Dublin", correct: true },
      { text: "Galway", correct: false }
    ]
  },
  {
    question: "Koji proslavljeni američki velegrad uz pacifičku obalu Kalifornije nosi i doslovni španjolski prijevod 'Grad anđela'?",
    difficulty: "medium",
    answers: [
      { text: "San Diego", correct: false },
      { text: "Los Angeles", correct: true },
      { text: "San Jose", correct: false },
      { text: "Sacramento", correct: false }
    ]
  },
  {
    question: "Iz kojeg je to moćnog, ali kobnog lučkoga engleskog grada davne 1912. godine zlosretni brod Titanic započeo svoju prvu i zadnju plovidbu?",
    difficulty: "medium",
    answers: [
      { text: "Liverpool", correct: false },
      { text: "Bristol", correct: false },
      { text: "Southampton", correct: true },
      { text: "Plymouth", correct: false }
    ]
  },
  {
    question: "Spektakularni slapovi i čudo divljine Sjeverne Amerike, smješteni između savezne države New York (SAD) i ontarijske regije, zovu se:",
    difficulty: "medium",
    answers: [
      { text: "Viktorijini slapovi", correct: false },
      { text: "Niagarini slapovi", correct: true },
      { text: "Iguazu slapovi", correct: false },
      { text: "Angelovi slapovi", correct: false }
    ]
  },
  {
    question: "Autonomna regija s planinom Mount Everest na južnoj granici je tradicionalno azijska i budistička, a formalno pripada pod teritorijalni suverenitet države Kine. O kojoj se povijesnoj regiji visokih pustinja i planina priča?",
    difficulty: "medium",
    answers: [
      { text: "Xinjiang", correct: false },
      { text: "Korejski poluotok", correct: false },
      { text: "Makao", correct: false },
      { text: "Tibet", correct: true }
    ]
  },
  {
    question: "Veliki koraljni greben, najveći takav prirodni biotop ujedno vidljiv i s visina iz stratosfere, smješten je morskom obalom koje južne države?",
    difficulty: "medium",
    answers: [
      { text: "Južnoafrička Republika", correct: false },
      { text: "Indonezija", correct: false },
      { text: "Australija", correct: true },
      { text: "Novi Zeland", correct: false }
    ]
  },
  {
    question: "Koja ikonična planina, ujedno stratovulkanskog karaktera sa savršeno stožastim vrhuncem pod snijegom, predstavlja trajni nacionalni simbol i ponos Japana?",
    difficulty: "medium",
    answers: [
      { text: "Planina Kilimanjaro", correct: false },
      { text: "Planina Elbrus", correct: false },
      { text: "Planina Fuji", correct: true },
      { text: "Planina Osorno", correct: false }
    ]
  },
  {
    question: "Ime raskošnog pustinjskog grada u američkoj državi Nevadi izgrađenog od kazina u doslovnom prijevodu na španjolski zapravo znači obično, zeleno prostranstvo (odnosno 'livade'):",
    difficulty: "medium",
    answers: [
      { text: "Los Alamos", correct: false },
      { text: "Las Vegas", correct: true },
      { text: "El Paso", correct: false },
      { text: "Fresno", correct: false }
    ]
  },
  {
    question: "Otočje vulkanskog podrijetla usred vodenog prostranstva Pacifika, danas pripojeno Ekvadoru i najpoznatije po bogatim zapisima Charlesa Darwina pri njegovoj ekspediciji, naziva se:",
    difficulty: "medium",
    answers: [
      { text: "Galapagos", correct: true },
      { text: "Falklandski otoci", correct: false },
      { text: "Bermudi", correct: false },
      { text: "Pitcairn", correct: false }
    ]
  },
  {
    question: "Koji od spomenutih poluotoka geografski i politički obuhvaća goleme pustinje bliskoistočnih država ponjaprije Saudijske Arabije, no te rjeđe naseljene, a bogate nacije Omana i Jemena?",
    difficulty: "medium",
    answers: [
      { text: "Mala Azija", correct: false },
      { text: "Poluotok Indokina", correct: false },
      { text: "Arapski poluotok", correct: true },
      { text: "Sinaj", correct: false }
    ]
  },
  {
    question: "Gradsko divovsko srce i središe, poznato još kao 'Zabranjeni grad' smjestilo se u kojem azijskom gradu glavnom sjedištu države kojoj on i pripada?",
    difficulty: "medium",
    answers: [
      { text: "Tokio", correct: false },
      { text: "Šangaj", correct: false },
      { text: "Peking (Beijing)", correct: true },
      { text: "Seul", correct: false }
    ]
  },

  // ================= H A R D   ( 2 0   P I T A N J A ) =================
  {
    question: "Povijesno ga nazivaju 'Majčinskim gradom' južne hemisfere u Africi, prvobitno formiranim iz nizozemskih mornarskih potreba pri oplovljavanju Rt-a Dobre nade. O kojem je gradu riječ?",
    difficulty: "hard",
    answers: [
      { text: "Johannesburg", correct: false },
      { text: "Cape Town (Kaapstad)", correct: true },
      { text: "Durban", correct: false },
      { text: "Pretoria", correct: false }
    ]
  },
  {
    question: "Velika i izuzetno duga azijska gorska rijeka protječe primarno kinom uz gigantske brane poput 'Tri sutjeske'. Tradicionalno 'Duga rijeka', kako glasi njeno ime transkribirano na naš jezik?",
    difficulty: "hard",
    answers: [
      { text: "Žuta rijeka (Huang He)", correct: false },
      { text: "Brahmaputra", correct: false },
      { text: "Mekong", correct: false },
      { text: "Jangce (Yangtze)", correct: true }
    ]
  },
  {
    question: "Zbijena minijaturna planinska Kneževina izgrađena visoko na izoliranim vrhuncima Pireneja granično spaja francuski administrativni i španjolski utjecaj. Njezino autohtono ime glasi:",
    difficulty: "hard",
    answers: [
      { text: "Gibraltar", correct: false },
      { text: "Lihtenštajn", correct: false },
      { text: "San Marino", correct: false },
      { text: "Andora", correct: true }
    ]
  },
  {
    question: "Ime kojeg današnjeg suvremenog bliskoistočnog megagrada (ujedno se i drži bivšom staroiranskom, odnosno srednjovjekovnom perzijskom prijestolnicom), znači navodno 'Tplo mjesto'?",
    difficulty: "hard",
    answers: [
      { text: "Bagdad", correct: false },
      { text: "Damask", correct: false },
      { text: "Kabul", correct: false },
      { text: "Teheran", correct: true }
    ]
  },
  {
    question: "Otočni biseri Indijskog oceana sastoje se od nevjerojatnog broja 1200 mikro i makro otočića i atola organiziranih u dvoznamenkasti broj okruga. Koja je ovo azijska primorska najniža republika?",
    difficulty: "hard",
    answers: [
      { text: "Šri Lanka", correct: false },
      { text: "Sveti Toma i Princip", correct: false },
      { text: "Sejšeli", correct: false },
      { text: "Maldivi", correct: true }
    ]
  },
  {
    question: "Čuveni evolutivno izoliran i kopneni odvojeni otok uz afričku jugoistočnu obalu stanište i je zavičaj otprilike devedeset posto ukupnih preostalih vrsta neobičnih polu-primata: lemura. Koji stih i otok tražimo?",
    difficulty: "hard",
    answers: [
      { text: "Madagaskar", correct: true },
      { text: "Mauricijus", correct: false },
      { text: "Zanzibar", correct: false },
      { text: "Socotra", correct: false }
    ]
  },
  {
    question: "Na nevjerojatnoj andskoj visini stijena uzdiže se mrzli vrh naziva Aconcagua (6960 metara), obično nazivan i globalnim najvišim vrhom ako izuzmemo cijeli Azijski kontinent. Na teritoriju koje nacije on formalno stoluje?",
    difficulty: "hard",
    answers: [
      { text: "Peru", correct: false },
      { text: "Bolivija", correct: false },
      { text: "Čile", correct: false },
      { text: "Argentina", correct: true }
    ]
  },
  {
    question: "Pust i smrznuti ogroman bijelo-plavi otok Grenland tehnički se prislanja arktičkoj tepsiji Sjeverne Amerike. Unatoč toj udaljenosti, ova ogromna masa de-facto funkcionira kao formalno neovisan pridružen sastav kojeg europskog monarhija/kraljevstva?",
    difficulty: "hard",
    answers: [
      { text: "Švedska", correct: false },
      { text: "Norveška", correct: false },
      { text: "Ujedinjeno Kraljevstvo", correct: false },
      { text: "Danska", correct: true }
    ]
  },
  {
    question: "Najveći udio površinske jezerske mase na tlu u potpunoj je diobi tri različite afričke zemlje: Ugande u obodima te goleme granice Kenije i Tanzanije. Kako se zove taj golem slatkovodni izvorni bazen plavog Nila?",
    difficulty: "hard",
    answers: [
      { text: "Tanganjika", correct: false },
      { text: "Viktorijino jezero", correct: true },
      { text: "Jezero Malawi (Nyasa)", correct: false },
      { text: "Jezero Čad", correct: false }
    ]
  },
  {
    question: "Fascinantno drevno nalazište srednjoameričkih pre-kolumbovskih civilizacija – antički kameni grad Maja izuzetno očuvane opservacijsko-kalendarske namjene po imenu 'Chichen Itza' - pozicioniran tlocrtu na meksičkom poluotoku zvanom:",
    difficulty: "hard",
    answers: [
      { text: "California", correct: false },
      { text: "Sinaloa", correct: false },
      { text: "Yucatan", correct: true },
      { text: "Chiapas", correct: false }
    ]
  },
  {
    question: "Nostalgčni ambijent praških uličica dijeli plava europska krvotokna i pitoreskna rijeka preko čijih masivnih blokova pruža se stotine godina uklesana šetnica gotičkog Karlovog mosta. Kako Česi zovu ovu rijeku?",
    difficulty: "hard",
    answers: [
      { text: "Dunav", correct: false },
      { text: "Krka", correct: false },
      { text: "Vltava", correct: true },
      { text: "Sava", correct: false }
    ]
  },
  {
    question: "Dnevnik iz 1492. dokazuje povijesno pomorsko iskrcavanje Europljana. Iako nije stupio na američko tlo u tom trenutku, Kristofor Kolumbo je usidrio svoju Santa Mariju na maleni atolski koraljni grebeni otočia San Salvador koji danas prvenstveno čini arhitekturu arhipelaške otočne države poznatije pod terminom:",
    difficulty: "hard",
    answers: [
      { text: "Jamajka", correct: false },
      { text: "Bermudi", correct: false },
      { text: "Bahami", correct: true },
      { text: "Devičanski otoci", correct: false }
    ]
  },
  {
    question: "Smatran globalnim pionirom na polju proglašavanja zaštite majke prirode, moćni super-vulkanski 'Nacionalni park Yellowstone' u svom primarnom administrativnom bazenu, rasprostire svoj šumski tlocrt na čak tri savezne američke države u 'Stjenjaku'. To su:",
    difficulty: "hard",
    answers: [
      { text: "Wyoming, Montana, Idaho", correct: true },
      { text: "Kolorado, Nevada, Utah", correct: false },
      { text: "Kalifornija, Oregon i Washington", correct: false },
      { text: "Aljaska, Kanada prelaz i Montana", correct: false }
    ]
  },
  {
    question: "Ujedinjeno britansko jedinstvo komplicirano projicira trostruki svečev crveni križ kao državni heraldički 'Union Jack'. Od sv. Jurja za obalnu Englesku i sjevernog ispresječenog sv. Patrika - ime kojeg kršćanskog mučenika daje plaveti u bijelom 'x' za autonomnu Škotsku?",
    difficulty: "hard",
    answers: [
      { text: "Sveti Petar", correct: false },
      { text: "Sveti Duje", correct: false },
      { text: "Sveti Pavao", correct: false },
      { text: "Sveti Andrija", correct: true }
    ]
  },
  {
    question: "Ekstremna meteorološka surova pustoš na globalnom dnu globusa formalizirana u Antarktik, pod strogom ratifikacijom iz ugovora sklopljenog usred Hladnog Rata pedesetih te ujedinjenim konzultativnim mehanizmima suverenitetno priznaje apsolutni integritet čijoj upravi?",
    difficulty: "hard",
    answers: [
      { text: "Ujedinjenom Kraljevstvu i Norveškoj isključivo", correct: false },
      { text: "Odboru Sedam (The Seven claimants) gdje svatko posjeduje vizu na trećinu", correct: false },
      { text: "Američkom arktičkom stožeru", correct: false },
      { text: "Pravno ga ekskluzivno ne posjeduje ni jedna specifična neovisna država (neutralno)", correct: true }
    ]
  },
  {
    question: "Golemi obim impresivnih stotina vodenih padalina, bučnih pod tropskim sparinama na raskrižju i pograničnom tlocrtu južnoameričkog srca odvajanja i spajanja između Argentine i prvenstveno blizu brazilskog koridora nose prepoznatljiv identitet i geografski naziv:",
    difficulty: "hard",
    answers: [
      { text: "Slapovi Niagare", correct: false },
      { text: "Angelov vodopad", correct: false },
      { text: "Ojos del Volcan", correct: false },
      { text: "Slapovi Iguazu (Iguacu)", correct: true }
    ]
  },
  {
    question: "Suverena obaveza koja unutar staroeuropskog ruskog mozaika opstari kao snažan utvrđen garnizoni grad ali prilično odvojen kopnenom trakom (stisnut poljskom obrubnicom na ljevici uz litvanske graničare na istoku). To izdvojeno izolirano sjedište vojno – pomorske snage 'Kalinjingrad' morski izlazi na granulat valova:",
    difficulty: "hard",
    answers: [
      { text: "Crnog mora", correct: false },
      { text: "Baltičkog mora", correct: true },
      { text: "Barentsova mora", correct: false },
      { text: "Kaspijskog jezera", correct: false }
    ]
  },
  {
    question: "Veliki prsten geoloških i plavnih bazenastih rupa, zajednički objedinjen u sjeverni mega-rezervoar Sjevernoameričkog kontinenta obuhvaća famozno sustav 'Pet velikih jezera' sa izuzetnim globalnim utjecajem pitke tekućine. Isključi krivo ime bazena za koje tu jednostavno nema mjesta u grupi:",
    difficulty: "hard",
    answers: [
      { text: "Jezero Superior", correct: false },
      { text: "Jezero Huron", correct: false },
      { text: "Jezero Tahoe", correct: true },
      { text: "Jezero Ontario", correct: false }
    ]
  },
  {
    question: "Koji impresivni južnoazijski poluotok zagušen rastom urbanizma te smješten južno iznad kopna usred prekomorskog puta glasi za grad-otok lavlje grive (Merlion), dom jedne od najskupljih i uređenijih urbanih obala cijele azijatske regije?",
    difficulty: "hard",
    answers: [
      { text: "Hong Kong", correct: false },
      { text: "Macau", correct: false },
      { text: "Okinawa", correct: false },
      { text: "Singapur", correct: true }
    ]
  },
  {
    question: "Ekstremna plošna dubina sa velikim salinitetom uz američku pustopoljinu poznata kao 'The Great Salt Lake', u kojoj leži povijesno sjedište i temelj zapadne mormonske doktrine nalazi se izgrađeno primarno unutar prostranih suhih reljefa utjelovljenih u saveznu državu:",
    difficulty: "hard",
    answers: [
      { text: "Teksas (Austin)", correct: false },
      { text: "Sjeverna Karolina", correct: false },
      { text: "Oregon", correct: false },
      { text: "Utah (Salt Lake City)", correct: true }
    ]
  }
];
