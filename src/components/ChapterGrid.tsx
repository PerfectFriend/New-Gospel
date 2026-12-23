import { formatPageNumber } from '../data/edition';
import { t, type UiLocale } from '../data/locales';
import type { Lang, NumberedChapter } from '../data/types';

interface ChapterGridProps {
  chapters: NumberedChapter[];
  lang: Lang;
  ui: UiLocale;
  onSelectPage: (pageNumber: number) => void;
}

export function ChapterGrid({ chapters, lang, ui, onSelectPage }: ChapterGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {chapters.map((chapter) => (
        <article key={chapter.id} className="group flex flex-col">
          <button
            type="button"
            onClick={() => onSelectPage(chapter.pageNumber)}
            className="relative w-full aspect-[4/3] overflow-hidden rounded-lg border border-white/12 bg-[#111116] hover:border-[#D4A843]/75 transition-colors text-left"
          >
            <img
              src={chapter.imageSrc}
              alt={t(chapter.alt, lang)}
              referrerPolicy="no-referrer"
              style={
                chapter.imageFocus
                  ? {
                      objectPosition: chapter.imageFocus.objectPosition,
                      transform: chapter.imageFocus.scale
                        ? `scale(${chapter.imageFocus.scale})`
                        : undefined,
                      transformOrigin: chapter.imageFocus.objectPosition,
                    }
                  : undefined
              }
              className="w-full h-full object-cover transition-transform duration-200"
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
              <span className="tabular-nums">p. {formatPageNumber(chapter.pageNumber)}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#F4F0E6] leading-snug">
              <button
                type="button"
                onClick={() => onSelectPage(chapter.pageNumber)}
                className="text-left hover:text-[#D4A843] transition-colors"
              >
                {t(chapter.title, lang)}
              </button>
            </h3>
            <p className="text-xs text-[#A8A29E]">{ui.bookShortLabels[chapter.book]}</p>
            <p className="text-sm text-[#B8B2A6] line-clamp-2 leading-relaxed">
              {t(chapter.narration, lang)}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
