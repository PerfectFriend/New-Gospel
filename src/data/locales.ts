import type { CharacterDossier, Lang, LocalizedText } from './types';

export const COVER_IMAGE_SRC = '/src/assets/images/comic_cover_1798026722944.jpg';

export interface UiLocale {
  brandTitle: string;
  bookTitle: string;
  bookSubtitle: string;
  editionBadge: string;
  navRead: string;
  navChapters: string;
  navCharacters: string;
  navAudit: string;
  exportPdf: string;
  heroEyebrow: string;
  heroHeading: string;
  heroLead: string;
  modeBook: string;
  modeSpread: string;
  modeGrid: string;
  themeDark: string;
  themeIvory: string;
  prevPage: string;
  nextPage: string;
  pageOf: string;
  jumpLabel: string;
  bookNames: {
    prologue: string;
    old: string;
    new: string;
  };
  coverKicker: string;
  coverImprint: string;
  titleEpigraph: string;
  titlePrefaceHeading: string;
  titlePrefaceBody: string;
  titleEditionSpecs: string[];
  tocHeading: string;
  tocSubtitle: string;
  tocPrologueLabel: string;
  tocBackMatter: string;
  tocDossierTitle: string;
  tocColophonTitle: string;
  sectionChaptersEyebrow: string;
  sectionChaptersHeading: string;
  sectionCharactersEyebrow: string;
  sectionCharactersHeading: string;
  sectionAuditEyebrow: string;
  sectionAuditHeading: string;
  sectionAuditIntro: string;
  auditItems: {
    title: string;
    before: string;
    after: string;
  }[];
  originLabels: {
    legacy: string;
    new: string;
  };
  dossierPageTitle: string;
  dossierPageSubtitle: string;
  dossierAuditNoteHeading: string;
  dossierAuditSummary: string;
  colophonHeading: string;
  colophonSubtitle: string;
  colophonParagraphs: string[];
  colophonCredits: { label: string; value: string }[];
  colophonSeal: string;
  openPageBtn: string;
  modalTitle: string;
  modalSubtitle: string;
  modalLangLabel: string;
  modalThemeLabel: string;
  modalScopeLabel: string;
  modalScopeFull: string;
  modalScopeChapter: string;
  modalQualityLabel: string;
  modalQualityStandard: string;
  modalQualityPrint: string;
  modalDownloadBtn: string;
  modalPrintBtn: string;
  modalGenerating: string;
  modalPageProgress: string;
  modalSuccess: string;
  modalClose: string;
  modalError: string;
  modalHint: string;
  footerNote: string;
  backToTop: string;
  dialogueHeading: string;
  scriptureLabel: string;
  revisionLabel: string;
  langNativeName: string;
  chapterWord: string;
}

export const UI_LOCALES: Record<Lang, UiLocale> = {
  ru: {
    brandTitle: 'Gospel of the Black Cats',
    bookTitle: 'Евангелие Чёрных Котов',
    bookSubtitle: 'Полный библейский цикл · Иллюстрированное издание',
    editionBadge: 'Том I · Полное издание · A4',
    navRead: 'Читать книгу',
    navChapters: 'Главы',
    navCharacters: 'Герои',
    navAudit: 'Ревизия',
    exportPdf: 'Экспорт PDF',
    heroEyebrow: 'Графический роман · Готическое барокко и киберпанк · 18 страниц',
    heroHeading: 'Евангелие Чёрных Котов',
    heroLead:
      'Переработанный и расширенный 12-главный цикл главных библейских историй с Папой Варежкой и Архимагом Тенью — от Сотворения мира до Вознесения, готовый к публикации в PDF на русском, английском и испанском языках.',
    modeBook: 'Страница',
    modeSpread: 'Разворот',
    modeGrid: 'Все главы',
    themeDark: 'Обсидиан',
    themeIvory: 'Слоновая кость',
    prevPage: 'Назад',
    nextPage: 'Далее',
    pageOf: 'из',
    jumpLabel: 'Переход к странице',
    bookNames: {
      prologue: 'Пролог',
      old: 'Книга I · Ветхий Завет',
      new: 'Книга II · Новый Завет',
    },
    coverKicker: 'Иллюстрированный комикс-канон · Второе переработанное издание',
    coverImprint: 'Скрипторий Обсидиановой Башни · RU / EN / ES',
    titleEpigraph:
      '«В начале была Тьма бархатного меха, и среди звёздных вихрей зажглись две пары глаз — изумрудные и янтарные».',
    titlePrefaceHeading: 'Слово редактора издания',
    titlePrefaceBody:
      'Настоящее издание возникло после полной ревизии первоначальной 6-панельной галереи. Хронология сцен приведена к библейскому порядку, впечённые речевые пузыри с опечатками заменены чистой типографикой на трёх языках, а повествование дополнено восемью новыми растровыми иллюстрациями в едином готическом стиле.',
    titleEditionSpecs: [
      'Формат A4 (210 × 297 мм)',
      '18 печатных полос',
      '12 глав + Пролог',
      'Локализация: RU · EN · ES',
    ],
    tocHeading: 'Содержание',
    tocSubtitle: 'Полный хронологический указатель глав',
    tocPrologueLabel: 'Пролог',
    tocBackMatter: 'Послесловие и выходные данные',
    tocDossierTitle: 'Действующие лица и заметка ревизии',
    tocColophonTitle: 'Издательский колофон',
    sectionChaptersEyebrow: 'Каталог полос',
    sectionChaptersHeading: 'Двенадцать библейских глав',
    sectionCharactersEyebrow: 'Dramatis Personae',
    sectionCharactersHeading: 'Два чёрных кота-магиста',
    sectionAuditEyebrow: 'Ревизия истории v1 → v2',
    sectionAuditHeading: 'Что было исправлено и расширено',
    sectionAuditIntro:
      'Аудит исходной версии выявил нарушение библейской хронологии, англоязычные дефекты внутри изображений и нехватку ключевых сюжетов. В полном издании устранены все узкие места и выстроена готовая к печати книга.',
    auditItems: [
      {
        title: 'Хронология и объём',
        before: '6 разрозненных сцен в случайном порядке (от Тайной Вечери назад к Ною и Вавилону).',
        after: '18-страничная книга: обложка, титул, оглавление, Пролог, 12 глав Ветхого и Нового Завета, колофон.',
      },
      {
        title: 'Чистота диалогов и локализация',
        before: 'Впечённые пустые пузыри (panel_3), нечитаемая абракадабра (panel_2) и только английский текст.',
        after: '100% перевод на RU, EN и ES; чистые типографские облака перекрывают старые пузыри на panel_2 и panel_3, ошибочная «4» на panel_1 заменена меткой «П».',
      },
      {
        title: 'Новые иллюстрации и типографика',
        before: '6 квадратных панелей; шрифт Plus Jakarta Sans без поддержки кириллицы.',
        after: '8 новых растровых иллюстраций без впечённого текста в едином стиле, шрифты Cormorant Garamond, Lora и Manrope с полной кириллицей и испанской диакритикой.',
      },
    ],
    originLabels: {
      legacy: 'Реставрация v1',
      new: 'Новая иллюстрация',
    },
    dossierPageTitle: 'Действующие лица и ревизия',
    dossierPageSubtitle: 'Канонические образы героев и история переработки издания',
    dossierAuditNoteHeading: 'Сводка ревизии второго издания',
    dossierAuditSummary:
      'Изначальная серия из шести панелей была реорганизована по хронологии Писания, дополнена обложкой, Эдемом, Неопалимой купиной, Давидом и Голиафом, Даниилом во рву львином, Ионой и китом, Рождеством и Воскресением. Оригинальные полосы сохранены в знак преемственности канона.',
    colophonHeading: 'Издательский колофон',
    colophonSubtitle: 'Выходные данные готового к публикации PDF-издания',
    colophonParagraphs: [
      '«Евангелие Чёрных Котов. Полный библейский цикл» сверстано в формате A4 (210 × 297 мм) с учётом требований экранного чтения и офсетной печати. Два варианта оформления — «Обсидиан» и «Слоновая кость» — позволяют выпускать как коллекционную цифровую версию, так и светлую типографскую книгу.',
      'Гарнитуры Cormorant Garamond, Lora и Manrope подобраны для гармоничного отображения кириллицы, латиницы и испанской диакритики во всех трёх равноправных локализациях издания.',
    ],
    colophonCredits: [
      { label: 'Название', value: 'Евангелие Чёрных Котов (Том I)' },
      { label: 'Объём', value: '18 полос, формат A4 (210 × 297 мм)' },
      { label: 'Стиль', value: 'Готическое барокко · Киберпанк · Витраж' },
      { label: 'Шрифты', value: 'Cormorant Garamond · Lora · Manrope' },
      { label: 'Локализации', value: 'Русский (RU) · English (EN) · Español (ES)' },
      { label: 'Выпуск', value: 'Скрипторий Обсидиановой Башни · 2026' },
    ],
    colophonSeal: 'FINIS · ПОЛНЫЙ ЦИКЛ ЗАВЕРШЁН',
    openPageBtn: 'Открыть главу',
    modalTitle: 'Студия публикации PDF',
    modalSubtitle: 'Сформируйте готовый к печати комикс-файл на выбранном языке.',
    modalLangLabel: 'Язык локализации',
    modalThemeLabel: 'Бумага и оформление',
    modalScopeLabel: 'Объём PDF',
    modalScopeFull: 'Вся книга (18 страниц)',
    modalScopeChapter: 'Только текущая страница / глава',
    modalQualityLabel: 'Качество рендера',
    modalQualityStandard: '1.5× — Экран и планшет',
    modalQualityPrint: '2× — Публикация и печать',
    modalDownloadBtn: 'Скачать PDF',
    modalPrintBtn: 'Печать / Векторный PDF',
    modalGenerating: 'Верстаем PDF-издание…',
    modalPageProgress: 'Страница',
    modalSuccess: 'PDF успешно сохранён и готов к публикации.',
    modalClose: 'Закрыть',
    modalError: 'Не удалось собрать PDF. Попробуйте режим печати или меньшее качество.',
    modalHint: 'Для типографской печати в светлом стиле выберите бумагу «Слоновая кость».',
    footerNote: 'Евангелие Чёрных Котов · Полное трёхъязычное издание (RU · EN · ES)',
    backToTop: 'Наверх',
    dialogueHeading: 'Диалог полосы',
    scriptureLabel: 'Стих-эпиграф',
    revisionLabel: 'Примечание ревизии',
    langNativeName: 'Русский',
    chapterWord: 'Глава',
  },
  en: {
    brandTitle: 'Gospel of the Black Cats',
    bookTitle: 'Gospel of the Black Cats',
    bookSubtitle: 'The Complete Biblical Cycle · Illustrated Edition',
    editionBadge: 'Vol. I · Complete Edition · A4',
    navRead: 'Read Book',
    navChapters: 'Chapters',
    navCharacters: 'Characters',
    navAudit: 'Revision',
    exportPdf: 'Export PDF',
    heroEyebrow: 'Graphic Novel · Gothic Baroque Cyberpunk · 18 Pages',
    heroHeading: 'The Gospel of the Black Cats',
    heroLead:
      'A revised and expanded twelve-chapter comic cycle following Pope Mittens and Archmage Shadow from Creation to Ascension—typeset and ready for PDF publication in Russian, English, and Spanish.',
    modeBook: 'Single Page',
    modeSpread: 'Spread',
    modeGrid: 'All Chapters',
    themeDark: 'Obsidian',
    themeIvory: 'Archival Ivory',
    prevPage: 'Previous',
    nextPage: 'Next',
    pageOf: 'of',
    jumpLabel: 'Jump to page',
    bookNames: {
      prologue: 'Prologue',
      old: 'Book I · The Old Testament',
      new: 'Book II · The New Testament',
    },
    coverKicker: 'Illustrated Comic Canon · Second Revised Edition',
    coverImprint: 'Scriptorium of the Obsidian Spire · RU / EN / ES',
    titleEpigraph:
      '“In the beginning was the velvet dark, and amid swirling stars two pairs of eyes shone forth—emerald and amber.”',
    titlePrefaceHeading: 'Editorial Foreword',
    titlePrefaceBody:
      'This volume grew out of a complete editorial audit of the original six-panel gallery. Narrative chronology has been restored to biblical order, legacy speech bubbles carrying artifacts are cleanly replaced with localized typography, and the cycle is expanded with eight new raster illustrations matching one unified gothic style.',
    titleEditionSpecs: [
      'A4 Format (210 × 297 mm)',
      '18 Typeset Pages',
      '12 Chapters + Prologue',
      'Languages: RU · EN · ES',
    ],
    tocHeading: 'Table of Contents',
    tocSubtitle: 'Complete chronological chapter index',
    tocPrologueLabel: 'Prologue',
    tocBackMatter: 'Back Matter & Colophon',
    tocDossierTitle: 'Dramatis Personae & Revision Audit',
    tocColophonTitle: 'Publisher’s Colophon',
    sectionChaptersEyebrow: 'Plate Index',
    sectionChaptersHeading: 'Twelve Biblical Chapters',
    sectionCharactersEyebrow: 'Dramatis Personae',
    sectionCharactersHeading: 'The Two Black Magic Cats',
    sectionAuditEyebrow: 'Story Revision v1 → v2',
    sectionAuditHeading: 'What Was Audited and Expanded',
    sectionAuditIntro:
      'The revision of the initial six-panel app revealed inverted biblical chronology, baked-in text artifacts, missing canonical episodes, and single-language typography. This edition resolves every issue for publication.',
    auditItems: [
      {
        title: 'Chronology & Scope',
        before: '6 isolated plates jumping out of order (Last Supper backward to Noah and Babel).',
        after: '18-page graphic novel: cover, title leaf, table of contents, Prologue, 12 ordered chapters, and colophon.',
      },
      {
        title: 'Dialogue Cleanliness & Localization',
        before: 'Empty baked-in bubbles (panel_3), garbled AI lettering (panel_2), and English-only captions.',
        after: 'Full RU/EN/ES translation; crisp localized speech bubbles mask legacy bubbles on panel_2 and panel_3, and a clean Prologue emblem covers the stray “4” on panel_1.',
      },
      {
        title: 'Artwork & Multilingual Fonts',
        before: '6 square plates and Plus Jakarta Sans lacking Cyrillic glyph support.',
        after: '8 new text-free raster illustrations in one unified art style, plus Cormorant Garamond, Lora, and Manrope covering Cyrillic, Latin, and Spanish diacritics.',
      },
    ],
    originLabels: {
      legacy: 'Restored v1 Plate',
      new: 'New Illustration',
    },
    dossierPageTitle: 'Dramatis Personae & Revision',
    dossierPageSubtitle: 'Canonical hero dossiers and second-edition audit notes',
    dossierAuditNoteHeading: 'Second Edition Audit Summary',
    dossierAuditSummary:
      'The original six plates were placed in biblical chronological sequence and enriched with a portrait cover, Eden, the Burning Bush, David & Goliath, Daniel in the Lions’ Den, Jonah & the Whale, the Nativity, and the Resurrection. All original plates remain intact to preserve canon continuity.',
    colophonHeading: 'Publisher’s Colophon',
    colophonSubtitle: 'Production specifications for the publication-ready PDF',
    colophonParagraphs: [
      '“Gospel of the Black Cats: The Complete Biblical Cycle” is laid out in standard A4 portrait (210 × 297 mm) for both digital reading and physical binding. Dual paper palettes—Obsidian Folio and Archival Ivory—support collector screens and ink-conscious offset printing alike.',
      'Typography combines Cormorant Garamond, Lora, and Manrope to ensure balanced kerning and crisp rendering across Russian Cyrillic, English Latin, and Spanish accented orthography.',
    ],
    colophonCredits: [
      { label: 'Title', value: 'Gospel of the Black Cats (Vol. I)' },
      { label: 'Extent', value: '18 Pages, A4 (210 × 297 mm)' },
      { label: 'Visual Style', value: 'Gothic Baroque · Cyberpunk · Stained Glass' },
      { label: 'Typefaces', value: 'Cormorant Garamond · Lora · Manrope' },
      { label: 'Editions', value: 'Russian (RU) · English (EN) · Spanish (ES)' },
      { label: 'Imprint', value: 'Scriptorium of the Obsidian Spire · 2026' },
    ],
    colophonSeal: 'FINIS · THE CYCLE IS COMPLETE',
    openPageBtn: 'Open Chapter',
    modalTitle: 'PDF Publication Studio',
    modalSubtitle: 'Generate a print-ready graphic novel PDF in your chosen language.',
    modalLangLabel: 'Edition Language',
    modalThemeLabel: 'Paper & Finish',
    modalScopeLabel: 'PDF Scope',
    modalScopeFull: 'Complete Book (18 pages)',
    modalScopeChapter: 'Current Page / Chapter Only',
    modalQualityLabel: 'Render Resolution',
    modalQualityStandard: '1.5× — Web & Tablet',
    modalQualityPrint: '2× — Publication Print',
    modalDownloadBtn: 'Download PDF',
    modalPrintBtn: 'Print / Vector PDF',
    modalGenerating: 'Typesetting PDF edition…',
    modalPageProgress: 'Page',
    modalSuccess: 'PDF saved and ready for publication.',
    modalClose: 'Close',
    modalError: 'PDF generation failed. Try Print / Vector PDF or lower resolution.',
    modalHint: 'Select “Archival Ivory” for ink-friendly home or offset book printing.',
    footerNote: 'Gospel of the Black Cats · Complete Trilingual Edition (RU · EN · ES)',
    backToTop: 'Back to Top',
    dialogueHeading: 'Panel Dialogue',
    scriptureLabel: 'Illuminated Verse',
    revisionLabel: 'Revision Note',
    langNativeName: 'English',
    chapterWord: 'Chapter',
  },
  es: {
    brandTitle: 'Gospel of the Black Cats',
    bookTitle: 'Evangelio de los Gatos Negros',
    bookSubtitle: 'Ciclo bíblico completo · Edición ilustrada',
    editionBadge: 'Vol. I · Edición completa · A4',
    navRead: 'Leer libro',
    navChapters: 'Capítulos',
    navCharacters: 'Héroes',
    navAudit: 'Revisión',
    exportPdf: 'Exportar PDF',
    heroEyebrow: 'Novela gráfica · Barroco gótico cyberpunk · 18 páginas',
    heroHeading: 'Evangelio de los Gatos Negros',
    heroLead:
      'Ciclo revisado y ampliado de doce capítulos con los grandes relatos bíblicos protagonizados por el Papa Manoplas y el Archimago Sombra, listo para publicar en PDF en ruso, inglés y español.',
    modeBook: 'Página',
    modeSpread: 'Doble página',
    modeGrid: 'Capítulos',
    themeDark: 'Obsidiana',
    themeIvory: 'Marfil editorial',
    prevPage: 'Anterior',
    nextPage: 'Siguiente',
    pageOf: 'de',
    jumpLabel: 'Ir a la página',
    bookNames: {
      prologue: 'Prólogo',
      old: 'Libro I · Antiguo Testamento',
      new: 'Libro II · Nuevo Testamento',
    },
    coverKicker: 'Canon ilustrado de cómic · Segunda edición revisada',
    coverImprint: 'Scriptorium de la Aguja de Obsidiana · RU / EN / ES',
    titleEpigraph:
      '«En el principio era la oscuridad de terciopelo, y entre estrellas giratorias brillaron dos pares de ojos: esmeralda y ámbar».',
    titlePrefaceHeading: 'Nota editorial',
    titlePrefaceBody:
      'Este volumen nace tras una revisión integral de la galería original de seis láminas. Se ha restaurado la cronología bíblica, los bocadillos con errores se han sustituido por rotulación limpia en tres idiomas y la obra se amplía con ocho ilustraciones rasterizadas nuevas en un estilo gótico unificado.',
    titleEditionSpecs: [
      'Formato A4 (210 × 297 mm)',
      '18 páginas maquetadas',
      '12 capítulos + Prólogo',
      'Idiomas: RU · EN · ES',
    ],
    tocHeading: 'Índice',
    tocSubtitle: 'Guía cronológica completa de capítulos',
    tocPrologueLabel: 'Prólogo',
    tocBackMatter: 'Apéndices y colofón',
    tocDossierTitle: 'Dramatis Personae y nota de revisión',
    tocColophonTitle: 'Colofón editorial',
    sectionChaptersEyebrow: 'Catálogo de láminas',
    sectionChaptersHeading: 'Doce capítulos bíblicos',
    sectionCharactersEyebrow: 'Dramatis Personae',
    sectionCharactersHeading: 'Los dos gatos negros arcanos',
    sectionAuditEyebrow: 'Revisión de la obra v1 → v2',
    sectionAuditHeading: 'Qué se corrigió y amplió',
    sectionAuditIntro:
      'La auditoría de la versión inicial detectó cronología bíblica alterada, texto incrustado con fallos, episodios esenciales ausentes y una sola lengua. Esta edición resuelve cada punto para su publicación.',
    auditItems: [
      {
        title: 'Cronología y extensión',
        before: '6 escenas sueltas fuera de orden (de la Última Cena hacia atrás a Noé y Babel).',
        after: 'Novela gráfica de 18 páginas: portada, portadilla, índice, Prólogo, 12 capítulos ordenados y colofón.',
      },
      {
        title: 'Diálogos limpios y localización',
        before: 'Bocadillos vacíos (panel_3), texto ilegible (panel_2) y únicamente idioma inglés.',
        after: 'Traducción íntegra a RU, EN y ES; nuevos bocadillos cubren los defectos de panel_2 y panel_3, y el emblema «P» sustituye el «4» erróneo en panel_1.',
      },
      {
        title: 'Nuevas láminas y tipografía',
        before: '6 paneles cuadrados y fuente Plus Jakarta Sans sin soporte cirílico.',
        after: '8 ilustraciones rasterizadas nuevas sin texto incrustado en un estilo unificado, y fuentes Cormorant Garamond, Lora y Manrope con cirílico y tildes españolas.',
      },
    ],
    originLabels: {
      legacy: 'Lámina v1 restaurada',
      new: 'Ilustración nueva',
    },
    dossierPageTitle: 'Personajes y revisión',
    dossierPageSubtitle: 'Fichas canónicas y resumen de la segunda edición',
    dossierAuditNoteHeading: 'Resumen de la auditoría v2',
    dossierAuditSummary:
      'Las seis láminas originales se reordenaron según la cronología sagrada y se completaron con portada, Edén, la Zarza Ardiente, David y Goliat, Daniel en el foso de los leones, Jonás y la ballena, la Natividad y la Resurrección.',
    colophonHeading: 'Colofón editorial',
    colophonSubtitle: 'Especificaciones técnicas del PDF listo para publicación',
    colophonParagraphs: [
      '«Evangelio de los Gatos Negros: Ciclo bíblico completo» está maquetado en formato A4 vertical (210 × 297 mm) para lectura digital y encuadernación. Las paletas «Obsidiana» y «Marfil editorial» sirven tanto para edición de coleccionista como para impresión en papel.',
      'Las tipografías Cormorant Garamond, Lora y Manrope garantizan un ritmo clásico impecable en ruso cirílico, inglés y español acentuado.',
    ],
    colophonCredits: [
      { label: 'Título', value: 'Evangelio de los Gatos Negros (Vol. I)' },
      { label: 'Extensión', value: '18 páginas, A4 (210 × 297 mm)' },
      { label: 'Estilo visual', value: 'Barroco gótico · Cyberpunk · Vitral' },
      { label: 'Tipografías', value: 'Cormorant Garamond · Lora · Manrope' },
      { label: 'Idiomas', value: 'Ruso (RU) · Inglés (EN) · Español (ES)' },
      { label: 'Sello', value: 'Scriptorium de la Aguja de Obsidiana · 2026' },
    ],
    colophonSeal: 'FINIS · EL CICLO HA CULMINADO',
    openPageBtn: 'Abrir capítulo',
    modalTitle: 'Estudio de publicación PDF',
    modalSubtitle: 'Genera el cómic listo para imprimir en el idioma que prefieras.',
    modalLangLabel: 'Idioma de la edición',
    modalThemeLabel: 'Papel y acabado',
    modalScopeLabel: 'Alcance del PDF',
    modalScopeFull: 'Libro completo (18 páginas)',
    modalScopeChapter: 'Solo la página / capítulo actual',
    modalQualityLabel: 'Resolución de salida',
    modalQualityStandard: '1.5× — Pantalla y tableta',
    modalQualityPrint: '2× — Impresión editorial',
    modalDownloadBtn: 'Descargar PDF',
    modalPrintBtn: 'Imprimir / PDF vectorial',
    modalGenerating: 'Maquetando edición PDF…',
    modalPageProgress: 'Página',
    modalSuccess: 'PDF guardado y listo para publicar.',
    modalClose: 'Cerrar',
    modalError: 'No se pudo generar el PDF. Prueba Imprimir / PDF vectorial o menor resolución.',
    modalHint: 'Elige «Marfil editorial» para ahorrar tinta en impresión física.',
    footerNote: 'Evangelio de los Gatos Negros · Edición trilingüe completa (RU · EN · ES)',
    backToTop: 'Volver arriba',
    dialogueHeading: 'Diálogo de la lámina',
    scriptureLabel: 'Cita iluminada',
    revisionLabel: 'Nota de revisión',
    langNativeName: 'Español',
    chapterWord: 'Capítulo',
  },
};

export const CHARACTER_DOSSIERS: CharacterDossier[] = [
  {
    id: 'mittens',
    name: {
      ru: 'Папа Варежка',
      en: 'Pope Mittens',
      es: 'Papa Manoplas',
    },
    title: {
      ru: 'Верховный понтифик Обсидианового обряда',
      en: 'Supreme Pontiff of the Obsidian Rite',
      es: 'Sumo Pontífice del Rito de Obsidiana',
    },
    breed: {
      ru: 'Крупный чёрный табби · Изумрудные глаза',
      en: 'Large Black Tabby · Emerald Eyes',
      es: 'Gran atigrado negro · Ojos esmeralda',
    },
    attire: {
      ru: 'Бело-алые папские ризы с золотой вышивкой и драгоценная митра',
      en: 'White-and-crimson papal vestments with gold embroidery and jeweled mitre',
      es: 'Vestiduras papales blancas y carmesíes con bordado de oro y mitra',
    },
    bio: {
      ru: 'Хранитель догмата и торжественного чина. С непоколебимым достоинством ведёт каждую главу Писания — от яблока в Эдеме до пустой гробницы и звёздных врат.',
      en: 'Guardian of sacred dogma and solemn liturgy. With quiet feline dignity he anchors every chapter—from Eden’s glowing bough to the empty tomb and starry gates.',
      es: 'Guardián del dogma y la liturgia solemne. Con serenidad felina conduce cada capítulo, desde el árbol del Edén hasta el sepulcro vacío y las puertas estelares.',
    },
    motto: {
      ru: '«Вера, бархат и безупречная осанка».',
      en: '“Faith, velvet, and immaculate posture.”',
      es: '«Fe, terciopelo y postura impecable».',
    },
    signatureChapterId: 'last-supper',
  },
  {
    id: 'shadow',
    name: {
      ru: 'Архимаг Тень',
      en: 'Archmage Shadow',
      es: 'Archimago Sombra',
    },
    title: {
      ru: 'Великий зодчий Звёздного свода',
      en: 'Grand Artificer of the Starry Vault',
      es: 'Gran Artífice de la Bóveda Estelar',
    },
    breed: {
      ru: 'Массивный чёрный мейн-кун · Янтарные глаза',
      en: 'Massive Black Maine Coon · Glowing Amber Eyes',
      es: 'Enorme Maine Coon negro · Ojos ámbar luminosos',
    },
    attire: {
      ru: 'Полуночно-синяя мантия с серебряными звёздами и полумесяцами',
      en: 'Midnight-blue robe embroidered with silver stars and crescent moons',
      es: 'Túnica azul medianoche bordada con estrellas de plata y lunas crecientes',
    },
    bio: {
      ru: 'Могучий пушистый чародей с кисточками на ушах. Повелевает голографическими рунами, расступающимися стенами молока и пращой, сияющей молнией.',
      en: 'Towering, tufted, and fiercely arcane. He commands holographic rune vortices, towering walls of parted milk, and a lightning-charged golden sling.',
      es: 'Imponente, melenudo y profundamente arcano. Domina vórtices de runas holográficas, muros de leche dividida y una honda cargada de relámpagos.',
    },
    motto: {
      ru: '«Звёзды помнят каждую лапу, ступившую в бездну».',
      en: '“The stars remember every paw that treads the deep.”',
      es: '«Las estrellas recuerdan cada pata que cruza el abismo».',
    },
    signatureChapterId: 'red-sea',
  },
];

export const LANG_LABELS: Record<Lang, { short: string; full: string }> = {
  ru: { short: 'RU', full: 'Русский' },
  en: { short: 'EN', full: 'English' },
  es: { short: 'ES', full: 'Español' },
};

export const t = (entry: LocalizedText, lang: Lang): string => entry[lang];
