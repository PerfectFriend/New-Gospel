import { useEffect, useRef, useState } from 'react';
import { A4_HEIGHT, A4_WIDTH } from '../data/edition';
import type { BookPageSpec, Lang, PaperTheme, VolumeId } from '../data/types';
import { BookPageView } from './BookPageView';

interface ResponsiveBookPageProps {
  page: BookPageSpec;
  volumeId: VolumeId;
  lang: Lang;
  theme: PaperTheme;
  onJumpToPage?: (pageNumber: number) => void;
}

export function ResponsiveBookPage({
  page,
  volumeId,
  lang,
  theme,
  onJumpToPage,
}: ResponsiveBookPageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const el = wrapperRef.current;
    if (!el) return;

    const measure = () => {
      const width = el.clientWidth;
      if (width > 0) setScale(width / A4_WIDTH);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isMobile]);

  if (isMobile) {
    return (
      <BookPageView
        page={page}
        volumeId={volumeId}
        lang={lang}
        theme={theme}
        onJumpToPage={onJumpToPage}
        mobileMode
      />
    );
  }

  return (
    <div
      ref={wrapperRef}
      className="relative w-full overflow-hidden rounded-sm shadow-2xl shadow-black/55"
      style={{ height: `${Math.round(A4_HEIGHT * scale)}px` }}
    >
      <div
        className="origin-top-left"
        style={{
          width: `${A4_WIDTH}px`,
          height: `${A4_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        <BookPageView
          page={page}
          volumeId={volumeId}
          lang={lang}
          theme={theme}
          onJumpToPage={onJumpToPage}
        />
      </div>
    </div>
  );
}
