import React from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations } from '../../locales/i18n';

export const StepperRail: React.FC = () => {
  const { currentStep, setStep, language } = useJourneyStore();
  const t = translations[language];

  const steps = [
    { number: 1, title: t.step1_title, sub: t.step1_sub },
    { number: 2, title: t.step2_title, sub: t.step2_sub },
    { number: 3, title: t.step3_title, sub: t.step3_sub },
    { number: 4, title: t.step4_title, sub: t.step4_sub },
    { number: 5, title: t.step5_title, sub: t.step5_sub },
    { number: 6, title: t.step6_title, sub: t.step6_sub },
    { number: 7, title: t.step7_title, sub: t.step7_sub },
  ];

  return (
    <>
      {/* Desktop & Tablet Vertical Stepper (Left Rail) */}
      <div className="hidden lg:block w-80 shrink-0">
        <div className="bg-white rounded-2xl border border-[#E6E8EF] p-6 shadow-xs sticky top-28">
          {/* Header */}
          <div className="mb-6 pb-4 border-b border-[#E6E8EF]">
            <div className="flex items-center space-x-2 mb-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-pulse" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2C5F]">
                {t.step_rail_title}
              </h3>
            </div>
            <p className="text-[11px] text-[#5B6475] leading-relaxed">
              {t.step_rail_subtitle}
            </p>
          </div>

          {/* Stepper List */}
          <div className="relative space-y-3">
            {steps.map((step, idx) => {
              const isCompleted = currentStep > step.number;
              const isActive = currentStep === step.number;
              const isPending = currentStep < step.number;

              return (
                <div key={step.number} className="relative">
                  {/* Vertical connecting line */}
                  {idx < steps.length - 1 && (
                    <div
                      className={`absolute left-5 top-10 w-0.5 h-8 -ml-px transition-colors ${
                        isCompleted ? 'bg-[#16A34A]' : 'bg-[#E6E8EF]'
                      }`}
                    />
                  )}

                  <button
                    onClick={() => setStep(step.number)}
                    className={`w-full flex items-start text-left p-3 rounded-xl transition-all cursor-pointer relative ${
                      isActive
                        ? 'bg-[#FFF3EB] border border-[#F26F21]/40 shadow-xs'
                        : isCompleted
                        ? 'hover:bg-[#F6F7FB] border border-transparent'
                        : 'opacity-70 hover:opacity-100 hover:bg-[#F6F7FB] border border-transparent'
                    }`}
                  >
                    {/* Circle Indicator */}
                    <div className="mr-3.5 shrink-0 z-10">
                      {isCompleted ? (
                        <div className="w-8 h-8 rounded-full bg-[#16A34A] text-white flex items-center justify-center shadow-xs">
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        </div>
                      ) : isActive ? (
                        <div className="w-8 h-8 rounded-full bg-[#0B2C5F] text-white font-bold text-xs flex items-center justify-center shadow-xs ring-4 ring-[#F26F21]/20">
                          {step.number}
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#F6F7FB] border border-[#E6E8EF] text-[#94A3B8] font-semibold text-xs flex items-center justify-center">
                          {step.number}
                        </div>
                      )}
                    </div>

                    {/* Step Title & Subtext */}
                    <div className="flex-1 min-w-0 pr-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-xs font-bold leading-snug truncate ${
                            isActive
                              ? 'text-[#0B2C5F]'
                              : isCompleted
                              ? 'text-[#0B2C5F]'
                              : 'text-[#5B6475]'
                          }`}
                        >
                          {step.title}
                        </span>

                        {isActive && (
                          <span className="shrink-0 text-[10px] font-semibold bg-[#F26F21] text-white px-1.5 py-0.5 rounded-md">
                            {t.step_active_badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#5B6475] mt-0.5 line-clamp-1">
                        {step.sub}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Condensed Stepper Bar (<1024px) */}
      <div className="lg:hidden w-full bg-white border-b border-[#E6E8EF] px-4 py-3 sticky top-20 z-30 shadow-xs">
        <div className="flex items-center justify-between text-xs mb-2">
          <div className="flex items-center space-x-2">
            <span className="w-6 h-6 rounded-full bg-[#0B2C5F] text-white font-bold text-xs flex items-center justify-center">
              {currentStep}
            </span>
            <span className="font-bold text-[#0B2C5F]">
              {steps[currentStep - 1]?.title || t.step_rail_title}
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#5B6475]">
            {currentStep} / {steps.length}
          </span>
        </div>

        {/* Progress bar line */}
        <div className="w-full bg-[#E6E8EF] h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-[#F26F21] h-full transition-all duration-300 rounded-full"
            style={{ width: `${(currentStep / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </>
  );
};
