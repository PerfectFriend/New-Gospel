import type { Lang, NumberedChapter } from '../../data/types';
import { t } from '../../data/locales';

export function PawSeal({ color = '#D4A843', size = 28 }: { color?: string; size?: number }) {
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

interface ChapterArtworkProps {
  chapter: NumberedChapter;
  lang: Lang;
  darkBorder: boolean;
  mobileMode?: boolean;
}

export function ChapterArtwork({
  chapter,
  lang,
  darkBorder,
  mobileMode = false,
}: ChapterArtworkProps) {
  const aspectClass = mobileMode
    ? chapter.aspect === 'square'
      ? 'aspect-square w-full'
      : 'aspect-[4/3] w-full'
    : chapter.aspect === 'square'
      ? 'aspect-square max-h-[465px] w-full'
      : 'aspect-[4/3] max-h-[445px] w-full';

  return (
    <div
      className={`relative mx-auto ${aspectClass} overflow-hidden rounded-[4px] border-[2.5px] ${
        darkBorder
          ? 'border-[#040406] ring-1 ring-[#D4A843]/45 bg-[#09090D]'
          : 'border-[#1C1917] bg-[#141210]'
      }`}
    >
      <img
        src={chapter.imageSrc}
        alt={t(chapter.alt, lang)}
        referrerPolicy="no-referrer"
        style={
          chapter.imageFocus
            ? {
                objectPosition: chapter.imageFocus.objectPosition,
                transform: chapter.imageFocus.scale ? `scale(${chapter.imageFocus.scale})` : undefined,
                transformOrigin: chapter.imageFocus.objectPosition,
              }
            : undefined
        }
        className="w-full h-full object-cover block"
      />

      {chapter.cornerPatch && (
        <div
          style={{
            left: `${chapter.cornerPatch.leftPct}%`,
            top: `${chapter.cornerPatch.topPct}%`,
            width: `${chapter.cornerPatch.widthPct}%`,
            height: `${chapter.cornerPatch.heightPct}%`,
          }}
          className={`absolute flex items-center justify-center bg-[#F6F0E1] border-2 border-[#09090B] text-[#09090B] font-display font-bold leading-none comic-bubble-shadow ${
            mobileMode ? 'text-sm' : 'text-2xl border-[3px]'
          }`}
        >
          {t(chapter.cornerPatch.label, lang)}
        </div>
      )}

      {chapter.overlayBubbles?.map((bubble) => (
        <div
          key={bubble.id}
          style={{
            left: `${bubble.leftPct}%`,
            top: `${bubble.topPct}%`,
            width: `${bubble.widthPct}%`,
            height: `${bubble.heightPct}%`,
          }}
          className={`absolute flex items-center justify-center text-center rounded-[50%] bg-[#FBF7EE] text-[#11100E] font-sans font-bold tracking-tight comic-bubble-shadow ${
            mobileMode
              ? 'px-1 py-0.5 border-[1.5px] border-[#0E0D0C] text-[8px] min-[400px]:text-[9.5px] leading-[1.06]'
              : 'px-2 py-1.5 border-[2.5px] border-[#0E0D0C] text-[11px] leading-[1.12]'
          }`}
        >
          <span>{t(bubble.text, lang)}</span>
        </div>
      ))}
    </div>
  );
}
