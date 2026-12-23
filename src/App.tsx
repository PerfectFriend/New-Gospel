import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  LayoutGrid,
  Moon,
  Sun,
} from 'lucide-react';
import {
  EDITION_LINKS,
  SUPPORTED_LANGS,
  VOLUME_IDS,
  formatPageNumber,
} from './data/edition';
import { LANG_LABELS, t } from './data/locales';
import { VOLUME_BUNDLES, VOLUME_SWITCHER_LABELS } from './data/volumes';
import type { Lang, PaperTheme, VolumeId } from './data/types';
import { AppHeader } from './components/AppHeader';
import { ChapterGrid } from './components/ChapterGrid';
import { ExportPdfModal, type ExportScope } from './components/ExportPdfModal';
import { PdfExportStage } from './components/PdfExportStage';
import { ResponsiveBookPage } from './components/ScaledBookPage';
import { SupportSection } from './components/SupportSection';
import { exportComicToPdf } from './utils/pdfExport';

type ReaderMode = 'single' | 'spread' | 'grid';

const STORAGE_KEYS = {
  lang: 'gobc_lang',
  theme: 'gobc_paper_theme',
  volume: 'gobc_active_volume',
  pagePrefix: 'gobc_page_index_',
} as const;

function readStorage<T extends string>(key: string, fallback: T, allowed?: readonly string[]): T {
  try {
    const val = window.localStorage.getItem(key);
    if (val && (!allowed || allowed.includes(val))) return val as T;
  } catch {
    // Ignore storage access errors
  }
  return fallback;
}

function readVolumePageIndex(volumeId: VolumeId): number {
  const maxPages = VOLUME_BUNDLES[volumeId].config.pages.length;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEYS.pagePrefix}${volumeId}`);
    const parsed = raw !== null ? Number.parseInt(raw, 10) : 0;
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < maxPages) {
      return parsed;
    }
  } catch {
    // Ignore storage access errors
  }
  return 0;
}

export default function App() {
  const [volumeId, setVolumeId] = useState<VolumeId>(() =>
    readStorage<VolumeId>(STORAGE_KEYS.volume, 'catocalypse', VOLUME_IDS)
  );
  const [lang, setLang] = useState<Lang>(() =>
    readStorage<Lang>(STORAGE_KEYS.lang, 'ru', SUPPORTED_LANGS)
  );
  const [paperTheme, setPaperTheme] = useState<PaperTheme>(() =>
    readStorage<PaperTheme>(STORAGE_KEYS.theme, 'dark', ['dark', 'ivory'])
  );
  const [readerMode, setReaderMode] = useState<ReaderMode>('single');
  const [activePageIndex, setActivePageIndex] = useState<number>(() =>
    readVolumePageIndex(readStorage<VolumeId>(STORAGE_KEYS.volume, 'catocalypse', VOLUME_IDS))
  );

  const bundle = VOLUME_BUNDLES[volumeId];
  const { config, uiLocales, dossiers } = bundle;
  const bookPages = config.pages;
  const numberedChapters = config.numberedChapters;
  const ui = uiLocales[lang];

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number } | null>(null);
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [stageConfig, setStageConfig] = useState<{
    volumeId: VolumeId;
    lang: Lang;
    theme: PaperTheme;
    scope: ExportScope;
    pageNumber: number;
  }>({
    volumeId,
    lang,
    theme: paperTheme,
    scope: 'full',
    pageNumber: bookPages[activePageIndex]?.pageNumber ?? 1,
  });

  const exportStageRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, paperTheme);
    } catch {
      // Ignore storage access errors
    }
  }, [paperTheme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.volume, volumeId);
    } catch {
      // Ignore storage access errors
    }
  }, [volumeId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(`${STORAGE_KEYS.pagePrefix}${volumeId}`, String(activePageIndex));
    } catch {
      // Ignore storage access errors
    }
  }, [volumeId, activePageIndex]);

  useEffect(() => {
    if (!isExporting) {
      setStageConfig((prev) => ({
        ...prev,
        volumeId,
        lang,
        theme: paperTheme,
        pageNumber: bookPages[activePageIndex]?.pageNumber ?? 1,
      }));
    }
  }, [volumeId, lang, paperTheme, activePageIndex, bookPages, isExporting]);

  const handleSelectVolume = (nextVolume: VolumeId) => {
    if (nextVolume === volumeId) return;
    setVolumeId(nextVolume);
    setActivePageIndex(readVolumePageIndex(nextVolume));
    setExportStatus('idle');
  };

  const handlePrev = useCallback(() => {
    setActivePageIndex((prev) => {
      if (readerMode === 'spread') {
        if (prev <= 1) return 0;
        return Math.max(0, prev - 2);
      }
      return Math.max(0, prev - 1);
    });
  }, [readerMode]);

  const handleNext = useCallback(() => {
    setActivePageIndex((prev) => {
      if (readerMode === 'spread') {
        if (prev === 0) return 1;
        return Math.min(bookPages.length - 1, prev + 2);
      }
      return Math.min(bookPages.length - 1, prev + 1);
    });
  }, [readerMode, bookPages.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isExportModalOpen) return;
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.key === 'ArrowRight') handleNext();
      else if (event.key === 'ArrowLeft') handlePrev();
      else if (event.key === 'Home') setActivePageIndex(0);
      else if (event.key === 'End') setActivePageIndex(bookPages.length - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isExportModalOpen, bookPages.length]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) < 55) return;
    if (deltaX < 0) handleNext();
    else handlePrev();
  };

  const jumpToPageNumber = (pageNumber: number) => {
    const idx = bookPages.findIndex((p) => p.pageNumber === pageNumber);
    if (idx >= 0) {
      setActivePageIndex(idx);
      setReaderMode((prev) => (prev === 'grid' ? 'single' : prev));
      document.getElementById('reader')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stagePages = useMemo(() => {
    const pages = VOLUME_BUNDLES[stageConfig.volumeId].config.pages;
    if (stageConfig.scope === 'current') {
      const target = pages.find((p) => p.pageNumber === stageConfig.pageNumber);
      return target ? [target] : [pages[0]];
    }
    return pages;
  }, [stageConfig.volumeId, stageConfig.scope, stageConfig.pageNumber]);

  const handleStartPdfExport = async (opts: {
    lang: Lang;
    theme: PaperTheme;
    scope: ExportScope;
    pixelRatio: number;
  }) => {
    const currentPageNum = bookPages[activePageIndex]?.pageNumber ?? 1;
    setExportStatus('idle');
    setIsExporting(true);
    setStageConfig({
      volumeId,
      lang: opts.lang,
      theme: opts.theme,
      scope: opts.scope,
      pageNumber: currentPageNum,
    });

    try {
      const stageEl = exportStageRef.current;
      if (!stageEl) throw new Error('Export stage unavailable');
      const suffix =
        opts.scope === 'current' ? `p${formatPageNumber(currentPageNum)}` : 'complete';
      await exportComicToPdf({
        stageEl,
        lang: opts.lang,
        theme: opts.theme,
        pixelRatio: opts.pixelRatio,
        suffix,
        filePrefix: config.pdfPrefix,
        onProgress: (current, total) => setExportProgress({ current, total }),
      });
      setExportStatus('success');
    } catch {
      setExportStatus('error');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrintVector = (opts: { lang: Lang; theme: PaperTheme; scope: ExportScope }) => {
    const currentPageNum = bookPages[activePageIndex]?.pageNumber ?? 1;
    setStageConfig({
      volumeId,
      lang: opts.lang,
      theme: opts.theme,
      scope: opts.scope,
      pageNumber: currentPageNum,
    });
    setIsExportModalOpen(false);
    setTimeout(() => window.print(), 320);
  };

  const spreadPages = useMemo(() => {
    if (activePageIndex === 0) return [bookPages[0]];
    const leftIdx = activePageIndex % 2 === 1 ? activePageIndex : activePageIndex - 1;
    const rightIdx = leftIdx + 1;
    return rightIdx < bookPages.length ? [bookPages[leftIdx], bookPages[rightIdx]] : [bookPages[leftIdx]];
  }, [activePageIndex, bookPages]);

  const currentPage = bookPages[Math.min(activePageIndex, bookPages.length - 1)];

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F4F0E6] flex flex-col overflow-x-hidden">
      <div className="no-print flex-1 flex flex-col">
        <AppHeader
          ui={ui}
          onOpenExport={() => {
            setExportStatus('idle');
            setExportProgress(null);
            setIsExportModalOpen(true);
          }}
        />

        <main id="top" className="flex-1">
          {/* Editorial Intro, Volume Switcher & Reader Controls */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-9 pb-6 sm:pb-8 border-b border-white/10">
            <div className="flex flex-col gap-5 sm:gap-6">
              {/* Volume Switcher */}
              <div
                role="tablist"
                aria-label="Volumes"
                className="grid grid-cols-2 gap-2.5 sm:max-w-xl"
              >
                {VOLUME_IDS.map((vid) => {
                  const active = vid === volumeId;
                  const meta = VOLUME_SWITCHER_LABELS[vid];
                  return (
                    <button
                      key={vid}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectVolume(vid)}
                      className={`text-left px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-lg border transition-colors ${
                        active
                          ? 'bg-[#171510] border-[#D4A843] text-[#F4F0E6]'
                          : 'bg-[#111116] border-white/10 text-[#A8A29E] hover:border-white/25 hover:text-[#F4F0E6]'
                      }`}
                    >
                      <span
                        className={`block font-display text-[17px] sm:text-xl font-bold leading-tight ${
                          active ? 'text-[#D4A843]' : ''
                        }`}
                      >
                        {t(meta.short, lang)}
                      </span>
                      <span className="block text-[11px] sm:text-xs text-[#A8A29E] truncate mt-0.5">
                        {t(meta.sub, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="max-w-3xl space-y-2.5 sm:space-y-3">
                <p className="text-[11px] sm:text-xs font-medium text-[#D4A843] tracking-wide">
                  {ui.heroEyebrow}
                </p>
                <h1 className="font-display text-[34px] min-[400px]:text-[38px] sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#F4F0E6] leading-[1.06]">
                  {ui.heroHeading}
                </h1>
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#C4BEB2] max-w-2xl">
                  {ui.heroLead}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <div
                    role="group"
                    aria-label={ui.modalLangLabel}
                    className="inline-flex items-center p-1 rounded-lg bg-[#121218] border border-white/10"
                  >
                    {SUPPORTED_LANGS.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        className={`min-h-[36px] px-3 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          lang === code
                            ? 'bg-[#D4A843] text-[#08080A]'
                            : 'text-[#A8A29E] hover:text-[#F4F0E6]'
                        }`}
                      >
                        {LANG_LABELS[code].short}
                      </button>
                    ))}
                  </div>

                  <div
                    role="group"
                    aria-label={ui.modalThemeLabel}
                    className="inline-flex items-center p-1 rounded-lg bg-[#121218] border border-white/10 flex-1 sm:flex-initial"
                  >
                    <button
                      type="button"
                      onClick={() => setPaperTheme('dark')}
                      className={`flex-1 sm:flex-initial min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        paperTheme === 'dark'
                          ? 'bg-[#262530] text-[#F4F0E6]'
                          : 'text-[#A8A29E] hover:text-[#F4F0E6]'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" />
                      {ui.themeDark}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaperTheme('ivory')}
                      className={`flex-1 sm:flex-initial min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        paperTheme === 'ivory'
                          ? 'bg-[#FBF8F1] text-[#1C1917]'
                          : 'text-[#A8A29E] hover:text-[#F4F0E6]'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" />
                      {ui.themeIvory}
                    </button>
                  </div>
                </div>

                <div
                  role="group"
                  aria-label="Reader view mode"
                  className="inline-flex items-center p-1 rounded-lg bg-[#121218] border border-white/10 w-full sm:w-auto"
                >
                  <button
                    type="button"
                    onClick={() => setReaderMode('single')}
                    className={`flex-1 sm:flex-initial min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      readerMode === 'single'
                        ? 'bg-[#F4F0E6] text-[#08080A]'
                        : 'text-[#A8A29E] hover:text-[#F4F0E6]'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {ui.modeBook}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderMode('spread')}
                    className={`hidden sm:inline-flex min-h-[36px] items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      readerMode === 'spread'
                        ? 'bg-[#F4F0E6] text-[#08080A]'
                        : 'text-[#A8A29E] hover:text-[#F4F0E6]'
                    }`}
                  >
                    <Columns2 className="w-3.5 h-3.5" />
                    {ui.modeSpread}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderMode('grid')}
                    className={`flex-1 sm:flex-initial min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      readerMode === 'grid'
                        ? 'bg-[#F4F0E6] text-[#08080A]'
                        : 'text-[#A8A29E] hover:text-[#F4F0E6]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    {ui.modeGrid}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Comic Book Reader */}
          <section id="reader" className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-12">
            {readerMode === 'grid' ? (
              <ChapterGrid
                chapters={numberedChapters}
                lang={lang}
                ui={ui}
                onSelectPage={jumpToPageNumber}
              />
            ) : (
              <div className="space-y-5 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      disabled={activePageIndex === 0}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 text-xs sm:text-sm font-semibold text-[#F4F0E6] hover:border-[#D4A843] hover:text-[#D4A843] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      {ui.prevPage}
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={activePageIndex >= bookPages.length - 1}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#D4A843] text-[#08080A] text-xs sm:text-sm font-bold hover:bg-[#E2B95A] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                    >
                      {ui.nextPage}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-[#C4BEB2] tabular-nums text-center sm:text-right">
                    {formatPageNumber(currentPage.pageNumber)} {ui.pageOf} {bookPages.length}
                    {currentPage.kind === 'chapter' && (
                      <>
                        {' · '}
                        <span className="text-[#D4A843]">
                          {currentPage.chapter.roman}. {t(currentPage.chapter.title, lang)}
                        </span>
                      </>
                    )}
                    {currentPage.kind === 'support' && (
                      <>
                        {' · '}
                        <span className="text-[#D4A843]">{ui.navSupport}</span>
                      </>
                    )}
                  </p>
                </div>

                <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
                  {readerMode === 'single' ? (
                    <div className="max-w-[740px] mx-auto">
                      <ResponsiveBookPage
                        page={currentPage}
                        volumeId={volumeId}
                        lang={lang}
                        theme={paperTheme}
                        onJumpToPage={jumpToPageNumber}
                      />
                    </div>
                  ) : (
                    <div
                      className={`grid gap-5 mx-auto ${
                        spreadPages.length === 1
                          ? 'max-w-[700px] grid-cols-1'
                          : 'max-w-[1380px] grid-cols-1 lg:grid-cols-2'
                      }`}
                    >
                      {spreadPages.map((p) => (
                        <ResponsiveBookPage
                          key={`spread-${volumeId}-${p.pageNumber}`}
                          page={p}
                          volumeId={volumeId}
                          lang={lang}
                          theme={paperTheme}
                          onJumpToPage={jumpToPageNumber}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:hidden pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      handlePrev();
                      document.getElementById('reader')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    disabled={activePageIndex === 0}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/15 text-xs font-semibold text-[#F4F0E6] disabled:opacity-35 disabled:pointer-events-none"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {ui.prevPage}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleNext();
                      document.getElementById('reader')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    disabled={activePageIndex >= bookPages.length - 1}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#D4A843] text-[#08080A] text-xs font-bold disabled:opacity-35 disabled:pointer-events-none"
                  >
                    {ui.nextPage}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-2">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#A8A29E] mb-2.5">
                    {ui.jumpLabel}
                  </p>
                  <div className="grid grid-cols-5 min-[420px]:grid-cols-7 sm:grid-cols-10 lg:grid-cols-[repeat(19,minmax(0,1fr))] gap-1.5">
                    {bookPages.map((p, idx) => {
                      const isActive =
                        readerMode === 'spread'
                          ? spreadPages.some((sp) => sp.pageNumber === p.pageNumber)
                          : idx === activePageIndex;
                      return (
                        <button
                          key={p.pageNumber}
                          type="button"
                          onClick={() => setActivePageIndex(idx)}
                          className={`min-h-[38px] py-2 text-[11px] font-bold rounded-md tabular-nums transition-colors ${
                            isActive
                              ? 'bg-[#D4A843] text-[#08080A]'
                              : 'bg-[#121218] text-[#A8A29E] border border-white/8 hover:text-[#F4F0E6] hover:border-[#D4A843]/50'
                          }`}
                        >
                          {formatPageNumber(p.pageNumber)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Complete Chronological Chapter Index */}
          <section id="chapters" className="border-t border-white/10 bg-[#0C0C10]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6 sm:space-y-8">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold text-[#D4A843]">{ui.sectionChaptersEyebrow}</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {ui.sectionChaptersHeading}
                </h2>
              </div>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {numberedChapters.map((ch) => (
                  <div
                    key={ch.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
                  >
                    <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                      <span className="font-display font-bold text-lg text-[#D4A843] w-7 sm:w-8 shrink-0 tabular-nums">
                        {ch.roman}.
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <button
                          type="button"
                          onClick={() => jumpToPageNumber(ch.pageNumber)}
                          className="font-display text-[21px] sm:text-2xl font-semibold text-[#F4F0E6] hover:text-[#D4A843] transition-colors text-left block leading-snug"
                        >
                          {t(ch.title, lang)}
                        </button>
                        <p className="text-xs text-[#A8A29E]">
                          {t(ch.bibleRef, lang)} · {t(ch.setting, lang)} · {ui.bookShortLabels[ch.book]}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpToPageNumber(ch.pageNumber)}
                      className="text-xs font-semibold text-[#D4A843] hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center pl-10 sm:pl-0"
                    >
                      {ui.openPageBtn} · {formatPageNumber(ch.pageNumber)}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Protagonist Profiles */}
          <section id="characters" className="border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 sm:space-y-10">
              <div className="max-w-xl space-y-2">
                <p className="text-xs font-semibold text-[#D4A843]">{ui.sectionCharactersEyebrow}</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {ui.sectionCharactersHeading}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
                {dossiers.map((hero) => {
                  const target = numberedChapters.find((c) => c.id === hero.signatureChapterId);
                  return (
                    <div
                      key={hero.id}
                      className="p-5 sm:p-7 rounded-xl bg-[#111116] border border-white/10 flex flex-col justify-between gap-5 sm:gap-6"
                    >
                      <div className="space-y-2.5 sm:space-y-3">
                        <p className="text-xs text-[#A8A29E]">{t(hero.breed, lang)}</p>
                        <h3 className="font-display text-[28px] sm:text-3xl font-bold text-[#F4F0E6] leading-tight">
                          {t(hero.name, lang)}
                        </h3>
                        <p className="text-sm font-medium text-[#D4A843]">{t(hero.title, lang)}</p>
                        <p className="text-sm leading-relaxed text-[#C4BEB2]">{t(hero.bio, lang)}</p>
                        <p className="font-book italic text-[15px] text-[#E6C36B] pt-1">
                          {t(hero.motto, lang)}
                        </p>
                      </div>
                      {target && (
                        <div>
                          <button
                            type="button"
                            onClick={() => jumpToPageNumber(target.pageNumber)}
                            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-xs font-semibold text-[#F4F0E6] hover:border-[#D4A843] hover:text-[#D4A843] transition-colors text-left"
                          >
                            {ui.openPageBtn}: {target.roman}. {t(target.title, lang)}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Complete Edition Highlights */}
          <section id="edition" className="border-t border-white/10 bg-[#0C0C10]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 sm:space-y-10">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-semibold text-[#D4A843]">{ui.sectionEditionEyebrow}</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {ui.sectionEditionHeading}
                </h2>
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#C4BEB2]">
                  {ui.sectionEditionIntro}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                {ui.editionHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-5 sm:p-6 rounded-xl bg-[#111116] border border-white/10 space-y-3"
                  >
                    <p className="font-display text-5xl font-bold text-[#D4A843] leading-none tabular-nums">
                      {item.stat}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#F4F0E6]">{item.label}</h3>
                    <p className="text-sm leading-relaxed text-[#C4BEB2]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <SupportSection ui={ui} />
        </main>

        <footer className="border-t border-white/10 py-7 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E] text-center sm:text-left">
            <span>{ui.footerNote}</span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={EDITION_LINKS.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4A843] hover:text-[#F4F0E6] transition-colors whitespace-nowrap"
              >
                {EDITION_LINKS.channelDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={EDITION_LINKS.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4A843] hover:text-[#F4F0E6] transition-colors whitespace-nowrap"
              >
                {EDITION_LINKS.contactDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a href="#top" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
                {ui.backToTop}
              </a>
            </div>
          </div>
        </footer>
      </div>

      <PdfExportStage
        ref={exportStageRef}
        pages={stagePages}
        volumeId={stageConfig.volumeId}
        lang={stageConfig.lang}
        theme={stageConfig.theme}
      />

      <ExportPdfModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        defaultLang={lang}
        defaultTheme={paperTheme}
        activePageNumber={currentPage.pageNumber}
        uiLocales={uiLocales}
        isExporting={isExporting}
        exportProgress={exportProgress}
        exportStatus={exportStatus}
        onStartExport={handleStartPdfExport}
        onPrintVector={handlePrintVector}
      />
    </div>
  );
}
