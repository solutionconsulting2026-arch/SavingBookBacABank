import React, { useState, useRef, useEffect } from 'react';
import {
  FileText,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  Award,
  Stamp,
  Eye,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations, formatVND, formatRate } from '../../locales/i18n';
import { TwoPanelShell } from '../layout/TwoPanelShell';
import { DigitalSignatureIllustration } from '../illustrations/Illustrations';

export const A6_EContractSigning: React.FC = () => {
  const {
    language,
    documents,
    activeDocIndex,
    setActiveDocIndex,
    markDocViewed,
    hasScrolledAllDocs,
    isSigningModalOpen,
    openSigningModal,
    executeSignature,
    isSigned,
    setStep,
    loan,
    customer,
  } = useJourneyStore();

  const t = translations[language];

  const [otpInput, setOtpInput] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);

  const docContainerRef = useRef<HTMLDivElement>(null);

  // Monitor scrolling to bottom of document
  const handleScroll = () => {
    if (docContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = docContainerRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 30) {
        markDocViewed(activeDocIndex);
      }
    }
  };

  const currentDoc = documents[activeDocIndex];

  const handleSignConfirm = () => {
    if (executeSignature(otpInput || '123456')) {
      setOtpError(null);
    } else {
      setOtpError(t.s6_signing_otp_error);
    }
  };

  const handleNext = () => {
    if (isSigned) {
      setStep(7);
    }
  };

  const getPurposeLabel = () => {
    if (loan.purpose === 'consumer') return t.s4_purpose_consumer;
    if (loan.purpose === 'business') return t.s4_purpose_business;
    if (loan.purpose === 'education') return t.s4_purpose_education;
    return loan.purposeDetail || t.s4_purpose_other;
  };

  // Left Panel Content
  const leftPanelContent = (
    <div className="flex flex-col items-center justify-between h-full space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF3EB] text-[#F26F21]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{t.s6_left_badge}</span>
        </div>
        <h3 className="text-base font-bold text-[#0B2C5F]">
          {t.s6_left_title}
        </h3>
        <p className="text-xs text-[#5B6475] leading-relaxed max-w-xs mx-auto">
          {t.s6_left_desc}
        </p>
      </div>

      <div className="py-2">
        <DigitalSignatureIllustration className="w-44 h-44 drop-shadow-sm" />
      </div>

      <div className="w-full bg-[#F6F7FB] rounded-xl p-3.5 border border-[#E6E8EF] text-[11px] text-[#5B6475] space-y-1.5">
        <div className="flex items-center space-x-2 text-[#0B2C5F] font-semibold">
          <Lock className="w-3.5 h-3.5 text-[#16A34A]" />
          <span>{t.s6_left_box_title}</span>
        </div>
        <p className="leading-relaxed">
          {t.s6_left_box_desc}
        </p>
      </div>
    </div>
  );

  // Right Panel Content
  const rightPanelContent = (
    <div className="space-y-6">
      {/* Document Tab Bar */}
      <div className="flex p-1 bg-[#F6F7FB] rounded-2xl border border-[#E6E8EF] overflow-x-auto gap-1">
        {documents.map((doc, idx) => (
          <button
            key={doc.id}
            type="button"
            onClick={() => setActiveDocIndex(idx)}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1.5 ${
              activeDocIndex === idx
                ? 'bg-[#0B2C5F] text-white shadow-xs'
                : 'text-[#5B6475] hover:text-[#0B2C5F]'
            }`}
          >
            <span>
              {doc.id === 'credit_agreement'
                ? t.s6_tab_credit
                : doc.id === 'pledge_agreement'
                ? t.s6_tab_pledge
                : doc.id === 'debt_acknowledgement'
                ? t.s6_tab_kunn
                : t.s6_tab_handover}
            </span>
            {doc.hasViewed ? (
              <Check className="w-3 h-3 text-emerald-400" />
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            )}
          </button>
        ))}
      </div>

      {/* PDF-like Viewer Container */}
      <div
        ref={docContainerRef}
        onScroll={handleScroll}
        className="h-80 overflow-y-auto p-5 bg-white rounded-2xl border-2 border-slate-200 shadow-inner font-serif text-slate-800 text-xs leading-relaxed space-y-4"
      >
        {/* Document Header */}
        <div className="text-center pb-3 border-b border-slate-200">
          <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-500">
            {language === 'vi' ? 'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM' : 'SOCIALIST REPUBLIC OF VIETNAM'}
          </p>
          <p className="text-[9px] font-sans text-slate-500 mb-2">
            {language === 'vi' ? 'Độc lập – Tự do – Hạnh phúc' : 'Independence – Freedom – Happiness'}
          </p>
          <h3 className="font-sans font-extrabold text-sm text-[#0B2C5F] uppercase">
            {language === 'vi' ? currentDoc.titleVi : currentDoc.titleEn}
          </h3>
          <p className="font-mono text-[10px] text-slate-500 mt-0.5">
            {language === 'vi' ? 'Mã số văn bản:' : 'Document Code:'} {currentDoc.docCode} / {loan.contractNo}
          </p>
        </div>

        {/* Content Clauses */}
        {language === 'vi' ? (
          <div className="space-y-3 font-sans text-slate-700 text-[11.5px]">
            <div>
              <strong className="text-[#0B2C5F]">BÊN CHO VAY (BÊN A):</strong> NGÂN HÀNG THƯƠNG MẠI CỔ PHẦN BẮC Á (BAC A BANK)
              <br />
              Đại diện theo ủy quyền: Giám đốc Chi nhánh Hà Nội.
            </div>

            <div>
              <strong className="text-[#0B2C5F]">BÊN VAY (BÊN B):</strong> BÀ {customer.fullName}
              <br />
              Số CCCD: {customer.cccd} · Ngày cấp: {customer.issueDate}
              <br />
              Địa chỉ thường trú: {customer.address}
              <br />
              Số CIF: {customer.cif} · Số điện thoại: {customer.mobile}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <strong className="text-[#0B2C5F]">ĐIỀU 1. ĐỐI TƯỢNG VÀ THÔNG SỐ KHOẢN VAY</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Số tiền vay: <strong className="text-[#0B2C5F] font-mono">{formatVND(loan.loanAmount)}</strong></li>
                <li>Thời hạn vay: <strong className="text-[#0B2C5F]">{loan.tenorMonths} tháng</strong>, đáo hạn ngày {loan.maturityDate}</li>
                <li>Lãi suất cho vay: <strong className="text-[#16A34A]">{formatRate(loan.indicativeRate, language)}</strong> (Bằng lãi suất huy động + biên độ 2,0%/năm)</li>
                <li>Mục đích vay vốn: {getPurposeLabel()}</li>
                <li>Tài khoản nhận giải ngân: <strong className="font-mono">{loan.disbursementAccount}</strong> tại BAC A BANK</li>
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <strong className="text-[#0B2C5F]">ĐIỀU 2. BIỆN PHÁP BẢO ĐẢM TIỀN VAY</strong>
              <p className="mt-1">
                Bên B tự nguyện cầm cố toàn bộ quyền sở hữu và lợi ích phát sinh từ Sổ tiết kiệm số: <strong className="font-mono">{loan.selectedBookNos.join(', ')}</strong> mở tại BAC A BANK với tổng trị giá gốc là <strong className="font-mono">{formatVND(loan.totalPledgedValue)}</strong> để bảo đảm thực hiện nghĩa vụ trả nợ.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <strong className="text-[#0B2C5F]">ĐIỀU 3. QUYỀN VÀ NGHĨA VỤ CỦA CÁC BÊN</strong>
              <p className="mt-1">
                Bên A có quyền phong tỏa số dư sổ tiết kiệm trên hệ thống Core Banking và tự động trích nợ khi đến hạn nếu Bên B không thực hiện nghĩa vụ hoàn trả. Bên B cam kết sử dụng vốn vay đúng mục đích hợp pháp.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 font-sans text-slate-700 text-[11.5px]">
            <div>
              <strong className="text-[#0B2C5F]">THE LENDER (PARTY A):</strong> BAC A COMMERCIAL JOINT STOCK BANK (BAC A BANK)
              <br />
              Authorized Representative: Director of Hanoi Branch.
            </div>

            <div>
              <strong className="text-[#0B2C5F]">THE BORROWER (PARTY B):</strong> MS. NGUYEN THI LAN
              <br />
              CCCD No.: {customer.cccd} · Issue Date: {customer.issueDate}
              <br />
              Permanent Address: {t.s2_data_address_val}
              <br />
              CIF No.: {customer.cif} · Mobile Phone: {customer.mobile}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <strong className="text-[#0B2C5F]">ARTICLE 1. LOAN FACILITY & KEY PARAMETERS</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Loan Principal: <strong className="text-[#0B2C5F] font-mono">{formatVND(loan.loanAmount)}</strong></li>
                <li>Loan Tenor: <strong className="text-[#0B2C5F]">{loan.tenorMonths} months</strong>, maturing on {loan.maturityDate}</li>
                <li>Interest Rate: <strong className="text-[#16A34A]">{formatRate(loan.indicativeRate, language)}</strong> (Deposit rate + 2.0%/yr margin)</li>
                <li>Loan Purpose: {getPurposeLabel()}</li>
                <li>Disbursement Account: <strong className="font-mono">{loan.disbursementAccount}</strong> at BAC A BANK</li>
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <strong className="text-[#0B2C5F]">ARTICLE 2. COLLATERAL SECURITY</strong>
              <p className="mt-1">
                Party B voluntarily pledges all ownership rights and accrued benefits from Savings Book No.: <strong className="font-mono">{loan.selectedBookNos.join(', ')}</strong> held at BAC A BANK with a total principal value of <strong className="font-mono">{formatVND(loan.totalPledgedValue)}</strong> to secure repayment obligations.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <strong className="text-[#0B2C5F]">ARTICLE 3. RIGHTS AND OBLIGATIONS OF THE PARTIES</strong>
              <p className="mt-1">
                Party A is authorized to place a collateral blockade on the savings balance in Core Banking and automatically debit the proceeds upon maturity should Party B fail to fulfill repayment obligations. Party B commits to using the loan for lawful purposes.
              </p>
            </div>
          </div>
        )}

        {/* Digital Signature Seal (If signed) */}
        {isSigned && (
          <div className="mt-6 pt-4 border-t-2 border-dashed border-[#F26F21] bg-[#FFF3EB] p-4 rounded-xl flex items-center justify-between">
            <div className="space-y-1 text-left font-sans">
              <span className="text-[10px] font-bold text-[#F26F21] uppercase flex items-center">
                <Stamp className="w-3.5 h-3.5 mr-1" />
                {t.s6_signed_stamp_title}
              </span>
              <p className="text-xs font-black text-[#0B2C5F]">
                {t.s6_stamp_signed_by} {currentDoc.signatureCert?.signer}
              </p>
              <p className="text-[10px] text-slate-500 font-mono">
                {t.s6_stamp_cert_id} {currentDoc.signatureCert?.certId}
              </p>
              <p className="text-[9px] text-slate-400 font-mono truncate max-w-xs">
                {currentDoc.signatureCert?.hash}
              </p>
            </div>
            <div className="w-14 h-14 rounded-full border-2 border-[#16A34A] text-[#16A34A] flex flex-col items-center justify-center font-sans font-bold text-[8px] text-center rotate-[-12deg] bg-white shadow-xs">
              <span>{t.s6_stamp_badge}</span>
              <Check className="w-4 h-4 stroke-[3]" />
              <span>BAC A BANK</span>
            </div>
          </div>
        )}
      </div>

      {/* Scroll to bottom acknowledgement */}
      {!isSigned && (
        <div className="space-y-3">
          <label className="flex items-start space-x-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              className="w-4 h-4 text-[#F26F21] rounded accent-[#F26F21] mt-0.5"
            />
            <span className="text-xs text-[#0B2C5F] font-semibold leading-relaxed">
              {t.s6_checkbox_agree}
            </span>
          </label>

          <button
            type="button"
            disabled={!agreedTerms}
            onClick={() => openSigningModal(true)}
            className="w-full py-3.5 px-6 rounded-xl bg-[#F26F21] hover:bg-[#D95F17] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md group"
          >
            <Stamp className="w-4 h-4" />
            <span>{t.s6_btn_sign}</span>
          </button>
        </div>
      )}

      {/* After signing: Continue to Disbursement */}
      {isSigned && (
        <div className="pt-2 animate-fade-in">
          <button
            type="button"
            onClick={handleNext}
            className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md group"
          >
            <span>{t.s6_btn_continue_disburse}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {/* OTP Signing Modal */}
      {isSigningModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl animate-scale-up">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF3EB] text-[#F26F21] flex items-center justify-center mx-auto">
                <Stamp className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#0B2C5F]">
                {t.s6_signing_modal_title}
              </h3>
              <p className="text-xs text-[#5B6475]">
                {t.s6_signing_otp_prompt}
              </p>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="123456"
                className="w-full py-3 px-4 bg-[#F6F7FB] border border-[#E6E8EF] rounded-xl text-center text-lg font-bold font-mono tracking-widest text-[#0B2C5F] focus:outline-none focus:border-[#F26F21]"
              />

              {otpError && (
                <p className="text-[11px] text-[#DC2626] font-medium text-center">
                  {otpError}
                </p>
              )}

              <button
                type="button"
                onClick={handleSignConfirm}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs transition-all cursor-pointer shadow-md"
              >
                {t.s6_btn_confirm_sign}
              </button>

              <button
                type="button"
                onClick={() => openSigningModal(false)}
                className="w-full py-2.5 text-xs font-semibold text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {t.s6_btn_cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <TwoPanelShell
      eyebrow={t.s6_eyebrow}
      title={t.s6_h1}
      subtitle={t.s6_sub}
      leftPanelContent={leftPanelContent}
      rightPanelContent={rightPanelContent}
    />
  );
};
