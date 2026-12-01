import React, { useState } from 'react';
import {
  Sliders,
  Calendar,
  Building2,
  ArrowRight,
  Sparkles,
  CreditCard,
  QrCode,
  Save,
  CheckCircle2,
  Percent,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations, formatVND, formatPercent } from '../../locales/i18n';
import { TwoPanelShell } from '../layout/TwoPanelShell';
import { LoanCustomizerIllustration } from '../illustrations/Illustrations';

export const A4_LoanDetails: React.FC = () => {
  const {
    language,
    loan,
    setLoanAmount,
    setLoanTenor,
    setLoanPurpose,
    setRepaymentMethod,
    setStep,
    openO2OModal,
    customer,
  } = useJourneyStore();

  const t = translations[language];

  const [customPurpose, setCustomPurpose] = useState('');

  const handleNext = () => {
    setStep(5);
  };

  // Left Panel Content
  const leftPanelContent = (
    <div className="flex flex-col items-center justify-between h-full space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF3EB] text-[#F26F21]">
          <Sliders className="w-3.5 h-3.5" />
          <span>Linh hoạt phương án vay</span>
        </div>
        <h3 className="text-base font-bold text-[#0B2C5F]">
          Tự do tùy biến hạn mức
        </h3>
        <p className="text-xs text-[#5B6475] leading-relaxed max-w-xs mx-auto">
          Chủ động lựa chọn số tiền vay và thời hạn mong muốn. Tiền giải ngân được chuyển trực tiếp vào tài khoản thanh toán BAC A BANK sau khi ký hợp đồng số.
        </p>
      </div>

      <div className="py-2">
        <LoanCustomizerIllustration className="w-44 h-44 drop-shadow-sm" />
      </div>

      <div className="w-full bg-[#F6F7FB] rounded-xl p-3.5 border border-[#E6E8EF] text-[11px] text-[#5B6475] space-y-1.5">
        <div className="flex items-center space-x-2 text-[#0B2C5F] font-semibold">
          <Building2 className="w-3.5 h-3.5 text-[#F26F21]" />
          <span>Liên kết quầy giao dịch (O2O)</span>
        </div>
        <p className="leading-relaxed">
          Nếu cần hỗ trợ trực tiếp, bạn có thể lưu hồ sơ và mang mã QR đến bất kỳ phòng giao dịch nào để hoàn tất thủ tục ngay lập tức mà không phải khai báo lại.
        </p>
      </div>
    </div>
  );

  // Right Panel Content
  const rightPanelContent = (
    <div className="space-y-6">
      {/* Loan Amount Slider & Input */}
      <div>
        <div className="flex justify-between items-baseline mb-2">
          <label className="text-xs font-bold text-[#0B2C5F]">
            {t.s4_loan_amount_label}
          </label>
          <span className="text-xl sm:text-2xl font-black text-[#0B2C5F] font-mono">
            {formatVND(loan.loanAmount)}
          </span>
        </div>

        <input
          type="range"
          min={10000000}
          max={loan.maxLoanLimit}
          step={10000000}
          value={loan.loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#F26F21]"
        />

        <div className="flex justify-between text-[11px] text-slate-400 mt-1.5 font-mono">
          <span>Tối thiểu: 10.000.000 ₫</span>
          <span className="text-[#16A34A] font-semibold">
            Tối đa: {formatVND(loan.maxLoanLimit)} ({loan.ltvRatio}% LTV)
          </span>
        </div>
      </div>

      {/* Purpose Dropdown */}
      <div>
        <label className="block text-xs font-bold text-[#0B2C5F] mb-1.5">
          {t.s4_purpose_label}
        </label>
        <select
          value={loan.purpose}
          onChange={(e) => setLoanPurpose(e.target.value as any)}
          className="w-full p-3 bg-[#F6F7FB] border border-[#E6E8EF] rounded-xl text-xs font-medium text-[#0B2C5F] focus:outline-none focus:border-[#F26F21]"
        >
          <option value="consumer">{t.s4_purpose_consumer}</option>
          <option value="business">{t.s4_purpose_business}</option>
          <option value="education">{t.s4_purpose_education}</option>
          <option value="other">{t.s4_purpose_other}</option>
        </select>

        {loan.purpose === 'other' && (
          <input
            type="text"
            value={customPurpose}
            onChange={(e) => {
              setCustomPurpose(e.target.value);
              setLoanPurpose('other', e.target.value);
            }}
            placeholder={t.s4_purpose_other_placeholder}
            className="w-full mt-2 p-2.5 bg-white border border-[#E6E8EF] rounded-xl text-xs text-[#0B2C5F]"
          />
        )}
      </div>

      {/* Tenor Picker */}
      <div>
        <label className="block text-xs font-bold text-[#0B2C5F] mb-1.5">
          {t.s4_tenor_label}
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[3, 6, 9, 12].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setLoanTenor(m)}
              className={`py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                loan.tenorMonths === m
                  ? 'bg-[#0B2C5F] text-white border-[#0B2C5F] shadow-xs'
                  : 'bg-[#F6F7FB] text-[#5B6475] border-[#E6E8EF] hover:border-[#0B2C5F]'
              }`}
            >
              {m} tháng
            </button>
          ))}
        </div>
        <p className="text-[11px] text-slate-400 mt-1">
          * Thời hạn vay không vượt quá ngày đáo hạn của sổ tiết kiệm ({loan.maturityDate})
        </p>
      </div>

      {/* Repayment Method */}
      <div>
        <label className="block text-xs font-bold text-[#0B2C5F] mb-2">
          {t.s4_repayment_label}
        </label>
        <div className="space-y-2 text-xs">
          <label
            onClick={() => setRepaymentMethod('monthly_interest_maturity_principal')}
            className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all ${
              loan.repaymentMethod === 'monthly_interest_maturity_principal'
                ? 'bg-[#FFF3EB] border-[#F26F21] text-[#0B2C5F] font-bold'
                : 'bg-[#F6F7FB] border-[#E6E8EF] text-[#5B6475]'
            }`}
          >
            <input
              type="radio"
              name="repayment"
              checked={loan.repaymentMethod === 'monthly_interest_maturity_principal'}
              onChange={() => {}}
              className="accent-[#F26F21]"
            />
            <span>{t.s4_repayment_opt1}</span>
          </label>

          <label
            onClick={() => setRepaymentMethod('all_at_maturity')}
            className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all ${
              loan.repaymentMethod === 'all_at_maturity'
                ? 'bg-[#FFF3EB] border-[#F26F21] text-[#0B2C5F] font-bold'
                : 'bg-[#F6F7FB] border-[#E6E8EF] text-[#5B6475]'
            }`}
          >
            <input
              type="radio"
              name="repayment"
              checked={loan.repaymentMethod === 'all_at_maturity'}
              onChange={() => {}}
              className="accent-[#F26F21]"
            />
            <span>{t.s4_repayment_opt2}</span>
          </label>
        </div>
      </div>

      {/* Disbursement Account */}
      <div>
        <label className="block text-xs font-bold text-[#0B2C5F] mb-1.5">
          {t.s4_disbursement_acc_label}
        </label>
        <div className="p-3.5 bg-[#F6F7FB] border border-[#E6E8EF] rounded-xl flex items-center justify-between text-xs">
          <div className="flex items-center space-x-3">
            <CreditCard className="w-5 h-5 text-[#F26F21]" />
            <div>
              <span className="font-mono font-bold text-[#0B2C5F] block">
                {loan.disbursementAccount}
              </span>
              <span className="text-[11px] text-slate-500">
                {t.s4_disbursement_acc_owner}
              </span>
            </div>
          </div>
          <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
            Tài khoản hiện hữu ✓
          </span>
        </div>
      </div>

      {/* Live Summary Card */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-[#E6E8EF] space-y-2.5 text-xs">
        <h4 className="font-bold text-[#0B2C5F] pb-2 border-b border-[#E6E8EF]">
          {t.s4_card_title}
        </h4>

        <div className="flex justify-between">
          <span className="text-[#5B6475]">{t.s4_card_rate}</span>
          <span className="font-bold text-[#16A34A] font-mono">
            {formatPercent(loan.indicativeRate)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#5B6475]">{t.s4_card_monthly_interest}</span>
          <span className="font-bold text-[#0B2C5F] font-mono">
            {formatVND(loan.monthlyInterest)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#5B6475]">{t.s4_card_total_interest}</span>
          <span className="font-bold text-[#0B2C5F] font-mono">
            {formatVND(loan.totalInterest)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#5B6475]">{t.s4_card_maturity}</span>
          <span className="font-semibold text-[#0B2C5F]">{loan.maturityDate}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#5B6475]">{t.s4_card_ltv}</span>
          <span className="font-bold text-[#0B2C5F] font-mono">{loan.ltvRatio}%</span>
        </div>
      </div>

      {/* Action Buttons: Continue at Branch vs Next */}
      <div className="space-y-2 pt-2">
        <button
          type="button"
          onClick={handleNext}
          className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md group"
        >
          <span>{t.s4_btn_continue}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <button
          type="button"
          onClick={() => openO2OModal(true)}
          className="w-full py-3 px-6 rounded-xl bg-white hover:bg-slate-50 text-[#0B2C5F] border border-[#E6E8EF] font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
        >
          <QrCode className="w-4 h-4 text-[#F26F21]" />
          <span>{t.s4_btn_o2o_branch}</span>
        </button>
      </div>
    </div>
  );

  return (
    <TwoPanelShell
      eyebrow={t.s4_eyebrow}
      title={t.s4_h1}
      subtitle={t.s4_sub}
      leftPanelContent={leftPanelContent}
      rightPanelContent={rightPanelContent}
    />
  );
};
