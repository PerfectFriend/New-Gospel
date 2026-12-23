import { EDITION_LINKS, EDITION_STATS } from './edition';
import type { CharacterDossier, Lang, LocalizedText, TestamentBook } from './types';

export interface UiLocale {
  brandTitle: string;
  bookTitle: string;
  bookSubtitle: string;
  editionBadge: string;
  navRead: string;
  navChapters: string;
  navCharacters: string;
  navEdition: string;
  navSupport: string;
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
  bookNames: Record<TestamentBook, string>;
  bookShortLabels: Record<TestamentBook, string>;
  coverKicker: string;
  coverImprint: string;
  titleEpigraph: string;
  titlePrefaceHeading: string;
  titlePrefaceBody: string;
  titleEditionSpecs: string[];
  tocHeading: string;
  tocSubtitle: string;
  tocBackMatter: string;
  tocDossierTitle: string;
  tocColophonTitle: string;
  tocSupportTitle: string;
  sectionChaptersEyebrow: string;
  sectionChaptersHeading: string;
  sectionCharactersEyebrow: string;
  sectionCharactersHeading: string;
  sectionEditionEyebrow: string;
  sectionEditionHeading: string;
  sectionEditionIntro: string;
  editionHighlights: {
    stat: string;
    label: string;
    description: string;
  }[];
  dossierPageTitle: string;
  dossierPageSubtitle: string;
  dossierOverviewHeading: string;
  dossierOverviewBody: string;
  dossierStatLabels: {
    chapters: string;
    plates: string;
    languages: string;
    pages: string;
  };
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
  supportEyebrow: string;
  supportHeading: string;
  supportBody: string;
  supportChannelLabel: string;
  supportContactLabel: string;
  supportFootnote: string;
}

const { totalPages, chapterCount, illustrationCount, languageCount } = EDITION_STATS;

export const UI_LOCALES: Record<Lang, UiLocale> = {
  ru: {
    brandTitle: 'Gospel of the Black Cats',
    bookTitle: 'Евангелие Чёрных Котов',
    bookSubtitle: 'Полный библейский цикл · Иллюстрированное издание',
    editionBadge: 'Том I · Полное издание · A4',
    navRead: 'Читать книгу',
    navChapters: 'Главы',
    navCharacters: 'Герои',
    navEdition: 'Об издании',
    navSupport: 'Поддержать',
    exportPdf: 'Экспорт PDF',
    heroEyebrow: `Графический роман · Готическое барокко и киберпанк · ${totalPages} страниц`,
    heroHeading: 'Евангелие Чёрных Котов',
    heroLead: `Полный ${chapterCount}-главный библейский цикл с Папой Варежкой и Архимагом Тенью — ${illustrationCount} иллюстраций в едином стиле от Сотворения мира до Вознесения, готовый к чтению на смартфоне и публикации в PDF на русском, английском и испанском языках.`,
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
    bookShortLabels: {
      prologue: 'Пролог',
      old: 'Ветхий Завет',
      new: 'Новый Завет',
    },
    coverKicker: 'Иллюстрированный графический роман · Полное издание',
    coverImprint: `Скрипторий Обсидиановой Башни · ${EDITION_LINKS.channelDisplay}`,
    titleEpigraph:
      '«В начале была Тьма бархатного меха, и среди звёздных вихрей зажглись две пары глаз — изумрудные и янтарные».',
    titlePrefaceHeading: 'Слово об издании',
    titlePrefaceBody: `Настоящая книга объединяет полный хронологический цикл из ${chapterCount} глав Ветхого и Нового Завета с Прологом — ${illustrationCount} полноцветных иллюстраций в едином стиле готического барокко и киберпанка. Все реплики, подписи и цитаты бережно сверстаны на русском, английском и испанском языках и готовы к публикации в формате A4.`,
    titleEditionSpecs: [
      'Формат A4 (210 × 297 мм)',
      `${totalPages} печатных полос`,
      `${chapterCount} глав + Пролог`,
      'Локализация: RU · EN · ES',
    ],
    tocHeading: 'Содержание',
    tocSubtitle: 'Полный хронологический указатель глав',
    tocBackMatter: 'Послесловие и поддержка',
    tocDossierTitle: 'Действующие лица и состав книги',
    tocColophonTitle: 'Издательский колофон',
    tocSupportTitle: 'Поддержать автора и двух чёрных котов',
    sectionChaptersEyebrow: 'Каталог глав',
    sectionChaptersHeading: 'Двенадцать библейских глав',
    sectionCharactersEyebrow: 'Dramatis Personae',
    sectionCharactersHeading: 'Два чёрных кота-магиста',
    sectionEditionEyebrow: 'Состав полного издания',
    sectionEditionHeading: 'Единый графический канон',
    sectionEditionIntro: `Каждая полоса книги — от обложки и Пролога до финала и страницы благодарности — выдержана в одной живописной манере, с точной библейской хронологией и чистой типографикой на трёх языках.`,
    editionHighlights: [
      {
        stat: String(illustrationCount),
        label: 'Единых иллюстраций',
        description: 'Обложка, Пролог и все двенадцать глав отрисованы в цельном стиле готического барокко и киберпанка.',
      },
      {
        stat: `${chapterCount}+1`,
        label: 'Глав и Пролог',
        description: 'Строгая хронология Писания: от Эдема, Ковчега и Синая до Рождества, Тайной вечери, Воскресения и Вознесения.',
      },
      {
        stat: String(languageCount),
        label: 'Полные локализации',
        description: 'Равноправный перевод диалогов, подписей и цитат на русский, английский и испанский с поддержкой всех шрифтов.',
      },
    ],
    dossierPageTitle: 'Действующие лица',
    dossierPageSubtitle: 'Канонические образы героев и состав полного издания',
    dossierOverviewHeading: 'Об этом полном издании',
    dossierOverviewBody: `Книга включает ${illustrationCount} полноцветных иллюстраций (обложка, Пролог и ${chapterCount} глав Ветхого и Нового Завета), выстроенных в последовательный библейский цикл. Завершают том колофон и страница поддержки автора с прямыми ссылками на канал и контакт.`,
    dossierStatLabels: {
      chapters: 'Глав + Пролог',
      plates: 'Иллюстраций',
      languages: 'Языка',
      pages: 'Страниц A4',
    },
    colophonHeading: 'Издательский колофон',
    colophonSubtitle: 'Выходные данные готового к публикации PDF-издания',
    colophonParagraphs: [
      `«Евангелие Чёрных Котов. Полный библейский цикл» сверстано в формате A4 (210 × 297 мм) и включает ${totalPages} страниц для экранного чтения и офсетной печати. Два варианта оформления — «Обсидиан» и «Слоновая кость» — позволяют выпускать как коллекционную цифровую версию, так и светлую типографскую книгу.`,
      'Гарнитуры Cormorant Garamond, Lora и Manrope подобраны для гармоничного отображения кириллицы, латиницы и испанской диакритики во всех трёх равноправных локализациях издания.',
    ],
    colophonCredits: [
      { label: 'Название', value: 'Евангелие Чёрных Котов (Том I)' },
      { label: 'Объём', value: `${totalPages} полос, формат A4 (210 × 297 мм)` },
      { label: 'Иллюстрации', value: `${illustrationCount} полноцветных работ (единый стиль)` },
      { label: 'Шрифты', value: 'Cormorant Garamond · Lora · Manrope' },
      { label: 'Локализации', value: 'Русский (RU) · English (EN) · Español (ES)' },
      { label: 'Канал', value: EDITION_LINKS.channelDisplay },
    ],
    colophonSeal: 'FINIS · ПОЛНЫЙ ЦИКЛ ЗАВЕРШЁН',
    openPageBtn: 'Открыть главу',
    modalTitle: 'Студия публикации PDF',
    modalSubtitle: 'Сформируйте готовый к печати комикс-файл на выбранном языке.',
    modalLangLabel: 'Язык локализации',
    modalThemeLabel: 'Бумага и оформление',
    modalScopeLabel: 'Объём PDF',
    modalScopeFull: `Вся книга (${totalPages} страниц)`,
    modalScopeChapter: 'Только текущая страница / глава',
    modalQualityLabel: 'Качество издания',
    modalQualityStandard: 'Стандарт (Экран)',
    modalQualityPrint: 'Высокое (Печать)',
    modalDownloadBtn: 'Скачать PDF',
    modalPrintBtn: 'Печать / Векторный PDF',
    modalGenerating: 'Верстаем PDF-издание…',
    modalPageProgress: 'Страница',
    modalSuccess: 'PDF успешно сохранён и готов к публикации.',
    modalClose: 'Закрыть',
    modalError: 'Не удалось собрать PDF. Попробуйте режим печати или меньшее качество.',
    modalHint: 'Для типографской печати в светлом стиле выберите бумагу «Слоновая кость».',
    footerNote: `Евангелие Чёрных Котов · ${totalPages} стр. · RU / EN / ES`,
    backToTop: 'Наверх',
    supportEyebrow: 'Слово благодарности',
    supportHeading: 'Поддержать автора и двух чёрных котов',
    supportBody:
      'Если вам понравился этот комикс, вы можете поддержать автора, пожертвовав ему любую сумму — она пойдёт на улучшение условий существования и вкусняшки для двух чёрных котов, ставших прообразами этого комикса.',
    supportChannelLabel: 'Канал Церкви Котов',
    supportContactLabel: 'Связаться с автором',
    supportFootnote: 'Спасибо за внимание к нашему изданию. Мяу и благословение обоих хвостатых.',
  },
  en: {
    brandTitle: 'Gospel of the Black Cats',
    bookTitle: 'Gospel of the Black Cats',
    bookSubtitle: 'The Complete Biblical Cycle · Illustrated Edition',
    editionBadge: 'Vol. I · Complete Edition · A4',
    navRead: 'Read Book',
    navChapters: 'Chapters',
    navCharacters: 'Characters',
    navEdition: 'Edition',
    navSupport: 'Support',
    exportPdf: 'Export PDF',
    heroEyebrow: `Graphic Novel · Gothic Baroque Cyberpunk · ${totalPages} Pages`,
    heroHeading: 'The Gospel of the Black Cats',
    heroLead: `A complete ${chapterCount}-chapter biblical comic cycle starring Pope Mittens and Archmage Shadow—${illustrationCount} unified gothic illustrations from Creation to Ascension, crafted for mobile reading and A4 PDF publication in Russian, English, and Spanish.`,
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
    bookShortLabels: {
      prologue: 'Prologue',
      old: 'Old Testament',
      new: 'New Testament',
    },
    coverKicker: 'Illustrated Graphic Novel · Complete Edition',
    coverImprint: `Scriptorium of the Obsidian Spire · ${EDITION_LINKS.channelDisplay}`,
    titleEpigraph:
      '“In the beginning was the velvet dark, and amid swirling stars two pairs of eyes shone forth—emerald and amber.”',
    titlePrefaceHeading: 'About This Edition',
    titlePrefaceBody: `This volume presents a complete chronological cycle of ${chapterCount} Old and New Testament chapters plus a Prologue—${illustrationCount} full-color illustrations rendered in one cohesive gothic baroque cyberpunk style. Every dialogue, caption, and verse citation is typeset natively in Russian, English, and Spanish for A4 publication.`,
    titleEditionSpecs: [
      'A4 Format (210 × 297 mm)',
      `${totalPages} Typeset Pages`,
      `${chapterCount} Chapters + Prologue`,
      'Languages: RU · EN · ES',
    ],
    tocHeading: 'Table of Contents',
    tocSubtitle: 'Complete chronological chapter index',
    tocBackMatter: 'Back Matter & Support',
    tocDossierTitle: 'Dramatis Personae & Edition Overview',
    tocColophonTitle: 'Publisher’s Colophon',
    tocSupportTitle: 'Support the Author & Two Black Cats',
    sectionChaptersEyebrow: 'Chapter Index',
    sectionChaptersHeading: 'Twelve Biblical Chapters',
    sectionCharactersEyebrow: 'Dramatis Personae',
    sectionCharactersHeading: 'The Two Black Magic Cats',
    sectionEditionEyebrow: 'Inside the Complete Edition',
    sectionEditionHeading: 'A Unified Graphic Canon',
    sectionEditionIntro:
      'Every page—from cover and Prologue through the finale and support leaf—shares one cohesive visual language, chronological biblical structure, and balanced trilingual typography.',
    editionHighlights: [
      {
        stat: String(illustrationCount),
        label: 'Unified Illustrations',
        description: 'Cover, Prologue, and all twelve chapters rendered in one gothic baroque cyberpunk comic style.',
      },
      {
        stat: `${chapterCount}+1`,
        label: 'Chapters & Prologue',
        description: 'Chronological arc from Eden, Noah’s Ark, and Sinai through the Nativity, Last Supper, Resurrection, and Ascension.',
      },
      {
        stat: String(languageCount),
        label: 'Complete Localizations',
        description: 'Native Russian, English, and Spanish lettering, narration, and verse quotes with full Cyrillic and diacritic support.',
      },
    ],
    dossierPageTitle: 'Dramatis Personae',
    dossierPageSubtitle: 'Canonical hero dossiers and complete edition summary',
    dossierOverviewHeading: 'About This Volume',
    dossierOverviewBody: `This volume brings together ${illustrationCount} full-color illustrations (cover, Prologue, and ${chapterCount} Old and New Testament chapters) in seamless chronological order, closing with a publisher’s colophon and a clickable author support page.`,
    dossierStatLabels: {
      chapters: 'Chapters + Prologue',
      plates: 'Illustrations',
      languages: 'Languages',
      pages: 'A4 Pages',
    },
    colophonHeading: 'Publisher’s Colophon',
    colophonSubtitle: 'Production specifications for the publication-ready PDF',
    colophonParagraphs: [
      `“Gospel of the Black Cats: The Complete Biblical Cycle” is laid out in standard A4 portrait (210 × 297 mm) across ${totalPages} pages for both digital reading and physical binding. Dual paper palettes—Obsidian and Archival Ivory—support collector screens and ink-conscious offset printing alike.`,
      'Typography combines Cormorant Garamond, Lora, and Manrope to ensure balanced kerning and crisp rendering across Russian Cyrillic, English Latin, and Spanish accented orthography.',
    ],
    colophonCredits: [
      { label: 'Title', value: 'Gospel of the Black Cats (Vol. I)' },
      { label: 'Extent', value: `${totalPages} Pages, A4 (210 × 297 mm)` },
      { label: 'Artwork', value: `${illustrationCount} Full-Color Unified Plates` },
      { label: 'Typefaces', value: 'Cormorant Garamond · Lora · Manrope' },
      { label: 'Editions', value: 'Russian (RU) · English (EN) · Spanish (ES)' },
      { label: 'Channel', value: EDITION_LINKS.channelDisplay },
    ],
    colophonSeal: 'FINIS · THE CYCLE IS COMPLETE',
    openPageBtn: 'Open Chapter',
    modalTitle: 'PDF Publication Studio',
    modalSubtitle: 'Generate a print-ready graphic novel PDF in your chosen language.',
    modalLangLabel: 'Edition Language',
    modalThemeLabel: 'Paper & Finish',
    modalScopeLabel: 'PDF Scope',
    modalScopeFull: `Complete Book (${totalPages} pages)`,
    modalScopeChapter: 'Current Page / Chapter Only',
    modalQualityLabel: 'Edition Quality',
    modalQualityStandard: 'Standard (Screen)',
    modalQualityPrint: 'High (Print)',
    modalDownloadBtn: 'Download PDF',
    modalPrintBtn: 'Print / Vector PDF',
    modalGenerating: 'Typesetting PDF edition…',
    modalPageProgress: 'Page',
    modalSuccess: 'PDF saved and ready for publication.',
    modalClose: 'Close',
    modalError: 'PDF generation failed. Try Print / Vector PDF or lower resolution.',
    modalHint: 'Select “Archival Ivory” for ink-friendly home or offset book printing.',
    footerNote: `Gospel of the Black Cats · ${totalPages} Pages · RU / EN / ES`,
    backToTop: 'Back to Top',
    supportEyebrow: 'Afterword & Support',
    supportHeading: 'Support the Author & Two Black Cats',
    supportBody:
      'If you enjoyed this comic, you can support the author by donating any amount—every contribution goes toward better living conditions and treats for the two black cats who inspired this comic.',
    supportChannelLabel: 'Church of Cats Channel',
    supportContactLabel: 'Author Contact',
    supportFootnote: 'Thank you for reading our illustrated chronicle. Purrs and blessings from both black cats.',
  },
  es: {
    brandTitle: 'Gospel of the Black Cats',
    bookTitle: 'Evangelio de los Gatos Negros',
    bookSubtitle: 'Ciclo bíblico completo · Edición ilustrada',
    editionBadge: 'Vol. I · Edición completa · A4',
    navRead: 'Leer libro',
    navChapters: 'Capítulos',
    navCharacters: 'Héroes',
    navEdition: 'La edición',
    navSupport: 'Apoyar',
    exportPdf: 'Exportar PDF',
    heroEyebrow: `Novela gráfica · Barroco gótico cyberpunk · ${totalPages} páginas`,
    heroHeading: 'Evangelio de los Gatos Negros',
    heroLead: `Ciclo bíblico completo de ${chapterCount} capítulos con el Papa Manoplas y el Archimago Sombra: ${illustrationCount} ilustraciones en un estilo gótico unificado, optimizado para móvil y listo para publicar en PDF en ruso, inglés y español.`,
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
    bookShortLabels: {
      prologue: 'Prólogo',
      old: 'Antiguo Testamento',
      new: 'Nuevo Testamento',
    },
    coverKicker: 'Novela gráfica ilustrada · Edición completa',
    coverImprint: `Scriptorium de la Aguja de Obsidiana · ${EDITION_LINKS.channelDisplay}`,
    titleEpigraph:
      '«En el principio era la oscuridad de terciopelo, y entre estrellas giratorias brillaron dos pares de ojos: esmeralda y ámbar».',
    titlePrefaceHeading: 'Sobre esta edición',
    titlePrefaceBody: `Este volumen reúne el ciclo cronológico completo de ${chapterCount} capítulos del Antiguo y Nuevo Testamento junto con el Prólogo: ${illustrationCount} ilustraciones a todo color en un único estilo barroco gótico cyberpunk. Cada diálogo, leyenda y cita está maquetado en ruso, inglés y español para publicación en A4.`,
    titleEditionSpecs: [
      'Formato A4 (210 × 297 mm)',
      `${totalPages} páginas maquetadas`,
      `${chapterCount} capítulos + Prólogo`,
      'Idiomas: RU · EN · ES',
    ],
    tocHeading: 'Índice',
    tocSubtitle: 'Guía cronológica completa de capítulos',
    tocBackMatter: 'Apéndices y apoyo',
    tocDossierTitle: 'Dramatis Personae y resumen del volumen',
    tocColophonTitle: 'Colofón editorial',
    tocSupportTitle: 'Apoya al autor y a los dos gatos negros',
    sectionChaptersEyebrow: 'Catálogo de capítulos',
    sectionChaptersHeading: 'Doce capítulos bíblicos',
    sectionCharactersEyebrow: 'Dramatis Personae',
    sectionCharactersHeading: 'Los dos gatos negros arcanos',
    sectionEditionEyebrow: 'Contenido del volumen',
    sectionEditionHeading: 'Un canon gráfico unificado',
    sectionEditionIntro:
      'Cada página —desde la portada y el Prólogo hasta el final y la nota de apoyo— comparte una estética cohesiva, orden bíblico cronológico y tipografía trilingüe impecable.',
    editionHighlights: [
      {
        stat: String(illustrationCount),
        label: 'Ilustraciones unificadas',
        description: 'Portada, Prólogo y los doce capítulos dibujados en un solo estilo de cómic gótico barroco cyberpunk.',
      },
      {
        stat: `${chapterCount}+1`,
        label: 'Capítulos y Prólogo',
        description: 'Recorrido cronológico desde el Edén, el Arca y el Sinaí hasta la Natividad, la Última Cena, la Resurrección y la Ascensión.',
      },
      {
        stat: String(languageCount),
        label: 'Idiomas completos',
        description: 'Diálogos, narración y citas bíblicas traducidos al ruso, inglés y español con soporte completo de fuentes.',
      },
    ],
    dossierPageTitle: 'Dramatis Personae',
    dossierPageSubtitle: 'Fichas canónicas y resumen de la edición completa',
    dossierOverviewHeading: 'Sobre este volumen',
    dossierOverviewBody: `Este volumen reúne ${illustrationCount} ilustraciones a todo color (portada, Prólogo y ${chapterCount} capítulos del Antiguo y Nuevo Testamento) en orden cronológico, y culmina con el colofón editorial y la página interactiva de apoyo al autor.`,
    dossierStatLabels: {
      chapters: 'Capítulos + Prólogo',
      plates: 'Ilustraciones',
      languages: 'Idiomas',
      pages: 'Páginas A4',
    },
    colophonHeading: 'Colofón editorial',
    colophonSubtitle: 'Especificaciones técnicas del PDF listo para publicación',
    colophonParagraphs: [
      `«Evangelio de los Gatos Negros: Ciclo bíblico completo» está maquetado en formato A4 vertical (210 × 297 mm) a lo largo de ${totalPages} páginas para lectura digital y encuadernación. Las paletas «Obsidiana» y «Marfil editorial» sirven tanto para edición de coleccionista como para impresión en papel.`,
      'Las tipografías Cormorant Garamond, Lora y Manrope garantizan un ritmo clásico impecable en ruso cirílico, inglés y español acentuado.',
    ],
    colophonCredits: [
      { label: 'Título', value: 'Evangelio de los Gatos Negros (Vol. I)' },
      { label: 'Extensión', value: `${totalPages} páginas, A4 (210 × 297 mm)` },
      { label: 'Ilustraciones', value: `${illustrationCount} láminas unificadas a color` },
      { label: 'Tipografías', value: 'Cormorant Garamond · Lora · Manrope' },
      { label: 'Idiomas', value: 'Ruso (RU) · Inglés (EN) · Español (ES)' },
      { label: 'Canal', value: EDITION_LINKS.channelDisplay },
    ],
    colophonSeal: 'FINIS · EL CICLO HA CULMINADO',
    openPageBtn: 'Abrir capítulo',
    modalTitle: 'Estudio de publicación PDF',
    modalSubtitle: 'Genera el cómic listo para imprimir en el idioma que prefieras.',
    modalLangLabel: 'Idioma de la edición',
    modalThemeLabel: 'Papel y acabado',
    modalScopeLabel: 'Alcance del PDF',
    modalScopeFull: `Libro completo (${totalPages} páginas)`,
    modalScopeChapter: 'Solo la página / capítulo actual',
    modalQualityLabel: 'Calidad de edición',
    modalQualityStandard: 'Estándar (Pantalla)',
    modalQualityPrint: 'Alta (Impresión)',
    modalDownloadBtn: 'Descargar PDF',
    modalPrintBtn: 'Imprimir / PDF vectorial',
    modalGenerating: 'Maquetando edición PDF…',
    modalPageProgress: 'Página',
    modalSuccess: 'PDF guardado y listo para publicar.',
    modalClose: 'Cerrar',
    modalError: 'No se pudo generar el PDF. Prueba Imprimir / PDF vectorial o menor resolución.',
    modalHint: 'Elige «Marfil editorial» para ahorrar tinta en impresión física.',
    footerNote: `Evangelio de los Gatos Negros · ${totalPages} págs. · RU / EN / ES`,
    backToTop: 'Volver arriba',
    supportEyebrow: 'Nota de gratitud',
    supportHeading: 'Apoya al autor y a los dos gatos negros',
    supportBody:
      'Si te gustó este cómic, puedes apoyar al autor donando cualquier cantidad: todo se destinará a mejorar las condiciones de vida y las golosinas de los dos gatos negros que inspiraron esta obra.',
    supportChannelLabel: 'Canal Church of Cats',
    supportContactLabel: 'Contacto del autor',
    supportFootnote: 'Gracias por leer nuestra crónica ilustrada. Ronroneos y bendiciones de ambos gatos negros.',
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
