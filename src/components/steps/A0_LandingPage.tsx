import React, { useState } from 'react';
import {
  Smartphone,
  ScanFace,
  CreditCard,
  Building2,
  ArrowRight,
  Calendar,
  Sparkles,
  Calculator,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations, formatVND, formatRate } from '../../locales/i18n';
import { CalculatorHeroIllustration } from '../illustrations/Illustrations';

export const A0_LandingPage: React.FC = () => {
  const { language, setStep, openO2OModal } = useJourneyStore();
  const t = translations[language];

  // Quick Calculator Local State
  const [savingsValue, setSavingsValue] = useState<number>(800000000);
  const [loanRatio, setLoanRatio] = useState<number>(75); // 75%
  const [tenor, setTenor] = useState<number>(12);

  const maxAllowedLoan = Math.floor(savingsValue * 0.95);
  const calculatedLoan = Math.round((savingsValue * loanRatio) / 100);
  const indicativeRate = 7.8; // 5.8% + 2.0%
  const monthlyInterest = Math.round((calculatedLoan * (indicativeRate / 100)) / 12);
  const totalInterest = Math.round(monthlyInterest * tenor);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-12">
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF3EB] text-[#F26F21] border border-[#F26F21]/30 uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#F26F21]" />
          <span>{t.landing_pill}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-[#0B2C5F] tracking-tight leading-tight">
          {t.landing_h1}
        </h1>

        <p className="text-base sm:text-lg text-[#5B6475] leading-relaxed">
          {t.landing_sub}
        </p>
      </div>

      {/* Quick Calculator Card */}
      <div className="bg-white rounded-3xl border border-[#E6E8EF] shadow-sm overflow-hidden p-6 sm:p-10">
        <div className="flex items-center space-x-3 pb-6 border-b border-[#E6E8EF] mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#FFF3EB] flex items-center justify-center text-[#F26F21]">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B2C5F]">{t.calc_title}</h2>
            <p className="text-xs text-[#5B6475] mt-0.5">{t.calc_rate_formula}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Savings Preset */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#0B2C5F] mb-2">
                <span>{t.calc_savings_val}</span>
                <span className="font-mono text-sm text-[#F26F21] font-bold">
                  {formatVND(savingsValue)}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 mb-3">
                {[300000000, 500000000, 800000000, 1500000000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSavingsValue(val)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      savingsValue === val
                        ? 'bg-[#0B2C5F] text-white border-[#0B2C5F]'
                        : 'bg-[#F6F7FB] text-[#5B6475] border-[#E6E8EF] hover:border-[#F26F21]'
                    }`}
                  >
                    {val >= 1000000000
                      ? `${(val / 1000000000).toFixed(1)} ${t.calc_unit_billion}`
                      : `${val / 1000000} ${t.calc_unit_million}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Loan Amount Slider */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-xs font-semibold text-[#0B2C5F]">
                  {t.calc_loan_amount} ({loanRatio}% LTV)
                </span>
                <span className="text-lg sm:text-2xl font-black text-[#0B2C5F] font-mono">
                  {formatVND(calculatedLoan)}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="95"
                step="5"
                value={loanRatio}
                onChange={(e) => setLoanRatio(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#F26F21]"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1.5 font-medium">
                <span>10%</span>
                <span className="text-[#16A34A] font-semibold">{t.calc_max_allowed} (95%)</span>
              </div>
            </div>

            {/* Tenor Selector */}
            <div>
              <label className="block text-xs font-semibold text-[#0B2C5F] mb-2">
                {t.calc_tenor}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[3, 6, 12, 24].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTenor(m)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      tenor === m
                        ? 'bg-[#F26F21] text-white border-[#F26F21]'
                        : 'bg-[#F6F7FB] text-[#5B6475] border-[#E6E8EF] hover:border-[#0B2C5F]'
                    }`}
                  >
                    {m} {t.calc_months}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Results Card */}
          <div className="lg:col-span-5 bg-[#F6F7FB] rounded-2xl border border-[#E6E8EF] p-6 space-y-5">
            <div className="text-center pb-4 border-b border-[#E6E8EF]">
              <span className="text-xs font-medium text-[#5B6475]">{t.calc_indicative_rate}</span>
              <div className="text-3xl font-black text-[#16A34A] mt-1 font-mono">
                {formatRate(indicativeRate, language)}
              </div>
              <span className="text-[11px] text-slate-400 font-medium">
                {t.calc_rate_tagline}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-[#E6E8EF]/60">
                <span className="text-[#5B6475]">{t.calc_monthly_interest}</span>
                <span className="font-bold text-[#0B2C5F] font-mono text-sm">
                  {formatVND(monthlyInterest)}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#E6E8EF]/60">
                <span className="text-[#5B6475]">{t.calc_total_interest}</span>
                <span className="font-bold text-[#0B2C5F] font-mono text-sm">
                  {formatVND(totalInterest)}
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-[#5B6475]">{t.calc_est_disbursement}</span>
                <span className="font-bold text-[#16A34A] flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> {t.calc_est_disbursement_val}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 space-y-2.5">
              <button
                onClick={() => setStep(1)}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer group"
              >
                <span>{t.calc_btn_start}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => openO2OModal(true)}
                className="w-full py-3 px-6 rounded-xl bg-white hover:bg-slate-50 text-[#0B2C5F] border border-[#E6E8EF] font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-[#F26F21]" />
                <span>{t.calc_btn_branch}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* "What you will need to get started" Card (Matches Reference 1) */}
      <div className="bg-white rounded-3xl border border-[#E6E8EF] p-6 sm:p-10 shadow-xs">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#FFF3EB] flex items-center justify-center text-[#F26F21]">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#0B2C5F]">{t.req_grid_title}</h3>
            <p className="text-xs text-[#5B6475] mt-0.5">{t.req_grid_sub}</p>
          </div>
        </div>

        {/* 2-Column Grid of 4 Numbered Requirement Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Tile 1 */}
          <div className="p-5 rounded-2xl bg-[#F6F7FB] border border-[#E6E8EF] flex items-start space-x-4 hover:border-[#F26F21]/40 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-[#0B2C5F] text-white font-bold text-sm flex items-center justify-center shrink-0">
              1
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#0B2C5F]">{t.req_1_title}</h4>
              <p className="text-xs text-[#5B6475] leading-relaxed">{t.req_1_desc}</p>
            </div>
          </div>

          {/* Tile 2 */}
          <div className="p-5 rounded-2xl bg-[#F6F7FB] border border-[#E6E8EF] flex items-start space-x-4 hover:border-[#F26F21]/40 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-[#0B2C5F] text-white font-bold text-sm flex items-center justify-center shrink-0">
              2
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#0B2C5F]">{t.req_2_title}</h4>
              <p className="text-xs text-[#5B6475] leading-relaxed">{t.req_2_desc}</p>
            </div>
          </div>

          {/* Tile 3 */}
          <div className="p-5 rounded-2xl bg-[#F6F7FB] border border-[#E6E8EF] flex items-start space-x-4 hover:border-[#F26F21]/40 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-[#0B2C5F] text-white font-bold text-sm flex items-center justify-center shrink-0">
              3
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#0B2C5F]">{t.req_3_title}</h4>
              <p className="text-xs text-[#5B6475] leading-relaxed">{t.req_3_desc}</p>
            </div>
          </div>

          {/* Tile 4 */}
          <div className="p-5 rounded-2xl bg-[#F6F7FB] border border-[#E6E8EF] flex items-start space-x-4 hover:border-[#F26F21]/40 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-[#0B2C5F] text-white font-bold text-sm flex items-center justify-center shrink-0">
              4
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#0B2C5F]">{t.req_4_title}</h4>
              <p className="text-xs text-[#5B6475] leading-relaxed">{t.req_4_desc}</p>
            </div>
          </div>
        </div>

        {/* Trust banner */}
        <div className="mt-8 pt-6 border-t border-[#E6E8EF] flex flex-wrap items-center justify-between gap-4 text-xs text-[#5B6475]">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
            <span>{t.landing_tls_trust}</span>
          </div>
          <button
            onClick={() => setStep(1)}
            className="text-xs font-bold text-[#F26F21] hover:text-[#D95F17] flex items-center space-x-1 cursor-pointer"
          >
            <span>{t.landing_quick_apply}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
