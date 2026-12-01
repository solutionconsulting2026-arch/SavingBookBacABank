import React from 'react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations } from '../../locales/i18n';

export const Footer: React.FC = () => {
  const { language } = useJourneyStore();
  const t = translations[language];

  return (
    <footer className="w-full bg-white border-t border-[#E6E8EF] mt-16 py-8 px-4 sm:px-8 text-xs text-[#5B6475]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Legal & Head Office */}
        <div className="space-y-1 text-center md:text-left">
          <p className="font-semibold text-[#0B2C5F]">{t.footer_corp}</p>
          <p className="text-[11px] text-slate-400">{t.footer_address}</p>
        </div>

        {/* Center: Policy Links */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 font-medium text-slate-500">
          <button className="hover:text-[#F26F21] transition-colors cursor-pointer">
            {t.footer_terms}
          </button>
          <span>•</span>
          <button className="hover:text-[#F26F21] transition-colors cursor-pointer">
            {t.footer_privacy}
          </button>
          <span>•</span>
          <button className="hover:text-[#F26F21] transition-colors cursor-pointer">
            {t.footer_tariff}
          </button>
          <span>•</span>
          <button className="hover:text-[#F26F21] transition-colors cursor-pointer">
            {t.footer_network}
          </button>
        </div>

        {/* Right: Powered by BUSINESSNEXT */}
        <div className="flex items-center space-x-2 text-[11px] text-slate-400">
          <span className="font-medium">{t.footer_powered_by}</span>
        </div>
      </div>
    </footer>
  );
};
