import { forwardRef } from 'react';
import { A4_HEIGHT, A4_WIDTH } from '../data/edition';
import type { BookPageSpec, Lang, PaperTheme, VolumeId } from '../data/types';
import { BookPageView } from './BookPageView';

interface PdfExportStageProps {
  pages: BookPageSpec[];
  volumeId: VolumeId;
  lang: Lang;
  theme: PaperTheme;
}

export const PdfExportStage = forwardRef<HTMLDivElement, PdfExportStageProps>(
  function PdfExportStage({ pages, volumeId, lang, theme }, ref) {
    return (
      <div
        aria-hidden="true"
        className="print-only-book fixed -left-[12000px] top-0 pointer-events-none opacity-100 z-[-1]"
      >
        <div ref={ref} className="flex flex-col gap-0">
          {pages.map((page) => (
            <div
              key={`${volumeId}-${page.kind}-${page.pageNumber}-${lang}-${theme}`}
              data-pdf-page={page.pageNumber}
              className="print-page-break"
              style={{ width: `${A4_WIDTH}px`, height: `${A4_HEIGHT}px` }}
            >
              <BookPageView page={page} volumeId={volumeId} lang={lang} theme={theme} exportMode />
            </div>
          ))}
        </div>
      </div>
    );
  }
);
