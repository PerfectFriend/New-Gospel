export type Lang = 'ru' | 'en' | 'es';

export type VolumeId = 'gospel' | 'catocalypse';

export type PaperTheme = 'dark' | 'ivory';

export type TestamentBook = 'prologue' | 'old' | 'new';

export type ArtworkAspect = 'square' | 'landscape';

export type LocalizedText = Record<Lang, string>;

export interface ImageFocus {
  objectPosition: string;
  scale?: number;
}

export interface OverlayBubble {
  id: string;
  speaker: 'mittens' | 'shadow' | 'apostle_left' | 'apostle_right';
  text: LocalizedText;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  tailSide?: 'bottom-left' | 'bottom-right' | 'bottom-center' | 'none';
}

export interface CornerPatch {
  label: LocalizedText;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

export interface DialogueLine {
  speaker: 'mittens' | 'shadow' | 'narrator' | 'voice';
  speakerName: LocalizedText;
  line: LocalizedText;
}

export interface ChapterEntry {
  id: string;
  slug: string;
  book: TestamentBook;
  chapterNumber: number; // 0 for prologue, 1..12 for canonical chapters
  roman: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  setting: LocalizedText;
  bibleRef: LocalizedText;
  imageSrc: string;
  aspect: ArtworkAspect;
  imageFocus?: ImageFocus;
  alt: LocalizedText;
  narration: LocalizedText;
  secondaryCaption: LocalizedText;
  dialogue: DialogueLine[];
  scriptureQuote: LocalizedText;
  sfxLabel?: LocalizedText;
  overlayBubbles?: OverlayBubble[];
  cornerPatch?: CornerPatch;
}

export interface NumberedChapter extends ChapterEntry {
  pageNumber: number;
}

export interface CharacterDossier {
  id: string;
  name: LocalizedText;
  title: LocalizedText;
  breed: LocalizedText;
  attire: LocalizedText;
  bio: LocalizedText;
  motto: LocalizedText;
  signatureChapterId: string;
}

export type BookPageSpec =
  | { kind: 'cover'; pageNumber: number }
  | { kind: 'title'; pageNumber: number }
  | { kind: 'toc'; pageNumber: number }
  | { kind: 'chapter'; pageNumber: number; chapter: NumberedChapter }
  | { kind: 'dossier'; pageNumber: number }
  | { kind: 'colophon'; pageNumber: number }
  | { kind: 'support'; pageNumber: number };
