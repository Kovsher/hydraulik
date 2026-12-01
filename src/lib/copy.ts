import { L, type Tx } from "./i18n";

/**
 * All visible copy, four languages each: L(pl, ru, uk, en).
 * Client brief 2026-12-01: only repairs/replacement (faucets, traps, toilets, showers), blockages,
 * filters, urgent call-outs. 12+ years, Warsaw and suburbs, contact via Telegram/WhatsApp, small site.
 * Facts come from the client, his old site, Instagram and his Google profile. No prices, no hours.
 */

export const ui = {
  nav: {
    services: L("Usługi", "Услуги", "Послуги", "Services"),
    works: L("Realizacje", "Работы", "Роботи", "Work"),
    reviews: L("Opinie", "Отзывы", "Відгуки", "Reviews"),
    contact: L("Kontakt", "Контакты", "Контакти", "Contact"),
    home: L("Start", "Главная", "Головна", "Home"),
  },
  call: L("Zadzwoń", "Позвонить", "Зателефонувати", "Call"),
  whatsapp: L("Napisz na WhatsApp", "Написать в WhatsApp", "Написати у WhatsApp", "Message on WhatsApp"),
  write: L("Napisz", "Написать", "Написати", "Message"),
  urgent: L("Pilny wyjazd · Warszawa i okolice", "Срочный выезд · Варшава и пригород", "Терміновий виїзд · Варшава й передмістя", "Urgent call-outs · Warsaw & suburbs"),
  skip: L("Przejdź do treści", "Перейти к содержанию", "Перейти до змісту", "Skip to content"),
  close: L("Zamknij", "Закрыть", "Закрити", "Close"),
  menu: L("Menu", "Меню", "Меню", "Menu"),
  all: L("Wszystkie", "Все", "Усі", "All"),
  allWorks: L("Wszystkie realizacje", "Все работы", "Усі роботи", "All work"),
  view: L("Zobacz", "Смотреть", "Дивитися", "View"),
  play: L("Odtwórz", "Смотреть", "Дивитися", "Play"),
  onInstagram: L("Zobacz na Instagramie", "Смотреть в Instagram", "Дивитися в Instagram", "View on Instagram"),
  reel: L("Wideo", "Видео", "Відео", "Video"),
  prev: L("Poprzednie", "Предыдущее", "Попереднє", "Previous"),
  next: L("Następne", "Следующее", "Наступне", "Next"),
  lang: L("Język", "Язык", "Мова", "Language"),
  madeBy: L("Strona stworzona przez agencję Superio", "Сайт создан агентством Superio", "Сайт створено агенцією Superio", "Website by Superio agency"),
  rights: L("Hydraulik Warszawa — Siarhei. Wszystkie prawa zastrzeżone.", "Сантехник Варшава — Сергей. Все права защищены.", "Сантехнік Варшава — Сергій. Усі права захищені.", "Plumber Warsaw — Siarhei. All rights reserved."),
  notFound: L("Nie ma takiej strony", "Такой страницы нет", "Такої сторінки немає", "Page not found"),
  notFoundSub: L("Być może link jest stary. Wróć na stronę główną albo po prostu napisz.", "Возможно, ссылка устарела. Вернитесь на главную или просто напишите.", "Можливо, посилання застаріло. Поверніться на головну або просто напишіть.", "The link may be outdated. Go back home or just send me a message."),
  backHome: L("Na stronę główną", "На главную", "На головну", "Back home"),
  rating: L("opinii w Google", "отзывов в Google", "відгуків у Google", "Google reviews"),
};

export const name = L("Siarhei", "Сергей", "Сергій", "Siarhei");
export const role = L("Hydraulik w Warszawie", "Сантехник в Варшаве", "Сантехнік у Варшаві", "Plumber in Warsaw");

export const meta = {
  title: L("Hydraulik Warszawa — zatory, naprawy, pilny wyjazd | Siarhei", "Сантехник в Варшаве — засоры, ремонт, срочный выезд | Сергей", "Сантехнік у Варшаві — засмічення, ремонт, терміновий виїзд | Сергій", "Plumber in Warsaw — blockages, repairs, urgent call-outs | Siarhei"),
  description: L(
    "Hydraulik w Warszawie i okolicach, 12+ lat doświadczenia, 5,0 w Google. Usuwanie zatorów, naprawa i wymiana baterii, syfonów, WC i kabin, montaż filtrów. Pilny wyjazd. Napisz na WhatsApp lub Telegram.",
    "Сантехник в Варшаве и пригороде, опыт 12+ лет, 5,0 в Google. Чистка засоров, ремонт и замена смесителей, сифонов, унитазов и душевых, установка фильтров. Срочный выезд. Пишите в WhatsApp или Telegram.",
    "Сантехнік у Варшаві та передмісті, досвід 12+ років, 5,0 у Google. Прочищення засмічень, ремонт і заміна змішувачів, сифонів, унітазів і душових, встановлення фільтрів. Терміновий виїзд. Пишіть у WhatsApp або Telegram.",
    "Plumber in Warsaw and suburbs, 12+ years of experience, 5.0 on Google. Blockages cleared, faucets, traps, toilets and showers repaired or replaced, water filters fitted. Urgent call-outs. Message on WhatsApp or Telegram.",
  ),
};

export const home = {
  heroTitle: [L("Hydraulik", "Сантехник", "Сантехнік", "Plumber"), L("w Warszawie", "в Варшаве", "у Варшаві", "in Warsaw")],
  heroLead: L(
    "Rozwiążę Twój problem z hydrauliką: zatory, cieknące baterie, WC, prysznice, filtry. Pilny wyjazd po Warszawie i okolicach.",
    "Решу вашу проблему с сантехникой: засоры, течь смесителя, унитаз, душевая, фильтры. Срочный выезд по Варшаве и пригороду.",
    "Розв'яжу вашу проблему із сантехнікою: засмічення, протікання змішувача, унітаз, душова, фільтри. Терміновий виїзд по Варшаві й передмістю.",
    "I'll fix your plumbing problem: blockages, dripping taps, toilets, showers, filters. Urgent call-outs across Warsaw and the suburbs.",
  ),
  heroReel: L("Świeża realizacja", "Свежая работа", "Свіжа робота", "Latest job"),
  onSite: L("Na obiekcie · Warszawa", "На объекте · Варшава", "На об'єкті · Варшава", "On site · Warsaw"),
  heroScenes: [
    L("Cięcie rur na budowie", "Резка труб на объекте", "Різання труб на об'єкті", "Cutting pipes on site"),
    L("Montaż instalacji", "Монтаж трубопровода", "Монтаж трубопроводу", "Fitting the pipework"),
    L("Podłączenie pod zlewem", "Подключение под мойкой", "Підключення під мийкою", "Hooking up under the sink"),
    L("Przycinanie rury na wymiar", "Распил трубы по размеру", "Розпил труби в розмір", "Cutting pipe to size"),
    L("Naprawa armatury", "Ремонт арматуры", "Ремонт арматури", "Fixing the fittings"),
  ],

  problemsTitle: L("Co się stało?", "Что случилось?", "Що сталося?", "What happened?"),
  problemsSub: L(
    "Wybierz problem — otworzy się WhatsApp z gotową wiadomością. Dołącz zdjęcie, a od razu powiem, co da się zrobić.",
    "Выберите проблему — откроется WhatsApp с готовым сообщением. Приложите фото, и я сразу скажу, что можно сделать.",
    "Оберіть проблему — відкриється WhatsApp із готовим повідомленням. Додайте фото, і я одразу скажу, що можна зробити.",
    "Pick the problem — WhatsApp opens with the message ready. Add a photo and I'll tell you right away what can be done.",
  ),
  problems: [
    { icon: "drop", label: L("Zator", "Засор", "Засмічення", "Blocked drain"), msg: L("Dzień dobry! Mam zator.", "Здравствуйте! У меня засор.", "Добрий день! У мене засмічення.", "Hello! I have a blocked drain.") },
    { icon: "bolt", label: L("Cieknie / zalewa", "Течёт / заливает", "Тече / заливає", "Leak / flooding"), msg: L("Dzień dobry! Mam przeciek, potrzebuję pilnie hydraulika.", "Здравствуйте! У меня течь, срочно нужен сантехник.", "Добрий день! У мене протікання, терміново потрібен сантехнік.", "Hello! I have a leak and need a plumber urgently.") },
    { icon: "wrench", label: L("Bateria", "Смеситель", "Змішувач", "Faucet"), msg: L("Dzień dobry! Potrzebuję naprawy lub wymiany baterii.", "Здравствуйте! Нужен ремонт или замена смесителя.", "Добрий день! Потрібен ремонт або заміна змішувача.", "Hello! I need a faucet repaired or replaced.") },
    { icon: "toilet", label: L("WC / stelaż", "Унитаз / инсталляция", "Унітаз / інсталяція", "Toilet / frame"), msg: L("Dzień dobry! Mam problem z WC.", "Здравствуйте! Проблема с унитазом.", "Добрий день! Проблема з унітазом.", "Hello! I have a problem with the toilet.") },
    { icon: "shower", label: L("Prysznic / kabina", "Душевая", "Душова", "Shower"), msg: L("Dzień dobry! Mam problem z prysznicem.", "Здравствуйте! Проблема с душевой.", "Добрий день! Проблема з душовою.", "Hello! I have a problem with the shower.") },
    { icon: "filter", label: L("Filtr do wody", "Фильтр для воды", "Фільтр для води", "Water filter"), msg: L("Dzień dobry! Chcę zamontować filtr do wody.", "Здравствуйте! Хочу установить фильтр для воды.", "Добрий день! Хочу встановити фільтр для води.", "Hello! I'd like a water filter fitted.") },
  ] as const,

  manifestEyebrow: L("Cześć, jestem Siarhei", "Привет, я Сергей", "Привіт, я Сергій", "Hi, I'm Siarhei"),
  manifest: L(
    "Od ponad 12 lat rozwiązuję problemy z hydrauliką w Warszawie i okolicach. Przyjeżdżam z narzędziem i częściami, mówię wprost, co trzeba zrobić, i za wynik odpowiadam osobiście.",
    "Больше 12 лет решаю проблемы с сантехникой в Варшаве и пригороде. Приезжаю с инструментом и запчастями, говорю прямо, что нужно сделать, и за результат отвечаю лично.",
    "Понад 12 років розв'язую проблеми із сантехнікою у Варшаві та передмісті. Приїжджаю з інструментом і запчастинами, кажу прямо, що треба зробити, і за результат відповідаю особисто.",
    "For over 12 years I've been fixing plumbing problems in Warsaw and the suburbs. I come with tools and parts, tell you straight what needs doing, and answer for the result personally.",
  ),
  facts: {
    years: L("lat doświadczenia", "лет опыта", "років досвіду", "years of experience"),
    jobs: L("realizacji na Instagramie", "работ в Instagram", "робіт в Instagram", "jobs on Instagram"),
    warranty: L("Gwarancja na wykonane prace", "Гарантия на выполненные работы", "Гарантія на виконані роботи", "Warranty on the work"),
    area: L("Warszawa i okolice", "Варшава и пригород", "Варшава й передмістя", "Warsaw & suburbs"),
  },

  servicesEyebrow: L("Czym się zajmuję", "Чем я занимаюсь", "Чим я займаюся", "What I do"),
  servicesTitle: L("Zatory, awarie,", "Засоры, поломки,", "Засмічення, поломки,", "Blockages, breakdowns,"),
  servicesAccent: L("pilne wezwania.", "срочные вызовы.", "термінові виклики.", "urgent call-outs."),

  worksEyebrow: L("Realizacje", "Работы", "Роботи", "Work"),
  worksTitle: L("Prawdziwe zlecenia,", "Настоящие заказы,", "Справжні замовлення,", "Real jobs,"),
  worksAccent: L("nie zdjęcia z katalogu.", "а не фото из каталога.", "а не фото з каталогу.", "not catalogue photos."),
  worksSub: L("Wszystko poniżej zrobiłem sam. Najedź, żeby odtworzyć wideo.", "Всё ниже я сделал сам. Наведите, чтобы запустить видео.", "Усе нижче я зробив сам. Наведіть, щоб запустити відео.", "Everything below is my own work. Hover to play the video."),

  reviewsEyebrow: L("Opinie z Google", "Отзывы из Google", "Відгуки з Google", "Google reviews"),
  reviewsTitle: L("Klienci piszą sami.", "Клиенты пишут сами.", "Клієнти пишуть самі.", "Clients say it themselves."),
  reviewsAll: L("Wszystkie opinie w Google", "Все отзывы в Google", "Усі відгуки в Google", "All reviews on Google"),
  reviewsNote: L("Opinie w oryginalnym języku autorów.", "Отзывы на языке оригинала.", "Відгуки мовою оригіналу.", "Reviews in the authors' original language."),
  more: L("Więcej", "Ещё", "Більше", "More"),
  less: L("Zwiń", "Свернуть", "Згорнути", "Less"),

  stepsEyebrow: L("Jak to działa", "Как это работает", "Як це працює", "How it works"),
  stepsTitle: L("Trzy kroki do sprawnej instalacji", "Три шага до исправной сантехники", "Три кроки до справної сантехніки", "Three steps to working plumbing"),

  faqEyebrow: L("Pytania", "Вопросы", "Питання", "Questions"),
  faqTitle: L("Krótko i konkretnie", "Коротко и по делу", "Коротко й по суті", "Short and to the point"),
};

export const steps = [
  {
    title: L("Napisz na WhatsApp lub Telegram", "Напишите в WhatsApp или Telegram", "Напишіть у WhatsApp або Telegram", "Message on WhatsApp or Telegram"),
    body: L("Wyślij zdjęcie albo krótkie wideo problemu — od razu powiem, co da się zrobić.", "Пришлите фото или короткое видео проблемы — сразу скажу, что можно сделать.", "Надішліть фото або коротке відео проблеми — одразу скажу, що можна зробити.", "Send a photo or a short video of the problem and I'll tell you straight away what can be done."),
  },
  {
    title: L("Przyjeżdżam z częściami", "Приезжаю с запчастями", "Приїжджаю із запчастинами", "I arrive with the parts"),
    body: L("Narzędzie i potrzebne części mam przy sobie — nie musisz niczego kupować ani szukać.", "Инструмент и нужные запчасти у меня с собой — ничего не нужно покупать и искать.", "Інструмент і потрібні запчастини в мене з собою — нічого не треба купувати й шукати.", "Tools and the parts needed come with me, so you don't have to buy or hunt for anything."),
  },
  {
    title: L("Naprawione, z gwarancją", "Починено, с гарантией", "Полагоджено, з гарантією", "Fixed, with a warranty"),
    body: L("Na wykonane prace daję gwarancję. Coś nie tak — piszesz bezpośrednio do mnie.", "На выполненные работы даю гарантию. Что-то не так — пишете напрямую мне.", "На виконані роботи даю гарантію. Щось не так — пишете безпосередньо мені.", "The work comes with a warranty. If anything's off, you message me directly."),
  },
];

/** The four kinds of work the client does now (2026-12-01). `cat` links to the portfolio filter. */
export const services = [
  {
    id: "clogs",
    cat: "clogs",
    accent: true,
    image: "/media/works/zator-kret/cover.webp",
    title: L("Zatory", "Засоры", "Засмічення", "Blockages"),
    lead: L(
      "Udrażniam zlewy, umywalki, wanny, prysznice i WC — mechanicznie, bez agresywnej chemii, która często tylko pogarsza zator.",
      "Прочищаю мойки, раковины, ванны, душевые и унитазы — механически, без агрессивной химии, которая часто только усугубляет засор.",
      "Прочищаю мийки, раковини, ванни, душові та унітази — механічно, без агресивної хімії, яка часто лише погіршує засмічення.",
      "I clear sinks, basins, baths, showers and toilets mechanically — no harsh chemicals, which often make a clog worse.",
    ),
    points: [
      L("Zlew, umywalka, wanna, prysznic, WC", "Мойка, раковина, ванна, душ, унитаз", "Мийка, раковина, ванна, душ, унітаз", "Sink, basin, bath, shower, toilet"),
      L("Czyszczenie i wymiana syfonów", "Чистка и замена сифонов", "Чищення та заміна сифонів", "Traps cleaned or replaced"),
      L("Podpowiem, jak uniknąć zatoru w przyszłości", "Подскажу, как избежать засора в будущем", "Підкажу, як уникнути засмічення надалі", "Tips to keep it from clogging again"),
    ],
    msg: L("Dzień dobry! Mam zator.", "Здравствуйте! У меня засор.", "Добрий день! У мене засмічення.", "Hello! I have a blocked drain."),
  },
  {
    id: "urgent",
    cat: "",
    accent: true,
    image: "/media/stills/siarhei-tools.webp",
    title: L("Pilny wyjazd", "Срочный выезд", "Терміновий виїзд", "Urgent call-out"),
    lead: L(
      "Cieknie, zalewa sąsiadów albo nic nie spływa? Przyjeżdżam po Warszawie i okolicach z narzędziem i częściami, żeby naprawić od razu.",
      "Течёт, заливает соседей или ничего не уходит? Приезжаю по Варшаве и пригороду с инструментом и запчастями, чтобы починить сразу.",
      "Тече, заливає сусідів або нічого не стікає? Приїжджаю по Варшаві й передмістю з інструментом і запчастинами, щоб полагодити одразу.",
      "Leaking, flooding the neighbours or nothing drains? I come out across Warsaw and the suburbs with tools and parts to fix it on the spot.",
    ),
    points: [
      L("Warszawa i okolice", "Варшава и пригород", "Варшава й передмістя", "Warsaw and the suburbs"),
      L("Narzędzie i części przy sobie", "Инструмент и запчасти с собой", "Інструмент і запчастини з собою", "Tools and parts on board"),
      L("Napisz lub zadzwoń — ustalimy najbliższy termin", "Напишите или позвоните — договоримся о ближайшем времени", "Напишіть або зателефонуйте — домовимося про найближчий час", "Message or call and we'll agree the earliest time"),
    ],
    msg: L("Dzień dobry! Potrzebuję pilnie hydraulika.", "Здравствуйте! Срочно нужен сантехник.", "Добрий день! Терміново потрібен сантехнік.", "Hello! I need a plumber urgently."),
  },
  {
    id: "repair",
    cat: "mixers",
    accent: false,
    image: "/media/works/zlote-kabiny/01.webp",
    title: L("Naprawa i wymiana armatury", "Ремонт и замена сантехники", "Ремонт і заміна сантехніки", "Fixture repair & replacement"),
    lead: L(
      "Baterie, syfony, WC i stelaże, kabiny i systemy prysznicowe — naprawię albo wymienię na nowe.",
      "Смесители, сифоны, унитазы и инсталляции, душевые кабины и системы — починю или заменю на новые.",
      "Змішувачі, сифони, унітази та інсталяції, душові кабіни й системи — полагоджу або заміню на нові.",
      "Faucets, traps, toilets and concealed frames, shower enclosures and systems — repaired or replaced.",
    ),
    points: [
      L("Baterie, także podtynkowe", "Смесители, в том числе встроенные", "Змішувачі, зокрема вбудовані", "Faucets, concealed ones too"),
      L("WC podwieszane i mechanizmy w stelażach", "Подвесные унитазы и механизмы инсталляций", "Підвісні унітази та механізми інсталяцій", "Wall-hung toilets and frame mechanisms"),
      L("Kabiny, brodziki, deszczownie, silikon", "Кабины, поддоны, душевые стойки, силикон", "Кабіни, піддони, душові стійки, силікон", "Enclosures, trays, shower columns, silicone"),
    ],
    msg: L("Dzień dobry! Potrzebuję naprawy lub wymiany armatury.", "Здравствуйте! Нужен ремонт или замена сантехники.", "Добрий день! Потрібен ремонт або заміна сантехніки.", "Hello! I need a fixture repaired or replaced."),
  },
  {
    id: "filters",
    cat: "water",
    accent: false,
    image: "/media/works/filtry-wody-pitnej/cover.webp",
    title: L("Montaż filtrów", "Установка фильтров", "Встановлення фільтрів", "Water filters"),
    lead: L(
      "Filtry do wody pitnej, odwrócona osmoza i zmiękczacze — montaż, podłączenie i wymiana filtrów.",
      "Фильтры для питьевой воды, обратный осмос и умягчители — установка, подключение и замена фильтров.",
      "Фільтри для питної води, зворотний осмос і пом'якшувачі — встановлення, підключення та заміна фільтрів.",
      "Drinking-water filters, reverse osmosis and softeners — fitted, connected and cartridges replaced.",
    ),
    points: [
      L("Filtr pod zlewem", "Фильтр под мойкой", "Фільтр під мийкою", "Under-sink filter"),
      L("Odwrócona osmoza i zmiękczanie", "Обратный осмос и умягчение", "Зворотний осмос і пом'якшення", "Reverse osmosis and softening"),
      L("Wymiana filtrów", "Замена фильтров", "Заміна фільтрів", "Filter changes"),
    ],
    msg: L("Dzień dobry! Chcę zamontować filtr do wody.", "Здравствуйте! Хочу установить фильтр для воды.", "Добрий день! Хочу встановити фільтр для води.", "Hello! I'd like a water filter fitted."),
  },
] as const;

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
    q: L("Jak szybko przyjedziesz?", "Как быстро приедете?", "Як швидко приїдете?", "How fast can you come?"),
    a: L(
      "Robię pilne wyjazdy po Warszawie i okolicach. Napisz albo zadzwoń — ustalimy najbliższy możliwy termin.",
      "Делаю срочные выезды по Варшаве и пригороду. Напишите или позвоните — договоримся о ближайшем возможном времени.",
      "Роблю термінові виїзди по Варшаві й передмістю. Напишіть або зателефонуйте — домовимося про найближчий можливий час.",
      "I do urgent call-outs across Warsaw and the suburbs. Message or call and we'll agree the earliest possible time.",
    ),
  },
  {
    q: L("Czy masz części ze sobą?", "Запчасти у вас с собой?", "Запчастини у вас з собою?", "Do you bring the parts?"),
    a: L(
      "Tak, najczęściej potrzebne części mam przy sobie. Jeśli trzeba coś dokupić — kupię i przywiozę.",
      "Да, обычно нужные запчасти у меня с собой. Если нужно что-то докупить — куплю и привезу.",
      "Так, зазвичай потрібні запчастини в мене з собою. Якщо треба щось докупити — куплю й привезу.",
      "Yes, I usually have the parts with me. If something extra is needed, I'll buy it and bring it.",
    ),
  },
  {
    q: L("Czy dajesz gwarancję?", "Даёте гарантию?", "Даєте гарантію?", "Is there a warranty?"),
    a: L("Tak, na wykonane prace daję gwarancję.", "Да, на выполненные работы даю гарантию.", "Так, на виконані роботи даю гарантію.", "Yes, the work I do comes with a warranty."),
  },
];

export const contact = {
  eyebrow: L("Kontakt", "Контакты", "Контакти", "Contact"),
  title: L("Cieknie? Zapchane?", "Течёт? Засор?", "Тече? Засмічення?", "Leaking? Blocked?"),
  accent: L("Napisz teraz.", "Напишите сейчас.", "Напишіть зараз.", "Message me now."),
  sub: L(
    "Najszybciej — wyślij zdjęcie lub wideo problemu na WhatsApp albo Telegram. Odpisuję sam.",
    "Быстрее всего — пришлите фото или видео проблемы в WhatsApp или Telegram. Отвечаю сам.",
    "Найшвидше — надішліть фото чи відео проблеми у WhatsApp або Telegram. Відповідаю сам.",
    "Fastest: send a photo or video of the problem on WhatsApp or Telegram. I answer myself.",
  ),
  waGreeting: L("Dzień dobry! Potrzebuję hydraulika.", "Здравствуйте! Нужен сантехник.", "Добрий день! Потрібен сантехнік.", "Hello! I need a plumber."),
  orCall: L("albo zadzwoń", "или позвоните", "або зателефонуйте", "or call"),
  area: L("Warszawa i okolice", "Варшава и пригород", "Варшава й передмістя", "Warsaw & suburbs"),
};

export const pages = {
  works: {
    eyebrow: L("Realizacje", "Работы", "Роботи", "Work"),
    title: L("Pokazuję pracę,", "Показываю работу,", "Показую роботу,", "I show the work,"),
    accent: L("a nie obiecuję.", "а не обещаю.", "а не обіцяю.", "not promises."),
    sub: L(
      "Wybór realizacji z Instagrama @siarheihydraulik: krótkie wideo i zdjęcia z prawdziwych zleceń.",
      "Подборка работ из Instagram @siarheihydraulik: короткие видео и фото с реальных заказов.",
      "Добірка робіт з Instagram @siarheihydraulik: короткі відео й фото з реальних замовлень.",
      "A selection from Instagram @siarheihydraulik: short videos and photos from real jobs.",
    ),
    more: L("Więcej na Instagramie", "Больше в Instagram", "Більше в Instagram", "More on Instagram"),
    metaTitle: L("Realizacje", "Работы", "Роботи", "Work"),
  },
};

export type { Tx };
