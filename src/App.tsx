import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  FileDown,
  LayoutGrid,
  Moon,
  Sun,
} from 'lucide-react';
import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import type { Lang, PaperTheme } from './data/types';
import { CHAPTERS } from './data/chapters';
import { CHARACTER_DOSSIERS, LANG_LABELS, UI_LOCALES, t } from './data/locales';
import { BookPageView, buildBookPages } from './components/BookPageView';
import { ExportPdfModal, type ExportScope } from './components/ExportPdfModal';
import { PdfExportStage } from './components/PdfExportStage';

type ReaderMode = 'single' | 'spread' | 'grid';

const STORAGE_LANG_KEY = 'gobc_lang';
const STORAGE_THEME_KEY = 'gobc_paper_theme';

function loadInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'ru' || saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'ru';
}

function loadInitialTheme(): PaperTheme {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'ivory') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

function waitForImages(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll('img'));
  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          const done = () => {
            img.removeEventListener('load', done);
            img.removeEventListener('error', done);
            resolve();
          };
          img.addEventListener('load', done);
          img.addEventListener('error', done);
        })
    )
  ).then(() => undefined);
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang);
  const [paperTheme, setPaperTheme] = useState<PaperTheme>(loadInitialTheme);
  const [readerMode, setReaderMode] = useState<ReaderMode>('single');
  const [activePageIndex, setActivePageIndex] = useState<number>(0);

  // PDF Studio state
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number } | null>(null);
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [stageConfig, setStageConfig] = useState<{
    lang: Lang;
    theme: PaperTheme;
    scope: ExportScope;
    pageNumber: number;
  }>({
    lang,
    theme: paperTheme,
    scope: 'full',
    pageNumber: 1,
  });

  const exportStageRef = useRef<HTMLDivElement>(null);
  const pages = useMemo(() => buildBookPages(), []);
  const ui = UI_LOCALES[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, paperTheme);
    } catch {
      // Ignore storage access errors
    }
  }, [paperTheme]);

  // Keep PDF stage synced when modal is closed
  useEffect(() => {
    if (!isExporting) {
      setStageConfig((prev) => ({
        ...prev,
        lang,
        theme: paperTheme,
        pageNumber: pages[activePageIndex]?.pageNumber ?? 1,
      }));
    }
  }, [lang, paperTheme, activePageIndex, pages, isExporting]);

  const handlePrev = useCallback(() => {
    setActivePageIndex((prev) => {
      if (readerMode === 'spread') {
        if (prev === 0) return 0;
        if (prev === 1) return 0;
        return Math.max(0, prev - 2);
      }
      return Math.max(0, prev - 1);
    });
  }, [readerMode]);

  const handleNext = useCallback(() => {
    setActivePageIndex((prev) => {
      if (readerMode === 'spread') {
        if (prev === 0) return 1;
        return Math.min(pages.length - 1, prev + 2);
      }
      return Math.min(pages.length - 1, prev + 1);
    });
  }, [readerMode, pages.length]);

  // Keyboard navigation in reader modes
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isExportModalOpen) return;
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isExportModalOpen]);

  const jumpToPageNumber = (pageNumber: number) => {
    const idx = pages.findIndex((p) => p.pageNumber === pageNumber);
    if (idx >= 0) {
      setActivePageIndex(idx);
      setReaderMode((prev) => (prev === 'grid' ? 'single' : prev));
      document.getElementById('reader')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stagePages = useMemo(() => {
    if (stageConfig.scope === 'current') {
      const target = pages.find((p) => p.pageNumber === stageConfig.pageNumber);
      return target ? [target] : [pages[0]];
    }
    return pages;
  }, [pages, stageConfig.scope, stageConfig.pageNumber]);

  const handleStartPdfExport = async (opts: {
    lang: Lang;
    theme: PaperTheme;
    scope: ExportScope;
    pixelRatio: number;
  }) => {
    const currentPageNum = pages[activePageIndex]?.pageNumber ?? 1;
    setExportStatus('idle');
    setIsExporting(true);
    setStageConfig({
      lang: opts.lang,
      theme: opts.theme,
      scope: opts.scope,
      pageNumber: currentPageNum,
    });

    try {
      // Allow React to mount the target lang/theme pages inside the off-screen stage
      await new Promise((resolve) => setTimeout(resolve, 260));
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const stageEl = exportStageRef.current;
      if (!stageEl) throw new Error('Export stage unavailable');
      await waitForImages(stageEl);

      // Extra animation frames so SVG/webfonts settle crisply
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

      const pageNodes = Array.from(stageEl.querySelectorAll<HTMLElement>('[data-pdf-page]'));
      if (pageNodes.length === 0) throw new Error('No pages rendered');

      setExportProgress({ current: 0, total: pageNodes.length });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      const pageWidthMm = 210;
      const pageHeightMm = 297;

      for (let i = 0; i < pageNodes.length; i += 1) {
        const node = pageNodes[i];
        const dataUrl = await toJpeg(node, {
          quality: 0.92,
          pixelRatio: opts.pixelRatio,
          cacheBust: false,
          backgroundColor: opts.theme === 'dark' ? '#0D0D12' : '#FBF8F1',
        });

        if (i > 0) {
          pdf.addPage('a4', 'portrait');
        }
        pdf.addImage(dataUrl, 'JPEG', 0, 0, pageWidthMm, pageHeightMm, undefined, 'FAST');
        setExportProgress({ current: i + 1, total: pageNodes.length });
      }

      const suffix =
        opts.scope === 'current'
          ? `p${String(currentPageNum).padStart(2, '0')}`
          : 'complete';
      const fileName = `Gospel-of-the-Black-Cats-${opts.lang.toUpperCase()}-${opts.theme}-${suffix}.pdf`;
      pdf.save(fileName);
      setExportStatus('success');
    } catch {
      setExportStatus('error');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrintVector = (opts: { lang: Lang; theme: PaperTheme; scope: ExportScope }) => {
    const currentPageNum = pages[activePageIndex]?.pageNumber ?? 1;
    setStageConfig({
      lang: opts.lang,
      theme: opts.theme,
      scope: opts.scope,
      pageNumber: currentPageNum,
    });
    setIsExportModalOpen(false);
    setTimeout(() => {
      window.print();
    }, 320);
  };

  // Compute current spread pair (cover alone on page 1, then facing pairs 2-3, 4-5, ...)
  const spreadPages = useMemo(() => {
    if (activePageIndex === 0) return [pages[0]];
    const leftIdx = activePageIndex % 2 === 1 ? activePageIndex : activePageIndex - 1;
    const rightIdx = leftIdx + 1;
    return rightIdx < pages.length ? [pages[leftIdx], pages[rightIdx]] : [pages[leftIdx]];
  }, [activePageIndex, pages]);

  const currentPage = pages[activePageIndex];

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F4F0E6] flex flex-col">
      {/* Main Interactive UI (hidden during native browser print) */}
      <div className="no-print flex-1 flex flex-col">
        {/* Three-Zone Top Bar */}
        <header className="sticky top-0 z-40 bg-[#08080A]/92 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 py-4 flex items-center justify-between gap-8">
            <a
              href="#top"
              className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#F4F0E6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] rounded-sm"
            >
              {ui.brandTitle}
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A8A29E]"
            >
              <a href="#reader" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
                {ui.navRead}
              </a>
              <a href="#chapters" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
                {ui.navChapters}
              </a>
              <a href="#characters" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
                {ui.navCharacters}
              </a>
              <a href="#audit" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
                {ui.navAudit}
              </a>
            </nav>

            <button
              type="button"
              onClick={() => {
                setExportStatus('idle');
                setExportProgress(null);
                setIsExportModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-bold rounded-lg bg-[#D4A843] text-[#08080A] hover:bg-[#E2B95A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A]"
            >
              <FileDown className="w-4 h-4" />
              {ui.exportPdf}
            </button>
          </div>
        </header>

        <main id="top" className="flex-1">
          {/* Editorial Intro & Reader Controls */}
          <section className="max-w-7xl mx-auto px-5 sm:px-6 pt-10 pb-8 border-b border-white/10">
            <div className="flex flex-col gap-7">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-medium text-[#D4A843] tracking-wide">
                  {ui.heroEyebrow}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#F4F0E6] leading-[1.04]">
                  {ui.heroHeading}
                </h1>
                <p className="text-[15px] leading-relaxed text-[#C4BEB2] max-w-2xl">
                  {ui.heroLead}
                </p>
              </div>

              {/* Toolbar below header: Language (RU/EN/ES), Paper Finish, Reader Layout */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Trilingual Switcher */}
                  <div
                    role="group"
                    aria-label={ui.modalLangLabel}
                    className="inline-flex items-center p-1 rounded-lg bg-[#121218] border border-white/10"
                  >
                    {(['ru', 'en', 'es'] as Lang[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          lang === code
                            ? 'bg-[#D4A843] text-[#08080A]'
                            : 'text-[#A8A29E] hover:text-[#F4F0E6]'
                        }`}
                      >
                        {LANG_LABELS[code].short}
                      </button>
                    ))}
                  </div>

                  {/* Paper Finish Switcher */}
                  <div
                    role="group"
                    aria-label={ui.modalThemeLabel}
                    className="inline-flex items-center p-1 rounded-lg bg-[#121218] border border-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => setPaperTheme('dark')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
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
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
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

                {/* View Modes */}
                <div
                  role="group"
                  aria-label="Reader view mode"
                  className="inline-flex items-center p-1 rounded-lg bg-[#121218] border border-white/10"
                >
                  <button
                    type="button"
                    onClick={() => setReaderMode('single')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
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
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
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
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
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
          <section id="reader" className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-12">
            {readerMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {CHAPTERS.map((chapter) => (
                  <article key={chapter.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => jumpToPageNumber(chapter.pageNumber)}
                      className="relative w-full aspect-[4/3] overflow-hidden rounded-lg border border-white/12 bg-[#111116] hover:border-[#D4A843]/75 transition-colors text-left"
                    >
                      <img
                        src={chapter.imageSrc}
                        alt={t(chapter.alt, lang)}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                      {chapter.cornerPatch && (
                        <div
                          style={{
                            left: `${chapter.cornerPatch.leftPct}%`,
                            top: `${chapter.cornerPatch.topPct}%`,
                            width: `${chapter.cornerPatch.widthPct}%`,
                            height: `${chapter.cornerPatch.heightPct}%`,
                          }}
                          className="absolute flex items-center justify-center bg-[#F6F0E1] border-2 border-[#09090B] text-[#09090B] font-display font-bold text-sm leading-none"
                        >
                          {t(chapter.cornerPatch.label, lang)}
                        </div>
                      )}
                    </button>

                    <div className="pt-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#A8A29E]">
                        <span className="text-[#D4A843] font-semibold">
                          {chapter.roman}. {t(chapter.bibleRef, lang)}
                        </span>
                        <span className="tabular-nums">p. {String(chapter.pageNumber).padStart(2, '0')}</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#F4F0E6] leading-snug">
                        <button
                          type="button"
                          onClick={() => jumpToPageNumber(chapter.pageNumber)}
                          className="text-left hover:text-[#D4A843] transition-colors"
                        >
                          {t(chapter.title, lang)}
                        </button>
                      </h3>
                      <p className="text-xs text-[#A8A29E]">{ui.originLabels[chapter.originTag]}</p>
                      <p className="text-sm text-[#B8B2A6] line-clamp-2 leading-relaxed">
                        {t(chapter.narration, lang)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Page Controls Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      disabled={activePageIndex === 0}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 text-xs font-semibold text-[#F4F0E6] hover:border-[#D4A843] hover:text-[#D4A843] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      {ui.prevPage}
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={activePageIndex >= pages.length - 1}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D4A843] text-[#08080A] text-xs font-bold hover:bg-[#E2B95A] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                    >
                      {ui.nextPage}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs font-medium text-[#C4BEB2] tabular-nums">
                    {String(currentPage.pageNumber).padStart(2, '0')} {ui.pageOf} {pages.length}
                    {currentPage.kind === 'chapter' && (
                      <>
                        {' · '}
                        <span className="text-[#D4A843]">
                          {currentPage.chapter.roman}. {t(currentPage.chapter.title, lang)}
                        </span>
                      </>
                    )}
                  </p>
                </div>

                {/* Live A4 Book Page or Two-Page Spread */}
                {readerMode === 'single' ? (
                  <div className="max-w-[740px] mx-auto">
                    <BookPageView
                      page={currentPage}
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
                      <BookPageView
                        key={`spread-${p.pageNumber}`}
                        page={p}
                        lang={lang}
                        theme={paperTheme}
                        onJumpToPage={jumpToPageNumber}
                      />
                    ))}
                  </div>
                )}

                {/* Compact Page Index Strip (1..18) */}
                <div className="pt-2">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#A8A29E] mb-2.5">
                    {ui.jumpLabel}
                  </p>
                  <div className="grid grid-cols-9 sm:grid-cols-18 gap-1.5">
                    {pages.map((p, idx) => {
                      const isActive =
                        readerMode === 'spread'
                          ? spreadPages.some((sp) => sp.pageNumber === p.pageNumber)
                          : idx === activePageIndex;
                      return (
                        <button
                          key={p.pageNumber}
                          type="button"
                          onClick={() => setActivePageIndex(idx)}
                          className={`py-2 text-[11px] font-bold rounded-md tabular-nums transition-colors ${
                            isActive
                              ? 'bg-[#D4A843] text-[#08080A]'
                              : 'bg-[#121218] text-[#A8A29E] border border-white/8 hover:text-[#F4F0E6] hover:border-[#D4A843]/50'
                          }`}
                        >
                          {String(p.pageNumber).padStart(2, '0')}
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
            <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 space-y-8">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold text-[#D4A843]">{ui.sectionChaptersEyebrow}</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {ui.sectionChaptersHeading}
                </h2>
              </div>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {CHAPTERS.map((ch) => (
                  <div
                    key={ch.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-display font-bold text-lg text-[#D4A843] w-8 shrink-0 tabular-nums">
                        {ch.roman}.
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <button
                          type="button"
                          onClick={() => jumpToPageNumber(ch.pageNumber)}
                          className="font-display text-2xl font-semibold text-[#F4F0E6] hover:text-[#D4A843] transition-colors text-left block"
                        >
                          {t(ch.title, lang)}
                        </button>
                        <p className="text-xs text-[#A8A29E]">
                          {t(ch.bibleRef, lang)} · {t(ch.setting, lang)} · {ui.originLabels[ch.originTag]}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpToPageNumber(ch.pageNumber)}
                      className="text-xs font-semibold text-[#D4A843] hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      {ui.openPageBtn} · p.{String(ch.pageNumber).padStart(2, '0')}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Protagonist Profiles */}
          <section id="characters" className="border-t border-white/10">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 space-y-10">
              <div className="max-w-xl space-y-2">
                <p className="text-xs font-semibold text-[#D4A843]">{ui.sectionCharactersEyebrow}</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {ui.sectionCharactersHeading}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {CHARACTER_DOSSIERS.map((hero) => {
                  const target = CHAPTERS.find((c) => c.id === hero.signatureChapterId);
                  return (
                    <div
                      key={hero.id}
                      className="p-7 rounded-xl bg-[#111116] border border-white/10 flex flex-col justify-between gap-6"
                    >
                      <div className="space-y-3">
                        <p className="text-xs text-[#A8A29E]">{t(hero.breed, lang)}</p>
                        <h3 className="font-display text-3xl font-bold text-[#F4F0E6]">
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
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-xs font-semibold text-[#F4F0E6] hover:border-[#D4A843] hover:text-[#D4A843] transition-colors"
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

          {/* Editorial Story Revision Audit (v1 -> v2) */}
          <section id="audit" className="border-t border-white/10 bg-[#0C0C10]">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 space-y-10">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-semibold text-[#D4A843]">{ui.sectionAuditEyebrow}</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {ui.sectionAuditHeading}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#C4BEB2]">{ui.sectionAuditIntro}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ui.auditItems.map((item) => (
                  <div
                    key={item.title}
                    className="p-6 rounded-xl bg-[#111116] border border-white/10 space-y-4"
                  >
                    <h3 className="font-display text-2xl font-bold text-[#F4F0E6]">{item.title}</h3>
                    <div className="space-y-1.5 pb-3 border-b border-white/10">
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#A8A29E] font-bold">
                        v1
                      </span>
                      <p className="text-xs leading-relaxed text-[#A8A29E]">{item.before}</p>
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#D4A843] font-bold">
                        v2
                      </span>
                      <p className="text-xs leading-relaxed text-[#E7E2D8]">{item.after}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 py-8">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E]">
            <span>{ui.footerNote}</span>
            <a href="#top" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
              {ui.backToTop}
            </a>
          </div>
        </footer>
      </div>

      {/* Off-screen A4 Render Stage (for html-to-image PDF & native vector @media print) */}
      <PdfExportStage
        ref={exportStageRef}
        pages={stagePages}
        lang={stageConfig.lang}
        theme={stageConfig.theme}
      />

      {/* Publication PDF Studio Modal */}
      <ExportPdfModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        defaultLang={lang}
        defaultTheme={paperTheme}
        activePageNumber={currentPage.pageNumber}
        isExporting={isExporting}
        exportProgress={exportProgress}
        exportStatus={exportStatus}
        onStartExport={handleStartPdfExport}
        onPrintVector={handlePrintVector}
      />
    </div>
  );
}
