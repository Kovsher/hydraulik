import { L, type Tx } from "./i18n";

/**
 * All visible copy, four languages each: L(pl, ru, uk, en).
 * Facts come only from the client's old site + Instagram captions (10+ years, Warsaw,
 * consultation, buying + delivering materials, warranty on the work, urgent call-outs).
 * No prices, no hours, no review counts: the client has not given them.
 */

export const ui = {
  nav: {
    services: L("Usługi", "Услуги", "Послуги", "Services"),
    works: L("Realizacje", "Работы", "Роботи", "Work"),
    about: L("O mnie", "Обо мне", "Про мене", "About"),
    contact: L("Kontakt", "Контакты", "Контакти", "Contact"),
    home: L("Start", "Главная", "Головна", "Home"),
  },
  call: L("Zadzwoń", "Позвонить", "Зателефонувати", "Call"),
  order: L("Wezwij hydraulika", "Вызвать сантехника", "Викликати сантехніка", "Book a plumber"),
  orderShort: L("Zamów", "Вызвать", "Викликати", "Book"),
  write: L("Napisz", "Написать", "Написати", "Message"),
  urgent: L("Pilny wyjazd po Warszawie", "Срочный выезд по Варшаве", "Терміновий виїзд по Варшаві", "Urgent call-outs across Warsaw"),
  skip: L("Przejdź do treści", "Перейти к содержанию", "Перейти до змісту", "Skip to content"),
  close: L("Zamknij", "Закрыть", "Закрити", "Close"),
  menu: L("Menu", "Меню", "Меню", "Menu"),
  all: L("Wszystkie", "Все", "Усі", "All"),
  allWorks: L("Wszystkie realizacje", "Все работы", "Усі роботи", "All work"),
  allServices: L("Wszystkie usługi", "Все услуги", "Усі послуги", "All services"),
  seeWorks: L("Zobacz realizacje", "Смотреть работы", "Дивитися роботи", "See the work"),
  view: L("Zobacz", "Смотреть", "Дивитися", "View"),
  play: L("Odtwórz", "Смотреть", "Дивитися", "Play"),
  onInstagram: L("Zobacz na Instagramie", "Смотреть в Instagram", "Дивитися в Instagram", "View on Instagram"),
  reel: L("Wideo", "Видео", "Відео", "Video"),
  photos: L("Zdjęcia", "Фото", "Фото", "Photos"),
  prev: L("Poprzednie", "Предыдущее", "Попереднє", "Previous"),
  next: L("Następne", "Следующее", "Наступне", "Next"),
  lang: L("Język", "Язык", "Мова", "Language"),
  madeBy: L("Strona stworzona przez agencję Superio", "Сайт создан агентством Superio", "Сайт створено агенцією Superio", "Website by Superio agency"),
  rights: L("Hydraulik Warszawa — Siarhei. Wszystkie prawa zastrzeżone.", "Сантехник Варшава — Сергей. Все права защищены.", "Сантехнік Варшава — Сергій. Усі права захищені.", "Plumber Warsaw — Siarhei. All rights reserved."),
  notFound: L("Nie ma takiej strony", "Такой страницы нет", "Такої сторінки немає", "Page not found"),
  notFoundSub: L("Być może link jest stary. Wróć na stronę główną albo po prostu zadzwoń.", "Возможно, ссылка устарела. Вернитесь на главную или просто позвоните.", "Можливо, посилання застаріло. Поверніться на головну або просто зателефонуйте.", "The link may be outdated. Go back home or just give me a call."),
  backHome: L("Na stronę główną", "На главную", "На головну", "Back home"),
};

export const name = L("Siarhei", "Сергей", "Сергій", "Siarhei");
export const role = L("Hydraulik w Warszawie", "Сантехник в Варшаве", "Сантехнік у Варшаві", "Plumber in Warsaw");

export const meta = {
  title: L("Hydraulik Warszawa — Siarhei, 10+ lat doświadczenia", "Сантехник в Варшаве — Сергей, опыт 10+ лет", "Сантехнік у Варшаві — Сергій, досвід 10+ років", "Plumber in Warsaw — Siarhei, 10+ years of experience"),
  description: L(
    "Usługi hydrauliczne w Warszawie: baterie, WC i stelaże, kabiny prysznicowe, rury i kanalizacja, zatory, filtry, grzejniki, łazienki pod klucz. Konsultacja, zakup materiałów, gwarancja, pilny wyjazd.",
    "Услуги сантехника в Варшаве: смесители, унитазы и инсталляции, душевые, трубы и канализация, засоры, фильтры, радиаторы, санузлы под ключ. Консультация, закупка материала, гарантия, срочный выезд.",
    "Послуги сантехніка у Варшаві: змішувачі, унітази та інсталяції, душові, труби й каналізація, засмічення, фільтри, радіатори, санвузли під ключ. Консультація, закупівля матеріалу, гарантія, терміновий виїзд.",
    "Plumbing services in Warsaw: faucets, toilets and frames, showers, pipes and drains, blockages, filters, radiators, turnkey bathrooms. Advice, materials bought for you, warranty, urgent call-outs.",
  ),
};

export const home = {
  heroTitle: [L("Hydraulik", "Сантехник", "Сантехнік", "Plumber"), L("w Warszawie", "в Варшаве", "у Варшаві", "in Warsaw")],
  heroLead: L(
    "Od wymiany baterii czy zatoru po łazienkę pod klucz. Konsultacja, zakup materiałów i gwarancja na wykonane prace.",
    "От замены смесителя или засора до ремонта санузла под ключ. Консультация, закупка материала и гарантия на выполненные работы.",
    "Від заміни змішувача чи засмічення до ремонту санвузла під ключ. Консультація, закупівля матеріалу та гарантія на виконані роботи.",
    "From a new faucet or a blocked drain to a turnkey bathroom. Advice, materials bought for you and a warranty on the work.",
  ),
  onSite: L("Na obiekcie · Warszawa", "На объекте · Варшава", "На об'єкті · Варшава", "On site · Warsaw"),
  heroScenes: [
    L("Cięcie rur na budowie", "Резка труб на объекте", "Різання труб на об'єкті", "Cutting pipes on site"),
    L("Montaż instalacji", "Монтаж трубопровода", "Монтаж трубопроводу", "Fitting the pipework"),
    L("Podłączenie pod zlewem", "Подключение под мойкой", "Підключення під мийкою", "Hooking up under the sink"),
    L("Przycinanie rury na wymiar", "Распил трубы по размеру", "Розпил труби в розмір", "Cutting pipe to size"),
    L("Naprawa armatury", "Ремонт арматуры", "Ремонт арматури", "Fixing the fittings"),
  ],
  heroReel: L("Świeża realizacja", "Свежая работа", "Свіжа робота", "Latest job"),
  manifestEyebrow: L("Cześć, jestem Siarhei", "Привет, я Сергей", "Привіт, я Сергій", "Hi, I'm Siarhei"),
  manifest: L(
    "Jestem hydraulikiem z ponad dziesięcioletnim doświadczeniem. Pomogę rozwiązać każdy problem z hydrauliką — od cieknącej baterii po nową łazienkę — i odpowiadam za wynik osobiście.",
    "Я сантехник с опытом больше десяти лет. Помогу решить любую проблему с сантехникой — от подтекающего смесителя до нового санузла — и за результат отвечаю лично.",
    "Я сантехнік з досвідом понад десять років. Допоможу розв'язати будь-яку проблему із сантехнікою — від змішувача, що підтікає, до нового санвузла — і за результат відповідаю особисто.",
    "I'm a plumber with more than ten years of experience. I'll sort out any plumbing problem — from a dripping tap to a brand-new bathroom — and I answer for the result personally.",
  ),
  facts: [
    { value: 10, suffix: "+", label: L("lat doświadczenia", "лет опыта", "років досвіду", "years of experience") },
    { value: 150, suffix: "+", label: L("realizacji pokazanych na Instagramie", "работ показано в Instagram", "робіт показано в Instagram", "jobs shown on Instagram") },
    { value: 9, suffix: "", label: L("kierunków prac", "направлений работ", "напрямів робіт", "kinds of work") },
  ],
  factWarranty: L("Gwarancja na wykonane prace", "Гарантия на выполненные работы", "Гарантія на виконані роботи", "Warranty on the work"),
  factUrgent: L("Pilny wyjazd", "Срочный выезд", "Терміновий виїзд", "Urgent call-outs"),

  flowEyebrow: L("Jeden fachowiec — cała instalacja", "Один мастер — вся система", "Один майстер — уся система", "One plumber, the whole system"),
  flowTitle: L("Woda przechodzi przez cały dom.", "Вода проходит через весь дом.", "Вода проходить через увесь дім.", "Water runs through the whole home."),
  flowAccent: L("Ja też.", "Я тоже.", "Я теж.", "So do I."),

  servicesEyebrow: L("Usługi", "Услуги", "Послуги", "Services"),
  servicesTitle: L("Wszystko, co płynie,", "Всё, что течёт,", "Усе, що тече,", "Everything that flows,"),
  servicesAccent: L("pod kontrolą.", "под контролем.", "під контролем.", "under control."),

  worksEyebrow: L("Realizacje", "Работы", "Роботи", "Work"),
  worksTitle: L("Prawdziwe zlecenia,", "Настоящие заказы,", "Справжні замовлення,", "Real jobs,"),
  worksAccent: L("nie zdjęcia z katalogu.", "а не фото из каталога.", "а не фото з каталогу.", "not catalogue photos."),
  worksSub: L(
    "Wszystko poniżej zrobiłem sam w Warszawie. Najedź, żeby odtworzyć wideo.",
    "Всё ниже я сделал сам в Варшаве. Наведите, чтобы запустить видео.",
    "Усе нижче я зробив сам у Варшаві. Наведіть, щоб запустити відео.",
    "Everything below is my own work in Warsaw. Hover to play the video.",
  ),

  processEyebrow: L("Jak pracuję", "Как я работаю", "Як я працюю", "How I work"),
  processTitle: L("Od wiadomości do gwarancji", "От сообщения до гарантии", "Від повідомлення до гарантії", "From a message to a warranty"),

  brandsEyebrow: L("Pracuję ze sprzętem", "Работаю с оборудованием", "Працюю з обладнанням", "Equipment I work with"),

  aboutEyebrow: L("Kim jestem", "Кто я", "Хто я", "Who I am"),
  aboutTitle: L("Za każdą realizacją stoi jedna osoba.", "За каждой работой стоит один человек.", "За кожною роботою стоїть одна людина.", "One person behind every job."),
  aboutBody: L(
    "Nie jestem firmą z call center. Przyjeżdżam sam, z własnym profesjonalnym narzędziem, doradzam, kupuję i przywożę materiał, a potem odpowiadam za efekt. Na Instagramie pokazuję prace takie, jakie są — razem z tym, co znajduję za płytkami.",
    "Я не фирма с колл-центром. Приезжаю сам, со своим профессиональным инструментом, консультирую, закупаю и привожу материал, а потом отвечаю за результат. В Instagram показываю работы как есть — вместе с тем, что нахожу за плиткой.",
    "Я не фірма з кол-центром. Приїжджаю сам, зі своїм професійним інструментом, консультую, закуповую й привожу матеріал, а потім відповідаю за результат. В Instagram показую роботи як є — разом із тим, що знаходжу за плиткою.",
    "I'm not a company with a call centre. I come myself, with my own professional tools, give advice, buy and bring the materials, and then answer for the result. On Instagram I show the work as it is — including what I find behind the tiles.",
  ),
  helpers: L("Pomocnicy", "Помощнички", "Помічники", "My helpers"),
  helpersNote: L(
    "Koty zawsze bardzo interesują się moją pracą.",
    "Коты всегда очень интересуются моими делишками.",
    "Коти завжди дуже цікавляться моїми справами.",
    "Cats always take a keen interest in my work.",
  ),

  faqEyebrow: L("Pytania", "Вопросы", "Питання", "Questions"),
  faqTitle: L("Krótko i konkretnie", "Коротко и по делу", "Коротко й по суті", "Short and to the point"),
};

export const steps = [
  {
    title: L("Napisz albo zadzwoń", "Напишите или позвоните", "Напишіть або зателефонуйте", "Message or call"),
    body: L(
      "WhatsApp, Telegram albo telefon. Najszybciej — wyślij zdjęcie lub krótkie wideo problemu.",
      "WhatsApp, Telegram или телефон. Быстрее всего — пришлите фото или короткое видео проблемы.",
      "WhatsApp, Telegram або телефон. Найшвидше — надішліть фото чи коротке відео проблеми.",
      "WhatsApp, Telegram or a phone call. Fastest of all: send a photo or a short video of the problem.",
    ),
  },
  {
    title: L("Konsultacja", "Консультация", "Консультація", "Advice"),
    body: L(
      "Mówię, co trzeba zrobić i co lepiej wymienić niż naprawiać. Bez zbędnych prac.",
      "Подскажу, что нужно сделать и что лучше заменить, чем ремонтировать. Без лишних работ.",
      "Підкажу, що треба зробити і що краще замінити, ніж ремонтувати. Без зайвих робіт.",
      "I tell you what needs doing and what is better replaced than repaired. No unnecessary work.",
    ),
  },
  {
    title: L("Zakup i dostawa materiałów", "Закупка и доставка материала", "Закупівля та доставка матеріалу", "Materials bought and delivered"),
    body: L(
      "Kupuję i przywożę wszystko, co potrzebne — nie musisz jeździć po sklepach.",
      "Закуплю и привезу всё необходимое — не нужно ездить по магазинам.",
      "Закуплю й привезу все потрібне — не треба їздити магазинами.",
      "I buy and bring everything needed, so you don't have to tour the shops.",
    ),
  },
  {
    title: L("Praca na miejscu", "Работа на месте", "Робота на місці", "The job itself"),
    body: L(
      "Profesjonalne narzędzie, porządek i staranne podłączenia — także tam, gdzie nikt nie zagląda.",
      "Профессиональный инструмент, аккуратность и надёжные соединения — даже там, куда никто не заглядывает.",
      "Професійний інструмент, охайність і надійні з'єднання — навіть там, куди ніхто не зазирає.",
      "Professional tools, a tidy site and solid connections — even where nobody ever looks.",
    ),
  },
  {
    title: L("Gwarancja", "Гарантия", "Гарантія", "Warranty"),
    body: L(
      "Na wykonane prace daję gwarancję. Coś nie tak — dzwonisz bezpośrednio do mnie.",
      "На выполненные работы даю гарантию. Что-то не так — звоните напрямую мне.",
      "На виконані роботи даю гарантію. Щось не так — телефонуйте безпосередньо мені.",
      "The work comes with a warranty. If something is off, you call me directly.",
    ),
  },
];

/** The nine kinds of work. `cat` links to the portfolio filter; `image` is a built file in public/media. */
export const services = [
  {
    id: "mixers",
    image: "/media/works/zlota-armatura/cover.webp",
    title: L("Baterie i armatura", "Смесители и сантехприборы", "Змішувачі та сантехприлади", "Faucets & fixtures"),
    lead: L(
      "Montaż, podłączenie, wymiana i naprawa baterii, syfonów, umywalek, wanien, szafek i luster.",
      "Монтаж, подключение, замена и ремонт смесителей, сифонов, раковин, ванн, тумб и зеркал.",
      "Монтаж, підключення, заміна та ремонт змішувачів, сифонів, раковин, ванн, тумб і дзеркал.",
      "Fitting, connecting, replacing and repairing faucets, traps, basins, baths, vanities and mirrors.",
    ),
    points: [
      L("Naprawa baterii podtynkowych GROHE, hansgrohe, Omnires", "Ремонт встроенных смесителей GROHE, hansgrohe, Omnires", "Ремонт вбудованих змішувачів GROHE, hansgrohe, Omnires", "Concealed mixer repairs: GROHE, hansgrohe, Omnires"),
      L("Termostaty i systemy prysznicowe", "Термостаты и душевые системы", "Термостати та душові системи", "Thermostats and shower systems"),
      L("Szafki i umywalki na solidnych mocowaniach", "Тумбы и раковины на надёжных креплениях", "Тумби й раковини на надійних кріпленнях", "Vanities and basins on solid fixings"),
      L("Wymiana węży i syfonów", "Замена шлангов и сифонов", "Заміна шлангів і сифонів", "New hoses and traps"),
    ],
  },
  {
    id: "toilets",
    image: "/media/works/wc-podwieszane-grohe/cover.webp",
    title: L("WC i stelaże podtynkowe", "Унитазы и инсталляции", "Унітази та інсталяції", "Toilets & concealed frames"),
    lead: L(
      "Stelaże TECE i Geberit, miski podwieszane, przyciski, mechanizmy spłukujące — montaż i naprawa.",
      "Рамы TECE и Geberit, подвесные унитазы, кнопки и механизмы смыва — монтаж и ремонт.",
      "Рами TECE та Geberit, підвісні унітази, кнопки й механізми змиву — монтаж і ремонт.",
      "TECE and Geberit frames, wall-hung bowls, flush plates and mechanisms — installed and repaired.",
    ),
    points: [
      L("Montaż stelaża i miski podwieszanej", "Монтаж рамы и подвесного унитаза", "Монтаж рами й підвісного унітаза", "Frame and wall-hung bowl installation"),
      L("Wymiana mechanizmów w stelażach", "Замена механизмов в инсталляциях", "Заміна механізмів в інсталяціях", "Replacing mechanisms inside frames"),
      L("Usuwanie przecieków spod miski", "Устранение протечек унитаза", "Усунення протікань унітаза", "Fixing leaks under the bowl"),
      L("Chwiejąca się toaleta — stabilne mocowanie", "Шатается унитаз — надёжное крепление", "Хитається унітаз — надійне кріплення", "Wobbly toilet fixed for good"),
    ],
  },
  {
    id: "showers",
    image: "/media/works/zlote-kabiny/01.webp",
    title: L("Kabiny i prysznice", "Душевые кабины и системы", "Душові кабіни та системи", "Showers & enclosures"),
    lead: L(
      "Montaż kabin o dowolnej złożoności i wielkości, wymiana z brodzikiem, deszczownie i systemy prysznicowe.",
      "Монтаж кабин любой сложности и размера, замена с поддоном, душевые стойки и системы.",
      "Монтаж кабін будь-якої складності й розміру, заміна з піддоном, душові стійки та системи.",
      "Enclosures of any complexity and size, swaps with a new tray, shower columns and systems.",
    ),
    points: [
      L("Wymiana kabiny razem z brodzikiem i syfonem", "Замена кабины вместе с поддоном и сифоном", "Заміна кабіни разом із піддоном і сифоном", "New enclosure with tray and trap"),
      L("Przeciek kabiny — diagnoza i naprawa", "Течь душевой — диагностика и ремонт", "Протікання душової — діагностика й ремонт", "Leaking shower: found and fixed"),
      L("Klapa rewizyjna do syfonu", "Смотровой лючок к сифону", "Оглядовий лючок до сифона", "Access hatch for the trap"),
      L("Wymiana starego silikonu", "Замена старого силикона", "Заміна старого силікону", "Old silicone replaced"),
    ],
  },
  {
    id: "pipes",
    image: "/media/works/stelaz-tece/cover.webp",
    title: L("Rury i kanalizacja", "Трубы и канализация", "Труби та каналізація", "Pipes & drains"),
    lead: L(
      "Rozprowadzenie i wymiana instalacji wodnej i kanalizacyjnej, także przed układaniem płytek.",
      "Разводка и замена водопровода и канализации, в том числе черновая перед плиткой.",
      "Розведення та заміна водопроводу й каналізації, зокрема чорнове перед плиткою.",
      "Water and waste pipework laid or replaced, including rough-in before tiling.",
    ),
    points: [
      L("Rozprowadzenie na systemie KAN-therm", "Разводка на системе KAN-therm", "Розведення на системі KAN-therm", "Pipe runs on the KAN-therm system"),
      L("Przeniesienie wody i kanalizacji w kuchni", "Перенос воды и канализации на кухне", "Перенесення води й каналізації на кухні", "Moving water and drains in the kitchen"),
      L("Naprawa klejonych rur PVC", "Ремонт клеевых труб ПВХ", "Ремонт клеєних труб ПВХ", "Repairs to glued PVC pipes"),
      L("Baterie podtynkowe montowane już na etapie rozprowadzenia", "Скрытые смесители — уже на этапе черновой разводки", "Приховані змішувачі — уже на етапі чорнового розведення", "Concealed mixers set in at the rough-in stage"),
    ],
  },
  {
    id: "clogs",
    image: "/media/stills/clog-siphon.webp",
    title: L("Zatory i filtry", "Засоры и фильтры", "Засмічення та фільтри", "Blockages & filters"),
    lead: L(
      "Usuwanie zatorów i wymiana filtrów — bez agresywnej chemii, która często tylko pogarsza sprawę.",
      "Прочистка засоров и замена фильтров — без агрессивной химии, которая часто только усугубляет засор.",
      "Прочищення засмічень і заміна фільтрів — без агресивної хімії, яка часто лише погіршує ситуацію.",
      "Clearing blockages and changing filters — without harsh chemicals, which often make a clog worse.",
    ),
    points: [
      L("Zlewy, umywalki, wanny, prysznice", "Мойки, раковины, ванны, душевые", "Мийки, раковини, ванни, душові", "Sinks, basins, baths, showers"),
      L("Wymiana metalowego syfonu na plastikowy", "Замена металлического сифона на пластиковый", "Заміна металевого сифона на пластиковий", "Swapping a metal trap for a plastic one"),
      L("Wymiana filtrów", "Замена фильтров", "Заміна фільтрів", "Filter changes"),
    ],
  },
  {
    id: "water",
    image: "/media/works/filtry-wody-pitnej/cover.webp",
    title: L("Filtry i uzdatnianie wody", "Фильтры и подготовка воды", "Фільтри та підготовка води", "Water filters & softening"),
    lead: L(
      "Filtry do wody pitnej, odwrócona osmoza, zmiękczacze, baterie z filtrem, naprawa hydroforu.",
      "Фильтры для питьевой воды, обратный осмос, умягчение, смесители с фильтром, ремонт гидрофора.",
      "Фільтри для питної води, зворотний осмос, пом'якшення, змішувачі з фільтром, ремонт гідрофора.",
      "Drinking-water filters, reverse osmosis, softeners, filter faucets, pressure-tank repairs.",
    ),
    points: [
      L("Kompaktowa odwrócona osmoza pod zlewem", "Компактный обратный осмос под мойкой", "Компактний зворотний осмос під мийкою", "Compact reverse osmosis under the sink"),
      L("System zmiękczania wody w mieszkaniu", "Система умягчения воды в квартире", "Система пом'якшення води у квартирі", "Water softening for a flat"),
      L("Bateria z wbudowanym filtrem", "Смеситель со встроенным фильтром", "Змішувач із вбудованим фільтром", "Faucet with a built-in filter"),
    ],
  },
  {
    id: "heating",
    image: "/media/works/czarny-grzejnik/cover.webp",
    title: L("Grzejniki i ogrzewanie", "Радиаторы и отопление", "Радіатори та опалення", "Radiators & heating"),
    lead: L(
      "Montaż i przenoszenie grzejników, grzejniki łazienkowe, obwiązka bojlera, przeróbki ogrzewania w starych domach.",
      "Монтаж и перенос радиаторов, полотенцесушители, обвязка бойлера, переделка отопления в старых домах.",
      "Монтаж і перенесення радіаторів, рушникосушки, обв'язка бойлера, переробка опалення в старих будинках.",
      "Radiators fitted and moved, towel rails, water-heater pipework, heating rebuilt in old houses.",
    ),
    points: [
      L("Podejście ze ściany — miejsce dla robota sprzątającego", "Подвод из стены — место для робота-пылесоса", "Підведення зі стіни — місце для робота-пилососа", "Feeds from the wall, room for a robot vacuum"),
      L("Ogrzewanie w domu, który ma 150 lat", "Отопление в доме, которому 150 лет", "Опалення в будинку, якому 150 років", "Heating in a 150-year-old house"),
      L("Zawory i śrubunki do łatwego serwisu bojlera", "Краны и американки для лёгкого обслуживания бойлера", "Крани та американки для легкого обслуговування бойлера", "Valves and unions for easy heater servicing"),
    ],
  },
  {
    id: "kitchen",
    image: "/media/stills/kitchen-sink.webp",
    title: L("Kuchnia i AGD", "Кухня и техника", "Кухня та техніка", "Kitchen & appliances"),
    lead: L(
      "Zlewy, młynki do odpadów, zmywarki, pralki i suszarki, małe bojlery pod zlewem — także w lokalach gastronomicznych.",
      "Мойки, измельчители отходов, посудомойки, стиральные и сушильные машины, бойлеры под мойкой — и в заведениях тоже.",
      "Мийки, подрібнювачі відходів, посудомийки, пральні та сушильні машини, бойлери під мийкою — і в закладах теж.",
      "Sinks, waste disposers, dishwashers, washers and dryers, under-sink heaters — in cafés too.",
    ),
    points: [
      L("Prawidłowy montaż młynka do odpadów", "Правильная установка измельчителя", "Правильне встановлення подрібнювача", "Disposers installed the right way"),
      L("Pralka + suszarka z wysuwanym blatem", "Стиралка + сушилка с выдвижным столиком", "Пральна + сушильна з висувним столиком", "Washer + dryer with a pull-out shelf"),
      L("Podłączenia kuchni w kawiarni", "Кухонные подключения в кафе", "Кухонні підключення в кафе", "Kitchen hook-ups in a café"),
    ],
  },
  {
    id: "bathroom",
    image: "/media/works/lazienka-przed-po/02.webp",
    title: L("Łazienka pod klucz", "Санузел под ключ", "Санвузол під ключ", "Turnkey bathroom"),
    lead: L(
      "Cała hydrauliczna część remontu: od rozprowadzenia i stelaży po montaż wanny, kabiny i armatury.",
      "Вся сантехническая часть ремонта: от разводки и инсталляций до установки ванны, кабины и смесителей.",
      "Уся сантехнічна частина ремонту: від розведення й інсталяцій до встановлення ванни, кабіни та змішувачів.",
      "The whole plumbing side of a renovation: from pipe runs and frames to the bath, shower and fittings.",
    ),
    points: [
      L("Konsultacja na starcie", "Консультация на старте", "Консультація на старті", "Advice from day one"),
      L("Zakup i dostawa materiałów", "Закупка и доставка материала", "Закупівля та доставка матеріалу", "Materials bought and delivered"),
      L("Przeróbki łazienki pod nowych lokatorów", "Переделка санузла под новых жильцов", "Переробка санвузла під нових мешканців", "Bathrooms reworked for new tenants"),
      L("Gwarancja na wykonane prace", "Гарантия на выполненные работы", "Гарантія на виконані роботи", "Warranty on the work"),
    ],
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];

/** Steps of the scroll scene on the home page: water travels from the riser to each fixture. */
export const flow = [
  { id: "pipes", label: L("Pion i rozprowadzenie", "Стояк и разводка", "Стояк і розведення", "Riser and pipe runs"), body: L("Woda zaczyna się od rur. Dobre rozprowadzenie to cisza za płytkami przez lata.", "Вода начинается с труб. Хорошая разводка — это тишина за плиткой на годы.", "Вода починається з труб. Добре розведення — це тиша за плиткою на роки.", "Water starts with pipes. A good rough-in means years of silence behind the tiles.") },
  { id: "water", label: L("Filtr", "Фильтр", "Фільтр", "Filter"), body: L("Czysta woda do picia i kamień, który nie niszczy sprzętu.", "Чистая питьевая вода и накипь, которая не губит технику.", "Чиста питна вода і накип, що не нищить техніку.", "Clean drinking water, and scale that no longer ruins appliances.") },
  { id: "mixers", label: L("Bateria i umywalka", "Смеситель и раковина", "Змішувач і раковина", "Faucet and basin"), body: L("Od prostej wymiany po baterie podtynkowe, których nakrętek nie widać.", "От простой замены до встроенных смесителей, в которых не видно гаек.", "Від простої заміни до вбудованих змішувачів, у яких не видно гайок.", "From a simple swap to concealed mixers with no visible nuts.") },
  { id: "showers", label: L("Prysznic", "Душ", "Душ", "Shower"), body: L("Kabiny, brodziki, deszczownie — szczelnie i równo.", "Кабины, поддоны, тропические души — герметично и ровно.", "Кабіни, піддони, тропічні душі — герметично й рівно.", "Enclosures, trays, rain showers — sealed and level.") },
  { id: "toilets", label: L("WC i stelaż", "Унитаз и инсталляция", "Унітаз та інсталяція", "WC and frame"), body: L("Stelaż w ścianie, miska w powietrzu, zero przecieków u sąsiadów.", "Рама в стене, унитаз «в воздухе», ноль протечек у соседей.", "Рама в стіні, унітаз «у повітрі», нуль протікань у сусідів.", "Frame in the wall, bowl in the air, zero leaks downstairs.") },
  { id: "heating", label: L("Grzejnik", "Радиатор", "Радіатор", "Radiator"), body: L("Ciepło tam, gdzie trzeba — i grzejnik, który pasuje do wnętrza.", "Тепло там, где нужно, и радиатор, который подходит к интерьеру.", "Тепло там, де треба, і радіатор, що пасує до інтер'єру.", "Heat where it's needed, and a radiator that suits the room.") },
  { id: "clogs", label: L("Odpływ", "Слив", "Злив", "Drain"), body: L("Wszystko, co spływa, musi odpłynąć. Zatory usuwam bez chemii.", "Всё, что сливается, должно уходить. Засоры убираю без химии.", "Усе, що зливається, має йти. Засмічення прибираю без хімії.", "Whatever goes down must drain away. I clear clogs without chemicals.") },
];

export const faq = [
  {
    q: L("Ile to kosztuje?", "Сколько это стоит?", "Скільки це коштує?", "How much does it cost?"),
    a: L(
      "Zależy od pracy. Najszybciej: wyślij zdjęcie lub wideo problemu na WhatsApp albo Telegram — powiem, co trzeba zrobić i ile to będzie kosztować.",
      "Зависит от работы. Быстрее всего — пришлите фото или видео проблемы в WhatsApp или Telegram: скажу, что нужно сделать и сколько это будет стоить.",
      "Залежить від роботи. Найшвидше — надішліть фото чи відео проблеми у WhatsApp або Telegram: скажу, що треба зробити і скільки це коштуватиме.",
      "It depends on the job. Quickest way: send a photo or video of the problem on WhatsApp or Telegram and I'll tell you what's needed and what it will cost.",
    ),
  },
  {
    q: L("Czy przyjedziesz pilnie?", "Приедете срочно?", "Приїдете терміново?", "Can you come urgently?"),
    a: L(
      "Tak, robię pilne wyjazdy po Warszawie. Zadzwoń — ustalimy najbliższy możliwy termin.",
      "Да, делаю срочные выезды по Варшаве. Позвоните — договоримся о ближайшем возможном времени.",
      "Так, роблю термінові виїзди по Варшаві. Зателефонуйте — домовимося про найближчий можливий час.",
      "Yes, I do urgent call-outs across Warsaw. Call me and we'll agree the earliest possible time.",
    ),
  },
  {
    q: L("Kto kupuje materiały?", "Кто покупает материал?", "Хто купує матеріал?", "Who buys the materials?"),
    a: L(
      "Mogę zrobić to za Ciebie: doradzę, co wybrać, kupię i przywiozę. Jeśli masz już swoje — zamontuję.",
      "Могу сделать это за вас: подскажу, что выбрать, закуплю и привезу. Если у вас уже есть своё — установлю.",
      "Можу зробити це за вас: підкажу, що обрати, закуплю й привезу. Якщо у вас уже є своє — встановлю.",
      "I can do it for you: advise what to choose, buy it and bring it. If you already have your own, I'll fit it.",
    ),
  },
  {
    q: L("Czy dajesz gwarancję?", "Даёте гарантию?", "Даєте гарантію?", "Is there a warranty?"),
    a: L("Tak, na wykonane prace daję gwarancję.", "Да, на выполненные работы даю гарантию.", "Так, на виконані роботи даю гарантію.", "Yes, the work I do comes with a warranty."),
  },
  {
    q: L("Robisz całe łazienki?", "Делаете санузлы под ключ?", "Робите санвузли під ключ?", "Do you do whole bathrooms?"),
    a: L(
      "Tak — całą hydrauliczną część remontu: rozprowadzenie wody i kanalizacji, stelaże, kabiny, wanny, armaturę.",
      "Да — всю сантехническую часть ремонта: разводку воды и канализации, инсталляции, кабины, ванны, смесители.",
      "Так — усю сантехнічну частину ремонту: розведення води й каналізації, інсталяції, кабіни, ванни, змішувачі.",
      "Yes — the whole plumbing side: water and waste runs, concealed frames, showers, baths and fittings.",
    ),
  },
  {
    q: L("Z jakim sprzętem pracujesz?", "С каким оборудованием работаете?", "З яким обладнанням працюєте?", "Which brands do you work with?"),
    a: L(
      "Na co dzień z GROHE, hansgrohe i AXOR, TECE, Geberit, KAN-therm, Roca, Villeroy & Boch, Omnires, Franke — i z tym, co już masz w domu.",
      "Каждый день с GROHE, hansgrohe и AXOR, TECE, Geberit, KAN-therm, Roca, Villeroy & Boch, Omnires, Franke — и с тем, что уже стоит у вас дома.",
      "Щодня з GROHE, hansgrohe та AXOR, TECE, Geberit, KAN-therm, Roca, Villeroy & Boch, Omnires, Franke — і з тим, що вже є у вас удома.",
      "Day to day with GROHE, hansgrohe and AXOR, TECE, Geberit, KAN-therm, Roca, Villeroy & Boch, Omnires, Franke — and with whatever you already have.",
    ),
  },
];

export const contact = {
  eyebrow: L("Kontakt", "Контакты", "Контакти", "Contact"),
  title: L("Cieknie? Zapchane?", "Течёт? Засор?", "Тече? Засмічення?", "Leaking? Blocked?"),
  accent: L("Napisz teraz.", "Напишите сейчас.", "Напишіть зараз.", "Message me now."),
  sub: L(
    "Zostaw numer — oddzwonię. Albo od razu wyślij zdjęcie problemu na WhatsApp lub Telegram.",
    "Оставьте номер — перезвоню. Или сразу пришлите фото проблемы в WhatsApp или Telegram.",
    "Залиште номер — передзвоню. Або одразу надішліть фото проблеми у WhatsApp чи Telegram.",
    "Leave your number and I'll call back. Or send a photo of the problem on WhatsApp or Telegram right away.",
  ),
  formTitle: L("Wezwij hydraulika", "Вызвать сантехника", "Викликати сантехніка", "Book a plumber"),
  nameLabel: L("Imię", "Имя", "Ім'я", "Name"),
  phoneLabel: L("Telefon", "Телефон", "Телефон", "Phone"),
  detailsLabel: L("Co się stało? (opcjonalnie)", "Что случилось? (необязательно)", "Що сталося? (необов'язково)", "What happened? (optional)"),
  topicLabel: L("Temat", "Тема", "Тема", "Topic"),
  urgentLabel: L("Pilne", "Срочно", "Терміново", "Urgent"),
  send: L("Wyślij zgłoszenie", "Отправить заявку", "Надіслати заявку", "Send request"),
  sending: L("Wysyłam…", "Отправляю…", "Надсилаю…", "Sending…"),
  note: L(
    "Wysyłając, zgadzasz się na kontakt w sprawie zgłoszenia. Dane nie trafiają nigdzie indziej.",
    "Отправляя, вы соглашаетесь на связь по заявке. Данные никуда больше не передаются.",
    "Надсилаючи, ви погоджуєтесь на зв'язок щодо заявки. Дані нікуди більше не передаються.",
    "By sending, you agree to be contacted about this request. Your details go nowhere else.",
  ),
  doneTitle: L("Dziękuję!", "Спасибо!", "Дякую!", "Thank you!"),
  doneBody: L("Zgłoszenie dotarło. Oddzwonię najszybciej, jak to możliwe.", "Заявка получена. Перезвоню как можно скорее.", "Заявку отримано. Передзвоню якнайшвидше.", "Got it. I'll call you back as soon as I can."),
  waDone: L(
    "Otworzyłem WhatsApp z gotową wiadomością — wystarczy ją wysłać.",
    "Открыл WhatsApp с готовым сообщением — осталось его отправить.",
    "Відкрив WhatsApp із готовим повідомленням — залишилося його надіслати.",
    "WhatsApp is open with the message ready — just press send.",
  ),
  errPhone: L("Sprawdź numer telefonu.", "Проверьте номер телефона.", "Перевірте номер телефону.", "Please check the phone number."),
  errSend: L("Nie udało się wysłać. Zadzwoń:", "Не удалось отправить. Позвоните:", "Не вдалося надіслати. Зателефонуйте:", "Couldn't send. Please call:"),
  waGreeting: L("Dzień dobry! Potrzebuję hydraulika.", "Здравствуйте! Нужен сантехник.", "Добрий день! Потрібен сантехнік.", "Hello! I need a plumber."),
  phoneSmall: L("Zadzwoń lub napisz", "Звоните или пишите", "Телефонуйте або пишіть", "Call or message"),
  area: L("Warszawa", "Варшава", "Варшава", "Warsaw"),
  modalSub: L(
    "Zostaw imię i telefon — oddzwonię i ustalimy szczegóły.",
    "Оставьте имя и телефон — перезвоню и уточню детали.",
    "Залиште ім'я та телефон — передзвоню й уточню деталі.",
    "Leave your name and number — I'll call back to sort out the details.",
  ),
  messengers: L("Komunikatory", "Мессенджеры", "Месенджери", "Messengers"),
  socials: L("Media społecznościowe", "Соцсети", "Соцмережі", "Social"),
};

export const pages = {
  services: {
    eyebrow: L("Usługi hydraulika w Warszawie", "Услуги сантехника в Варшаве", "Послуги сантехніка у Варшаві", "Plumbing services in Warsaw"),
    title: L("Dziewięć kierunków.", "Девять направлений.", "Дев'ять напрямів.", "Nine kinds of work."),
    accent: L("Jeden odpowiedzialny.", "Один ответственный.", "Один відповідальний.", "One person in charge."),
    sub: L(
      "Każda usługa poniżej jest poparta realizacjami z mojego Instagrama. Nie widzisz swojego problemu? Napisz — najpewniej już go rozwiązywałem.",
      "Каждая услуга ниже подтверждена работами из моего Instagram. Не нашли свою проблему? Напишите — скорее всего, я её уже решал.",
      "Кожну послугу нижче підтверджено роботами з мого Instagram. Не знайшли свою проблему? Напишіть — найімовірніше, я її вже розв'язував.",
      "Every service below is backed by jobs from my Instagram. Don't see your problem? Message me — I've most likely solved it before.",
    ),
    metaTitle: L("Usługi hydraulika", "Услуги сантехника", "Послуги сантехніка", "Plumbing services"),
  },
  works: {
    eyebrow: L("Realizacje", "Работы", "Роботи", "Work"),
    title: L("Pokazuję pracę,", "Показываю работу,", "Показую роботу,", "I show the work,"),
    accent: L("a nie obiecuję.", "а не обещаю.", "а не обіцяю.", "not promises."),
    sub: L(
      "Wybór realizacji z Instagrama @siarheihydraulik: zdjęcia i krótkie wideo z prawdziwych zleceń w Warszawie.",
      "Подборка работ из Instagram @siarheihydraulik: фото и короткие видео с реальных заказов в Варшаве.",
      "Добірка робіт з Instagram @siarheihydraulik: фото й короткі відео з реальних замовлень у Варшаві.",
      "A selection from Instagram @siarheihydraulik: photos and short videos from real jobs in Warsaw.",
    ),
    more: L("Więcej na Instagramie", "Больше в Instagram", "Більше в Instagram", "More on Instagram"),
    metaTitle: L("Realizacje", "Работы", "Роботи", "Work"),
  },
  about: {
    eyebrow: L("O mnie", "Обо мне", "Про мене", "About"),
    title: L("Siarhei.", "Сергей.", "Сергій.", "Siarhei."),
    accent: L("Hydraulik, nie firma.", "Сантехник, а не фирма.", "Сантехнік, а не фірма.", "A plumber, not a company."),
    lead: L(
      "Cześć. Nazywam się Siarhei i jestem hydraulikiem z ponad 10-letnim doświadczeniem. Pomogę rozwiązać Twoje problemy z hydrauliką: od wymiany baterii czy zatoru po remont łazienki.",
      "Привет. Меня зовут Сергей, я сантехник с опытом 10+ лет. Помогу решить ваши проблемы, связанные с сантехникой: от замены смесителя или засора до ремонта санузла.",
      "Привіт. Мене звати Сергій, я сантехнік із досвідом 10+ років. Допоможу розв'язати ваші проблеми із сантехнікою: від заміни змішувача чи засмічення до ремонту санвузла.",
      "Hi. My name is Siarhei, a plumber with 10+ years of experience. I'll help with your plumbing problems: from a new faucet or a blocked drain to a bathroom renovation.",
    ),
    principlesTitle: L("Na czym stoję", "На чём я стою", "На чому я стою", "What I stand on"),
    principles: [
      {
        t: L("Robię tak, jak dla siebie", "Делаю как для себя", "Роблю як для себе", "I do it as if it were mine"),
        b: L("Uszczelki tam, gdzie powinny być. Żadnego silikonu na króćcach WC, żadnych prowizorek za płytkami.", "Уплотнители там, где они должны быть. Никакого силикона на патрубках унитаза, никаких времянок за плиткой.", "Ущільнювачі там, де вони мають бути. Жодного силікону на патрубках унітаза, жодних тимчасових рішень за плиткою.", "Seals where they belong. No silicone on toilet connectors, no bodges behind the tiles."),
      },
      {
        t: L("Mówię wprost", "Говорю прямо", "Кажу прямо", "I tell it straight"),
        b: L("Jeśli baterii ma 10 lat, powiem, że lepiej ją wymienić, niż naprawiać. I wyjaśnię, skąd się bierze cena.", "Если смесителю 10 лет, скажу, что лучше поменять, чем ремонтировать. И объясню, из чего складывается цена.", "Якщо змішувачу 10 років, скажу, що краще замінити, ніж ремонтувати. І поясню, з чого складається ціна.", "If a mixer is 10 years old, I'll say it's better replaced than repaired — and explain what the price is made of."),
      },
      {
        t: L("Uczę się dalej", "Продолжаю учиться", "Продовжую вчитися", "I keep learning"),
        b: L("Nowe systemy, nowe narzędzia, nowe kierunki. Hydraulika się zmienia — ja razem z nią.", "Новые системы, новый инструмент, новые направления. Сантехника меняется — и я вместе с ней.", "Нові системи, новий інструмент, нові напрями. Сантехніка змінюється — і я разом з нею.", "New systems, new tools, new fields. Plumbing changes, and so do I."),
      },
    ],
    objectsTitle: L("Pracowałem m.in.", "Среди моих объектов", "Серед моїх об'єктів", "Places I've worked"),
    objects: [
      L("Mieszkania w nowych budynkach i kamienicach", "Квартиры в новостройках и старых домах", "Квартири в новобудовах і старих будинках", "Flats in new builds and old tenements"),
      L("Dom z XIX wieku — nowe ogrzewanie", "Дом XIX века — новое отопление", "Будинок XIX століття — нове опалення", "A 19th-century house — new heating"),
      L("Przedszkole w centrum dla uchodźców z Ukrainy", "Детский сад в центре для беженцев из Украины", "Дитячий садок у центрі для біженців з України", "A kindergarten in a centre for Ukrainian refugees"),
      L("Instytut Biochemii i Biofizyki w Warszawie", "Институт биохимии и биофизики в Варшаве", "Інститут біохімії та біофізики у Варшаві", "Institute of Biochemistry and Biophysics, Warsaw"),
      L("Kawiarnie i piekarnie", "Кафе и пекарни", "Кафе та пекарні", "Cafés and bakeries"),
    ],
    metaTitle: L("O mnie", "Обо мне", "Про мене", "About"),
  },
  contact: {
    title: L("Kontakt", "Контакты", "Контакти", "Contact"),
    accent: L("Odpowiadam sam.", "Отвечаю сам.", "Відповідаю сам.", "I answer myself."),
    metaTitle: L("Kontakt", "Контакты", "Контакти", "Contact"),
  },
};

export type { Tx };
