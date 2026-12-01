import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Calendar,
  Star,
  ArrowRight,
  Sparkles,
  CreditCard,
  Building2,
  FileCheck2,
  Share2,
  Check,
  RotateCcw,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations, formatVND, formatPercent } from '../../locales/i18n';
import { TwoPanelShell } from '../layout/TwoPanelShell';
import { DisbursementSuccessIllustration } from '../illustrations/Illustrations';

export const A7_DisbursementConfirmation: React.FC = () => {
  const {
    language,
    disbursementStep,
    isDisbursed,
    startDisbursement,
    npsScore,
    setNpsScore,
    setStep,
    loan,
    customer,
  } = useJourneyStore();

  const t = translations[language];

  const [reminderAdded, setReminderAdded] = useState(false);

  // Trigger automated disbursement sequence on mount
  useEffect(() => {
    if (disbursementStep === 0) {
      startDisbursement();
    }
  }, [disbursementStep, startDisbursement]);

  // Trigger celebratory confetti upon full completion
  useEffect(() => {
    if (isDisbursed) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F26F21', '#0B2C5F', '#F7A823', '#16A34A'],
        });
      } catch (e) {
        // Fallback gracefully
      }
    }
  }, [isDisbursed]);

  const stages = [
    { id: 1, title: t.s7_stage_1 },
    { id: 2, title: t.s7_stage_2 },
    { id: 3, title: t.s7_stage_3 },
    { id: 4, title: t.s7_stage_4 },
  ];

  // Left Panel Content
  const leftPanelContent = (
    <div className="flex flex-col items-center justify-between h-full space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Giải ngân tức thì 24/7</span>
        </div>
        <h3 className="text-base font-bold text-[#0B2C5F]">
          Hạch toán Core Banking tự động
        </h3>
        <p className="text-xs text-[#5B6475] leading-relaxed max-w-xs mx-auto">
          Số tiền giải ngân được ghi có ngay vào tài khoản thanh toán của bạn mà không cần chờ đợi thủ tục phê duyệt thủ công.
        </p>
      </div>

      <div className="py-2">
        <DisbursementSuccessIllustration className="w-44 h-44 drop-shadow-sm" />
      </div>

      <div className="w-full bg-[#F6F7FB] rounded-xl p-3.5 border border-[#E6E8EF] text-[11px] text-[#5B6475] space-y-1.5">
        <div className="flex items-center space-x-2 text-[#16A34A] font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Thông báo biến động số dư</span>
        </div>
        <p className="leading-relaxed">
          BAC A BANK đã gửi tin nhắn SMS Brandname và thông báo qua ứng dụng BAC A BANK Mobile Banking để xác nhận giao dịch ghi có.
        </p>
      </div>
    </div>
  );

  // Right Panel Content
  const rightPanelContent = (
    <div className="space-y-6">
      {/* 4-Stage Sequential Disbursement Progress */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0B2C5F]">
          Quy trình điều phối hệ thống ngân hàng lõi
        </h3>

        <div className="space-y-2">
          {stages.map((stage) => {
            const isDone = disbursementStep >= stage.id;
            const isCurrent = disbursementStep === stage.id - 1;

            return (
              <div
                key={stage.id}
                className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                  isDone
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold'
                    : isCurrent
                    ? 'bg-[#FFF3EB] border-[#F26F21]/40 text-[#0B2C5F] font-bold shadow-xs'
                    : 'bg-slate-50 border-[#E6E8EF] text-slate-400'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  ) : isCurrent ? (
                    <RotateCcw className="w-4 h-4 text-[#F26F21] animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px] text-slate-400 font-mono">
                      {stage.id}
                    </div>
                  )}
                  <span>{stage.title}</span>
                </div>

                {isDone && (
                  <span className="text-[10px] font-bold text-[#16A34A]">
                    Hoàn tất ✓
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Final Celebration Card (Appears after Step 4) */}
      {isDisbursed && (
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#FFF3EB] to-white border-2 border-[#F26F21]/30 space-y-5 animate-fade-in shadow-xs">
          <div className="flex items-start space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-[#16A34A] text-white flex items-center justify-center shrink-0 shadow-md">
              <Check className="w-7 h-7 stroke-[3]" />
            </div>
            <div>
              <h4 className="text-base font-black text-[#0B2C5F]">
                {t.s7_success_title}
              </h4>
              <p className="text-xs text-[#5B6475] mt-1 leading-relaxed">
                {t.s7_success_desc}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-3 p-4 bg-white rounded-xl border border-[#E6E8EF] text-xs">
            <div>
              <span className="text-slate-400 text-[11px] block">
                {t.s7_contract_code_label}
              </span>
              <span className="font-mono font-bold text-[#0B2C5F]">
                {loan.contractNo}
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[11px] block">
                {t.s7_disbursed_amount_label}
              </span>
              <span className="font-mono font-black text-[#16A34A] text-sm">
                {formatVND(loan.loanAmount)}
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[11px] block">
                {t.s7_rate_label}
              </span>
              <span className="font-semibold text-[#0B2C5F]">
                {formatPercent(loan.indicativeRate)}
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[11px] block">
                {t.s7_maturity_label}
              </span>
              <span className="font-semibold text-[#0B2C5F]">
                {loan.maturityDate}
              </span>
            </div>

            <div className="col-span-2 pt-2 border-t border-slate-100 flex justify-between items-center text-[11px]">
              <span className="text-slate-500">Tài khoản thụ hưởng:</span>
              <span className="font-mono font-bold text-[#0B2C5F]">
                {loan.disbursementAccount} (NGUYEN THI LAN)
              </span>
            </div>
          </div>

          {/* Action buttons: Download Contract & Calendar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => alert('Đang tải xuống bộ hợp đồng điện tử đã ký số (PDF)...')}
              className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-[#0B2C5F] border border-[#E6E8EF] font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-2xs"
            >
              <Download className="w-4 h-4 text-[#F26F21]" />
              <span>{t.s7_btn_download_pack}</span>
            </button>

            <button
              type="button"
              onClick={() => setReminderAdded(true)}
              className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-[#0B2C5F] border border-[#E6E8EF] font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-2xs"
            >
              <Calendar className="w-4 h-4 text-[#16A34A]" />
              <span>{reminderAdded ? 'Đã thêm nhắc hẹn ✓' : t.s7_btn_add_reminder}</span>
            </button>
          </div>

          {/* NPS Rating */}
          <div className="pt-3 border-t border-[#E6E8EF] text-center space-y-2">
            <span className="text-xs font-semibold text-[#0B2C5F] block">
              {t.s7_nps_title}
            </span>
            <div className="flex justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNpsScore(star)}
                  className="p-1 text-[#F7A823] hover:scale-125 transition-transform cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      npsScore && npsScore >= star ? 'fill-[#F7A823]' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Return Home */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setStep(0)}
              className="w-full py-3 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
            >
              <span>{t.s7_btn_done}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <TwoPanelShell
      eyebrow={t.s7_eyebrow}
      title={t.s7_h1}
      subtitle={t.s7_sub}
      leftPanelContent={leftPanelContent}
      rightPanelContent={rightPanelContent}
    />
  );
};
