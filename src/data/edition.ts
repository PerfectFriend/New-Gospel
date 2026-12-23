import { CATOCALYPSE_CHAPTERS, CATOCALYPSE_COVER_IMAGE } from './catocalypse';
import { CHAPTERS } from './chapters';
import type { BookPageSpec, ChapterEntry, NumberedChapter, PaperTheme, VolumeId } from './types';

export const A4_WIDTH = 794;
export const A4_HEIGHT = 1123;

export const COVER_IMAGE_SRC = '/src/assets/images/comic_cover_1798026722944.jpg';

export const EDITION_LINKS = {
  channelUrl: 'https://churchofcats.t.me',
  channelDisplay: 'churchofcats.t.me',
  contactUrl: 'https://masterinquisitor.t.me',
  contactDisplay: 'masterinquisitor.t.me',
} as const;

export const SUPPORTED_LANGS = ['ru', 'en', 'es'] as const;
export const VOLUME_IDS: readonly VolumeId[] = ['gospel', 'catocalypse'] as const;

export interface VolumeConfig {
  id: VolumeId;
  pdfPrefix: string;
  coverImage: string;
  numberedChapters: NumberedChapter[];
  backMatterPages: {
    cover: number;
    title: number;
    toc: number;
    dossier: number;
    colophon: number;
    support: number;
  };
  pages: BookPageSpec[];
  stats: {
    totalPages: number;
    chapterCount: number;
    scenePlateCount: number;
    illustrationCount: number;
    languageCount: number;
  };
}

function buildVolumeConfig(
  id: VolumeId,
  pdfPrefix: string,
  coverImage: string,
  chapters: ChapterEntry[],
  masterplateCount: number
): VolumeConfig {
  const numberedChapters: NumberedChapter[] = chapters.map((chapter, index) => ({
    ...chapter,
    pageNumber: index + 4, // 1: Cover, 2: Title, 3: TOC, 4..: Chapters
  }));

  const afterChapters = numberedChapters.length + 4;
  const backMatterPages = {
    cover: 1,
    title: 2,
    toc: 3,
    dossier: afterChapters,
    colophon: afterChapters + 1,
    support: afterChapters + 2,
  };

  const pages: BookPageSpec[] = [
    { kind: 'cover', pageNumber: backMatterPages.cover },
    { kind: 'title', pageNumber: backMatterPages.title },
    { kind: 'toc', pageNumber: backMatterPages.toc },
    ...numberedChapters.map((chapter) => ({
      kind: 'chapter' as const,
      pageNumber: chapter.pageNumber,
      chapter,
    })),
    { kind: 'dossier', pageNumber: backMatterPages.dossier },
    { kind: 'colophon', pageNumber: backMatterPages.colophon },
    { kind: 'support', pageNumber: backMatterPages.support },
  ];

  return {
    id,
    pdfPrefix,
    coverImage,
    numberedChapters,
    backMatterPages,
    pages,
    stats: {
      totalPages: pages.length,
      chapterCount: chapters.filter((c) => c.chapterNumber > 0).length,
      scenePlateCount: chapters.length,
      illustrationCount: masterplateCount,
      languageCount: SUPPORTED_LANGS.length,
    },
  };
}

export const VOLUME_CONFIGS: Record<VolumeId, VolumeConfig> = {
  gospel: buildVolumeConfig(
    'gospel',
    'Gospel-of-the-Black-Cats',
    COVER_IMAGE_SRC,
    CHAPTERS,
    CHAPTERS.length + 1
  ),
  catocalypse: buildVolumeConfig(
    'catocalypse',
    'Catocalypse-Vol2',
    CATOCALYPSE_COVER_IMAGE,
    CATOCALYPSE_CHAPTERS,
    14
  ),
};

// Default Volume I exports kept for locales.ts derivation
export const NUMBERED_CHAPTERS = VOLUME_CONFIGS.gospel.numberedChapters;
export const BACK_MATTER_PAGES = VOLUME_CONFIGS.gospel.backMatterPages;
export const BOOK_PAGES = VOLUME_CONFIGS.gospel.pages;
export const EDITION_STATS = VOLUME_CONFIGS.gospel.stats;

export interface PaperPalette {
  isDark: boolean;
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  accent: string;
  hairline: string;
  prose: string;
  secondarySpeaker: string;
  captionBg: string;
  captionBorder: string;
  captionFg: string;
  bubbleRowBg: string;
  bubbleRowBorder: string;
}

export function getPaperPalette(theme: PaperTheme): PaperPalette {
  const isDark = theme === 'dark';
  return {
    isDark,
    bg: isDark ? '#0D0D12' : '#FBF8F1',
    surface: isDark ? '#14141C' : '#F3EEE2',
    fg: isDark ? '#F4F0E6' : '#1C1917',
    muted: isDark ? '#ACA79B' : '#57534E',
    accent: isDark ? '#D4A843' : '#9A6B16',
    hairline: isDark ? 'rgba(212, 168, 67, 0.28)' : 'rgba(28, 25, 23, 0.18)',
    prose: isDark ? '#D5CFC3' : '#332E2A',
    secondarySpeaker: isDark ? '#60A5FA' : '#1E3A8A',
    captionBg: isDark ? '#181512' : '#F3EBD8',
    captionBorder: isDark ? '#D4A843' : '#1C1917',
    captionFg: isDark ? '#F5EFE0' : '#1C1917',
    bubbleRowBg: isDark ? '#0B0B10' : '#FFFFFF',
    bubbleRowBorder: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(28,25,23,0.18)',
  };
}

export function formatPageNumber(num: number): string {
  return String(num).padStart(2, '0');
}
