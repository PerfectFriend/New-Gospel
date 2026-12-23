import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { A4_HEIGHT, A4_WIDTH } from '../data/edition';
import type { Lang, PaperTheme } from '../data/types';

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

export interface ExportPdfOptions {
  stageEl: HTMLElement;
  lang: Lang;
  theme: PaperTheme;
  pixelRatio: number;
  suffix: string;
  filePrefix?: string;
  onProgress: (current: number, total: number) => void;
}

/**
 * Captures every rendered 1:1 A4 DOM page inside stageEl using html-to-image,
 * embeds real clickable PDF hyperlink annotations for all <a href>, and downloads
 * a publication-ready A4 PDF via jsPDF.
 */
export async function exportComicToPdf({
  stageEl,
  lang,
  theme,
  pixelRatio,
  suffix,
  filePrefix = 'Gospel-of-the-Black-Cats',
  onProgress,
}: ExportPdfOptions): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  await waitForImages(stageEl);
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  const pageNodes = Array.from(stageEl.querySelectorAll<HTMLElement>('[data-pdf-page]'));
  if (pageNodes.length === 0) {
    throw new Error('No pages available for PDF export.');
  }

  onProgress(0, pageNodes.length);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidthMm = 210;
  const pageHeightMm = 297;
  const scaleX = pageWidthMm / A4_WIDTH;
  const scaleY = pageHeightMm / A4_HEIGHT;
  const bg = theme === 'dark' ? '#0D0D12' : '#FBF8F1';

  for (let i = 0; i < pageNodes.length; i += 1) {
    const node = pageNodes[i];
    const dataUrl = await toJpeg(node, {
      quality: 0.92,
      pixelRatio,
      cacheBust: false,
      backgroundColor: bg,
    });

    if (i > 0) {
      pdf.addPage('a4', 'portrait');
    }
    pdf.addImage(dataUrl, 'JPEG', 0, 0, pageWidthMm, pageHeightMm, undefined, 'FAST');

    // Preserve clickable hyperlinks (e.g. Telegram channel and author contact)
    const nodeRect = node.getBoundingClientRect();
    const anchors = Array.from(node.querySelectorAll<HTMLAnchorElement>('a[href]'));
    for (const anchor of anchors) {
      const href = anchor.getAttribute('href');
      if (!href) continue;
      const rect = anchor.getBoundingClientRect();
      const x = (rect.left - nodeRect.left) * scaleX;
      const y = (rect.top - nodeRect.top) * scaleY;
      const w = rect.width * scaleX;
      const h = rect.height * scaleY;
      if (w > 0 && h > 0) {
        pdf.link(x, y, w, h, { url: href });
      }
    }

    onProgress(i + 1, pageNodes.length);
  }

  const fileName = `${filePrefix}-${lang.toUpperCase()}-${theme}-${suffix}.pdf`;
  pdf.save(fileName);
  return fileName;
}
