import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  ArrowRight,
  Sparkles,
  RotateCcw,
  ShieldAlert,
  PhoneCall,
  FileText,
  Building2,
  ExternalLink,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations, formatVND } from '../../locales/i18n';
import { TwoPanelShell } from '../layout/TwoPanelShell';
import { AutomatedEngineIllustration } from '../illustrations/Illustrations';

export const A5_AutomatedAssessment: React.FC = () => {
  const {
    language,
    assessmentStatus,
    assessmentItems,
    assessmentOutcome,
    startAssessment,
    setStep,
    openTracker,
    loan,
    scenario,
  } = useJourneyStore();

  const t = translations[language];

  const [callbackRequested, setCallbackRequested] = useState(false);

  // Auto-start assessment when entering step
  useEffect(() => {
    if (assessmentStatus === 'idle') {
      startAssessment();
    }
  }, [assessmentStatus, startAssessment]);

  // Left Panel Content
  const leftPanelContent = (
    <div className="flex flex-col items-center justify-between h-full space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF3EB] text-[#F26F21]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Hệ thống phê duyệt tự động STP</span>
        </div>
        <h3 className="text-base font-bold text-[#0B2C5F]">
          Thẩm định đa tầng tức thì
        </h3>
        <p className="text-xs text-[#5B6475] leading-relaxed max-w-xs mx-auto">
          Quy trình ứng dụng công nghệ kết nối API trực tiếp với CIC, C06 và Core Banking giúp ra quyết định cấp tín dụng trong vòng 60 giây.
        </p>
      </div>

      <div className="py-2">
        <AutomatedEngineIllustration className="w-44 h-44 drop-shadow-sm" />
      </div>

      <div className="w-full bg-[#F6F7FB] rounded-xl p-3.5 border border-[#E6E8EF] text-[11px] text-[#5B6475] space-y-1.5">
        <div className="flex items-center space-x-2 text-[#16A34A] font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Minh bạch tuyệt đối</span>
        </div>
        <p className="leading-relaxed">
          Mọi tiêu chí thẩm định đều được ghi nhận bằng mã định danh hệ thống và lưu trữ phục vụ đối soát, đảm bảo tuân thủ nghiêm ngặt chuẩn mực rủi ro tín dụng.
        </p>
      </div>
    </div>
  );

  // Right Panel Content
  const rightPanelContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#0B2C5F]">
            Kiểm tra điều kiện cấp tín dụng tự động
          </h2>
          <p className="text-xs text-[#5B6475] mt-1">
            Đang thực hiện 7 bước thẩm định bảo đảm và rủi ro
          </p>
        </div>

        {assessmentStatus === 'running' && (
          <div className="flex items-center space-x-2 text-xs font-bold text-[#F26F21]">
            <RotateCcw className="w-4 h-4 animate-spin" />
            <span className="hidden sm:inline">Đang kiểm tra...</span>
          </div>
        )}
      </div>

      {/* 7 Checklist Items */}
      <div className="space-y-2.5">
        {assessmentItems.map((item, idx) => (
          <div
            key={item.id}
            className={`p-3.5 rounded-xl border transition-all text-xs flex items-center justify-between gap-3 ${
              item.status === 'passed'
                ? 'bg-emerald-50/50 border-emerald-200'
                : item.status === 'failed'
                ? 'bg-red-50 border-red-200'
                : item.status === 'running'
                ? 'bg-amber-50 border-amber-200 shadow-xs'
                : 'bg-slate-50/50 border-[#E6E8EF] opacity-60'
            }`}
          >
            <div className="flex items-center space-x-3 min-w-0">
              {/* Status Icon */}
              <div className="shrink-0">
                {item.status === 'passed' && (
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                )}
                {item.status === 'failed' && (
                  <XCircle className="w-4 h-4 text-[#DC2626]" />
                )}
                {item.status === 'running' && (
                  <RotateCcw className="w-4 h-4 text-[#F59E0B] animate-spin" />
                )}
                {item.status === 'pending' && (
                  <div className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px] text-slate-400 font-mono">
                    {idx + 1}
                  </div>
                )}
              </div>

              {/* Title & Source */}
              <div className="min-w-0">
                <span className="font-bold text-[#0B2C5F] block truncate">
                  {item.titleVi}
                </span>
                <span className="text-[10px] text-slate-400 font-mono block">
                  Nguồn: {item.sourceVi}
                </span>
              </div>
            </div>

            {/* Result Detail Badge */}
            <div className="shrink-0 text-right">
              {item.status === 'passed' && (
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                  {item.resultDetailVi}
                </span>
              )}
              {item.status === 'failed' && (
                <span className="inline-block text-[10px] font-bold text-red-800 bg-red-100 px-2 py-0.5 rounded-md">
                  {item.resultDetailVi}
                </span>
              )}
              {item.status === 'running' && (
                <span className="text-[10px] font-medium text-amber-700">
                  Đang đối soát...
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Outcome Cards (Visible when completed) */}
      {assessmentStatus === 'completed' && (
        <div className="animate-fade-in pt-2">
          {/* Outcome 1: Approved */}
          {assessmentOutcome === 'approved' && (
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-emerald-950 uppercase">
                    {t.s5_outcome_approved_title}
                  </h3>
                  <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                    {t.s5_outcome_approved_desc}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-white/80 rounded-xl border border-emerald-200 flex justify-between text-xs font-mono">
                <span className="text-slate-600">Hạn mức được phê duyệt:</span>
                <span className="font-black text-emerald-900">
                  {formatVND(loan.loanAmount)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setStep(6)}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md group"
              >
                <span>{t.s5_btn_to_sign}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {/* Outcome 2: Referred */}
          {assessmentOutcome === 'referred' && (
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#F59E0B] text-white flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-amber-950 uppercase">
                    {t.s5_outcome_referred_title}
                  </h3>
                  <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                    {t.s5_outcome_referred_desc}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-white/80 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-1">
                <div className="flex items-center space-x-2 font-bold">
                  <Building2 className="w-4 h-4 text-[#F26F21]" />
                  <span>Đơn vị xử lý: Chi nhánh Hà Nội & Hội sở chính</span>
                </div>
                <p className="text-[11px] text-amber-700">
                  {t.s5_outcome_referred_sla}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => openTracker(true)}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
                >
                  <FileText className="w-4 h-4 text-[#F7A823]" />
                  <span>{t.s5_btn_to_tracker}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep(6)}
                  className="py-3 px-5 rounded-xl bg-white text-[#0B2C5F] border border-[#E6E8EF] font-bold text-xs hover:bg-slate-50 cursor-pointer flex items-center justify-center space-x-1"
                >
                  <span>Xem trước hợp đồng</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Outcome 3: Declined */}
          {assessmentOutcome === 'declined' && (
            <div className="p-5 rounded-2xl bg-red-50 border border-red-300 space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#DC2626] text-white flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-red-950 uppercase">
                    {t.s5_outcome_declined_title}
                  </h3>
                  <p className="text-xs text-red-800 mt-1 leading-relaxed">
                    {t.s5_outcome_declined_desc}
                  </p>
                </div>
              </div>

              {!callbackRequested ? (
                <button
                  type="button"
                  onClick={() => setCallbackRequested(true)}
                  className="w-full py-3 px-5 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
                >
                  <PhoneCall className="w-4 h-4 text-[#F7A823]" />
                  <span>{t.s5_btn_request_callback}</span>
                </button>
              ) : (
                <div className="p-3 bg-white rounded-xl border border-red-200 text-xs font-semibold text-emerald-700 flex items-center justify-center space-x-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Đã ghi nhận yêu cầu! Chuyên viên quan hệ khách hàng sẽ liên hệ với Chị Lan trong vòng 30 phút.</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <TwoPanelShell
      eyebrow={t.s5_eyebrow}
      title={t.s5_h1}
      subtitle={t.s5_sub}
      leftPanelContent={leftPanelContent}
      rightPanelContent={rightPanelContent}
    />
  );
};
