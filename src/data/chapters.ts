import type { ChapterEntry } from './types';

export const CHAPTERS: ChapterEntry[] = [
  {
    id: 'prologue',
    slug: 'prologue-obsidian-tower',
    book: 'prologue',
    chapterNumber: 0,
    roman: 'P',
    title: {
      ru: 'Тайная башня и обсидиановый котёл',
      en: 'The Secret Tower & Obsidian Cauldron',
      es: 'La torre secreta y el caldero de obsidiana',
    },
    subtitle: {
      ru: 'Пролог · Открытие свитка веков',
      en: 'Prologue · Opening the Scroll of Ages',
      es: 'Prólogo · La apertura del pergamino de los siglos',
    },
    setting: {
      ru: 'Алхимический санктум',
      en: 'Alchemical Sanctum',
      es: 'Santuario alquímico',
    },
    bibleRef: {
      ru: 'Пролог · ср. Еккл. 3:1',
      en: 'Prologue · cf. Eccl. 3:1',
      es: 'Prólogo · cf. Ecl. 3:1',
    },
    imageSrc: '/src/assets/images/panel_1.png',
    aspect: 'square',
    alt: {
      ru: 'Папа Варежка и Архимаг Тень вызывают голубой вихрь рун над обсидиановым котлом в тайной башне.',
      en: 'Pope Mittens and Archmage Shadow conjure a glowing cyan rune vortex over an obsidian cauldron inside their secret tower laboratory.',
      es: 'El Papa Manoplas y el Archimago Sombra invocan un vórtice rúnico azul sobre un caldero de obsidiana en su torre secreta.',
    },
    narration: {
      ru: 'В самой высокой башне замка, под витражами со следами лап, Папа Варежка и Архимаг Тень соединяют лапы над кибернетическим обсидиановым котлом. Из лазурного пара поднимается хроника всех библейских эпох.',
      en: 'Within the tallest citadel spire beneath stained-glass paw prints, Pope Mittens and Archmage Shadow raise their paws over a brass-piped obsidian cauldron. From its azure mist rises the complete chronicle of sacred ages.',
      es: 'En la torre más alta de la ciudadela, bajo vitrales de huellas felinas, el Papa Manoplas y el Archimago Sombra alzan sus patas sobre un caldero de obsidiana. De su niebla azul emerge la crónica entera de las edades sagradas.',
    },
    secondaryCaption: {
      ru: 'С этого пролога начинается путь двух чёрных котов от первого света Эдема до сияющих врат вечности.',
      en: 'Here begins the unbroken voyage of two black cats from the dawn of Eden to the radiant gates of eternity.',
      es: 'Aquí comienza el viaje continuo de ambos gatos negros desde el alba del Edén hasta las puertas radiantes de la eternidad.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Котёл прогрет. Открой же первую главу — от сотворения света.',
          en: 'The cauldron hums true. Unseal the first page—from the very birth of light.',
          es: 'El caldero vibra en calma. Abre la primera página, desde el nacimiento de la luz.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Вихрь слушается рун. Вступаем в Книгу Бытия, Ваше Святейшество.',
          en: 'The vortex obeys the runes. We step into Genesis, Your Holiness.',
          es: 'El vórtice obedece las runas. Entramos en el Génesis, Su Santidad.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Всему своё время, и время всякой вещи под небом — и свету, и тихому мурчанию».',
      en: '“To every thing there is a season, and a time to every purpose beneath the starry vault.”',
      es: '«Todo tiene su tiempo, y todo lo que se quiere bajo la bóveda estrellada tiene su hora».',
    },
    sfxLabel: { ru: 'ВЖУХ · РУНЫ!', en: 'FWOOSH · RUNES!', es: '¡ZAS · RUNAS!' },
    cornerPatch: {
      label: { ru: 'П', en: 'P', es: 'P' },
      leftPct: 2.2,
      topPct: 2.2,
      widthPct: 8.6,
      heightPct: 9.2,
    },
  },
  {
    id: 'creation-eden',
    slug: 'creation-and-eden',
    book: 'old',
    chapterNumber: 1,
    roman: 'I',
    title: {
      ru: 'Сотворение света и сад Эдема',
      en: 'Creation & the Garden of Eden',
      es: 'La Creación y el jardín del Edén',
    },
    subtitle: {
      ru: 'Книга Бытия · Рассвет первой эпохи',
      en: 'Genesis · Dawn of the First Age',
      es: 'Génesis · El alba de la primera era',
    },
    setting: {
      ru: 'Кристальный сад',
      en: 'Crystalline Garden',
      es: 'Jardín cristalino',
    },
    bibleRef: {
      ru: 'Бытие 1:3; 3:1–6',
      en: 'Genesis 1:3; 3:1–6',
      es: 'Génesis 1:3; 3:1–6',
    },
    imageSrc: '/src/assets/images/chapter_creation_eden_1798026722437.jpg',
    aspect: 'landscape',
    alt: {
      ru: 'Папа Варежка и Архимаг Тень стоят у Древа Познания под звёздными созвездиями в Эдемском саду.',
      en: 'Pope Mittens and Archmage Shadow stand beside the Tree of Knowledge beneath glowing constellations in Eden.',
      es: 'El Papa Manoplas y el Archimago Sombra aguardan junto al Árbol del Conocimiento bajo constelaciones brillantes en el Edén.',
    },
    narration: {
      ru: 'Когда зажёгся первый луч, звёзды сложились в созвездия над мозаичной тропой. Посреди Эдема сиял плод, охраняемый изумрудно-латунным змеем, чьи кольца тихо позвякивали меж хрустальных ветвей.',
      en: 'As the first ray broke the dark, constellations ignited above the curving mosaic path. At the heart of Eden shone a glowing fruit coiled by a brass-and-emerald serpent beneath crystalline trees.',
      es: 'Al encenderse el primer rayo, las constelaciones ardieron sobre el sendero de mosaicos. En el corazón del Edén brillaba el fruto custodiado por una serpiente de bronce y esmeralda.',
    },
    secondaryCaption: {
      ru: 'Даже в раю чёрные коты знали главное правило: не всякую блестящую вещь стоит сбивать лапой со стола.',
      en: 'Even in paradise, wise black cats knew the first law: not every gleaming sphere should be batted off its branch.',
      es: 'Incluso en el paraíso, los gatos sabios conocían la primera ley: no toda esfera brillante debe empujarse con la pata.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Смотри, но не трогай, Тень. Это яблоко пахнет хлопотами.',
          en: 'Admire, do not bat, Shadow. That apple smells of centuries of trouble.',
          es: 'Contempla, pero no la toques, Sombra. Esa manzana huele a problemas eternos.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Но какой свет… Небеса только что записали первую формулу магии.',
          en: 'Yet behold its glow… the heavens have just inscribed the very first rune.',
          es: 'Pero mira su fulgor… los cielos acaban de escribir la primera runa.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«И сказал Бог: да будет свет. И стал свет — и легла тень бархатного хвоста».',
      en: '“And God said, Let there be light: and there was light—and beside it, two silent shadows.”',
      es: '«Y dijo Dios: Sea la luz; y fue la luz, y junto a ella reposaron dos sombras serenas».',
    },
  },
  {
    id: 'noahs-ark',
    slug: 'noahs-ark',
    book: 'old',
    chapterNumber: 2,
    roman: 'II',
    title: {
      ru: 'Ноев ковчег и звёздная радуга',
      en: 'The Ark Under the Starry Rainbow',
      es: 'El arca bajo el arcoíris estelar',
    },
    subtitle: {
      ru: 'Книга Бытия · Великий Потоп и Завет',
      en: 'Genesis · The Great Flood & Covenant',
      es: 'Génesis · El Diluvio y la alianza',
    },
    setting: {
      ru: 'Бурное полночное море',
      en: 'Tempestuous Midnight Sea',
      es: 'Mar tempestuoso de medianoche',
    },
    bibleRef: {
      ru: 'Бытие 6:19; 9:13',
      en: 'Genesis 6:19; 9:13',
      es: 'Génesis 6:19; 9:13',
    },
    imageSrc: '/src/assets/images/panel_4.png',
    aspect: 'square',
    alt: {
      ru: 'Папа Варежка и Архимаг Тень стоят на носу готического ковчега, пока пары зверей поднимаются по трапу под радугой.',
      en: 'Pope Mittens and Archmage Shadow stand at the bow of a gothic ark as pairs of animals ascend the ramp under a starry rainbow.',
      es: 'El Papa Manoplas y el Archimago Sombra custodian la proa del arca gótica mientras las parejas de animales suben bajo el arcoíris.',
    },
    narration: {
      ru: 'Когда небесные хляби разверзлись, по мозаичному трапу попарно взошли совы, волки, олени и черепахи. На носу готического ковчега с витражными иллюминаторами стояли два чёрных кормчих.',
      en: 'When the heavens poured without cease, owls, wolves, deer, and tortoises climbed the gangplank two by two. At the lantern-lit prow stood the twin black captains beneath a luminous rainbow.',
      es: 'Cuando se abrieron las compuertas del cielo, búhos, lobos, ciervos y tortugas subieron por parejas. En la proa del arca gótica velaban ambos capitanes negros bajo un arcoíris luminoso.',
    },
    secondaryCaption: {
      ru: 'Воды не коснулись ни единого сухого уса, покуда в небе не зажглась семицветная дуга мира.',
      en: 'Not a single whisker dampened in despair until the seven-hued arch of peace crowned the storm.',
      es: 'Ni un solo bigote se rindió a la tormenta hasta que el arco de siete colores coronó el horizonte.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Проверь список: совы, волки, черепахи… И запас сушёной рыбы в трюме.',
          en: 'Verify the manifest: owls, wolves, tortoises… and the dried-fish hold.',
          es: 'Revisa el registro: búhos, lobos, tortugas… y la bodega de pescado seco.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Дождь стихает. Над волнами уже пылает знак Завета.',
          en: 'The squall recedes. The covenant arch already blazes across the night.',
          es: 'La borrasca cede. El arco de la alianza ya arde sobre la noche.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Я полагаю радугу Мою в облаке, чтобы она была знамением завета между Мною и землёю».',
      en: '“I do set my bow in the cloud, and it shall be for a token of a covenant.”',
      es: '«Mi arco he puesto en las nubes, el cual será por señal del pacto».',
    },
  },
  {
    id: 'babel',
    slug: 'tower-of-babel',
    book: 'old',
    chapterNumber: 3,
    roman: 'III',
    title: {
      ru: 'Кибер-зиккурат Вавилона',
      en: 'The Cyber-Ziggurat of Babel',
      es: 'El zigurat cibernético de Babel',
    },
    subtitle: {
      ru: 'Книга Бытия · Смешение языков',
      en: 'Genesis · The Confusion of Tongues',
      es: 'Génesis · La confusión de las lenguas',
    },
    setting: {
      ru: 'Балкон среди молний',
      en: 'Storm-Lit Balcony',
      es: 'Balcón bajo la tormenta',
    },
    bibleRef: {
      ru: 'Бытие 11:4–9',
      en: 'Genesis 11:4–9',
      es: 'Génesis 11:4–9',
    },
    imageSrc: '/src/assets/images/panel_5.png',
    aspect: 'square',
    alt: {
      ru: 'Папа Варежка и Архимаг Тень на высоком балконе наблюдают, как молнии бьют в спиральный Вавилонский зиккурат.',
      en: 'Pope Mittens and Archmage Shadow watch from a high carved balcony as cyan lightning and fire strike the spiraling ziggurat of Babel.',
      es: 'El Papa Manoplas y el Archimago Sombra observan desde un balcón cómo los rayos golpean el zigurat espiral de Babel.',
    },
    narration: {
      ru: 'Возгордившись, строители возвели спиральную башню из камня, латуни и неона к самому небу. Но вихрь небесный обрушил голубые молнии и огненный дождь, рассеяв зверей по ступеням.',
      en: 'Swollen with ambition, the builders raised a spiraling ziggurat of stone, brass, and neon toward the stars. Then cyan lightning and fire split the clouds, confounding every speech upon the stairs.',
      es: 'Llenos de orgullo, los constructores alzaron un zigurat espiral de piedra, bronce y neón hacia las estrellas. Entonces el rayo cian y el fuego quebraron las nubes y confundieron toda lengua.',
    },
    secondaryCaption: {
      ru: 'Лишь коты сохранили взаимопонимание: одно протяжное «мяу» звучит одинаково на всех наречиях.',
      en: 'Only the felines kept a common tongue—a single serene “meow” translates across every empire.',
      es: 'Solo los felinos conservaron un idioma común: un sereno «miau» se entiende en todos los reinos.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Вот и цена гордыни. Медведи уже не понимают зайцев!',
          en: 'Behold the toll of pride—the bears no longer understand the rabbits!',
          es: 'He aquí el precio de la soberbia: ¡los osos ya no entienden a los conejos!',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'На то нам и нужен перевод. Эта книга выйдет сразу на трёх языках.',
          en: 'All the more reason for translation. Our chronicle shall speak in three tongues.',
          es: 'Razón de más para traducir. Nuestra crónica hablará en tres idiomas.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Посему дано ему имя: Вавилон, ибо там смешал Господь язык всей земли».',
      en: '“Therefore is the name of it called Babel; because there the Lord confounded the language.”',
      es: '«Por esto fue llamado el nombre de ella Babel, porque allí confundió Dios el lenguaje de toda la tierra».',
    },
    sfxLabel: { ru: 'ГРОХОТ · ХАОС!', en: 'KRAKOOM · CHAOS!', es: '¡TRUENO · CAOS!' },
  },
  {
    id: 'burning-bush',
    slug: 'burning-bush-tablets',
    book: 'old',
    chapterNumber: 4,
    roman: 'IV',
    title: {
      ru: 'Неопалимая купина и Скрижали',
      en: 'The Burning Bush & Sacred Tablets',
      es: 'La zarza ardiente y las Tablas',
    },
    subtitle: {
      ru: 'Книга Исход · Огонь Завета на горе Синай',
      en: 'Exodus · Covenant Fire upon Sinai',
      es: 'Éxodo · El fuego de la alianza en el Sinaí',
    },
    setting: {
      ru: 'Мозаичная вершина Синая',
      en: 'Mosaic Crest of Sinai',
      es: 'Cumbre mosaica del Sinaí',
    },
    bibleRef: {
      ru: 'Исход 3:2; 20:1–17',
      en: 'Exodus 3:2; 20:1–17',
      es: 'Éxodo 3:2; 20:1–17',
    },
    imageSrc: '/src/assets/images/chapter_burning_bush_1798033611482.jpg',
    aspect: 'landscape',
    alt: {
      ru: 'Иллюстрация: Папа Варежка и Архимаг Тень стоят по обе стороны пылающей золотисто-лазурной купины и двух рунических скрижалей под звёздным небом.',
      en: 'Gothic comic illustration: Pope Mittens and Archmage Shadow standing beside the blazing gold-and-cyan Burning Bush and twin rune-carved covenant tablets.',
      es: 'Ilustración gótica: el Papa Manoplas y el Archimago Sombra flanquean la zarza ardiente dorada y cian junto a las dos tablas rúnicas.',
    },
    narration: {
      ru: 'Посреди ночной пустыни, у подножия витражной вершины, куст пылал холодным неон-золотым пламенем, но не сгорал. Между его ветвями парили две каменные скрижали со светящимися заповедями.',
      en: 'In the midnight wilderness beneath a paw-rose peak, a thornbush blazed with gold and cyan flame yet remained unconsumed. Between its branches floated twin rune tablets of the Law.',
      es: 'En el desierto nocturno, bajo una cumbre con vitrales, una zarza ardía en llamas doradas y cian sin consumirse. Entre sus ramas flotaban las dos tablas de la Ley.',
    },
    secondaryCaption: {
      ru: 'Десять строк высечены не чернилами, а самой тишиной ночного неба.',
      en: 'Ten lines carved not in mortal ink, but in the luminous stillness of the desert night.',
      es: 'Diez líneas grabadas no con tinta mortal, sino en la quietud luminosa de la noche.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Сними сандалии… то есть бархатные подушечки держи бережно. Земля свята.',
          en: 'Tread lightly upon your velvet paws, Archmage—this mosaic is holy ground.',
          es: 'Pisa con respeto sobre tus patas de terciopelo, Archimago: este suelo es sagrado.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Огонь горит, но шерсть не пахнет дымом. Значит, пора к морю.',
          en: 'The flame roars yet leaves not a single whisker singed. Toward the sea, then.',
          es: 'La llama ruge sin chamuscar un solo bigote. Rumbo al mar, entonces.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Куст горит огнём, но не сгорает — сними обувь твою с ног твоих».',
      en: '“The bush burned with fire, and the bush was not consumed.”',
      es: '«La zarza ardía en fuego, y la zarza no se consumía».',
    },
  },
  {
    id: 'red-sea',
    slug: 'parting-red-sea-of-milk',
    book: 'old',
    chapterNumber: 5,
    roman: 'V',
    title: {
      ru: 'Разделение Чермного моря молока',
      en: 'Parting the Red Sea of Milk',
      es: 'La división del Mar Rojo de leche',
    },
    subtitle: {
      ru: 'Книга Исход · Чудо расступившихся волн',
      en: 'Exodus · Miracle of the Parted Waves',
      es: 'Éxodo · El milagro de las olas partidas',
    },
    setting: {
      ru: 'Мозаичный берег',
      en: 'The Mosaic Shoreline',
      es: 'La orilla de mosaicos',
    },
    bibleRef: {
      ru: 'Исход 14:21–22',
      en: 'Exodus 14:21–22',
      es: 'Éxodo 14:21–22',
    },
    imageSrc: '/src/assets/images/panel_3.png',
    aspect: 'square',
    alt: {
      ru: 'Архимаг Тень поднимает сияющий посох и разделяет гигантские стены белого молока рядом с Папой Варежкой и зверями.',
      en: 'Archmage Shadow lifts his glowing staff to part towering walls of white milk as silver fish leap before Pope Mittens and astonished animals.',
      es: 'El Archimago Sombra alza su báculo resplandeciente para dividir muros de leche blanca junto al Papa Manoplas y los animales.',
    },
    narration: {
      ru: 'Вскинув кристальный посох над плиткой берега, Архимаг Тень рассек безбрежное море тёплого молока на две ревущие стены. Серебряные рыбы взлетали в воздух, а ежи, зайцы и лягушки замерли в изумлении.',
      en: 'Raising his crystal-crowned brass staff above the tiled shore, Archmage Shadow cleaved the boundless sea of milk into towering alabaster walls as silver fish leaped past astonished woodland beasts.',
      es: 'Alzando su báculo de cristal sobre la orilla de mosaicos, el Archimago Sombra partió el mar de leche en altos muros blancos mientras los peces saltaban ante los animales atónitos.',
    },
    secondaryCaption: {
      ru: 'Никогда ещё пустыня не видела столь заманчивого и величавого переправы.',
      en: 'Never had the wilderness beheld a crossing at once so solemn and so irresistibly creamy.',
      es: 'Nunca el desierto había contemplado una travesía tan solemne y a la vez tan tentadora.',
    },
    dialogue: [
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Расступитесь, молочные волны!',
          en: 'Part, O walls of milk!',
          es: '¡Abríos, olas de leche!',
        },
      },
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Идём быстро… пока никто не вылакал дорогу!',
          en: 'Walk briskly… before anyone laps the path!',
          es: '¡De prisa… antes de que se beban el camino!',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Простри жезл твой на море и раздели его — и пройдут по стенам белых вод».',
      en: '“Stretch out thine hand over the sea, and divide it into crystal-white arches.”',
      es: '«Extiende tu vara sobre el mar y divídelo en altas murallas de espuma blanca».',
    },
    overlayBubbles: [
      {
        id: 'redsea-shadow',
        speaker: 'shadow',
        text: {
          ru: 'Расступитесь, волны молока!',
          en: 'Part, O waves of milk!',
          es: '¡Abríos, olas de leche!',
        },
        leftPct: 48.2,
        topPct: 22.8,
        widthPct: 22.8,
        heightPct: 12.2,
        tailSide: 'bottom-left',
      },
      {
        id: 'redsea-mittens',
        speaker: 'mittens',
        text: {
          ru: 'Только не пейте дорогу!',
          en: 'Do not lap the path!',
          es: '¡No bebáis el camino!',
        },
        leftPct: 74.2,
        topPct: 37.8,
        widthPct: 23.0,
        heightPct: 14.2,
        tailSide: 'bottom-center',
      },
    ],
  },
  {
    id: 'david-goliath',
    slug: 'david-and-goliath',
    book: 'old',
    chapterNumber: 6,
    roman: 'VI',
    title: {
      ru: 'Давид и кибер-Голиаф',
      en: 'David & the Bronze Automaton',
      es: 'David y el autómata Goliat',
    },
    subtitle: {
      ru: '1 Царств · Малая праща против исполина',
      en: '1 Samuel · A Small Sling Against the Giant',
      es: '1 Samuel · Una honda pequeña contra el gigante',
    },
    setting: {
      ru: 'Долина готических акведуков',
      en: 'Valley of Gothic Viaducts',
      es: 'Valle de los viaductos góticos',
    },
    bibleRef: {
      ru: '1 Царств 17:45–50',
      en: '1 Samuel 17:45–50',
      es: '1 Samuel 17:45–50',
    },
    imageSrc: '/src/assets/images/chapter_david_goliath_1798026724326.jpg',
    aspect: 'landscape',
    alt: {
      ru: 'Папа Варежка благословляет, а Архимаг Тень раскручивает золотую пращу с молнией против колоссального бронзового Голиафа.',
      en: 'Pope Mittens offers a blessing while Archmage Shadow whirls a radiant golden sling against a colossal bronze-and-neon Goliath automaton.',
      es: 'El Papa Manoplas bendice mientras el Archimago Sombra gira una honda dorada frente al colosal autómata Goliat de bronce y neón.',
    },
    narration: {
      ru: 'Над мозаичными руинами поднялся колосс из бронзы, обсидиана и фиолетовых рун. Но у Архимага нашлась золотая праща, а у Папы Варежки — благословение и точный прицел.',
      en: 'Above the mosaic viaducts towered a bronze-and-obsidian colossus veined with violet runes. Yet Archmage Shadow spun a golden sling alight with cyan lightning while Pope Mittens raised his paw in calm blessing.',
      es: 'Sobre los viaductos de mosaico se alzó un coloso de bronce y obsidiana surcado de runas violeta. Pero el Archimago Sombra hizo girar su honda dorada entre relámpagos cian mientras el Papa bendecía el tiro.',
    },
    secondaryCaption: {
      ru: 'Даже самый грозный великан падает, когда в цель летит камень веры и кошачьей ловкости.',
      en: 'Even the mightiest automaton yields to one well-aimed stone of faith and feline grace.',
      es: 'Incluso el gigante más temible cae ante una piedra certera de fe y agilidad felina.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Бей прямо в фиолетовый кристалл на груди — и не моргай.',
          en: 'Aim straight for the violet core—and keep your amber eyes steady.',
          es: 'Apunta directo al núcleo violeta… y no parpadees.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Камень заряжен звёздной дугой. Сейчас этот собор на ножках приляжет.',
          en: 'The stone sings with starlight. That walking spire is about to take a nap.',
          es: 'La piedra vibra con luz estelar. Esta torre con patas va a echarse una siesta.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Ты идёшь против меня с мечом и копьём, а я иду против тебя во имя Господа».',
      en: '“Thou comest to me with a sword and spear; I come with a sling and steadfast heart.”',
      es: '«Tú vienes a mí con espada y lanza; mas yo vengo con una honda y corazón firme».',
    },
  },
  {
    id: 'daniels-den',
    slug: 'daniel-in-lions-den',
    book: 'old',
    chapterNumber: 7,
    roman: 'VII',
    title: {
      ru: 'Даниил во рву львином',
      en: 'Daniel in the Lions’ Den',
      es: 'Daniel en el foso de los leones',
    },
    subtitle: {
      ru: 'Книга пророка Даниила · Ночной круг стражей',
      en: 'Daniel · Night Watch of the Lions',
      es: 'Daniel · Vigilia nocturna de los leones',
    },
    setting: {
      ru: 'Сводчатый ров под звездой',
      en: 'Starlit Vaulted Den',
      es: 'Foso abovedado bajo la estrella',
    },
    bibleRef: {
      ru: 'Даниил 6:16–22',
      en: 'Daniel 6:16–22',
      es: 'Daniel 6:16–22',
    },
    imageSrc: '/src/assets/images/chapter_daniels_den_1798033611762.jpg',
    aspect: 'landscape',
    alt: {
      ru: 'Иллюстрация: Папа Варежка и Архимаг Тень спокойно стоят в золотом круге света под сводом, окружённые четырьмя мирными львами с янтарными глазами.',
      en: 'Gothic comic illustration: Pope Mittens and Archmage Shadow stand peacefully inside a golden beam of starlight surrounded by four resting lions with amber eyes.',
      es: 'Ilustración gótica: el Papa Manoplas y el Archimago Sombra reposan bajo un haz dorado rodeados por cuatro leones serenos de ojos ámbar.',
    },
    narration: {
      ru: 'В глубоком готическом рву во тьме зажглись четыре пары львиных глаз. Но стоило лучу света упасть сквозь витражный купол, как цари зверей признали в чёрных котах младших родичей и сомкнули пасти.',
      en: 'Within the sunken gothic vault four pairs of amber lion eyes burned through the dark. Yet beneath the cobalt beam of the paw-rose skylight, the great beasts recognized their kin and kept gentle peace.',
      es: 'En el hondo foso gótico ardieron cuatro pares de ojos ámbar. Pero bajo el haz cobalto del vitral estelar, los grandes leones reconocieron a sus parientes felinos y guardaron serena paz.',
    },
    secondaryCaption: {
      ru: 'Кошачья дипломатия воистину творит чудеса даже в самом тёмном подземелье.',
      en: 'Feline kinship turns even the darkest dungeon into a quiet midnight cloister.',
      es: 'El parentesco felino convierte hasta el calabozo más oscuro en un claustro apacible.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Мир вам, старшие братья. В этом доме все мы — семейства кошачьих.',
          en: 'Peace be with you, elder brothers. Beneath this vault we are all one pride.',
          es: 'La paz sea con vosotros, hermanos mayores. Bajo esta bóveda somos un solo clan.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Смотрите, один уже дремлет. До рассвета никто не проронит ни рыка.',
          en: 'See, the nearest one purrs already. No roar shall trouble us before dawn.',
          es: 'Mira, el más cercano ya ronronea. Ningún rugido nos molestará hasta el alba.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Бог мой послал Ангела Своего и заградил пасть львам, и они не повредили мне».',
      en: '“My God hath sent his angel, and hath shut the lions’ mouths, that they have not hurt me.”',
      es: '«Mi Dios envió su ángel, el cual cerró la boca de los leones, para que no me hiciesen daño».',
    },
  },
  {
    id: 'jonah-whale',
    slug: 'jonah-and-leviathan',
    book: 'old',
    chapterNumber: 8,
    roman: 'VIII',
    title: {
      ru: 'Иона и кибер-левиафан',
      en: 'Jonah & the Cathedral Leviathan',
      es: 'Jonás y el leviatán catedralicio',
    },
    subtitle: {
      ru: 'Книга пророка Ионы · Три ночи во чреве бездны',
      en: 'Jonah · Three Nights in the Deep',
      es: 'Jonás · Tres noches en el abismo',
    },
    setting: {
      ru: 'Собор в пасти кита',
      en: 'Nave Within the Whale',
      es: 'Nave dentro de la ballena',
    },
    bibleRef: {
      ru: 'Иона 1:17; 2:10',
      en: 'Jonah 1:17; 2:10',
      es: 'Jonás 1:17; 2:10',
    },
    imageSrc: '/src/assets/images/chapter_jonah_whale_1798026726235.jpg',
    aspect: 'landscape',
    alt: {
      ru: 'Гигантский кит-левиафан с готическим собором внутри пасти выныривает из грозового моря; внутри стоят Папа Варежка и Архимаг Тень с фонарём.',
      en: 'A colossal cyber-gothic leviathan whale breaches under lightning, its jaws glowing like a cathedral nave where Pope Mittens and Archmage Shadow stand with a lantern.',
      es: 'Un colosal leviatán cibergótico emerge bajo rayos; sus fauces brillan como una nave catedralicia donde aguardan el Papa Manoplas y el Archimago Sombra con un farol.',
    },
    narration: {
      ru: 'В ревущем шторме распахнулась пасть колоссального кита-левиафана, а внутри, вместо мрака, сиял тёплый готический неф со свечами и витражами. Архимаг поднял фонарь, чтобы осветить дорогу пророку.',
      en: 'Out of lightning-torn waves breached a monumental bronze-ribbed leviathan. Yet its cavern shone like a warm candlelit cathedral nave, where Archmage Shadow raised his brass lantern toward the storm.',
      es: 'Entre olas partidas por el rayo emergió un leviatán colosal de costillas de bronce. Pero su interior brillaba como una nave gótica iluminada por velas, donde Sombra alzó su farol hacia la tormenta.',
    },
    secondaryCaption: {
      ru: 'Порой самый надёжный приют прячется там, где все ожидают погибели.',
      en: 'Sometimes the safest sanctuary awaits inside the very deep we feared to enter.',
      es: 'A veces el refugio más seguro aguarda en lo profundo que temíamos cruzar.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Признаться, здесь превосходная акустика. И ни капли дождя.',
          en: 'Truth be told, the acoustics are remarkable—and wonderfully dry.',
          es: 'A decir verdad, la acústica es sublime… y está maravillosamente seco.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Через три дня и три ночи он высадит нас на берег. Держим фонарь выше.',
          en: 'In three nights he returns us to the shore. Keep the lantern high.',
          es: 'En tres noches nos devolverá a la costa. Mantengamos alto el farol.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Из чрева преисподней я возопил — и Ты услышал голос мой».',
      en: '“Out of the belly of the deep cried I, and thou heardest my voice.”',
      es: '«Desde el seno del abismo clamé, y mi voz oíste».',
    },
  },
  {
    id: 'nativity',
    slug: 'star-of-nativity',
    book: 'new',
    chapterNumber: 9,
    roman: 'IX',
    title: {
      ru: 'Вифлеемская звезда (Рождество)',
      en: 'The Star of Nativity',
      es: 'La estrella de la Natividad',
    },
    subtitle: {
      ru: 'Новый Завет · Тихий свет над яслями',
      en: 'New Testament · Quiet Light Over the Manger',
      es: 'Nuevo Testamento · Luz serena sobre el pesebre',
    },
    setting: {
      ru: 'Звёздный грот',
      en: 'Starlit Stone Grotto',
      es: 'Gruta de piedra estrellada',
    },
    bibleRef: {
      ru: 'Лука 2:7–14; Матфей 2:2',
      en: 'Luke 2:7–14; Matthew 2:2',
      es: 'Lucas 2:7–14; Mateo 2:2',
    },
    imageSrc: '/src/assets/images/chapter_nativity_1798026727235.jpg',
    aspect: 'landscape',
    alt: {
      ru: 'Восьмиконечная Вифлеемская звезда светит сквозь готическую арку на золотого котёнка в яслях рядом с Папой Варежкой и Архимагом Тенью.',
      en: 'An eight-pointed Bethlehem star beams into a mosaic stone grotto where Pope Mittens and Archmage Shadow keep vigil beside a haloed golden kitten in a manger.',
      es: 'Una estrella de Belén de ocho puntas ilumina la gruta de mosaicos donde el Papa Manoplas y el Archimago Sombra velan un gatito dorado con aureola.',
    },
    narration: {
      ru: 'В тихую ночь восьмиконечная звезда пронзила звёздный вихрь золотым и лазурным светом. Под мозаичными сводами у тёплых яслей, где дремал сияющий золотистый котёнок, замерли овечки, голуби, совы и два чёрных волхва.',
      en: 'On a silent night an eight-pointed star pierced the swirling sky in gold and cyan. Beneath vaulted mosaic arches, gentle lambs, doves, owls, and two reverent black cats watched over a glowing golden kitten in the manger.',
      es: 'En la noche silenciosa una estrella de ocho puntas rasgó el cielo en oro y cian. Bajo los arcos de mosaico, corderos, palomas, búhos y dos gatos negros reverentes velaron a un gatito dorado en el pesebre.',
    },
    secondaryCaption: {
      ru: 'Архимаг принёс кадило с ладаном, а Папа Варежка — благословение и тёплую тишину.',
      en: 'Shadow brought an ornate censer of frankincense; Pope Mittens brought solemn peace and hush.',
      es: 'Sombra trajo el incensario de bronce; el Papa Manoplas ofreció paz y silencio.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Тише, братья… Новый Завет начинается с самого тёплого света.',
          en: 'Softly, Archmage… the New Testament begins with the gentlest light.',
          es: 'En silencio, Archimago… el Nuevo Testamento nace con la luz más tibia.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Я прочитал все звёзды неба — и ни одна ещё не сияла так ярко.',
          en: 'I have charted every star in the vault—none ever burned with grace like this.',
          es: 'He leído cada estrella de la bóveda; ninguna brilló jamás con tanta gracia.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Слава в вышних Богу, и на земле мир, в человеках — и в котах — благоволение».',
      en: '“Glory to God in the highest, and on earth peace and gentle goodwill.”',
      es: '«Gloria a Dios en las alturas, y en la tierra paz y buena voluntad».',
    },
  },
  {
    id: 'last-supper',
    slug: 'last-supper-twelve-breeds',
    book: 'new',
    chapterNumber: 10,
    roman: 'X',
    title: {
      ru: 'Тайная вечеря двенадцати пород',
      en: 'The Last Supper of Twelve Breeds',
      es: 'La Última Cena de las doce razas',
    },
    subtitle: {
      ru: 'Евангелия · Трапеза в готическом соборе',
      en: 'Gospels · Banquet in the Gothic Cathedral',
      es: 'Evangelios · Banquete en la catedral gótica',
    },
    setting: {
      ru: 'Великий готический собор',
      en: 'Grand Gothic Cathedral',
      es: 'Gran catedral gótica',
    },
    bibleRef: {
      ru: 'Матфей 26:20–28',
      en: 'Matthew 26:20–28',
      es: 'Mateo 26:20–28',
    },
    imageSrc: '/src/assets/images/panel_2.png',
    aspect: 'square',
    alt: {
      ru: 'Папа Варежка и Архимаг Тень сидят в центре длинного дубового стола среди двенадцати котов-апостолов разных пород с кубками лилового вина.',
      en: 'Pope Mittens and Archmage Shadow sit at the center of a long cathedral table surrounded by twelve feline apostles of diverse breeds with glowing purple wine goblets.',
      es: 'El Papa Manoplas y el Archimago Sombra presiden la mesa gótica rodeados de doce gatos apóstoles con cálices de vino violeta.',
    },
    narration: {
      ru: 'В центре длинного дубового стола под витражами со следами лап восседали два чёрных наставника. Вокруг собрались двенадцать апостолов — персидский, вислоухий, сиамский и полосатые — перед фарфоровыми тарелками и кубками сияющего аметистового вина.',
      en: 'At the center of a long oak refectory table beneath paw-print rose windows sat the two black sovereigns, flanked by twelve feline apostles—Persian, Scottish Fold, Siamese, and tabby—over goblets of luminous violet wine.',
      es: 'En el centro de la larga mesa de roble bajo vitrales de huellas se sentaban ambos maestros negros junto a doce apóstoles felinos —persa, escocés, siamés y atigrados— ante cálices de vino violeta.',
    },
    secondaryCaption: {
      ru: 'Вопросы за столом звучат серьёзно, но главная тайна проста: кто первым доберётся до сметаны?',
      en: 'Solemn whispers cross the candles—yet one riddle remains: whose saucer glows brightest?',
      es: 'Las preguntas cruzan las velas en voz baja, pero una duda persiste sobre la mesa.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Сиамский апостол (слева)', en: 'Siamese Apostle (left)', es: 'Apóstol siamés (izq.)' },
        line: {
          ru: 'Кто же оставил след на скатерти?',
          en: 'Who stepped upon the linen?',
          es: '¿Quién dejó huella en el mantel?',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Сиамский апостол (справа)', en: 'Siamese Apostle (right)', es: 'Apóstol siamés (der.)' },
        line: {
          ru: 'Неужели один из нас прольёт вино?',
          en: 'Surely not one of us spills wine?',
          es: '¿Acaso alguno derramará el cáliz?',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Истинно говорю вам: один из двенадцати мурчит громче прочих у фарфорового блюда».',
      en: '“Verily, one among the twelve purrs loudest beside the porcelain plate.”',
      es: '«De cierto os digo que uno de los doce ronronea más fuerte junto al plato de porcelana».',
    },
    overlayBubbles: [
      {
        id: 'supper-left',
        speaker: 'apostle_left',
        text: {
          ru: 'Кто оставил след у чаши?',
          en: 'Who touched the chalice?',
          es: '¿Quién tocó el cáliz?',
        },
        leftPct: 14.5,
        topPct: 24.4,
        widthPct: 23.0,
        heightPct: 14.2,
        tailSide: 'bottom-right',
      },
      {
        id: 'supper-right',
        speaker: 'apostle_right',
        text: {
          ru: 'Кто из нас предаст ужин?',
          en: 'Surely it is not I, Lord?',
          es: '¿Acaso soy yo, Señor?',
        },
        leftPct: 59.8,
        topPct: 24.4,
        widthPct: 24.8,
        heightPct: 15.2,
        tailSide: 'bottom-left',
      },
    ],
  },
  {
    id: 'resurrection',
    slug: 'empty-tomb-dawn',
    book: 'new',
    chapterNumber: 11,
    roman: 'XI',
    title: {
      ru: 'Рассвет у пустой гробницы',
      en: 'Dawn at the Empty Tomb',
      es: 'El alba en el sepulcro vacío',
    },
    subtitle: {
      ru: 'Евангелия · Отваленный рунический камень',
      en: 'Gospels · The Rolled Rune Stone',
      es: 'Evangelios · La piedra rúnica removida',
    },
    setting: {
      ru: 'Лилейные ступени рассвета',
      en: 'Lily-Lined Dawn Steps',
      es: 'Escalinata de lirios al alba',
    },
    bibleRef: {
      ru: 'Лука 24:1–6; Матфей 28:6',
      en: 'Luke 24:1–6; Matthew 28:6',
      es: 'Lucas 24:1–6; Mateo 28:6',
    },
    imageSrc: '/src/assets/images/chapter_resurrection_1798026726147.jpg',
    aspect: 'landscape',
    alt: {
      ru: 'Огромный круглый камень с сияющими рунами откачен от золотой арки гробницы; среди белых лилий стоят Папа Варежка с крестом и Архимаг Тень.',
      en: 'A massive rune-carved stone disc stands rolled aside from a glowing golden tomb doorway while Pope Mittens raises a golden cross staff beside Archmage Shadow amid white lilies.',
      es: 'Una gran piedra rúnica yace apartada de la puerta dorada del sepulcro mientras el Papa Manoplas alza su cruz y Sombra levanta las patas entre lirios blancos.',
    },
    narration: {
      ru: 'Едва забрезжил золотой рассвет, тяжёлый круглый камень с бирюзовыми рунами оказался отвален. Из распахнутой арки вырвался тёплый янтарный свет, а у треснувших ступеней расцвели белые лилии.',
      en: 'At the first break of gold, the colossal rune-carved disc stood rolled aside. Out of the vaulted tomb poured radiant amber light as luminous white lilies bloomed along the mosaic steps.',
      es: 'Al despuntar el oro del alba, el disco de piedra rúnica ya había sido apartado. De la bóveda brotó una luz ámbar cegadora mientras los lirios blancos florecían sobre la piedra.',
    },
    secondaryCaption: {
      ru: 'Тьма не удержала света — впереди оставалась лишь сияющая лестница в вечность.',
      en: 'Shadow could not hold back the dawn; ahead waited only the golden stair to eternity.',
      es: 'La oscuridad no pudo retener el alba; delante solo quedaba la escalera dorada.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Камень отвален. Зачем искать живой свет среди мёртвой тишины?',
          en: 'The stone is rolled away. Why seek the living dawn inside the quiet vault?',
          es: 'La piedra ha sido removida. ¿Por qué buscar la luz viva entre la penumbra?',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Посмотри на небо, Ваше Святейшество. Ступени уже ждут наших лап.',
          en: 'Look skyward, Your Holiness. The golden staircase already calls our paws.',
          es: 'Mira el cielo, Su Santidad. La escalera dorada ya aguarda nuestras patas.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Его нет здесь: Он воскрес, как сказал. Подойдите, посмотрите на свет».',
      en: '“He is not here: for he is risen, as he said. Behold the golden dawn.”',
      es: '«No está aquí, pues ha resucitado, como dijo. Contemplad la luz del alba».',
    },
  },
  {
    id: 'ascension',
    slug: 'ascension-neon-heaven',
    book: 'new',
    chapterNumber: 12,
    roman: 'XII',
    title: {
      ru: 'Вознесение в неоновый рай',
      en: 'Ascension to Neon Heaven',
      es: 'Ascensión al paraíso de neón',
    },
    subtitle: {
      ru: 'Деяния и Откровение · Финал великого цикла',
      en: 'Acts & Revelation · Finale of the Cycle',
      es: 'Hechos y Apocalipsis · Final del ciclo',
    },
    setting: {
      ru: 'Золотая лестница вечности',
      en: 'The Golden Staircase',
      es: 'La escalera dorada',
    },
    bibleRef: {
      ru: 'Деяния 1:9; Откровение 21:23',
      en: 'Acts 1:9; Revelation 21:23',
      es: 'Hechos 1:9; Apocalipsis 21:23',
    },
    imageSrc: '/src/assets/images/panel_6.png',
    aspect: 'square',
    alt: {
      ru: 'Папа Варежка и Архимаг Тень с золотыми нимбами поднимаются по светящейся лестнице сквозь облака ладана в неоновый готический рай.',
      en: 'Pope Mittens and Archmage Shadow wearing golden halos ascend a glowing staircase of golden light through incense clouds into a neon gothic heaven.',
      es: 'El Papa Manoplas y el Archimago Sombra, coronados con aureolas doradas, ascienden por una escalera de luz entre incienso hacia el cielo gótico de neón.',
    },
    narration: {
      ru: 'Увенчанные золотыми нимбами и окутанные клубами фиолетово-золотого ладана, Папа Варежка и Архимаг Тень поднимаются по сияющим ступеням со следами лап навстречу вечному звёздному собору.',
      en: 'Crowned in radiant golden halos and wreathed in billowing incense, Pope Mittens and Archmage Shadow ascend a mosaic staircase of living light into the neon sanctum of eternal heaven.',
      es: 'Coronados de aureolas doradas entre nubes de incienso violeta, el Papa Manoplas y el Archimago Sombra suben por los peldaños luminosos hacia el santuario estelar eterno.',
    },
    secondaryCaption: {
      ru: 'Так завершается двенадцатая глава Евангелия Чёрных Котов — от первого света в Эдеме до бесконечной ночи, полной тёплых звёзд.',
      en: 'Thus closes the twelfth chapter of the Gospel of the Black Cats—from Eden’s first ray to a starry sanctuary without end.',
      es: 'Así culmina el duodécimo capítulo del Evangelio de los Gatos Negros: desde el primer rayo del Edén hasta el santuario eterno de estrellas.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Двенадцать глав пройдены, друг мой. Пора на заслуженный полуденный сон.',
          en: 'Twelve chapters fulfilled, my friend. Time for an eternal sunbeam nap.',
          es: 'Doce capítulos cumplidos, amigo mío. Hora de una siesta eterna al sol.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Смотри, как зажигаются лапки на ступенях… История будет жить вечно.',
          en: 'Watch every paw-print riser kindle in gold… the chronicle endures forever.',
          es: 'Mira cómo se encienden las huellas en oro… la crónica perdurará por siempre.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«И город не имеет нужды ни в солнце, ни в луне: слава его освещает все своды».',
      en: '“And the city had no need of the sun, neither of the moon, to shine in it.”',
      es: '«La ciudad no tiene necesidad de sol ni de luna que brillen en ella».',
    },
  },
];
