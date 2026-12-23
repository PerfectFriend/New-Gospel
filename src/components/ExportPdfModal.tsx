import { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import type { Lang, PaperTheme } from '../data/types';
import { LANG_LABELS, type UiLocale } from '../data/locales';

export type ExportScope = 'full' | 'current';

interface ExportPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultLang: Lang;
  defaultTheme: PaperTheme;
  activePageNumber: number;
  uiLocales: Record<Lang, UiLocale>;
  isExporting: boolean;
  exportProgress: { current: number; total: number } | null;
  exportStatus: 'idle' | 'success' | 'error';
  onStartExport: (opts: {
    lang: Lang;
    theme: PaperTheme;
    scope: ExportScope;
    pixelRatio: number;
  }) => void;
  onPrintVector: (opts: { lang: Lang; theme: PaperTheme; scope: ExportScope }) => void;
}

export function ExportPdfModal({
  isOpen,
  onClose,
  defaultLang,
  defaultTheme,
  activePageNumber,
  uiLocales,
  isExporting,
  exportProgress,
  exportStatus,
  onStartExport,
  onPrintVector,
}: ExportPdfModalProps) {
  const [selectedLang, setSelectedLang] = useState<Lang>(defaultLang);
  const [selectedTheme, setSelectedTheme] = useState<PaperTheme>(defaultTheme);
  const [scope, setScope] = useState<ExportScope>('full');
  const [pixelRatio, setPixelRatio] = useState<number>(2);

  useEffect(() => {
    if (isOpen) {
      setSelectedLang(defaultLang);
      setSelectedTheme(defaultTheme);
    }
  }, [isOpen, defaultLang, defaultTheme]);

  if (!isOpen) return null;

  const ui = uiLocales[selectedLang];
  const progressPct =
    exportProgress && exportProgress.total > 0
      ? Math.round((exportProgress.current / exportProgress.total) * 100)
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-pdf-title"
      onClick={() => !isExporting && onClose()}
    >
      <div
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-xl bg-[#111116] border border-[#D4A843]/30 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 sm:px-6 sm:py-5 border-b border-white/10">
          <div className="space-y-1 min-w-0">
            <h2 id="export-pdf-title" className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F0E6] leading-tight">
              {ui.modalTitle}
            </h2>
            <p className="text-xs text-[#A8A29E]">{ui.modalSubtitle}</p>
          </div>
          <button
            type="button"
            disabled={isExporting}
            onClick={onClose}
            aria-label={ui.modalClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/12 text-[#A8A29E] hover:text-[#F4F0E6] hover:border-[#D4A843] disabled:opacity-40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Language */}
          <div className="space-y-2">
            <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4A843]">
              {ui.modalLangLabel}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['ru', 'en', 'es'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  disabled={isExporting}
                  onClick={() => setSelectedLang(code)}
                  className={`py-2.5 px-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                    selectedLang === code
                      ? 'bg-[#D4A843] text-[#08080A] border-[#D4A843]'
                      : 'bg-[#181820] text-[#D6D3D1] border-white/10 hover:border-[#D4A843]/60'
                  }`}
                >
                  <span>{LANG_LABELS[code].short}</span>
                  <span className="hidden sm:inline"> · {LANG_LABELS[code].full}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Paper Theme */}
          <div className="space-y-2">
            <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4A843]">
              {ui.modalThemeLabel}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isExporting}
                onClick={() => setSelectedTheme('dark')}
                className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-colors ${
                  selectedTheme === 'dark'
                    ? 'border-[#D4A843] bg-[#1B1A22]'
                    : 'border-white/10 bg-[#14141B] hover:border-white/25'
                }`}
              >
                <span className="w-6 h-8 rounded-[2px] bg-[#0D0D12] border border-[#D4A843]/70 shrink-0" />
                <span className="text-xs font-semibold text-[#F4F0E6]">{ui.themeDark}</span>
              </button>
              <button
                type="button"
                disabled={isExporting}
                onClick={() => setSelectedTheme('ivory')}
                className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-colors ${
                  selectedTheme === 'ivory'
                    ? 'border-[#D4A843] bg-[#1B1A22]'
                    : 'border-white/10 bg-[#14141B] hover:border-white/25'
                }`}
              >
                <span className="w-6 h-8 rounded-[2px] bg-[#FBF8F1] border border-stone-400 shrink-0" />
                <span className="text-xs font-semibold text-[#F4F0E6]">{ui.themeIvory}</span>
              </button>
            </div>
          </div>

          {/* Scope */}
          <div className="space-y-2">
            <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4A843]">
              {ui.modalScopeLabel}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isExporting}
                onClick={() => setScope('full')}
                className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors ${
                  scope === 'full'
                    ? 'bg-[#F4F0E6] text-[#08080A] border-[#F4F0E6]'
                    : 'bg-[#181820] text-[#D6D3D1] border-white/10 hover:border-white/25'
                }`}
              >
                {ui.modalScopeFull}
              </button>
              <button
                type="button"
                disabled={isExporting}
                onClick={() => setScope('current')}
                className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors ${
                  scope === 'current'
                    ? 'bg-[#F4F0E6] text-[#08080A] border-[#F4F0E6]'
                    : 'bg-[#181820] text-[#D6D3D1] border-white/10 hover:border-white/25'
                }`}
              >
                {ui.modalScopeChapter} ({String(activePageNumber).padStart(2, '0')})
              </button>
            </div>
          </div>

          {/* Quality */}
          <div className="space-y-2">
            <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4A843]">
              {ui.modalQualityLabel}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isExporting}
                onClick={() => setPixelRatio(1.5)}
                className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors ${
                  pixelRatio === 1.5
                    ? 'border-[#D4A843] text-[#F4F0E6] bg-[#D4A843]/15'
                    : 'border-white/10 text-[#A8A29E] bg-[#14141B] hover:border-white/25'
                }`}
              >
                {ui.modalQualityStandard}
              </button>
              <button
                type="button"
                disabled={isExporting}
                onClick={() => setPixelRatio(2)}
                className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors ${
                  pixelRatio === 2
                    ? 'border-[#D4A843] text-[#F4F0E6] bg-[#D4A843]/15'
                    : 'border-white/10 text-[#A8A29E] bg-[#14141B] hover:border-white/25'
                }`}
              >
                {ui.modalQualityPrint}
              </button>
            </div>
          </div>

          {/* Progress bar / status */}
          {isExporting && exportProgress && (
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs text-[#D6D3D1] tabular-nums">
                <span>{ui.modalGenerating}</span>
                <span>
                  {ui.modalPageProgress} {exportProgress.current} / {exportProgress.total} ({progressPct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#D4A843] transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          {!isExporting && exportStatus === 'success' && (
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3.5 py-2.5">
              <Check className="w-4 h-4 shrink-0" />
              <span>{ui.modalSuccess}</span>
            </div>
          )}

          {!isExporting && exportStatus === 'error' && (
            <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-lg px-3.5 py-2.5">
              {ui.modalError}
            </div>
          )}

          <p className="text-[11px] text-[#A8A29E] leading-relaxed">{ui.modalHint}</p>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              disabled={isExporting}
              onClick={() =>
                onStartExport({
                  lang: selectedLang,
                  theme: selectedTheme,
                  scope,
                  pixelRatio,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#D4A843] text-[#08080A] text-sm font-bold hover:bg-[#E1B857] disabled:opacity-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              {ui.modalDownloadBtn} ({selectedLang.toUpperCase()})
            </button>
            <button
              type="button"
              disabled={isExporting}
              onClick={() =>
                onPrintVector({
                  lang: selectedLang,
                  theme: selectedTheme,
                  scope,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/15 text-[#F4F0E6] text-sm font-semibold hover:border-[#D4A843] hover:text-[#D4A843] disabled:opacity-50 transition-colors"
            >
              <Printer className="w-4 h-4" />
              {ui.modalPrintBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
