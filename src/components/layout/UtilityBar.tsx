import React from 'react';
import { ShieldCheck, PhoneCall } from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations } from '../../locales/i18n';

export const UtilityBar: React.FC = () => {
  const { language } = useJourneyStore();
  const t = translations[language];

  return (
    <div className="w-full bg-[#0B2C5F] text-white py-1.5 px-4 sm:px-8 text-xs font-medium border-b border-[#163A75]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left: Regulatory Pill & Compliance Headline */}
        <div className="flex items-center space-x-2.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#F26F21] text-white tracking-wide shadow-sm">
            {t.utility_ekyc_pill}
          </span>
          <span className="text-slate-200 hidden sm:inline">
            {t.utility_headline}
          </span>
        </div>

        {/* Right: Hotline & Trust Badge */}
        <div className="flex items-center space-x-4 sm:space-x-6 text-[11px] text-slate-300">
          <div className="flex items-center space-x-1.5 hover:text-white transition-colors">
            <PhoneCall className="w-3.5 h-3.5 text-[#F7A823]" />
            <span>{t.utility_hotline}</span>
          </div>

          <div className="h-3 w-px bg-slate-600 hidden md:block" />

          <div className="hidden md:flex items-center space-x-1.5 text-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>{t.utility_trust_badge}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
