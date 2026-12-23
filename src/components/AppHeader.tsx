import { FileDown } from 'lucide-react';
import type { UiLocale } from '../data/locales';

interface AppHeaderProps {
  ui: UiLocale;
  onOpenExport: () => void;
}

export function AppHeader({ ui, onOpenExport }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#08080A]/94 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-8">
        <a
          href="#top"
          className="font-display text-[19px] sm:text-2xl font-bold tracking-tight text-[#F4F0E6] whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] rounded-sm"
        >
          {ui.brandTitle}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#A8A29E]"
        >
          <a href="#reader" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
            {ui.navRead}
          </a>
          <a href="#chapters" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
            {ui.navChapters}
          </a>
          <a href="#characters" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
            {ui.navCharacters}
          </a>
          <a href="#edition" className="hover:text-[#F4F0E6] transition-colors whitespace-nowrap shrink-0">
            {ui.navEdition}
          </a>
          <a href="#support" className="hover:text-[#D4A843] transition-colors whitespace-nowrap shrink-0">
            {ui.navSupport}
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenExport}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-[#D4A843] text-[#08080A] hover:bg-[#E2B95A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A]"
        >
          <FileDown className="w-4 h-4" />
          <span className="sm:hidden">PDF</span>
          <span className="hidden sm:inline">{ui.exportPdf}</span>
        </button>
      </div>
    </header>
  );
}
