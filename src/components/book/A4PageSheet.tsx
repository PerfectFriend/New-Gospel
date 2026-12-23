import { ExternalLink, Heart, MessageCircle, Send } from 'lucide-react';
import {
  A4_HEIGHT,
  A4_WIDTH,
  EDITION_LINKS,
  formatPageNumber,
  getPaperPalette,
} from '../../data/edition';
import { t } from '../../data/locales';
import { VOLUME_BUNDLES } from '../../data/volumes';
import type { BookPageSpec, Lang, NumberedChapter, PaperTheme, VolumeId } from '../../data/types';
import { ChapterArtwork, PawSeal } from './BookPrimitives';

interface A4PageSheetProps {
  page: BookPageSpec;
  volumeId: VolumeId;
  lang: Lang;
  theme: PaperTheme;
  onJumpToPage?: (pageNumber: number) => void;
  interactive?: boolean;
  className?: string;
}

export function A4PageSheet({
  page,
  volumeId,
  lang,
  theme,
  onJumpToPage,
  interactive = false,
  className = '',
}: A4PageSheetProps) {
  const bundle = VOLUME_BUNDLES[volumeId];
  const ui = bundle.uiLocales[lang];
  const dossiers = bundle.dossiers;
  const { coverImage, numberedChapters, backMatterPages, stats } = bundle.config;
  const p = getPaperPalette(theme);
  const { totalPages, chapterCount, illustrationCount, languageCount } = stats;

  const sheetStyle = {
    width: `${A4_WIDTH}px`,
    height: `${A4_HEIGHT}px`,
    backgroundColor: p.bg,
    color: p.fg,
  };
  const baseClass = `relative overflow-hidden flex flex-col shrink-0 ${className}`;

  if (page.kind === 'cover') {
    return (
      <div className={baseClass} style={sheetStyle}>
        <img
          src={coverImage}
          alt={ui.bookTitle}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,6,10,0.92) 0%, rgba(6,6,10,0.48) 25%, rgba(6,6,10,0.08) 52%, rgba(6,6,10,0.52) 74%, rgba(6,6,10,0.96) 100%)',
          }}
        />
        <div className="absolute inset-[18px] border border-[#D4A843]/75 pointer-events-none" />
        <div className="absolute inset-[24px] border border-[#D4A843]/35 pointer-events-none" />

        <div className="relative z-10 flex flex-col justify-between h-full px-12 py-12 text-center">
          <div className="space-y-2.5 pt-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E6C36B]">
              {ui.coverKicker}
            </p>
            <h1 className="font-display font-bold text-[58px] leading-[0.98] tracking-tight text-[#FBF7EE] drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)]">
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

  if (page.kind === 'title') {
    return (
      <div className={baseClass} style={sheetStyle}>
        <div className="absolute inset-[22px] border pointer-events-none" style={{ borderColor: p.hairline }} />
        <div className="relative z-10 flex flex-col justify-between h-full px-16 py-16">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em]" style={{ color: p.muted }}>
            <span>{ui.editionBadge}</span>
            <span>{lang.toUpperCase()}</span>
          </div>

          <div className="text-center space-y-6 my-auto">
            <div className="flex justify-center">
              <PawSeal color={p.accent} size={46} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.26em] font-semibold" style={{ color: p.accent }}>
              {ui.coverKicker}
            </p>
            <h2 className="font-display font-bold text-[52px] leading-[1.02] tracking-tight">
              {ui.bookTitle}
            </h2>
            <p className="font-book italic text-[20px]" style={{ color: p.muted }}>
              {ui.bookSubtitle}
            </p>

            <div className="max-w-lg mx-auto pt-8 pb-6 border-t border-b" style={{ borderColor: p.hairline }}>
              <p className="font-book italic text-[17px] leading-[1.72]" style={{ color: p.accent }}>
                {ui.titleEpigraph}
              </p>
            </div>

            <div className="max-w-xl mx-auto text-left space-y-3 pt-4">
              <p className="text-[11px] uppercase tracking-[0.2em] font-bold" style={{ color: p.accent }}>
                {ui.titlePrefaceHeading}
              </p>
              <p className="font-book text-[14.5px] leading-[1.75]" style={{ color: p.prose }}>
                {ui.titlePrefaceBody}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div
              className="grid grid-cols-2 gap-y-2 gap-x-6 pt-4 border-t text-[11px] uppercase tracking-[0.14em]"
              style={{ borderColor: p.hairline, color: p.muted }}
            >
              {ui.titleEditionSpecs.map((spec) => (
                <span key={spec}>{spec}</span>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] pt-2" style={{ color: p.muted }}>
              <span>{ui.coverImprint}</span>
              <span className="tabular-nums font-semibold">
                {formatPageNumber(page.pageNumber)} / {totalPages}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page.kind === 'toc') {
    const renderGroup = (heading: string, items: NumberedChapter[]) => (
      <div className="space-y-1">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] pb-1 border-b" style={{ color: p.accent, borderColor: p.hairline }}>
          {heading}
        </p>
        <div className="divide-y" style={{ borderColor: p.hairline }}>
          {items.map((item) => {
            const row = (
              <div className="flex items-baseline justify-between gap-4 py-[6px]">
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-display font-bold text-[15px] w-7 shrink-0 tabular-nums" style={{ color: p.accent }}>
                    {item.roman}.
                  </span>
                  <div className="min-w-0">
                    <span className="font-display font-semibold text-[17px] leading-tight block truncate">
                      {t(item.title, lang)}
                    </span>
                    <span className="text-[10.5px] block" style={{ color: p.muted }}>
                      {t(item.bibleRef, lang)} · {t(item.setting, lang)}
                    </span>
                  </div>
                </div>
                <span className="text-[11.5px] font-bold tabular-nums shrink-0" style={{ color: p.accent }}>
                  {formatPageNumber(item.pageNumber)}
                </span>
              </div>
            );
            return interactive && onJumpToPage ? (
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

    const backMatterRows = [
      { label: ui.tocDossierTitle, num: backMatterPages.dossier },
      { label: ui.tocColophonTitle, num: backMatterPages.colophon },
      { label: ui.tocSupportTitle, num: backMatterPages.support },
    ];

    return (
      <div className={baseClass} style={sheetStyle}>
        <div className="absolute inset-[22px] border pointer-events-none" style={{ borderColor: p.hairline }} />
        <div className="relative z-10 flex flex-col justify-between h-full px-14 py-12">
          <div className="space-y-1.5 border-b pb-4" style={{ borderColor: p.hairline }}>
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]" style={{ color: p.accent }}>
              <span>{ui.bookTitle}</span>
              <span>{lang.toUpperCase()}</span>
            </div>
            <h2 className="font-display font-bold text-[42px] leading-none">{ui.tocHeading}</h2>
            <p className="font-book italic text-[14.5px]" style={{ color: p.muted }}>{ui.tocSubtitle}</p>
          </div>

          <div className="space-y-4 my-auto py-3">
            {renderGroup(ui.bookNames.prologue, numberedChapters.filter((c) => c.book === 'prologue'))}
            {renderGroup(ui.bookNames.old, numberedChapters.filter((c) => c.book === 'old'))}
            {renderGroup(ui.bookNames.new, numberedChapters.filter((c) => c.book === 'new'))}

            <div className="space-y-1 pt-1">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] pb-1 border-b" style={{ color: p.accent, borderColor: p.hairline }}>
                {ui.tocBackMatter}
              </p>
              {backMatterRows.map((item) => (
                <div key={item.num} className="flex items-baseline justify-between py-1 text-[14.5px] font-display font-semibold">
                  {interactive && onJumpToPage ? (
                    <button type="button" onClick={() => onJumpToPage(item.num)} className="hover:opacity-75 cursor-pointer text-left">
                      {item.label}
                    </button>
                  ) : (
                    <span>{item.label}</span>
                  )}
                  <span className="text-[11.5px] font-sans font-bold tabular-nums" style={{ color: p.accent }}>
                    {formatPageNumber(item.num)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t text-[11px]" style={{ borderColor: p.hairline, color: p.muted }}>
            <span>{ui.editionBadge}</span>
            <span className="tabular-nums font-semibold">
              {formatPageNumber(page.pageNumber)} / {totalPages}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (page.kind === 'chapter') {
    const ch = page.chapter;
    return (
      <div className={baseClass} style={sheetStyle}>
        <div className="absolute inset-[16px] border pointer-events-none" style={{ borderColor: p.hairline }} />
        <div className="relative z-10 flex flex-col justify-between h-full px-11 py-10 gap-3.5">
          <header className="space-y-1.5 pb-2.5 border-b" style={{ borderColor: p.hairline }}>
            <div className="flex items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.18em] font-semibold" style={{ color: p.accent }}>
              <span>{ui.bookNames[ch.book]}</span>
              <span>{t(ch.bibleRef, lang)}</span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display font-bold text-[32px] leading-[1.06] tracking-tight">
                {ch.roman}. {t(ch.title, lang)}
              </h2>
              <span className="text-[11px] shrink-0" style={{ color: p.muted }}>
                {t(ch.setting, lang)}
              </span>
            </div>
            <p className="font-book italic text-[13px]" style={{ color: p.muted }}>
              {t(ch.subtitle, lang)}
            </p>
          </header>

          <div
            className={`px-4 py-2.5 border text-[12.5px] leading-[1.52] font-book ${
              p.isDark ? 'comic-caption-shadow' : 'ivory-caption-shadow'
            }`}
            style={{ backgroundColor: p.captionBg, borderColor: p.captionBorder, color: p.captionFg }}
          >
            {t(ch.narration, lang)}
          </div>

          <div className="my-auto flex items-center justify-center py-0.5">
            <ChapterArtwork chapter={ch} lang={lang} darkBorder={p.isDark} />
          </div>

          <div className="grid grid-cols-2 gap-3 p-3 border" style={{ backgroundColor: p.surface, borderColor: p.hairline }}>
            {ch.dialogue.map((line, i) => (
              <div
                key={i}
                className="space-y-1 px-2.5 py-2 border"
                style={{ backgroundColor: p.bubbleRowBg, borderColor: p.bubbleRowBorder }}
              >
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: i === 0 ? p.accent : p.secondarySpeaker }}
                >
                  {t(line.speakerName, lang)}
                </p>
                <p className="text-[11.5px] leading-[1.42]" style={{ color: p.fg }}>
                  «{t(line.line, lang)}»
                </p>
              </div>
            ))}
          </div>

          <footer className="space-y-2.5 pt-2 border-t" style={{ borderColor: p.hairline }}>
            <p className="font-display italic font-semibold text-[18px] leading-[1.28] text-center" style={{ color: p.accent }}>
              {t(ch.scriptureQuote, lang)}
            </p>
            <div className="flex items-center justify-between text-[10.5px] tracking-[0.08em]" style={{ color: p.muted }}>
              <span className="truncate max-w-[78%]">{t(ch.secondaryCaption, lang)}</span>
              <span className="tabular-nums font-bold shrink-0" style={{ color: p.accent }}>
                {formatPageNumber(page.pageNumber)} / {totalPages}
              </span>
            </div>
          </footer>
        </div>
      </div>
    );
  }

  if (page.kind === 'dossier') {
    const metrics = [
      { value: `${chapterCount}+1`, label: ui.dossierStatLabels.chapters },
      { value: String(illustrationCount), label: ui.dossierStatLabels.plates },
      { value: String(languageCount), label: ui.dossierStatLabels.languages },
      { value: String(totalPages), label: ui.dossierStatLabels.pages },
    ];

    return (
      <div className={baseClass} style={sheetStyle}>
        <div className="absolute inset-[22px] border pointer-events-none" style={{ borderColor: p.hairline }} />
        <div className="relative z-10 flex flex-col justify-between h-full px-14 py-14 gap-6">
          <div className="space-y-2 border-b pb-5" style={{ borderColor: p.hairline }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: p.accent }}>
              {ui.sectionCharactersEyebrow}
            </p>
            <h2 className="font-display font-bold text-[42px] leading-[1.02]">{ui.dossierPageTitle}</h2>
            <p className="font-book italic text-[15px]" style={{ color: p.muted }}>{ui.dossierPageSubtitle}</p>
          </div>

          <div className="space-y-6 my-auto">
            <div className={`grid ${dossiers.length > 2 ? 'grid-cols-2 gap-4' : 'grid-cols-1 gap-5'}`}>
              {dossiers.map((hero) => (
                <div
                  key={hero.id}
                  className={`${dossiers.length > 2 ? 'p-4 space-y-1.5' : 'p-6 space-y-2.5'} border`}
                  style={{ backgroundColor: p.surface, borderColor: p.hairline }}
                >
                  <div className={dossiers.length > 2 ? 'space-y-0.5' : 'flex items-baseline justify-between gap-4'}>
                    <h3 className={`font-display font-bold ${dossiers.length > 2 ? 'text-[22px]' : 'text-[30px]'} leading-tight`}>
                      {t(hero.name, lang)}
                    </h3>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.1em] block" style={{ color: p.accent }}>
                      {t(hero.breed, lang)}
                    </span>
                  </div>
                  <p className={`${dossiers.length > 2 ? 'text-[11px]' : 'text-[12px]'} font-semibold`} style={{ color: p.accent }}>
                    {t(hero.title, lang)}
                  </p>
                  <p className={`font-book ${dossiers.length > 2 ? 'text-[12px] leading-[1.48]' : 'text-[13.5px] leading-[1.65]'}`} style={{ color: p.prose }}>
                    {t(hero.bio, lang)}
                  </p>
                  {dossiers.length <= 2 && (
                    <p className="text-[12px] pt-1" style={{ color: p.muted }}>{t(hero.attire, lang)}</p>
                  )}
                  <p className={`font-display italic ${dossiers.length > 2 ? 'text-[14px]' : 'text-[17px]'} pt-0.5`} style={{ color: p.accent }}>
                    {t(hero.motto, lang)}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-6 border space-y-3" style={{ borderColor: p.hairline }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: p.accent }}>
                {ui.dossierOverviewHeading}
              </p>
              <p className="font-book text-[13.5px] leading-[1.68]" style={{ color: p.prose }}>
                {ui.dossierOverviewBody}
              </p>
              <div className="grid grid-cols-4 gap-3 pt-2 text-[10.5px] uppercase tracking-[0.08em]" style={{ color: p.muted }}>
                {metrics.map((m) => (
                  <div key={m.label}>
                    <strong className="block font-display text-[28px] leading-none mb-1" style={{ color: p.accent }}>
                      {m.value}
                    </strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t text-[11px]" style={{ borderColor: p.hairline, color: p.muted }}>
            <span>{ui.bookTitle}</span>
            <span className="tabular-nums font-semibold">
              {formatPageNumber(page.pageNumber)} / {totalPages}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (page.kind === 'colophon') {
    return (
      <div className={baseClass} style={sheetStyle}>
        <div className="absolute inset-[22px] border pointer-events-none" style={{ borderColor: p.hairline }} />
        <div className="relative z-10 flex flex-col justify-between h-full px-16 py-16 text-center">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]" style={{ color: p.muted }}>
            <span>{ui.bookTitle}</span>
            <span>{lang.toUpperCase()}</span>
          </div>

          <div className="space-y-7 my-auto max-w-xl mx-auto">
            <div className="flex justify-center">
              <PawSeal color={p.accent} size={52} />
            </div>
            <div className="space-y-2">
              <h2 className="font-display font-bold text-[44px] leading-none">{ui.colophonHeading}</h2>
              <p className="font-book italic text-[16px]" style={{ color: p.muted }}>{ui.colophonSubtitle}</p>
            </div>

            <div className="space-y-4 text-left font-book text-[14px] leading-[1.72]" style={{ color: p.prose }}>
              {ui.colophonParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <dl className="grid grid-cols-1 gap-2.5 text-left pt-4 border-t" style={{ borderColor: p.hairline }}>
              {ui.colophonCredits.map((credit) => (
                <div key={credit.label} className="flex items-baseline justify-between gap-4 text-[12.5px]">
                  <dt className="uppercase tracking-[0.14em] text-[10.5px] font-bold" style={{ color: p.accent }}>
                    {credit.label}
                  </dt>
                  <dd className="font-book text-right" style={{ color: p.fg }}>
                    {credit.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="pt-6 text-[11px] font-bold uppercase tracking-[0.26em]" style={{ color: p.accent }}>
              {ui.colophonSeal}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t text-[11px]" style={{ borderColor: p.hairline, color: p.muted }}>
            <span>{ui.coverImprint}</span>
            <span className="tabular-nums font-semibold">
              {formatPageNumber(page.pageNumber)} / {totalPages}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={baseClass} style={sheetStyle}>
      <div className="absolute inset-[22px] border pointer-events-none" style={{ borderColor: p.hairline }} />
      <div className="absolute inset-[30px] border pointer-events-none opacity-45" style={{ borderColor: p.hairline }} />
      <div className="relative z-10 flex flex-col justify-between h-full px-16 py-16 text-center">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]" style={{ color: p.muted }}>
          <span>{ui.bookTitle}</span>
          <span>{lang.toUpperCase()}</span>
        </div>

        <div className="my-auto max-w-xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-5">
            <span className="h-px w-16" style={{ backgroundColor: p.hairline }} />
            <PawSeal color={p.accent} size={58} />
            <span className="h-px w-16" style={{ backgroundColor: p.hairline }} />
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em]" style={{ color: p.accent }}>
              {ui.supportEyebrow}
            </p>
            <h2 className="font-display font-bold text-[46px] leading-[1.06]">{ui.supportHeading}</h2>
          </div>

          <p className="font-book text-[18px] leading-[1.78]" style={{ color: p.prose }}>
            {ui.supportBody}
          </p>

          <div className="grid grid-cols-1 gap-4 pt-3 text-left">
            <a
              href={EDITION_LINKS.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 px-7 py-5 border rounded-sm"
              style={{ backgroundColor: p.surface, borderColor: p.accent, color: p.fg }}
            >
              <div className="flex items-center gap-4">
                <Send className="w-6 h-6 shrink-0" style={{ color: p.accent }} />
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em]" style={{ color: p.accent }}>
                    {ui.supportChannelLabel}
                  </p>
                  <p className="font-display text-[26px] font-bold leading-tight">
                    {EDITION_LINKS.channelDisplay}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 shrink-0" style={{ color: p.accent }} />
            </a>

            <a
              href={EDITION_LINKS.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 px-7 py-5 border rounded-sm"
              style={{
                backgroundColor: p.isDark ? '#D4A843' : '#1C1917',
                borderColor: p.isDark ? '#D4A843' : '#1C1917',
                color: p.isDark ? '#08080A' : '#FBF8F1',
              }}
            >
              <div className="flex items-center gap-4">
                <MessageCircle className="w-6 h-6 shrink-0" />
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] opacity-80">
                    {ui.supportContactLabel}
                  </p>
                  <p className="font-display text-[26px] font-bold leading-tight">
                    {EDITION_LINKS.contactDisplay}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 shrink-0" />
            </a>
          </div>

          <div className="pt-4 flex items-center justify-center gap-2.5 font-book italic text-[15px]" style={{ color: p.muted }}>
            <Heart className="w-4 h-4 shrink-0" style={{ color: p.accent }} />
            <span>{ui.supportFootnote}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t text-[11px]" style={{ borderColor: p.hairline, color: p.muted }}>
          <span>{ui.coverImprint}</span>
          <span className="tabular-nums font-semibold">
            {formatPageNumber(page.pageNumber)} / {totalPages}
          </span>
        </div>
      </div>
    </div>
  );
}
