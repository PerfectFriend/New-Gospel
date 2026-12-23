import { ExternalLink, Heart, MessageCircle, Send } from 'lucide-react';
import { EDITION_LINKS } from '../data/edition';
import type { UiLocale } from '../data/locales';

interface SupportSectionProps {
  ui: UiLocale;
}

export function SupportSection({ ui }: SupportSectionProps) {
  return (
    <section id="support" className="border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center space-y-6">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#D4A843] uppercase tracking-[0.18em]">
            {ui.supportEyebrow}
          </p>
          <h2 className="font-display text-[32px] sm:text-4xl font-bold tracking-tight leading-tight">
            {ui.supportHeading}
          </h2>
          <p className="font-book text-[15px] sm:text-[17px] leading-[1.72] text-[#C4BEB2] max-w-2xl mx-auto pt-1">
            {ui.supportBody}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl mx-auto pt-2">
          <a
            href={EDITION_LINKS.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[54px] px-5 py-3.5 rounded-lg border border-[#D4A843]/60 bg-[#14141C] text-[#F4F0E6] hover:border-[#D4A843] transition-colors flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Send className="w-5 h-5 text-[#D4A843] shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-[0.12em] font-bold text-[#D4A843] block">
                  {ui.supportChannelLabel}
                </span>
                <span className="text-sm font-semibold block truncate">
                  {EDITION_LINKS.channelDisplay}
                </span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-[#D4A843] shrink-0" />
          </a>

          <a
            href={EDITION_LINKS.contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[54px] px-5 py-3.5 rounded-lg bg-[#D4A843] text-[#08080A] hover:bg-[#E2B95A] transition-colors flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <MessageCircle className="w-5 h-5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-[0.12em] font-bold opacity-80 block">
                  {ui.supportContactLabel}
                </span>
                <span className="text-sm font-bold block truncate">
                  {EDITION_LINKS.contactDisplay}
                </span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-book italic text-[#A8A29E] pt-1">
          <Heart className="w-3.5 h-3.5 text-[#D4A843] shrink-0" />
          <span>{ui.supportFootnote}</span>
        </div>
      </div>
    </section>
  );
}
