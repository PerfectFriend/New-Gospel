import { forwardRef } from 'react';
import type { BookPageSpec, Lang, PaperTheme } from '../data/types';
import { A4_HEIGHT, A4_WIDTH, BookPageView } from './BookPageView';

interface PdfExportStageProps {
  pages: BookPageSpec[];
  lang: Lang;
  theme: PaperTheme;
}

/**
 * Off-screen 1:1 A4 (794x1123px) render container used both by html-to-image + jsPDF
 * and by native @media print rules for crisp vector A4 printing.
 */
export const PdfExportStage = forwardRef<HTMLDivElement, PdfExportStageProps>(
  function PdfExportStage({ pages, lang, theme }, ref) {
    return (
      <div
        aria-hidden="true"
        className="print-only-book fixed -left-[12000px] top-0 pointer-events-none opacity-100 z-[-1]"
      >
        <div ref={ref} className="flex flex-col gap-0">
          {pages.map((page) => (
            <div
              key={`${page.kind}-${page.pageNumber}-${lang}-${theme}`}
              data-pdf-page={page.pageNumber}
              className="print-page-break"
              style={{ width: `${A4_WIDTH}px`, height: `${A4_HEIGHT}px` }}
            >
              <BookPageView page={page} lang={lang} theme={theme} exportMode />
            </div>
          ))}
        </div>
      </div>
    );
  }
);
