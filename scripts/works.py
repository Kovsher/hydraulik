"""Source of truth for the portfolio: hand-picked posts from @siarheihydraulik.

Every title/note is a translation of the client's own Instagram caption (or of what the
photo plainly shows when the caption is only hashtags). Never invent facts here.

kind: "photos" (carousel / single photo) or "reel" (video).
media: Instagram code + image indexes; reels use the cover image + the video.
Languages: pl (default), ru, uk, en.
"""

CATEGORIES = {
    "clogs": dict(pl="Zatory i syfony", ru="Засоры и сифоны", uk="Засмічення та сифони", en="Blockages & traps"),
    "mixers": dict(pl="Baterie i armatura", ru="Смесители и сантехприборы", uk="Змішувачі та сантехприлади", en="Faucets & fixtures"),
    "toilets": dict(pl="WC i stelaże", ru="Унитазы и инсталляции", uk="Унітази та інсталяції", en="Toilets & frames"),
    "showers": dict(pl="Kabiny i prysznice", ru="Душевые", uk="Душові", en="Showers"),
    "water": dict(pl="Filtry wody", ru="Фильтры для воды", uk="Фільтри для води", en="Water filters"),
}

W = lambda pl, ru, uk, en: dict(pl=pl, ru=ru, uk=uk, en=en)  # noqa: E731

WORKS = [
    dict(slug="zlote-kabiny", kind="photos", cat="showers", code="CwPIjDYMpx1", feature=True, imgs=[2, 1, 0, 3, 4],
         title=W("Kabiny prysznicowe w złocie", "Душевые кабины в золоте", "Душові кабіни в золоті", "Gold-framed shower enclosures"),
         note=W("Montaż kabin prysznicowych o dowolnej złożoności i dowolnej wielkości.",
                "Монтаж душевых кабин любой сложности и любого размера.",
                "Монтаж душових кабін будь-якої складності та будь-якого розміру.",
                "Shower enclosures of any complexity and any size.")),
    dict(slug="zlota-armatura", kind="reel", cat="mixers", code="Dfpi_8NN3ta", feature=True,
         title=W("Armatura w kolorze złota", "Сантехника в золотом цвете", "Сантехніка в золотому кольорі", "Gold-finish fixtures"),
         note=W("Naprawa armatury w kolorze złota.", "Ремонт сантехники в золотом цвете.", "Ремонт сантехніки в золотому кольорі.", "Repairing gold-finish fixtures.")),
    dict(slug="zator-kret", kind="reel", cat="clogs", code="DS5NXQ_DbsF", feature=True,
         title=W("Zator, na który „Kret” nie pomógł", "Засор, который не взял «Крот»", "Засмічення, яке не взяв «Кріт»", "A clog the drain cleaner couldn't shift"),
         note=W("Ktoś zalał umywalkę środkiem do udrażniania — bez efektu. Zator usunięty mechanicznie.",
                "В раковину залили «Крот», но толку от него нет. Засор убран механически.",
                "У раковину залили «Кріт», але толку з нього немає. Засмічення прибрано механічно.",
                "Someone had poured drain cleaner into the basin with no effect. The clog was cleared mechanically.")),
    dict(slug="wc-podwieszane-grohe", kind="reel", cat="toilets", code="Dc0b_8ktfk5", feature=True,
         title=W("WC podwieszane GROHE", "Подвесной унитаз GROHE", "Підвісний унітаз GROHE", "GROHE wall-hung toilet"),
         note=W("Montaż podwieszanej miski z deską i przyciskiem GROHE.", "Установка подвесного унитаза с крышкой и кнопкой GROHE.",
                "Встановлення підвісного унітаза з кришкою та кнопкою GROHE.", "Installing a wall-hung bowl with a GROHE seat and flush plate.")),
    dict(slug="filtry-wody-pitnej", kind="reel", cat="water", code="DbK6ua8NKC1", feature=True,
         title=W("Filtry do wody pitnej", "Фильтры для питьевой воды", "Фільтри для питної води", "Drinking-water filters"),
         note=W("Montaż filtrów do wody pitnej w Warszawie.", "Устанавливаю фильтры для питьевой воды в Варшаве.", "Встановлюю фільтри для питної води у Варшаві.", "Fitting drinking-water filters in Warsaw.")),
    dict(slug="chemia-pogarsza-zator", kind="reel", cat="clogs", code="DO8-aRJDbps", feature=True,
         title=W("Chemia może pogorszyć zator", "Химия может усугубить засор", "Хімія може погіршити засмічення", "Chemicals can make a clog worse"),
         note=W("Uważaj ze środkami do udrażniania rur — często tylko pogarszają sprawę.",
                "Будьте внимательны со средствами для прочистки труб — часто они только усугубляют засор.",
                "Будьте уважні із засобами для прочищення труб — часто вони лише погіршують засмічення.",
                "Be careful with drain cleaners — they often just make the blockage worse.")),
    dict(slug="podtynkowa-grohe", kind="reel", cat="mixers", code="DGN4nRUofyv", feature=True,
         title=W("Naprawa baterii podtynkowej GROHE", "Ремонт встроенного смесителя GROHE", "Ремонт вбудованого змішувача GROHE", "GROHE concealed mixer repair"),
         note=W("Naprawa baterii podtynkowej GROHE.", "Ремонт встроенного смесителя GROHE.", "Ремонт вбудованого змішувача GROHE.", "Repairing a GROHE concealed mixer.")),
    dict(slug="syfon-prysznic-rewizja", kind="reel", cat="clogs", code="DQWKjt8DaQe", feature=True,
         title=W("Nowy syfon w kabinie + klapa rewizyjna", "Замена сифона в душевой + смотровой лючок", "Заміна сифона в душовій + оглядовий лючок", "New shower trap plus an access hatch"),
         note=W("Wymiana syfonu w kabinie prysznicowej i montaż klapy rewizyjnej, żeby następnym razem był łatwy dostęp.",
                "Заменил сифон в душевой кабине и установил смотровой лючок, чтобы в следующий раз был лёгкий доступ.",
                "Замінив сифон у душовій кабіні та встановив оглядовий лючок, щоб наступного разу був легкий доступ.",
                "Replaced the shower trap and fitted an access hatch so it's easy to reach next time.")),
    dict(slug="szafka-umywalka", kind="photos", cat="mixers", code="C4s_AgSITvU", imgs=[0, 1, 2, 3],
         title=W("Szafka z umywalką — nowe mocowanie", "Тумба с умывальником — новое крепление", "Тумба з умивальником — нове кріплення", "Vanity unit — re-mounted properly"),
         note=W("Szafka odpadła: cały ciężar wisiał na słabych uchwytach. Zamontowałem porządne mocowania do umywalki.",
                "Отвалилась тумба: вся нагрузка приходилась на слабые крепления. Переделал на нормальные крепления для умывальника.",
                "Відпала тумба: усе навантаження трималося на слабких кріпленнях. Переробив на нормальні кріплення для умивальника.",
                "The vanity had fallen off — all the weight hung on weak brackets. Re-mounted it on proper basin fixings.")),
    dict(slug="naprawa-kabiny", kind="photos", cat="showers", code="CylTUo3rPJ6", imgs=[0, 1],
         title=W("Naprawa kabiny prysznicowej", "Ремонт душевой кабины", "Ремонт душової кабіни", "Shower enclosure repair"),
         note=W("Naprawa kabiny prysznicowej w nowoczesnej łazience.", "Ремонт душевой кабины в современном санузле.",
                "Ремонт душової кабіни в сучасному санвузлі.", "Repairing a shower enclosure in a modern bathroom.")),
    dict(slug="deszczownia-grohe", kind="reel", cat="showers", code="De9nQXBt4bw",
         title=W("Wymiana deszczowni GROHE", "Замена душевой стойки GROHE", "Заміна душової стійки GROHE", "GROHE shower column swap"),
         note=W("Wymiana kolumny prysznicowej GROHE.", "Замена душевой стойки GROHE.", "Заміна душової стійки GROHE.", "Replacing a GROHE shower column.")),
    dict(slug="nowa-kabina", kind="reel", cat="showers", code="Ddv0UgVNPwk",
         title=W("Nowa kabina zamiast starej", "Новая душевая кабина вместо старой", "Нова душова кабіна замість старої", "New shower enclosure for an old one"),
         note=W("Wymieniam starą kabinę prysznicową na nową.", "Меняю старую душевую кабину на новую.", "Міняю стару душову кабіну на нову.", "Replacing an old shower enclosure with a new one.")),
    dict(slug="old-england", kind="reel", cat="mixers", code="DYhCCQUtc3i",
         title=W("Prysznic i WC w stylu Old England", "Душевая система и унитаз в стиле Old England", "Душова система та унітаз у стилі Old England", "Old England-style shower and WC"),
         note=W("System prysznicowy i toaleta w stylu retro.", "Душевая система и унитаз в стиле ретро.", "Душова система та унітаз у стилі ретро.", "A retro shower system and toilet.")),
    dict(slug="hansgrohe-polka", kind="reel", cat="mixers", code="DCzbC_fIFfJ",
         title=W("Bateria-półka hansgrohe z termostatem", "Смеситель-полочка hansgrohe с термостатом", "Змішувач-поличка hansgrohe з термостатом", "hansgrohe shelf mixer with thermostat"),
         note=W("Wymiana baterii hansgrohe w formie półki z termostatem.", "Замена смесителя hansgrohe в виде полочки с терморегулятором.",
                "Заміна змішувача hansgrohe у вигляді полички з терморегулятором.", "Replacing a hansgrohe shelf-style mixer with a thermostat.")),
    dict(slug="bateria-wiktorianska", kind="reel", cat="mixers", code="DHRK1Oeo0aQ",
         title=W("Bateria w stylu wiktoriańskim", "Смеситель в викторианском стиле", "Змішувач у вікторіанському стилі", "Victorian-style mixer"),
         note=W("Bateria w stylu wiktoriańskim.", "Приятный смеситель в викторианском стиле.", "Гарний змішувач у вікторіанському стилі.", "A handsome Victorian-style mixer.")),
    dict(slug="kabina-z-brodzikiem", kind="reel", cat="showers", code="DZZ7QxMN0Lt",
         title=W("Kabina z brodzikiem i systemem prysznicowym", "Кабина с поддоном и душевой системой", "Кабіна з піддоном і душовою системою", "Enclosure, tray and shower system"),
         note=W("Wymiana kabiny z brodzikiem oraz baterii z systemem prysznicowym.", "Замена душевой кабины с поддоном и смесителя с душевой системой.",
                "Заміна душової кабіни з піддоном і змішувача з душовою системою.", "New enclosure with tray, plus a mixer with a shower system.")),
    dict(slug="bateria-bez-nakretek", kind="reel", cat="mixers", code="DQ7hJgljc7h",
         title=W("Bateria bez widocznych nakrętek", "Смеситель без видимых гаек", "Змішувач без видимих гайок", "A mixer with no visible nuts"),
         note=W("Montaż baterii, w której nie widać nakrętek.", "Смеситель, в котором не видны гайки.", "Змішувач, у якому не видно гайок.", "A faucet whose nuts stay hidden.")),
    dict(slug="zmiekczanie-wody", kind="reel", cat="water", code="DVUe2jkDc3V",
         title=W("Zmiękczacz wody w mieszkaniu", "Система умягчения воды", "Система пом'якшення води", "Water softener in a flat"),
         note=W("Podłączenie systemu zmiękczania wody w mieszkaniu.", "Подключение системы умягчения воды в квартире.",
                "Підключення системи пом'якшення води у квартирі.", "Connecting a water-softening system in a flat.")),
    dict(slug="roca-wc-umywalka", kind="reel", cat="toilets", code="DSm2NmnDV8U",
         title=W("WC Roca z umywalką", "Унитаз Roca, совмещённый с умывальником", "Унітаз Roca, поєднаний з умивальником", "Roca WC with built-in basin"),
         note=W("Podwieszana toaleta połączona z umywalką Roca.", "Подвесной унитаз, совмещённый с умывальником Roca.",
                "Підвісний унітаз, поєднаний з умивальником Roca.", "A wall-hung Roca toilet combined with a hand basin.")),
    dict(slug="syfon-metal-plastik", kind="reel", cat="clogs", code="DX_kA_9NYT-",
         title=W("Metalowy syfon → plastikowy", "Металлический сифон → пластиковый", "Металевий сифон → пластиковий", "Metal trap swapped for plastic"),
         note=W("Metalowy syfon jest wrażliwy na agresywne środki do udrażniania, więc wymieniam go na plastikowy Geberit.",
                "Металлический сифон очень чувствителен к агрессивным средствам для прочистки — меняю на пластиковый Geberit.",
                "Металевий сифон дуже чутливий до агресивних засобів для прочищення — міняю на пластиковий Geberit.",
                "Metal traps don't cope with harsh drain cleaners, so I swap them for a plastic Geberit one.")),
    dict(slug="miekki-syfon", kind="reel", cat="clogs", code="DU5F-9ZDZNr",
         title=W("Miękki syfon umywalki", "Мягкий сифон умывальника", "М'який сифон умивальника", "Flexible basin trap"),
         note=W("Montaż miękkiego syfonu pod umywalką.", "Установка мягкого сифона под умывальником.", "Встановлення м'якого сифона під умивальником.", "Fitting a flexible trap under the basin.")),
    dict(slug="przeciek-kabiny", kind="reel", cat="showers", code="DMdg_dcoIaL",
         title=W("Przeciek spod kabiny", "Течь душевой кабины снизу", "Протікання душової кабіни знизу", "Leak under a shower enclosure"),
         note=W("Kabina przeciekała od spodu — znaleziona przyczyna i usunięty przeciek.",
                "Душевая кабина текла снизу — нашёл причину и устранил течь.",
                "Душова кабіна протікала знизу — знайшов причину й усунув протікання.",
                "The enclosure leaked from underneath — found the cause and stopped it.")),
]

# Extra stills (portraits, process, the "helpers"). code_index → output name.
STILLS = {
    "CwPIjDYMpx1_0": "siarhei-shower",      # Siarhei mounting a gold shower
    "C55Oz4NIRqk_0": "siarhei-selfie",      # in workwear
    "Cy5JbiiLiPg_0": "siarhei-tools",       # with tool cases in a lift
    "DNyFnIKWrN2_0": "siarhei-work",        # repairing a shower mixer
    "C2z3c8YoqBP_0": "clog-siphon",         # basin trap
}
