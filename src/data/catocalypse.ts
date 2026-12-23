import type { ChapterEntry } from './types';

export const CATOCALYPSE_COVER_IMAGE = '/src/assets/images/catoc_cover_1798036481258.jpg';

const IMG_PATMOS = '/src/assets/images/catoc_patmos_lampstands_1798037354672.jpg';
const IMG_THRONE = '/src/assets/images/catoc_throne_seals_1798036482306.jpg';
const IMG_HORSEMEN = '/src/assets/images/catoc_four_horsemen_1798036483417.jpg';
const IMG_TRUMPETS = '/src/assets/images/catoc_seven_trumpets_1798036971680.jpg';
const IMG_WITNESSES = '/src/assets/images/catoc_two_witnesses_1798036972446.jpg';
const IMG_DRAGON = '/src/assets/images/catoc_dragon_michael_1798036485276.jpg';
const IMG_BEAST = '/src/assets/images/catoc_beast_666_1798036973927.jpg';
const IMG_BOWLS = '/src/assets/images/catoc_seven_bowls_1798036974927.jpg';
const IMG_BABYLON = '/src/assets/images/catoc_babylon_fall_1798036485722.jpg';
const IMG_ARMAGEDDON = '/src/assets/images/catoc_armageddon_1798036976505.jpg';
const IMG_MILLENNIUM = '/src/assets/images/catoc_millennium_book_1798036976610.jpg';
const IMG_JERUSALEM = '/src/assets/images/catoc_new_jerusalem_1798036485060.jpg';
const IMG_RIVER = '/src/assets/images/catoc_river_of_light_1798037354190.jpg';

export const CATOCALYPSE_CHAPTERS: ChapterEntry[] = [
  {
    id: 'patmos-lampstands',
    slug: 'patmos-lampstands',
    book: 'prologue',
    chapterNumber: 0,
    roman: '0',
    title: {
      ru: 'Патмос и Семь Светильников',
      en: 'Patmos & the Seven Lampstands',
      es: 'Patmos y los Siete Candeleros',
    },
    subtitle: {
      ru: 'Ночное откровение и послания семи приходам кошачьей веры',
      en: 'The midnight vision and seven epistles to the feline parishes',
      es: 'La visión nocturna y las siete cartas a las parroquias felinas',
    },
    setting: {
      ru: 'Островной скрипторий · Семь золотых лампад',
      en: 'Island Scriptorium · Seven Golden Lampstands',
      es: 'Scriptorium insular · Siete candeleros de oro',
    },
    bibleRef: {
      ru: 'Откр. 1–3',
      en: 'Rev. 1–3',
      es: 'Apoc. 1–3',
    },
    imageSrc: IMG_PATMOS,
    aspect: 'landscape',
    alt: {
      ru: 'Рыжий бородатый кот Иоанн-Летописец пишет светящимся пером свиток на острове Патмос среди семи золотых светильников под вихрем звёзд, а Папа Варежка и Архимаг Тень стоят рядом.',
      en: 'Bearded ginger hermit cat John the Chronicler writing a luminous scroll with a golden quill on Patmos before seven glowing golden lampstands beside Pope Mittens and Archmage Shadow under a swirling starry vortex.',
      es: 'El gato ermitaño pelirrojo Juan el Cronista escribe con pluma dorada en Patmos ante siete candeleros junto al Papa Manoplas y el Archimago Sombra bajo el cielo estrellado.',
    },
    narration: {
      ru: 'Когда звёзды над Патмосом свернулись в багряную спираль, вспыхнули семь золотых светильников — по одному на каждую общину. Иоанн-Летописец коснулся пером пергамента, а Папа Варежка и Архимаг Тень услышали голос подобный шуму вод многих.',
      en: 'As the sky above Patmos coiled into a crimson vortex, seven golden lampstands blazed alive—one for each parish of faith. John the Chronicler lifted his glowing quill while Pope Mittens and Archmage Shadow heard a voice like rushing waters.',
      es: 'Cuando el cielo de Patmos se arremolinó en espiral carmesí, se encendieron siete candeleros dorados, uno por cada comunidad. Juan el Cronista tomó su pluma luminosa mientras el Papa Manoplas y el Archimago Sombra oían una voz como estruendo de aguas.',
    },
    secondaryCaption: {
      ru: 'Семь огней не меркнут даже в час, когда небо раскалывается над соборами.',
      en: 'The seven flames endure even when the heavens split above the spires.',
      es: 'Las siete llamas no se apagan ni siquiera cuando el cielo se abre sobre las torres.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Семь церквей слушают, брат. Пусть каждый светильник горит до рассвета.',
          en: 'Seven parishes are listening, brother. Let every lamp burn until dawn.',
          es: 'Siete iglesias escuchan, hermano. Que cada lámpara arda hasta el alba.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Занавес времени поднят. То, что начертано в небе, начинается этой ночью.',
          en: 'The veil of time is lifted. What is written in the sky begins tonight.',
          es: 'El velo del tiempo se alza. Lo escrito en el cielo comienza esta noche.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Я есмь Альфа и Омега, первый и последний; напиши то, что видишь в книгу».',
      en: '“I am the Alpha and the Omega, the first and the last; write what you see in a book.”',
      es: '«Yo soy el Alfa y la Omega, el primero y el último; escribe en un libro lo que ves».',
    },
  },
  {
    id: 'throne-seven-seals',
    slug: 'throne-seven-seals',
    book: 'old',
    chapterNumber: 1,
    roman: 'I',
    title: {
      ru: 'Небесный Престол и Семь Печатей',
      en: 'The Heavenly Throne & Seven Seals',
      es: 'El Trono Celestial y los Siete Sellos',
    },
    subtitle: {
      ru: 'Изумрудная радуга, старцы с арфами и свиток судеб',
      en: 'An emerald rainbow, elders with harps, and the sealed scroll',
      es: 'Arcoíris esmeralda, ancianos con arpas y el rollo sellado',
    },
    setting: {
      ru: 'Космический купол · Алтарь из обсидиана и хрусталя',
      en: 'Cosmic Dome · Obsidian & Crystal Altar',
      es: 'Cúpula cósmica · Altar de obsidiana y cristal',
    },
    bibleRef: {
      ru: 'Откр. 4–5',
      en: 'Rev. 4–5',
      es: 'Apoc. 4–5',
    },
    imageSrc: IMG_THRONE,
    aspect: 'landscape',
    alt: {
      ru: 'Небесный престол под изумрудной радугой, парящий свиток с семью алыми печатями, четыре крылатых стража и старцы-коты с золотыми арфами.',
      en: 'Heavenly throne beneath an emerald rainbow, levitating scroll with seven crimson seals, four winged guardians, and white-robed cat elders playing golden harps.',
      es: 'Trono celestial bajo un arcoíris esmeralda, rollo flotante con siete sellos carmesí, cuatro guardianes alados y ancianos gatos con arpas de oro.',
    },
    narration: {
      ru: 'Врата собора распахнулись в бездну космоса. Вокруг хрустального Престола сияла изумрудная радуга; четыре крылатых стража — Лев, Бык, Филин и Орёл — пели хвалу, пока двадцать четыре старца склонялись с золотыми арфами. Лишь сияющий Агнец-Котёнок оказался достоин снять семь багряных печатей со свитка судеб.',
      en: 'The cathedral doors opened onto deep cosmos. An emerald rainbow arched over the crystal throne; four winged guardians—Lion, Bull, Owl, and Eagle—sang unceasing praise as twenty-four elders bowed with golden harps. Only the radiant Lamb-Kitten was worthy to break the seven crimson seals.',
      es: 'Las puertas de la catedral se abrieron al cosmos profundo. Un arcoíris esmeralda coronaba el trono de cristal; cuatro guardianes alados —León, Toro, Búho y Águila— cantaban mientras veinticuatro ancianos tocaban arpas doradas. Solo el radiante Cordero-Gatito fue digno de romper los siete sellos.',
    },
    secondaryCaption: {
      ru: 'Первая из семи багряных печатей тихо треснула, и зал замер в ожидании копыт.',
      en: 'The first crimson seal cracked softly, and the hall held its breath for hoofbeats.',
      es: 'El primer sello carmesí se quebró en silencio y la bóveda aguardó los cascos.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Никто на земле не смог бы развязать эти печати — только чистейший свет.',
          en: 'No one on earth could unbind these seals—only the purest light.',
          es: 'Nadie en la tierra podría desatar estos sellos, sino la luz más pura.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Четыре стража зовут всадников. Смотри на пергамент — печать уже тает.',
          en: 'The four guardians summon the riders. Watch the scroll—the wax is parting.',
          es: 'Los cuatro guardianes llaman a los jinetes. Mira el pergamino: el sello ya cede.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Свят, свят, свят Господь Вседержитель, Который был, есть и грядет».',
      en: '“Holy, holy, holy is the Lord God Almighty, who was and is and is to come.”',
      es: '«Santo, santo, santo es el Señor Dios Todopoderoso, el que era, el que es y el que ha de venir».',
    },
  },
  {
    id: 'four-horsemen',
    slug: 'four-horsemen',
    book: 'old',
    chapterNumber: 2,
    roman: 'II',
    title: {
      ru: 'Четыре Всадника Котакалипсиса',
      en: 'The Four Horsemen of the Catocalypse',
      es: 'Los Cuatro Jinetes del Apocalipsis Gatuno',
    },
    subtitle: {
      ru: 'Победа, Война, Голод и Бледный Вестник над шпилями города',
      en: 'Conquest, War, Famine, and the Pale Herald above the neon spires',
      es: 'Conquista, Guerra, Hambre y el Heraldo Pálido sobre las agujas neón',
    },
    setting: {
      ru: 'Мозаичный виадук Гауди · Багряная гроза',
      en: 'Gaudi Mosaic Viaduct · Crimson Tempest',
      es: 'Viaducto mosaico de Gaudí · Tormenta carmesí',
    },
    bibleRef: {
      ru: 'Откр. 6:1–8',
      en: 'Rev. 6:1–8',
      es: 'Apoc. 6:1–8',
    },
    imageSrc: IMG_HORSEMEN,
    aspect: 'landscape',
    alt: {
      ru: 'Четыре всадника-кота скачут по мозаичному виадуку под грозовыми молниями: Белый Перс-Лучник, Багряный Бенгал с огненным мечом, Чёрный Бомбей с весами и Бледный Сфинкс с фонарём.',
      en: 'Four feline horsemen charging across a Gaudi mosaic viaduct beneath crimson lightning: White Persian archer, Red Bengal knight with flaming sword, Black Bombay judge with brass scales, and Pale Sphynx herald with glowing lantern.',
      es: 'Cuatro jinetes felinos galopando por un viaducto de mosaico bajo rayos carmesí: arquero persa blanco, caballero bengalí rojo con espada flamígera, juez bombay negro con balanza y heraldo esfinge pálido con farol.',
    },
    narration: {
      ru: 'Четыре печати лопнули одна за другой, и по виадуку над горящими шпилями промчалась грозная четвёрка. Белый Перс натягивал золотой лук, багряный Бенгал рассекал воздух огненным клинком, чёрный Бомбей нёс латунные весы меры, а бледный Сфинкс поднимал фосфорный фонарь тени.',
      en: 'Four seals snapped in succession, and four terrifying riders thundered across the viaduct above glowing spires. The White Persian drew a golden bow, the Red Bengal swung a blade of plasma fire, the Black Bombay raised brass scales of measure, and the Pale Sphynx lifted a phosphor lantern.',
      es: 'Cuatro sellos se rompieron en cadena y cuatro jinetes cruzaron el viaducto sobre agujas de neón. El Persa Blanco tensó su arco dorado, el Bengalí Rojo blandió una espada de fuego, el Bombay Negro alzó una balanza de bronce y el Esfinge Pálido levantó su farol espectral.',
    },
    secondaryCaption: {
      ru: 'От ударов копыт осыпались витражи, и мир узнал, что пора покоя окончена.',
      en: 'Stained glass shattered under iron hooves; the age of slumber had ended.',
      es: 'Los vitrales estallaron bajo los cascos; la era del letargo había terminado.',
    },
    dialogue: [
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Золотой лук, огненный меч, весы голода и бирюзовый фонарь — все четверо здесь.',
          en: 'Golden bow, fiery sword, scales of famine, and teal lantern—all four have ridden forth.',
          es: 'Arco de oro, espada ígnea, balanza de escasez y farol turquesa: los cuatro han llegado.',
        },
      },
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Держи мантию крепче. Не бойся шума бури — они не властны над верным сердцем.',
          en: 'Hold your cloak fast. Fear not the storm—they hold no sway over faithful hearts.',
          es: 'Sujeta tu manto. No temas la tormenta: no tienen poder sobre un corazón fiel.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«И я взглянул, и вот конь бледный, и на нём всадник, которому имя "Смерть"».',
      en: '“And I looked, and behold, a pale horse, and its rider’s name was Death.”',
      es: '«Miré, y he aquí un caballo amarillo, y el que lo montaba tenía por nombre Muerte».',
    },
  },
  {
    id: 'seven-trumpets',
    slug: 'seven-trumpets',
    book: 'old',
    chapterNumber: 3,
    roman: 'III',
    title: {
      ru: 'Семь Труб и Звезда Полынь',
      en: 'The Seven Trumpets & Star Wormwood',
      es: 'Las Siete Trompetas y la Estrella Ajenjo',
    },
    subtitle: {
      ru: 'Когда наступила тишина на полчаса, загремела небесная медь',
      en: 'After half an hour of silence, the brass trumpets split the sky',
      es: 'Tras media hora de silencio, el bronce celeste partió el firmamento',
    },
    setting: {
      ru: 'Расколотое небо · Грозовой вихрь',
      en: 'Fractured Sky · Lightning Vortex',
      es: 'Cielo partido · Vórtice de relámpagos',
    },
    bibleRef: {
      ru: 'Откр. 8–9',
      en: 'Rev. 8–9',
      es: 'Apoc. 8–9',
    },
    imageSrc: IMG_TRUMPETS,
    aspect: 'landscape',
    alt: {
      ru: 'Семь крылатых котов-ангелов трубят в серебряные трубы со звуковыми волнами, а горящая звезда Полынь падает в бурлящий океан молока на глазах у Варежки и Тени.',
      en: 'Seven winged cat-angels blowing glowing silver trumpets with shockwaves as the burning star Wormwood plunges into a churning milky ocean watched by Pope Mittens and Archmage Shadow.',
      es: 'Siete gatos ángeles alados tocan trompetas de plata mientras la estrella Ajenjo cae en el mar de leche bajo la mirada del Papa Manoplas y el Archimago Sombra.',
    },
    narration: {
      ru: 'После седьмой печати небо замолчало на долгих полчаса. Затем семь ангелов поднесли к устам серебряные трубы: град искр обрушился на землю, третья часть звёзд померкла, а горящая звезда Полынь рухнула в океан молока, окрасив волны в горький пепел.',
      en: 'When the seventh seal opened, heaven fell silent for half an hour. Then seven angels raised silver trumpets: hail of sparks lashed the earth, a third of the stars dimmed, and the blazing star Wormwood plunged into the milky sea, turning its tides bitter.',
      es: 'Al abrirse el séptimo sello, el cielo calló media hora. Luego siete ángeles tocaron trompetas de plata: granizo de chispas cayó sobre la tierra, un tercio de las estrellas se apagó y la estrella Ajenjo se hundió en el mar de leche.',
    },
    secondaryCaption: {
      ru: 'Молнии вычерчивали в облаках ноты грозной литургии очищения.',
      en: 'Lightning etched the score of a solemn liturgy of reckoning across the clouds.',
      es: 'Los rayos trazaban en las nubes la partitura de una liturgia solemne.',
    },
    dialogue: [
      {
        speaker: 'voice',
        speakerName: { ru: 'Голос с высоты', en: 'Voice from Above', es: 'Voz de lo alto' },
        line: {
          ru: 'Горе, горе, горе живущим среди шума и золотых кумиров!',
          en: 'Woe, woe, woe to those who dwell amid clamor and golden idols!',
          es: '¡Ay, ay, ay de los que moran entre el estruendo y los ídolos de oro!',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Седьмая труба ещё не смолкла. Слышишь? Вся бездна отвечает ей эхом.',
          en: 'The seventh trumpet still echoes. Listen—the very abyss answers back.',
          es: 'La séptima trompeta aún resuena. Escucha: el propio abismo responde.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Имя сей звезде "полынь"; и третья часть вод сделалась полынью».',
      en: '“The name of the star is Wormwood; a third of the waters became bitter.”',
      es: '«El nombre de la estrella es Ajenjo; y la tercera parte de las aguas se volvió amarga».',
    },
  },
  {
    id: 'two-witnesses',
    slug: 'two-witnesses',
    book: 'old',
    chapterNumber: 4,
    roman: 'IV',
    title: {
      ru: 'Два Свидетеля Огня',
      en: 'The Two Witnesses of Flame',
      es: 'Los Dos Testigos de Fuego',
    },
    subtitle: {
      ru: 'Песнь арф, две масляные свечи и вознесение в облаке света',
      en: 'Harps of praise, two olive lamps, and ascent on a radiant cloud',
      es: 'Arpas de alabanza, dos lámparas de olivo y ascensión en la nube',
    },
    setting: {
      ru: 'Ступени собора · Хор старцев',
      en: 'Cathedral Tiers · Choir of Elders',
      es: 'Gradas de la catedral · Coro de ancianos',
    },
    bibleRef: {
      ru: 'Откр. 11:1–13',
      en: 'Rev. 11:1–13',
      es: 'Apoc. 11:1–13',
    },
    imageSrc: IMG_WITNESSES,
    aspect: 'landscape',
    alt: {
      ru: 'Два пророка-свидетеля возносятся в золотом облаке света между двумя масляными светильниками на площади собора среди котов со свечами, за ними наблюдают Варежка и Тень.',
      en: 'Two hooded prophet-cats ascending inside a golden spiral column of light between twin olive-oil lampstands in a cathedral plaza surrounded by candle-bearing cats, observed by Mittens and Shadow.',
      es: 'Dos profetas encapuchados ascienden en una columna de luz dorada entre dos lámparas de olivo rodeados de gatos con velas ante Manoplas y Sombra.',
    },
    narration: {
      ru: 'На площади великого города встали два пророка-свидетеля, подобно двум неугасимым свечам. Их песнь о правде заглушала тревогу, а когда тьма попыталась погасить пламя, голос с неба позвал обоих подняться в облаке золотого света на глазах изумлённого хора.',
      en: 'In the plaza of the great city stood two prophetic witnesses like twin unquenchable lamps. Their song of truth silenced the panic; when darkness tried to snuff their flame, a voice from heaven summoned both upward inside a cloud of golden light.',
      es: 'En la plaza de la gran ciudad se alzaron dos testigos como dos lámparas inextinguibles. Su canto de verdad acalló el miedo, y cuando la sombra quiso apagar su llama, una voz celestial los elevó en una nube de luz dorada.',
    },
    secondaryCaption: {
      ru: 'Две свечи невозможно погасить там, где хор арф помнит их мотив.',
      en: 'Two candles cannot be extinguished while a choir of harps keeps their hymn.',
      es: 'No se pueden apagar dos velas mientras el coro de arpas recuerde su himno.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Их голоса звучат как две струны одной арфы. Никакая буря не рвёт такой союз.',
          en: 'Their voices ring like twin strings on one harp. No storm can snap that harmony.',
          es: 'Sus voces suenan como dos cuerdas de una misma arpa. Ninguna tormenta las rompe.',
        },
      },
      {
        speaker: 'narrator',
        speakerName: { ru: 'Иоанн-Летописец', en: 'John the Chronicler', es: 'Juan el Cronista' },
        line: {
          ru: 'И сказал голос свыше: взойдите сюда — и облако приняло их в сияние.',
          en: 'And the voice cried aloud: Come up here—and a radiant cloud received them.',
          es: 'Y la voz clamó: Subid acá; y una nube resplandeciente los acogió.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Это суть две маслины и два светильника, стоящие пред Богом земли».',
      en: '“These are the two olive trees and the two lampstands standing before the Lord.”',
      es: '«Estos testigos son los dos olivos y los dos candeleros que están delante del Dios de la tierra».',
    },
  },
  {
    id: 'war-in-heaven',
    slug: 'war-in-heaven',
    book: 'old',
    chapterNumber: 5,
    roman: 'V',
    title: {
      ru: 'Архангел Михаил и Семиглавый Дракон',
      en: 'Archangel Mikhail & the Seven-Headed Dragon',
      es: 'Arcángel Miguel y el Dragón de Siete Cabezas',
    },
    subtitle: {
      ru: 'Битва среди созвездий за сияющую лапу небесного знамения',
      en: 'War in Heaven amidst falling meteors and shattered constellations',
      es: 'Guerra en el cielo entre meteoros dorados y constelaciones rotas',
    },
    setting: {
      ru: 'Звёздный свод · Балкон над облаками',
      en: 'Starry Vault · Cloudspire Balcony',
      es: 'Bóveda estelar · Balcón sobre las nubes',
    },
    bibleRef: {
      ru: 'Откр. 12',
      en: 'Rev. 12',
      es: 'Apoc. 12',
    },
    imageSrc: IMG_DRAGON,
    aspect: 'landscape',
    alt: {
      ru: 'Крылатый мейн-кун Архангел Михаил в золотых доспехах поражает циановым плазменным копьём семиглавого латунно-багряного дракона, пока Варежка и Тень молятся на балконе.',
      en: 'Winged black Maine Coon Archangel Mikhail in gilded baroque armor thrusting a blazing cyan plasma lance into a colossal seven-headed brass-and-crimson dragon while Pope Mittens and Archmage Shadow pray below.',
      es: 'El Arcángel Miguel, un Maine Coon alado en armadura dorada, atraviesa con lanza de plasma cian a un colosal dragón mecánico de siete cabezas mientras Manoplas y Sombra oran abajo.',
    },
    narration: {
      ru: 'Война вспыхнула в самом сердце неба. Семиглавый багряный дракон из латунных шестерён и живого пламени замахнулся хвостом на треть созвездий. Но сверху ринулся крылатый Архангел Михаил-Мейн-Кун в золотых латах и вонзил циановое плазменное копьё прямо в механизм гордыни.',
      en: 'War erupted in the very heart of heaven. A colossal seven-headed crimson dragon of brass clockwork and molten fire swept its tail across the constellations. From on high plunged winged Archangel Mikhail the Maine Coon in gilded armor, driving a cyan plasma lance straight into the beast’s furnace heart.',
      es: 'La guerra estalló en el corazón del cielo. Un dragón carmesí de siete cabezas y engranajes de bronce barrió con su cola las estrellas. Desde lo alto cayó el alado Arcángel Miguel en armadura de oro, clavando su lanza de plasma cian en el núcleo de la bestia.',
    },
    secondaryCaption: {
      ru: 'Внизу на балконе Варежка и Тень сложили лапы в молитве, держа мост между небом и землёй.',
      en: 'Below on the stone spire, Mittens and Shadow raised glowing paws to steady the sky.',
      es: 'Abajo en el balcón, Manoplas y Sombra alzaron sus patas en oración sosteniendo el cielo.',
    },
    dialogue: [
      {
        speaker: 'voice',
        speakerName: { ru: 'Архангел Михаил', en: 'Archangel Mikhail', es: 'Arcángel Miguel' },
        line: {
          ru: 'Нет тебе места среди звёзд, древний змей! Светоносное копьё решает спор.',
          en: 'No place remains for you among the stars, ancient serpent! Light settles the war.',
          es: '¡No queda lugar para ti entre las estrellas, serpiente antigua! La luz decide.',
        },
      },
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Смотри, Тень — метеоры падают, но созвездие Лапы сияет ещё ярче!',
          en: 'Look, Shadow—meteors rain down, yet the Paw constellation burns brighter than ever!',
          es: 'Mira, Sombra: caen meteoros, ¡pero la constelación de la Pata brilla aún más!',
        },
      },
    ],
    scriptureQuote: {
      ru: '«И произошла на небе война: Михаил и ангелы его воевали против дракона».',
      en: '“Now war arose in heaven, Michael and his angels fighting against the dragon.”',
      es: '«Después hubo una gran batalla en el cielo: Miguel y sus ángeles luchaban contra el dragón».',
    },
  },
  {
    id: 'beast-666',
    slug: 'beast-666',
    book: 'old',
    chapterNumber: 6,
    roman: 'VI',
    title: {
      ru: 'Зверь из Моря и Знак 666',
      en: 'The Beast from the Sea & Mark 666',
      es: 'La Bestia del Mar y la Marca 666',
    },
    subtitle: {
      ru: 'Семь корон, железная пасть и испытание несломленной веры',
      en: 'Seven crowns, clockwork jaws, and the trial of unyielding loyalty',
      es: 'Siete coronas, fauces mecánicas y la prueba de la fe firme',
    },
    setting: {
      ru: 'Облачная пучина · Медные механизмы',
      en: 'Storm Abyss · Brass Clockwork',
      es: 'Abismo nuboso · Engranajes de bronce',
    },
    bibleRef: {
      ru: 'Откр. 13',
      en: 'Rev. 13',
      es: 'Apoc. 13',
    },
    imageSrc: IMG_BEAST,
    aspect: 'landscape',
    alt: {
      ru: 'Колоссальный хромированный кибер-зверь с латунными шестернями и коронованными головами поднимается из неонового моря над портовым рынком, пока Папа Варежка поднимает крест, а Тень зажигает руну.',
      en: 'A colossal biomechanical sea-beast of chrome, brass gears, and crowned heads rises from a boiling neon ocean over a harbor market as frightened merchants flee and Pope Mittens raises a golden cross beside Archmage Shadow.',
      es: 'Una colosal bestia marina mecánica con coronas y engranajes emerge del mar neón sobre el mercado portuario mientras los mercaderes huyen y Manoplas alza su cruz junto a Sombra.',
    },
    narration: {
      ru: 'Поверженный дракон породил из неоновой пучины Зверя с семью коронами и холодным числовым клеймом «666». Купцы и торговцы блестящей мишурой спешили принять знак, чтобы не потерять рынки. Но верные коты помнили: истинное имя не покупается за жетоны.',
      en: 'Defeated above, the dragon raised from the neon sea a Beast bearing seven crowns and the cold ledger mark “666.” Merchants hurried to stamp their wares to protect their gold. Yet faithful cats remembered: a true name can never be bought with tokens.',
      es: 'Derrotado en lo alto, el dragón alzó del mar neón una Bestia con siete coronas y el frío sello «666». Los mercaderes corrieron a marcar sus puestos para salvar su oro. Pero los gatos fieles recordaron: un nombre verdadero jamás se vende.',
    },
    secondaryCaption: {
      ru: 'Шестерёнки ревели громче колоколов, но каждая корона уже трещала по швам.',
      en: 'Clockwork roared louder than cathedral bells, yet every crown already carried a crack.',
      es: 'Los engranajes rugían más que las campanas, pero cada corona ya estaba agrietada.',
    },
    dialogue: [
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Их число — всего лишь шум машин. Выдерни одну пружину истиной, и колосс замрёт.',
          en: 'Their number is mere machine noise. Pull one spring with truth and the colossus stalls.',
          es: 'Su número es simple ruido de máquinas. Retira un resorte con verdad y el coloso cae.',
        },
      },
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'У верных есть иная печать — на сердце и на памяти о доме.',
          en: 'The faithful carry another seal—upon their heart and memory of home.',
          es: 'Los fieles llevan otro sello: en el corazón y en la memoria del hogar.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Здесь мудрость. Кто имеет ум, тот сочти число зверя, ибо число это человеческое».',
      en: '“This calls for wisdom: let the one who has understanding calculate the number of the beast.”',
      es: '«Aquí hay sabiduría. El que tiene entendimiento, cuente el número de la bestia».',
    },
  },
  {
    id: 'seven-bowls',
    slug: 'seven-bowls',
    book: 'new',
    chapterNumber: 7,
    roman: 'VII',
    title: {
      ru: 'Семь Чаш Неонового Гнева',
      en: 'The Seven Bowls of Neon Wrath',
      es: 'Las Siete Copas de Ira Neón',
    },
    subtitle: {
      ru: 'Последний час золотых куполов и горящих витражей',
      en: 'The final reckoning of golden domes and shattered rose windows',
      es: 'La hora final de las cúpulas doradas y los vitrales rotos',
    },
    setting: {
      ru: 'Горящие купола · Витражная роза',
      en: 'Burning Domes · Exploding Rose Window',
      es: 'Cúpulas en llamas · Rosetón estallando',
    },
    bibleRef: {
      ru: 'Откр. 15–16',
      en: 'Rev. 15–16',
      es: 'Apoc. 15–16',
    },
    imageSrc: IMG_BOWLS,
    aspect: 'landscape',
    alt: {
      ru: 'Семь крылатых котов-ангелов в небесной арке выливают из золотых чаш потоки янтарного, лилового и цианового огня на соборные купола и небоскрёбы.',
      en: 'Seven winged cat-angels hovering in a storm arc pour cascading amber, violet, and cyan neon fire from golden chalices onto cathedral domes and skyscrapers.',
      es: 'Siete gatos ángeles vierten fuego ámbar, violeta y cian desde copas de oro sobre cúpulas y rascacielos.',
    },
    narration: {
      ru: 'Семь золотых чаш опрокинулись над самодовольным мегаполисом. Огонь и бирюзовые молнии пронзили стеклянные башни, море закипело багрянцем, а витражные розы рассыпались конфетти над каменными набережными.',
      en: 'Seven golden bowls poured out over the proud metropolis. Fire and electric cyan lightning pierced the glass towers, the harbor boiled crimson, and stained-glass rose windows burst into luminous confetti above the quays.',
      es: 'Siete copas de oro se derramaron sobre la metrópoli soberbia. Fuego y rayos cian atravesaron las torres, el mar hirvió carmesí y los rosetones estallaron en destellos luminosos.',
    },
    secondaryCaption: {
      ru: 'Гром произнёс всего два слова: «Совершилось!»',
      en: 'A thunderclap spoke a single word across the sea: “It is done!”',
      es: 'El trueno pronunció una sola palabra sobre el mar: «¡Hecho está!»',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Золото, построенное на слезах, не выдерживает даже одной честной молнии.',
          en: 'Gold built upon tears cannot withstand a single honest bolt of lightning.',
          es: 'El oro levantado sobre lágrimas no resiste un solo rayo honesto.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Город рушится, но смотри вперёд — за дымом уже зреет новая заря.',
          en: 'The city crumbles, yet look beyond the smoke—a new dawn is already gathering.',
          es: 'La ciudad cae, pero mira más allá del humo: ya nace un nuevo amanecer.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«И произошли молнии, громы и голоса, и сделалось великое землетрясение».',
      en: '“And there were flashes of lightning, rumblings, peals of thunder, and a great earthquake.”',
      es: '«Entonces hubo relámpagos y voces y truenos, y un gran temblor de tierra».',
    },
  },
  {
    id: 'fall-of-babylon',
    slug: 'fall-of-babylon',
    book: 'new',
    chapterNumber: 8,
    roman: 'VIII',
    title: {
      ru: 'Падение Неонового Вавилона',
      en: 'The Fall of Neon Babylon',
      es: 'La Caída de la Babilonia Neón',
    },
    subtitle: {
      ru: 'Императрица в багряном бархате перед крушением златой империи',
      en: 'The Empress in crimson velvet watching her gilded empire sink',
      es: 'La Emperatriz de terciopelo carmesí ante el derrumbe de su imperio',
    },
    setting: {
      ru: 'Балкон Вавилона · Обсидиановая башня',
      en: 'Balcony of Babylon · Obsidian Spire',
      es: 'Balcón de Babilonia · Aguja de obsidiana',
    },
    bibleRef: {
      ru: 'Откр. 17–18',
      en: 'Rev. 17–18',
      es: 'Apoc. 17–18',
    },
    imageSrc: IMG_BABYLON,
    aspect: 'landscape',
    alt: {
      ru: 'Белая ангорская кошка Императрица Вавилона в багряном бархате и тиаре смотрит с треснувшего балкона на рушащийся мегаполис, пока Папа Варежка и Архимаг Тень наблюдают справа.',
      en: 'Regal white Angora Empress of Babylon in crimson velvet watching her neon baroque metropolis collapse into the sea while Pope Mittens and Archmage Shadow witness safely from an obsidian spire.',
      es: 'La Emperatriz de Babilonia, gata angora blanca de terciopelo carmesí, observa el desplome de su metrópoli mientras el Papa Manoplas y el Archimago Sombra miran desde su torre.',
    },
    narration: {
      ru: 'На треснувшем балконе застыла гордая белая ангора — Императрица Вавилона, увенчанная цепями и шипастой тиарой. Её сверкающие рынки, башни и неоновые вывески проваливались в багровый океан, а Варежка и Тень спокойно стояли на высокой обсидиановой колонне.',
      en: 'On a fracturing marble balcony stood the proud white Angora—Empress of Babylon, draped in crimson velvet and chains beneath a spiked tiara. Her glittering markets and neon towers plunged into the crimson sea while Mittens and Shadow watched steadily from an obsidian spire.',
      es: 'En un balcón agrietado permanecía la altiva gata angora blanca, Emperatriz de Babilonia, vestida de terciopelo carmesí y tiara. Sus torres neón se hundían en el mar rojo mientras Manoplas y Sombra vigilaban desde su columna de obsidiana.',
    },
    secondaryCaption: {
      ru: 'Вся мишура мира уместилась в одном коротком всплеске пены.',
      en: 'All the glitter of the empire vanished in a single crest of crimson foam.',
      es: 'Todo el brillo del imperio se desvaneció en una sola ola de espuma.',
    },
    dialogue: [
      {
        speaker: 'voice',
        speakerName: { ru: 'Императрица Вавилона', en: 'Empress of Babylon', es: 'Emperatriz de Babilonia' },
        line: {
          ru: 'Как могло всё рухнуть за один час?! Я ведь купила даже звёзды!',
          en: 'How could it all collapse in one hour?! I thought I had bought even the stars!',
          es: '¡¿Cómo pudo caer todo en una hora?! ¡Creí haber comprado incluso las estrellas!',
        },
      },
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Звёзды не продаются, госпожа. Они принадлежат тем, кто умеет смотреть вверх.',
          en: 'Stars are never for sale, madam. They belong to those who still look upward.',
          es: 'Las estrellas no se venden, señora. Pertenecen a quienes saben mirar al cielo.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Пал, пал Вавилон, великая блудница, и в один час пришёл суд твой».',
      en: '“Fallen, fallen is Babylon the great! In a single hour your judgment has come.”',
      es: '«¡Ha caído, ha caído la gran Babilonia! En una sola hora vino tu juicio».',
    },
  },
  {
    id: 'armageddon',
    slug: 'armageddon',
    book: 'new',
    chapterNumber: 9,
    roman: 'IX',
    title: {
      ru: 'Битва при Армагеддоне',
      en: 'The Battle of Armageddon',
      es: 'La Batalla de Armagedón',
    },
    subtitle: {
      ru: 'Последний бросок Света сквозь метеоритный дождь',
      en: 'The final decisive thrust of Light through the meteor storm',
      es: 'El golpe definitivo de la Luz bajo la lluvia de meteoros',
    },
    setting: {
      ru: 'Долина молний · Последний бой',
      en: 'Valley of Lightning · Final Stand',
      es: 'Valle de los rayos · Combate final',
    },
    bibleRef: {
      ru: 'Откр. 19:11–21',
      en: 'Rev. 19:11–21',
      es: 'Apoc. 19:11–21',
    },
    imageSrc: IMG_ARMAGEDDON,
    aspect: 'landscape',
    alt: {
      ru: 'Коронованный рыцарь-кот в белых латах на белом коне ведёт небесное воинство крылатых ангелов сквозь золотой рассвет над поверженными машинами и змеями в долине.',
      en: 'A crowned white-armored feline knight-king atop a rearing white steed leads winged heavenly cavalry out of blinding dawnlight over fallen brass serpents and iron chariots.',
      es: 'Un caballero felino coronado en armadura blanca sobre corcel blanco lidera a la caballería alada sobre serpientes y carros vencidos.',
    },
    narration: {
      ru: 'Растворились завесы неба, и небесное воинство спустилось на последний рубеж. Один удар копья света окончил вековую распрю: дракон и его лживые тени были повержены навсегда, а над полем битвы повисла тишина первого мира.',
      en: 'The vaults of heaven parted as the luminous host descended for the final stand. One decisive stroke of the lance of light ended the age-old strife: the dragon and its false shadows fell for good, leaving the stillness of a newborn peace.',
      es: 'Se abrieron los cielos y el ejército luminoso descendió para la última batalla. Un solo golpe de la lanza de luz acabó con la antigua contienda: el dragón cayó para siempre y sobre el campo reinó la paz.',
    },
    secondaryCaption: {
      ru: 'Битва кончилась не криком ярости, а чистым звоном победившего света.',
      en: 'The war ended not with a roar of rage, but with the pure chime of victorious light.',
      es: 'La batalla terminó no con furia, sino con el tañido puro de la luz victoriosa.',
    },
    dialogue: [
      {
        speaker: 'voice',
        speakerName: { ru: 'Архангел Михаил', en: 'Archangel Mikhail', es: 'Arcángel Miguel' },
        line: {
          ru: 'Копьё возвращается в ножны. Впредь не будет ночи, которой стоит бояться.',
          en: 'The lance returns to rest. No night worth fearing shall rise again.',
          es: 'La lanza vuelve al descanso. Nunca más habrá una noche que temer.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Дракон скован на тысячу лет. Пора открыть Книгу Жизни.',
          en: 'The dragon is bound for a thousand years. Time to open the Book of Life.',
          es: 'El dragón está atado por mil años. Es hora de abrir el Libro de la Vida.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«И увидел я отверстое небо, и вот конь белый, и сидящий на нём называется Верный и Истинный».',
      en: '“Then I saw heaven opened, and behold, a white horse, and its rider is called Faithful and True.”',
      es: '«Entonces vi el cielo abierto; y he aquí un caballo blanco, y el que lo montaba se llamaba Fiel y Verdadero».',
    },
  },
  {
    id: 'millennial-judgment',
    slug: 'millennial-judgment',
    book: 'new',
    chapterNumber: 10,
    roman: 'X',
    title: {
      ru: 'Тысячелетие Света и Книга Жизни',
      en: 'The Millennium & the Book of Life',
      es: 'El Milenio de Luz y el Libro de la Vida',
    },
    subtitle: {
      ru: 'Раскрытый свиток памяти перед белым хрустальным престолом',
      en: 'The scroll of memory unsealed before the radiant crystal throne',
      es: 'El rollo de la memoria abierto ante el trono de cristal',
    },
    setting: {
      ru: 'Белый престол · Изумрудная арка',
      en: 'White Throne · Emerald Arch',
      es: 'Trono blanco · Arco esmeralda',
    },
    bibleRef: {
      ru: 'Откр. 20',
      en: 'Rev. 20',
      es: 'Apoc. 20',
    },
    imageSrc: IMG_MILLENNIUM,
    aspect: 'landscape',
    alt: {
      ru: 'Раскрытая сияющая Книга Жизни парит перед белым хрустальным престолом под изумрудными арками, слева в бирюзовых цепях спит скованный дракон, справа стоят Варежка, Тень и белые котята.',
      en: 'A glowing open golden Book of Life floats before the white throne beneath emerald arches while the small crimson dragon sleeps bound in cyan chains and Pope Mittens, Archmage Shadow, and white kittens watch peacefully.',
      es: 'El Libro de la Vida abierto resplandece ante el trono blanco bajo arcos esmeralda mientras el dragón duerme encadenado en cian ante Manoplas, Sombra y gatitos blancos.',
    },
    narration: {
      ru: 'Наступила тысяча мирных вёсен. Перед великим белым престолом раскрылись книги деяний — и среди них одна особая, написанная золотыми чернилами доброты. Каждая добрая лапа, каждая спасённая душа и каждое тёплое слово были найдены в Книге Жизни.',
      en: 'A thousand gentle springs unfolded. Before the great white throne, ledgers of deeds lay open—and beside them one radiant volume written in the golden ink of mercy. Every kind paw, rescued soul, and tender word was found inscribed within the Book of Life.',
      es: 'Llegaron mil primaveras de paz. Ante el gran trono blanco se abrieron los libros, y junto a ellos uno especial escrito con tinta de bondad. Cada gesto amable y cada alma salvada aparecieron en el Libro de la Vida.',
    },
    secondaryCaption: {
      ru: 'Суд оказался не местью, а ясным воспоминанием о том, кто сохранил свет.',
      en: 'Judgment was not vengeance, but a clear remembering of who kept the light.',
      es: 'El juicio no fue venganza, sino la memoria clara de quienes guardaron la luz.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Смотри, сколько знакомых имён горит золотом — даже самые тихие котята не забыты.',
          en: 'Look how many gentle names shine in gold—not even the smallest kitten is forgotten.',
          es: 'Mira cuántos nombres brillan en oro: ni el gatito más pequeño fue olvidado.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Старое небо уступает место новому. Выйдем навстречу хрустальному городу.',
          en: 'The old sky yields to the new. Come—let us step toward the crystal city.',
          es: 'El cielo antiguo cede paso al nuevo. Salgamos al encuentro de la ciudad de cristal.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«И иная книга раскрыта, которая есть книга жизни; и судимы были все по делам своим».',
      en: '“And another book was opened, which is the book of life; and all were judged by what they had done.”',
      es: '«Y otro libro fue abierto, el cual es el libro de la vida; y fueron juzgados según sus obras».',
    },
  },
  {
    id: 'new-jerusalem',
    slug: 'new-jerusalem',
    book: 'new',
    chapterNumber: 11,
    roman: 'XI',
    title: {
      ru: 'Новый Иерусалим',
      en: 'The New Jerusalem',
      es: 'La Nueva Jerusalén',
    },
    subtitle: {
      ru: 'Хрустальный город-собор с двенадцатью жемчужными вратами',
      en: 'The crystalline cathedral-city with twelve pearl-arched gates',
      es: 'La ciudad-catedral de cristal con doce puertas de perla',
    },
    setting: {
      ru: 'Золотой рассвет · Хрустальный град',
      en: 'Golden Dawn · Crystal City',
      es: 'Alba dorada · Ciudad de cristal',
    },
    bibleRef: {
      ru: 'Откр. 21',
      en: 'Rev. 21',
      es: 'Apoc. 21',
    },
    imageSrc: IMG_JERUSALEM,
    aspect: 'landscape',
    alt: {
      ru: 'Величественный хрустально-золотой готический город Новый Иерусалим с изумрудными шпилями и двенадцатью вратами спускается с золотого неба к реке и котам всех пород.',
      en: 'The radiant crystalline golden gothic cathedral-city of New Jerusalem with emerald spires and twelve pearl gates descending from a dawn sky toward a crystal river and peaceful cats of every breed.',
      es: 'La resplandeciente ciudad gótica de cristal y oro Nueva Jerusalén desciende del alba hacia el río cristalino y gatos de todas las razas.',
    },
    narration: {
      ru: 'С неба цвета сапфира и мёда медленно сошёл Новый Иерусалим — сияющий готический город из прозрачного золота, изумрудных шпилей и двенадцати жемчужных ворот. Ни одно из них не закрывалось: врата стояли распахнуты навстречу каждому усталому путнику.',
      en: 'From a sky of sapphire and warm honey descended the New Jerusalem—a luminous gothic city of translucent gold, emerald spires, and twelve pearl-inlaid gates. Not a single gate carried a lock; all stood open to welcome every weary traveler home.',
      es: 'De un cielo de zafiro y miel descendió la Nueva Jerusalén: una ciudad gótica de oro traslúcido, agujas esmeralda y doce puertas de perla. Ninguna estaba cerrada; todas recibían a cada viajero cansado.',
    },
    secondaryCaption: {
      ru: 'В городе больше не нужно солнце: его освещает спокойное тепло самого рассвета.',
      en: 'The city needs no lamp or harsh sun: steady dawnlight shines from every spire.',
      es: 'La ciudad no necesita sol ni lámpara: la luz serena del alba brilla en cada torre.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Ни замков, ни слёз, ни зимней стужи. Настоящий собор наконец-то построен.',
          en: 'No locks, no tears, no winter chill. The true cathedral stands at last.',
          es: 'Ni cerrojos, ni lágrimas, ni frío invernal. La verdadera catedral por fin se alza.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Двенадцать витражей поют в унисон. Посмотри на всех, кто дошёл вместе с нами.',
          en: 'Twelve stained-glass gates hum in unison. Look at everyone who walked with us.',
          es: 'Doce vitrales cantan al unísono. Mira a todos los que llegaron con nosotros.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«И отрёт Бог всякую слезу с очей их, и смерти не будет уже».',
      en: '“He will wipe away every tear from their eyes, and death shall be no more.”',
      es: '«Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte».',
    },
  },
  {
    id: 'river-of-light',
    slug: 'river-of-light',
    book: 'new',
    chapterNumber: 12,
    roman: 'XII',
    title: {
      ru: 'Река Живого Света и «Аминь»',
      en: 'The River of Living Light & Amen',
      es: 'El Río de Luz Viva y «Amén»',
    },
    subtitle: {
      ru: 'Сады Гауди, мир всех пород и последняя строка Откровения',
      en: 'Gaudi gardens, all feline breeds at peace, and the closing Amen',
      es: 'Jardines de Gaudí, paz de todas las razas y el último Amén',
    },
    setting: {
      ru: 'Мозаичная набережная · Сад плодов света',
      en: 'Mosaic Promenade · Grove of Light',
      es: 'Paseo de mosaico · Jardín de frutos de luz',
    },
    bibleRef: {
      ru: 'Откр. 22',
      en: 'Rev. 22',
      es: 'Apoc. 22',
    },
    imageSrc: IMG_RIVER,
    aspect: 'landscape',
    alt: {
      ru: 'Спокойный рассвет над Рекой Живого Света: Папа Варежка и Архимаг Тень отдыхают у мозаичного берега среди цветущих деревьев, фонарей и мирных котов всех пород.',
      en: 'Serene golden dawn along the crystal River of Living Light: Pope Mittens and Archmage Shadow rest peacefully beside Gaudi mosaic banks, flowering golden fruit trees, lanterns, and joyful cats of every breed.',
      es: 'Sereno amanecer junto al Río de Luz Viva: el Papa Manoplas y el Archimago Sombra descansan entre árboles floridos, faroles y gatos felices de todas las razas.',
    },
    narration: {
      ru: 'Из центральных врат текла прозрачная река живого света. Вдоль берегов, выложенных мозаикой Гауди, цвели деревья с золотыми плодами. Папа Варежка и Архимаг Тень сидели среди персов, сиамцев, табби и крошечных белых котят — цикл Писания замкнулся тихим мурлыканьем.',
      en: 'From the central gate flowed a sparkling river of living light. Along banks tiled in Gaudi mosaic blossomed trees heavy with luminous fruit. Pope Mittens and Archmage Shadow rested amid Persians, Siamese, tabbies, and tiny white kittens—closing the grand chronicle with a gentle purr.',
      es: 'Desde la puerta central brotaba un río de luz viva. En sus orillas de mosaico florecían árboles con frutos dorados. El Papa Manoplas y el Archimago Sombra descansaban entre gatos persas, siameses, atigrados y gatitos blancos, cerrando el ciclo en dulce ronroneo.',
    },
    secondaryCaption: {
      ru: 'Так завершилась великая книга о двух чёрных котах, прошедших путь от первой искры до вечного утра.',
      en: 'Thus concludes the great chronicle of two black cats who walked from the first spark to endless morning.',
      es: 'Así concluye la gran crónica de dos gatos negros que caminaron desde la primera chispa hasta el alba eterna.',
    },
    dialogue: [
      {
        speaker: 'mittens',
        speakerName: { ru: 'Папа Варежка', en: 'Pope Mittens', es: 'Papa Manoplas' },
        line: {
          ru: 'Конец книги, друг мой, — это просто место, где начинается тёплый дом.',
          en: 'The end of the book, my friend, is simply where the warm home begins.',
          es: 'El final del libro, amigo mío, es simplemente donde empieza el hogar cálido.',
        },
      },
      {
        speaker: 'shadow',
        speakerName: { ru: 'Архимаг Тень', en: 'Archmage Shadow', es: 'Archimago Sombra' },
        line: {
          ru: 'Пусть каждый, кто прочёл эти страницы, найдёт свою реку света. Аминь и мяу.',
          en: 'May every reader of these pages find their own river of light. Amen and meow.',
          es: 'Que cada lector encuentre su propio río de luz. Amén y miau.',
        },
      },
    ],
    scriptureQuote: {
      ru: '«Ей, гряди, Господи! Аминь».',
      en: '“Even so, come quickly! Amen.”',
      es: '«¡Sí, ven pronto! Amén».',
    },
  },
];
