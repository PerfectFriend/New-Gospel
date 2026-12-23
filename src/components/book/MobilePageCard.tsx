import { ExternalLink, Heart, MessageCircle, Send } from 'lucide-react';
import {
  EDITION_LINKS,
  formatPageNumber,
  getPaperPalette,
} from '../../data/edition';
import { t } from '../../data/locales';
import { VOLUME_BUNDLES } from '../../data/volumes';
import type { BookPageSpec, Lang, NumberedChapter, PaperTheme, VolumeId } from '../../data/types';
import { ChapterArtwork, PawSeal } from './BookPrimitives';

interface MobilePageCardProps {
  page: BookPageSpec;
  volumeId: VolumeId;
  lang: Lang;
  theme: PaperTheme;
  onJumpToPage?: (pageNumber: number) => void;
  className?: string;
}

export function MobilePageCard({
  page,
  volumeId,
  lang,
  theme,
  onJumpToPage,
  className = '',
}: MobilePageCardProps) {
  const bundle = VOLUME_BUNDLES[volumeId];
  const ui = bundle.uiLocales[lang];
  const dossiers = bundle.dossiers;
  const { coverImage, numberedChapters, backMatterPages, stats } = bundle.config;
  const p = getPaperPalette(theme);
  const { totalPages, chapterCount, illustrationCount, languageCount } = stats;

  const cardClass = `relative w-full rounded-xl overflow-hidden border ${
    p.isDark ? 'border-[#D4A843]/30 shadow-xl shadow-black/50' : 'border-stone-300 shadow-xl shadow-black/25'
  } ${className}`;

  if (page.kind === 'cover') {
    return (
      <div className={`${cardClass} aspect-[3/4] flex flex-col`} style={{ backgroundColor: p.bg, color: p.fg }}>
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
              'linear-gradient(180deg, rgba(6,6,10,0.94) 0%, rgba(6,6,10,0.45) 30%, rgba(6,6,10,0.08) 54%, rgba(6,6,10,0.62) 76%, rgba(6,6,10,0.96) 100%)',
          }}
        />
        <div className="absolute inset-3 border border-[#D4A843]/65 pointer-events-none rounded-lg" />
        <div className="relative z-10 flex flex-col justify-between h-full px-6 py-7 text-center">
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6C36B]">
              {ui.coverKicker}
            </p>
            <h2 className="font-display font-bold text-[34px] min-[400px]:text-[38px] leading-[1.02] text-[#FBF7EE] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {ui.bookTitle}
            </h2>
            <p className="font-book italic text-[14px] text-[#E8DFC8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
              {ui.bookSubtitle}
            </p>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#D4A843]/75" />
              <PawSeal color="#E6C36B" size={24} />
              <span className="h-px w-10 bg-[#D4A843]/75" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4F0E6]">
              {ui.editionBadge}
            </p>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#C9C1AF]">
              {ui.coverImprint}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (page.kind === 'title') {
    return (
      <div className={`${cardClass} p-6 space-y-6`} style={{ backgroundColor: p.bg, color: p.fg }}>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em]" style={{ color: p.muted }}>
          <span>{ui.editionBadge}</span>
          <span className="tabular-nums font-bold">
            {formatPageNumber(page.pageNumber)} / {totalPages}
          </span>
        </div>
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <PawSeal color={p.accent} size={40} />
          </div>
          <p className="text-[10.5px] uppercase tracking-[0.2em] font-semibold" style={{ color: p.accent }}>
            {ui.coverKicker}
          </p>
          <h2 className="font-display font-bold text-[34px] leading-[1.06]">{ui.bookTitle}</h2>
          <p className="font-book italic text-[16px]" style={{ color: p.muted }}>{ui.bookSubtitle}</p>
        </div>
        <div className="py-4 border-t border-b" style={{ borderColor: p.hairline }}>
          <p className="font-book italic text-[15px] leading-[1.65] text-center" style={{ color: p.accent }}>
            {ui.titleEpigraph}
          </p>
        </div>
        <div className="space-y-2.5">
          <p className="text-[11px] uppercase tracking-[0.18em] font-bold" style={{ color: p.accent }}>
            {ui.titlePrefaceHeading}
          </p>
          <p className="font-book text-[14.5px] leading-[1.72]" style={{ color: p.prose }}>
            {ui.titlePrefaceBody}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-1.5 pt-4 border-t text-[12px]" style={{ borderColor: p.hairline, color: p.muted }}>
          {ui.titleEditionSpecs.map((spec) => (
            <span key={spec}>· {spec}</span>
          ))}
        </div>
      </div>
    );
  }

  if (page.kind === 'toc') {
    const renderGroup = (heading: string, items: NumberedChapter[]) => (
      <div className="space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] pb-1.5 border-b" style={{ color: p.accent, borderColor: p.hairline }}>
          {heading}
        </p>
        <div className="divide-y" style={{ borderColor: p.hairline }}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onJumpToPage?.(item.pageNumber)}
              className="w-full py-2.5 flex items-baseline justify-between gap-3 text-left"
            >
              <div className="flex items-baseline gap-2.5 min-w-0">
                <span className="font-display font-bold text-[16px] w-7 shrink-0 tabular-nums" style={{ color: p.accent }}>
                  {item.roman}.
                </span>
                <div className="min-w-0">
                  <span className="font-display font-semibold text-[18px] leading-snug block">
                    {t(item.title, lang)}
                  </span>
                  <span className="text-[12px] block" style={{ color: p.muted }}>
                    {t(item.bibleRef, lang)}
                  </span>
                </div>
              </div>
              <span className="text-[12px] font-bold tabular-nums shrink-0" style={{ color: p.accent }}>
                {formatPageNumber(item.pageNumber)}
              </span>
            </button>
          ))}
        </div>
      </div>
    );

    const backMatterRows = [
      { label: ui.tocDossierTitle, num: backMatterPages.dossier },
      { label: ui.tocColophonTitle, num: backMatterPages.colophon },
      { label: ui.tocSupportTitle, num: backMatterPages.support },
    ];

    return (
      <div className={`${cardClass} p-6 space-y-6`} style={{ backgroundColor: p.bg, color: p.fg }}>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em]" style={{ color: p.muted }}>
          <span>{ui.bookTitle}</span>
          <span className="tabular-nums font-bold">
            {formatPageNumber(page.pageNumber)} / {totalPages}
          </span>
        </div>
        <div className="space-y-1">
          <h2 className="font-display font-bold text-[34px] leading-none">{ui.tocHeading}</h2>
          <p className="font-book italic text-[14px]" style={{ color: p.muted }}>{ui.tocSubtitle}</p>
        </div>
        {renderGroup(ui.bookNames.prologue, numberedChapters.filter((c) => c.book === 'prologue'))}
        {renderGroup(ui.bookNames.old, numberedChapters.filter((c) => c.book === 'old'))}
        {renderGroup(ui.bookNames.new, numberedChapters.filter((c) => c.book === 'new'))}
        <div className="space-y-1 pt-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] pb-1.5 border-b" style={{ color: p.accent, borderColor: p.hairline }}>
            {ui.tocBackMatter}
          </p>
          {backMatterRows.map((row) => (
            <button
              key={row.num}
              type="button"
              onClick={() => onJumpToPage?.(row.num)}
              className="w-full py-2 flex items-baseline justify-between gap-3 text-left"
            >
              <span className="font-display font-semibold text-[17px] leading-snug">{row.label}</span>
              <span className="text-[12px] font-bold tabular-nums shrink-0" style={{ color: p.accent }}>
                {formatPageNumber(row.num)}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (page.kind === 'chapter') {
    const ch = page.chapter;
    return (
      <div className={`${cardClass} p-5 space-y-4`} style={{ backgroundColor: p.bg, color: p.fg }}>
        <header className="space-y-1.5 pb-3 border-b" style={{ borderColor: p.hairline }}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.14em] font-semibold" style={{ color: p.accent }}>
            <span>{ui.bookNames[ch.book]}</span>
            <span>{t(ch.bibleRef, lang)}</span>
          </div>
          <h2 className="font-display font-bold text-[29px] leading-[1.08] tracking-tight">
            {ch.roman}. {t(ch.title, lang)}
          </h2>
          <p className="font-book italic text-[14px]" style={{ color: p.muted }}>
            {t(ch.subtitle, lang)}
          </p>
        </header>

        <div
          className="px-4 py-3 border text-[14px] leading-[1.6] font-book rounded-[4px]"
          style={{ backgroundColor: p.captionBg, borderColor: p.captionBorder, color: p.captionFg }}
        >
          {t(ch.narration, lang)}
        </div>

        <ChapterArtwork chapter={ch} lang={lang} darkBorder={p.isDark} mobileMode />

        <div className="space-y-2.5">
          {ch.dialogue.map((line, i) => (
            <div
              key={i}
              className="px-3.5 py-3 border rounded-[4px] space-y-1"
              style={{ backgroundColor: p.bubbleRowBg, borderColor: p.hairline }}
            >
              <p
                className="text-[11px] font-bold uppercase tracking-[0.12em]"
                style={{ color: i === 0 ? p.accent : p.secondarySpeaker }}
              >
                {t(line.speakerName, lang)}
              </p>
              <p className="text-[14px] leading-[1.52]" style={{ color: p.fg }}>
                «{t(line.line, lang)}»
              </p>
            </div>
          ))}
        </div>

        <footer className="space-y-3 pt-3 border-t" style={{ borderColor: p.hairline }}>
          <p className="font-display italic font-semibold text-[19px] leading-[1.3] text-center" style={{ color: p.accent }}>
            {t(ch.scriptureQuote, lang)}
          </p>
          <p className="text-[13px] leading-[1.55]" style={{ color: p.muted }}>
            {t(ch.secondaryCaption, lang)}
          </p>
          <div className="flex items-center justify-between text-[11px] pt-1" style={{ color: p.muted }}>
            <span>{t(ch.setting, lang)}</span>
            <span className="tabular-nums font-bold" style={{ color: p.accent }}>
              {formatPageNumber(page.pageNumber)} / {totalPages}
            </span>
          </div>
        </footer>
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
      <div className={`${cardClass} p-6 space-y-5`} style={{ backgroundColor: p.bg, color: p.fg }}>
        <div className="space-y-1.5 border-b pb-4" style={{ borderColor: p.hairline }}>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: p.accent }}>
            {ui.sectionCharactersEyebrow}
          </p>
          <h2 className="font-display font-bold text-[32px] leading-[1.06]">{ui.dossierPageTitle}</h2>
          <p className="font-book italic text-[14px]" style={{ color: p.muted }}>{ui.dossierPageSubtitle}</p>
        </div>
        {dossiers.map((hero) => (
          <div key={hero.id} className="p-4 border rounded-lg space-y-2" style={{ backgroundColor: p.surface, borderColor: p.hairline }}>
            <h3 className="font-display font-bold text-[26px] leading-tight">{t(hero.name, lang)}</h3>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em]" style={{ color: p.accent }}>
              {t(hero.breed, lang)}
            </p>
            <p className="text-[13px] font-semibold" style={{ color: p.fg }}>{t(hero.title, lang)}</p>
            <p className="font-book text-[14px] leading-[1.62]" style={{ color: p.prose }}>{t(hero.bio, lang)}</p>
            <p className="font-display italic text-[17px] pt-1" style={{ color: p.accent }}>{t(hero.motto, lang)}</p>
          </div>
        ))}
        <div className="p-4 border rounded-lg space-y-3" style={{ borderColor: p.hairline }}>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: p.accent }}>
            {ui.dossierOverviewHeading}
          </p>
          <p className="font-book text-[14px] leading-[1.62]" style={{ color: p.prose }}>
            {ui.dossierOverviewBody}
          </p>
          <div className="grid grid-cols-2 gap-3 text-center pt-1">
            {metrics.map((m) => (
              <div key={m.label}>
                <strong className="block font-display text-[24px] leading-none" style={{ color: p.accent }}>
                  {m.value}
                </strong>
                <span className="text-[10.5px] uppercase" style={{ color: p.muted }}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="text-right text-[11px] tabular-nums font-bold" style={{ color: p.accent }}>
          {formatPageNumber(page.pageNumber)} / {totalPages}
        </div>
      </div>
    );
  }

  if (page.kind === 'colophon') {
    return (
      <div className={`${cardClass} p-6 space-y-5`} style={{ backgroundColor: p.bg, color: p.fg }}>
        <div className="flex justify-center pt-1">
          <PawSeal color={p.accent} size={42} />
        </div>
        <div className="text-center space-y-1">
          <h2 className="font-display font-bold text-[34px] leading-tight">{ui.colophonHeading}</h2>
          <p className="font-book italic text-[14px]" style={{ color: p.muted }}>{ui.colophonSubtitle}</p>
        </div>
        <div className="space-y-3 font-book text-[14.5px] leading-[1.68]" style={{ color: p.prose }}>
          {ui.colophonParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <dl className="space-y-2.5 pt-4 border-t" style={{ borderColor: p.hairline }}>
          {ui.colophonCredits.map((credit) => (
            <div key={credit.label} className="space-y-0.5">
              <dt className="text-[10px] uppercase tracking-[0.14em] font-bold" style={{ color: p.accent }}>
                {credit.label}
              </dt>
              <dd className="font-book text-[13.5px]" style={{ color: p.fg }}>
                {credit.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-center pt-3 text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: p.accent }}>
          {ui.colophonSeal}
        </p>
        <div className="text-right text-[11px] tabular-nums font-bold" style={{ color: p.accent }}>
          {formatPageNumber(page.pageNumber)} / {totalPages}
        </div>
      </div>
    );
  }

  return (
    <div className={`${cardClass} p-6 space-y-6 text-center`} style={{ backgroundColor: p.bg, color: p.fg }}>
      <div className="flex items-center justify-center gap-3 pt-2">
        <span className="h-px w-10" style={{ backgroundColor: p.hairline }} />
        <PawSeal color={p.accent} size={44} />
        <span className="h-px w-10" style={{ backgroundColor: p.hairline }} />
      </div>
      <div className="space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: p.accent }}>
          {ui.supportEyebrow}
        </p>
        <h2 className="font-display font-bold text-[32px] leading-[1.08]">{ui.supportHeading}</h2>
      </div>
      <p className="font-book text-[15px] leading-[1.72]" style={{ color: p.prose }}>
        {ui.supportBody}
      </p>
      <div className="space-y-3 pt-2">
        <a
          href={EDITION_LINKS.channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[54px] px-4 py-3.5 rounded-lg border flex items-center justify-between gap-3 text-left transition-opacity hover:opacity-85"
          style={{ backgroundColor: p.surface, borderColor: p.accent, color: p.fg }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <Send className="w-5 h-5 shrink-0" style={{ color: p.accent }} />
            <div className="min-w-0">
              <span className="text-[10.5px] uppercase tracking-[0.12em] font-bold block" style={{ color: p.accent }}>
                {ui.supportChannelLabel}
              </span>
              <span className="text-[14.5px] font-semibold block truncate">
                {EDITION_LINKS.channelDisplay}
              </span>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 shrink-0" style={{ color: p.accent }} />
        </a>

        <a
          href={EDITION_LINKS.contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[54px] px-4 py-3.5 rounded-lg border flex items-center justify-between gap-3 text-left transition-opacity hover:opacity-85"
          style={{
            backgroundColor: p.isDark ? '#D4A843' : '#1C1917',
            borderColor: p.isDark ? '#D4A843' : '#1C1917',
            color: p.isDark ? '#08080A' : '#FBF8F1',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <MessageCircle className="w-5 h-5 shrink-0" />
            <div className="min-w-0">
              <span className="text-[10.5px] uppercase tracking-[0.12em] font-bold block opacity-80">
                {ui.supportContactLabel}
              </span>
              <span className="text-[14.5px] font-bold block truncate">
                {EDITION_LINKS.contactDisplay}
              </span>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      </div>
      <div className="pt-3 border-t space-y-2" style={{ borderColor: p.hairline }}>
        <div className="flex items-center justify-center gap-2 text-[13px] font-book italic" style={{ color: p.muted }}>
          <Heart className="w-4 h-4 shrink-0" style={{ color: p.accent }} />
          <span>{ui.supportFootnote}</span>
        </div>
        <div className="text-right text-[11px] tabular-nums font-bold" style={{ color: p.accent }}>
          {formatPageNumber(page.pageNumber)} / {totalPages}
        </div>
      </div>
    </div>
  );
}
