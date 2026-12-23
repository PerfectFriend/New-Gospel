import type { BookPageSpec, ChapterEntry, Lang, PaperTheme } from '../data/types';
import { CHAPTERS } from '../data/chapters';
import { CHARACTER_DOSSIERS, COVER_IMAGE_SRC, UI_LOCALES, t } from '../data/locales';

interface BookPageViewProps {
  page: BookPageSpec;
  lang: Lang;
  theme: PaperTheme;
  onJumpToPage?: (pageNumber: number) => void;
  exportMode?: boolean;
  className?: string;
}

export const A4_WIDTH = 794;
export const A4_HEIGHT = 1123;

export function buildBookPages(): BookPageSpec[] {
  const chapterPages: BookPageSpec[] = CHAPTERS.map((chapter) => ({
    kind: 'chapter',
    pageNumber: chapter.pageNumber,
    chapter,
  }));

  return [
    { kind: 'cover', pageNumber: 1 },
    { kind: 'title', pageNumber: 2 },
    { kind: 'toc', pageNumber: 3 },
    ...chapterPages,
    { kind: 'dossier_audit', pageNumber: 17 },
    { kind: 'colophon', pageNumber: 18 },
  ];
}

function PawSeal({ color = '#D4A843', size = 28 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="none" stroke={color} strokeWidth="1.4" opacity="0.85" />
      <ellipse cx="20" cy="24" rx="6.2" ry="4.8" fill={color} opacity="0.92" />
      <ellipse cx="12.5" cy="17.5" rx="2.7" ry="3.6" transform="rotate(-18 12.5 17.5)" fill={color} />
      <ellipse cx="17.2" cy="12.8" rx="2.5" ry="3.5" transform="rotate(-6 17.2 12.8)" fill={color} />
      <ellipse cx="22.8" cy="12.8" rx="2.5" ry="3.5" transform="rotate(6 22.8 12.8)" fill={color} />
      <ellipse cx="27.5" cy="17.5" rx="2.7" ry="3.6" transform="rotate(18 27.5 17.5)" fill={color} />
    </svg>
  );
}

function ChapterArtwork({
  chapter,
  lang,
  darkBorder,
}: {
  chapter: ChapterEntry;
  lang: Lang;
  darkBorder: boolean;
}) {
  const aspectClass = chapter.aspect === 'square' ? 'aspect-square max-h-[465px]' : 'aspect-[4/3] max-h-[445px]';

  return (
    <div
      className={`relative mx-auto w-full ${aspectClass} overflow-hidden rounded-[2px] border-[3px] ${
        darkBorder ? 'border-[#040406] ring-1 ring-[#D4A843]/45 bg-[#09090D]' : 'border-[#1C1917] bg-[#141210]'
      }`}
    >
      <img
        src={chapter.imageSrc}
        alt={t(chapter.alt, lang)}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover block"
      />

      {/* Clean corner patch covering errant baked-in numeral "4" on panel_1.png */}
      {chapter.cornerPatch && (
        <div
          style={{
            left: `${chapter.cornerPatch.leftPct}%`,
            top: `${chapter.cornerPatch.topPct}%`,
            width: `${chapter.cornerPatch.widthPct}%`,
            height: `${chapter.cornerPatch.heightPct}%`,
          }}
          className="absolute flex items-center justify-center bg-[#F6F0E1] border-[3px] border-[#09090B] text-[#09090B] font-display font-bold text-2xl leading-none comic-bubble-shadow"
        >
          {t(chapter.cornerPatch.label, lang)}
        </div>
      )}

      {/* Localized comic speech bubbles masking legacy blank or garbled bubbles */}
      {chapter.overlayBubbles?.map((bubble) => (
        <div
          key={bubble.id}
          style={{
            left: `${bubble.leftPct}%`,
            top: `${bubble.topPct}%`,
            width: `${bubble.widthPct}%`,
            height: `${bubble.heightPct}%`,
          }}
          className="absolute flex items-center justify-center text-center px-2 py-1.5 rounded-[50%] bg-[#FBF7EE] border-[2.5px] border-[#0E0D0C] text-[#11100E] font-sans font-bold leading-[1.12] text-[10.5px] sm:text-[11px] tracking-tight comic-bubble-shadow"
        >
          <span>{t(bubble.text, lang)}</span>
        </div>
      ))}
    </div>
  );
}

export function BookPageView({
  page,
  lang,
  theme,
  onJumpToPage,
  exportMode = false,
  className = '',
}: BookPageViewProps) {
  const ui = UI_LOCALES[lang];
  const isDark = theme === 'dark';

  const bg = isDark ? '#0D0D12' : '#FBF8F1';
  const surface = isDark ? '#14141C' : '#F3EEE2';
  const fg = isDark ? '#F4F0E6' : '#1C1917';
  const muted = isDark ? '#ACA79B' : '#57534E';
  const accent = isDark ? '#D4A843' : '#9A6B16';
  const hairline = isDark ? 'rgba(212, 168, 67, 0.28)' : 'rgba(28, 25, 23, 0.18)';

  const containerStyle = exportMode
    ? { width: `${A4_WIDTH}px`, height: `${A4_HEIGHT}px`, backgroundColor: bg, color: fg }
    : { backgroundColor: bg, color: fg };

  const baseClasses = exportMode
    ? `relative overflow-hidden flex flex-col shrink-0 ${className}`
    : `relative w-full aspect-[210/297] overflow-hidden flex flex-col rounded-sm border ${
        isDark ? 'border-[#D4A843]/25 shadow-2xl shadow-black/60' : 'border-stone-300 shadow-2xl shadow-black/40'
      } ${className}`;

  /* ---------- PAGE 1: COVER ---------- */
  if (page.kind === 'cover') {
    return (
      <div className={baseClasses} style={containerStyle}>
        <img
          src={COVER_IMAGE_SRC}
          alt={ui.bookTitle}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Deep cinematic top and bottom vignettes for unmistakable typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,6,10,0.92) 0%, rgba(6,6,10,0.48) 25%, rgba(6,6,10,0.08) 52%, rgba(6,6,10,0.52) 74%, rgba(6,6,10,0.96) 100%)',
          }}
        />
        {/* Ornate double gold frame */}
        <div className="absolute inset-[18px] border border-[#D4A843]/75 pointer-events-none" />
        <div className="absolute inset-[24px] border border-[#D4A843]/35 pointer-events-none" />

        <div className="relative z-10 flex flex-col justify-between h-full px-12 py-12 text-center">
          <div className="space-y-2.5 pt-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E6C36B]">
              {ui.coverKicker}
            </p>
            <h1 className="font-display font-bold text-[52px] sm:text-[58px] leading-[0.98] tracking-tight text-[#FBF7EE] drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)]">
              {ui.bookTitle}
            </h1>
            <p className="font-book italic text-[18px] text-[#E8DFC8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              {ui.bookSubtitle}
            </p>
          </div>

          <div className="space-y-4 pb-2">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-[#D4A843]/75" />
              <PawSeal color="#E6C36B" size={30} />
              <span className="h-px w-16 bg-[#D4A843]/75" />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#F4F0E6]">
              {ui.editionBadge}
            </p>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#C9C1AF]">
              {ui.coverImprint}
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- PAGE 2: TITLE & PREFACE ---------- */
  if (page.kind === 'title') {
    return (
      <div className={baseClasses} style={containerStyle}>
        <div
          className="absolute inset-[22px] border pointer-events-none"
          style={{ borderColor: hairline }}
        />
        <div className="relative z-10 flex flex-col justify-between h-full px-16 py-16">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em]" style={{ color: muted }}>
            <span>{ui.editionBadge}</span>
            <span>{lang.toUpperCase()}</span>
          </div>

          <div className="text-center space-y-6 my-auto">
            <div className="flex justify-center">
              <PawSeal color={accent} size={46} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.26em] font-semibold" style={{ color: accent }}>
              {ui.coverKicker}
            </p>
            <h2 className="font-display font-bold text-[52px] leading-[1.02] tracking-tight">
              {ui.bookTitle}
            </h2>
            <p className="font-book italic text-[20px]" style={{ color: muted }}>
              {ui.bookSubtitle}
            </p>

            <div className="max-w-lg mx-auto pt-8 pb-6 border-t border-b" style={{ borderColor: hairline }}>
              <p className="font-book italic text-[17px] leading-[1.72]" style={{ color: accent }}>
                {ui.titleEpigraph}
              </p>
            </div>

            <div className="max-w-xl mx-auto text-left space-y-3 pt-4">
              <p className="text-[11px] uppercase tracking-[0.2em] font-bold" style={{ color: accent }}>
                {ui.titlePrefaceHeading}
              </p>
              <p className="font-book text-[14.5px] leading-[1.75]" style={{ color: isDark ? '#D5CFC3' : '#332E2A' }}>
                {ui.titlePrefaceBody}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div
              className="grid grid-cols-2 gap-y-2 gap-x-6 pt-4 border-t text-[11px] uppercase tracking-[0.14em]"
              style={{ borderColor: hairline, color: muted }}
            >
              {ui.titleEditionSpecs.map((spec) => (
                <span key={spec}>{spec}</span>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] pt-2" style={{ color: muted }}>
              <span>{ui.coverImprint}</span>
              <span className="tabular-nums font-semibold">02</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- PAGE 3: TABLE OF CONTENTS ---------- */
  if (page.kind === 'toc') {
    const prologue = CHAPTERS.filter((c) => c.book === 'prologue');
    const oldTestament = CHAPTERS.filter((c) => c.book === 'old');
    const newTestament = CHAPTERS.filter((c) => c.book === 'new');

    const renderGroup = (heading: string, items: ChapterEntry[]) => (
      <div className="space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] pb-1.5 border-b" style={{ color: accent, borderColor: hairline }}>
          {heading}
        </p>
        <div className="divide-y" style={{ borderColor: hairline }}>
          {items.map((item) => {
            const row = (
              <div className="flex items-baseline justify-between gap-4 py-[7px]">
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-display font-bold text-[16px] w-8 shrink-0 tabular-nums" style={{ color: accent }}>
                    {item.roman}.
                  </span>
                  <div className="min-w-0">
                    <span className="font-display font-semibold text-[18px] leading-tight block truncate">
                      {t(item.title, lang)}
                    </span>
                    <span className="text-[11px] block" style={{ color: muted }}>
                      {t(item.bibleRef, lang)} · {t(item.setting, lang)}
                    </span>
                  </div>
                </div>
                <span className="text-[12px] font-bold tabular-nums shrink-0" style={{ color: accent }}>
                  {String(item.pageNumber).padStart(2, '0')}
                </span>
              </div>
            );
            return onJumpToPage && !exportMode ? (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToPage(item.pageNumber)}
                className="w-full text-left hover:opacity-75 transition-opacity cursor-pointer"
              >
                {row}
              </button>
            ) : (
              <div key={item.id}>{row}</div>
            );
          })}
        </div>
      </div>
    );

    return (
      <div className={baseClasses} style={containerStyle}>
        <div className="absolute inset-[22px] border pointer-events-none" style={{ borderColor: hairline }} />
        <div className="relative z-10 flex flex-col justify-between h-full px-14 py-14">
          <div className="space-y-2 border-b pb-5" style={{ borderColor: hairline }}>
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]" style={{ color: accent }}>
              <span>{ui.bookTitle}</span>
              <span>{lang.toUpperCase()}</span>
            </div>
            <h2 className="font-display font-bold text-[44px] leading-none">{ui.tocHeading}</h2>
            <p className="font-book italic text-[15px]" style={{ color: muted }}>{ui.tocSubtitle}</p>
          </div>

          <div className="space-y-5 my-auto py-4">
            {renderGroup(ui.bookNames.prologue, prologue)}
            {renderGroup(ui.bookNames.old, oldTestament)}
            {renderGroup(ui.bookNames.new, newTestament)}

            <div className="space-y-1 pt-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] pb-1.5 border-b" style={{ color: accent, borderColor: hairline }}>
                {ui.tocBackMatter}
              </p>
              <div className="flex items-baseline justify-between py-1.5 text-[15px] font-display font-semibold">
                {onJumpToPage && !exportMode ? (
                  <button type="button" onClick={() => onJumpToPage(17)} className="hover:opacity-75 cursor-pointer">
                    {ui.tocDossierTitle}
                  </button>
                ) : (
                  <span>{ui.tocDossierTitle}</span>
                )}
                <span className="text-[12px] font-sans font-bold tabular-nums" style={{ color: accent }}>17</span>
              </div>
              <div className="flex items-baseline justify-between py-1 text-[15px] font-display font-semibold">
                {onJumpToPage && !exportMode ? (
                  <button type="button" onClick={() => onJumpToPage(18)} className="hover:opacity-75 cursor-pointer">
                    {ui.tocColophonTitle}
                  </button>
                ) : (
                  <span>{ui.tocColophonTitle}</span>
                )}
                <span className="text-[12px] font-sans font-bold tabular-nums" style={{ color: accent }}>18</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t text-[11px]" style={{ borderColor: hairline, color: muted }}>
            <span>{ui.editionBadge}</span>
            <span className="tabular-nums font-semibold">03</span>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- PAGES 4–16: CHAPTER PLATES ---------- */
  if (page.kind === 'chapter') {
    const ch = page.chapter;
    return (
      <div className={baseClasses} style={containerStyle}>
        <div className="absolute inset-[16px] border pointer-events-none" style={{ borderColor: hairline }} />
        <div className="relative z-10 flex flex-col justify-between h-full px-11 py-10 gap-3.5">
          {/* Running header + Chapter title */}
          <header className="space-y-1.5 pb-2.5 border-b" style={{ borderColor: hairline }}>
            <div className="flex items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.18em] font-semibold" style={{ color: accent }}>
              <span>{ui.bookNames[ch.book]}</span>
              <span>{t(ch.bibleRef, lang)}</span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display font-bold text-[32px] leading-[1.06] tracking-tight">
                {ch.roman}. {t(ch.title, lang)}
              </h2>
              <span className="text-[11px] shrink-0 hidden sm:inline" style={{ color: muted }}>
                {t(ch.setting, lang)}
              </span>
            </div>
            <p className="font-book italic text-[13px]" style={{ color: muted }}>
              {t(ch.subtitle, lang)}
            </p>
          </header>

          {/* Opening comic narration box */}
          <div
            className={`px-4 py-2.5 border text-[12.5px] leading-[1.52] font-book ${
              isDark ? 'comic-caption-shadow' : 'ivory-caption-shadow'
            }`}
            style={{
              backgroundColor: isDark ? '#181512' : '#F3EBD8',
              borderColor: isDark ? '#D4A843' : '#1C1917',
              color: isDark ? '#F5EFE0' : '#1C1917',
            }}
          >
            {t(ch.narration, lang)}
          </div>

          {/* Framed Comic Artwork */}
          <div className="my-auto flex items-center justify-center py-0.5">
            <ChapterArtwork chapter={ch} lang={lang} darkBorder={isDark} />
          </div>

          {/* Two-Speaker Comic Dialogue Strip */}
          <div
            className="grid grid-cols-2 gap-3 p-3 border"
            style={{
              backgroundColor: surface,
              borderColor: hairline,
            }}
          >
            {ch.dialogue.map((line, i) => (
              <div
                key={i}
                className="space-y-1 px-2.5 py-2 border"
                style={{
                  backgroundColor: isDark ? '#0B0B10' : '#FFFFFF',
                  borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(28,25,23,0.18)',
                }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: i === 0 ? accent : isDark ? '#60A5FA' : '#1E3A8A' }}>
                  {t(line.speakerName, lang)}
                </p>
                <p className="text-[11.5px] leading-[1.42]" style={{ color: fg }}>
                  «{t(line.line, lang)}»
                </p>
              </div>
            ))}
          </div>

          {/* Scripture pull quote + footer */}
          <footer className="space-y-2.5 pt-2 border-t" style={{ borderColor: hairline }}>
            <p className="font-display italic font-semibold text-[18px] leading-[1.28] text-center" style={{ color: accent }}>
              {t(ch.scriptureQuote, lang)}
            </p>
            <div className="flex items-center justify-between text-[10.5px] tracking-[0.08em]" style={{ color: muted }}>
              <span className="truncate max-w-[78%]">{t(ch.secondaryCaption, lang)}</span>
              <span className="tabular-nums font-bold shrink-0" style={{ color: accent }}>
                {String(page.pageNumber).padStart(2, '0')} / 18
              </span>
            </div>
          </footer>
        </div>
      </div>
    );
  }

  /* ---------- PAGE 17: DRAMATIS PERSONAE & REVISION AUDIT ---------- */
  if (page.kind === 'dossier_audit') {
    return (
      <div className={baseClasses} style={containerStyle}>
        <div className="absolute inset-[22px] border pointer-events-none" style={{ borderColor: hairline }} />
        <div className="relative z-10 flex flex-col justify-between h-full px-14 py-14 gap-6">
          <div className="space-y-2 border-b pb-5" style={{ borderColor: hairline }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: accent }}>
              {ui.sectionCharactersEyebrow}
            </p>
            <h2 className="font-display font-bold text-[42px] leading-[1.02]">
              {ui.dossierPageTitle}
            </h2>
            <p className="font-book italic text-[15px]" style={{ color: muted }}>
              {ui.dossierPageSubtitle}
            </p>
          </div>

          <div className="space-y-6 my-auto">
            <div className="grid grid-cols-1 gap-5">
              {CHARACTER_DOSSIERS.map((hero) => (
                <div
                  key={hero.id}
                  className="p-6 border space-y-2.5"
                  style={{ backgroundColor: surface, borderColor: hairline }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display font-bold text-[30px] leading-none">
                      {t(hero.name, lang)}
                    </h3>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: accent }}>
                      {t(hero.breed, lang)}
                    </span>
                  </div>
                  <p className="text-[12px] font-semibold" style={{ color: accent }}>
                    {t(hero.title, lang)}
                  </p>
                  <p className="font-book text-[13.5px] leading-[1.65]" style={{ color: isDark ? '#D5CFC3' : '#332E2A' }}>
                    {t(hero.bio, lang)}
                  </p>
                  <p className="text-[12px] pt-1" style={{ color: muted }}>
                    {t(hero.attire, lang)}
                  </p>
                  <p className="font-display italic text-[17px] pt-1" style={{ color: accent }}>
                    {t(hero.motto, lang)}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-6 border space-y-3" style={{ borderColor: hairline }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
                {ui.dossierAuditNoteHeading}
              </p>
              <p className="font-book text-[13.5px] leading-[1.68]" style={{ color: isDark ? '#D5CFC3' : '#332E2A' }}>
                {ui.dossierAuditSummary}
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2 text-[11px] uppercase tracking-[0.1em]" style={{ color: muted }}>
                <div>
                  <strong className="block font-display text-[26px] leading-none mb-1" style={{ color: accent }}>6 → 12</strong>
                  <span>{ui.navChapters}</span>
                </div>
                <div>
                  <strong className="block font-display text-[26px] leading-none mb-1" style={{ color: accent }}>1 → 3</strong>
                  <span>RU · EN · ES</span>
                </div>
                <div>
                  <strong className="block font-display text-[26px] leading-none mb-1" style={{ color: accent }}>18</strong>
                  <span>A4 PDF</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t text-[11px]" style={{ borderColor: hairline, color: muted }}>
            <span>{ui.bookTitle}</span>
            <span className="tabular-nums font-semibold">17 / 18</span>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- PAGE 18: COLOPHON ---------- */
  return (
    <div className={baseClasses} style={containerStyle}>
      <div className="absolute inset-[22px] border pointer-events-none" style={{ borderColor: hairline }} />
      <div className="relative z-10 flex flex-col justify-between h-full px-16 py-16 text-center">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]" style={{ color: muted }}>
          <span>{ui.bookTitle}</span>
          <span>{lang.toUpperCase()}</span>
        </div>

        <div className="space-y-7 my-auto max-w-xl mx-auto">
          <div className="flex justify-center">
            <PawSeal color={accent} size={52} />
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-bold text-[44px] leading-none">{ui.colophonHeading}</h2>
            <p className="font-book italic text-[16px]" style={{ color: muted }}>{ui.colophonSubtitle}</p>
          </div>

          <div className="space-y-4 text-left font-book text-[14px] leading-[1.72]" style={{ color: isDark ? '#D5CFC3' : '#332E2A' }}>
            {ui.colophonParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <dl className="grid grid-cols-1 gap-2.5 text-left pt-4 border-t" style={{ borderColor: hairline }}>
            {ui.colophonCredits.map((credit) => (
              <div key={credit.label} className="flex items-baseline justify-between gap-4 text-[12.5px]">
                <dt className="uppercase tracking-[0.14em] text-[10.5px] font-bold" style={{ color: accent }}>
                  {credit.label}
                </dt>
                <dd className="font-book text-right" style={{ color: fg }}>
                  {credit.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="pt-6 text-[11px] font-bold uppercase tracking-[0.26em]" style={{ color: accent }}>
            {ui.colophonSeal}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t text-[11px]" style={{ borderColor: hairline, color: muted }}>
          <span>{ui.coverImprint}</span>
          <span className="tabular-nums font-semibold">18 / 18</span>
        </div>
      </div>
    </div>
  );
}
