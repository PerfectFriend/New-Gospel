import type { BookPageSpec, Lang, PaperTheme, VolumeId } from '../data/types';
import { A4PageSheet } from './book/A4PageSheet';
import { MobilePageCard } from './book/MobilePageCard';

interface BookPageViewProps {
  page: BookPageSpec;
  volumeId: VolumeId;
  lang: Lang;
  theme: PaperTheme;
  onJumpToPage?: (pageNumber: number) => void;
  exportMode?: boolean;
  mobileMode?: boolean;
  className?: string;
}

export function BookPageView({
  page,
  volumeId,
  lang,
  theme,
  onJumpToPage,
  exportMode = false,
  mobileMode = false,
  className = '',
}: BookPageViewProps) {
  if (mobileMode) {
    return (
      <MobilePageCard
        page={page}
        volumeId={volumeId}
        lang={lang}
        theme={theme}
        onJumpToPage={onJumpToPage}
        className={className}
      />
    );
  }

  return (
    <A4PageSheet
      page={page}
      volumeId={volumeId}
      lang={lang}
      theme={theme}
      onJumpToPage={onJumpToPage}
      interactive={!exportMode}
      className={className}
    />
  );
}
