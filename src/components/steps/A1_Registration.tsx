import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sparkles,
  Smartphone,
  Lock,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations } from '../../locales/i18n';
import { TwoPanelShell } from '../layout/TwoPanelShell';
import { ShieldPhoneIllustration } from '../illustrations/Illustrations';

export const A1_Registration: React.FC = () => {
  const {
    language,
    registration,
    updateRegistration,
    sendRegistrationOtp,
    verifyRegistrationOtp,
    setStep,
    customer,
  } = useJourneyStore();

  const t = translations[language];

  // OTP Countdown Timer
  const [timer, setTimer] = useState<number>(60);
  const [inputOtp, setInputOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string | null>(null);

  // Consent Accordions
  const [expandedConsent, setExpandedConsent] = useState<string | null>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (registration.otpSent && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [registration.otpSent, timer]);

  // Validation
  const isPhoneValid = /^(03|05|07|08|09)[0-9]{8}$/.test(registration.phone);
  const isCccdValid = /^[0-9]{12}$/.test(registration.cccd);

  const handleSendOtp = () => {
    if (!isPhoneValid || !isCccdValid) return;
    sendRegistrationOtp();
    setTimer(60);
    setInputOtp('123456'); // pre-fill demo OTP
  };

  const handleVerifyOtp = () => {
    if (verifyRegistrationOtp(inputOtp)) {
      setOtpError(null);
    } else {
      setOtpError('Mã OTP không chính xác. Vui lòng nhập 123456.');
    }
  };

  const handleNext = () => {
    if (registration.otpVerified) {
      setStep(2);
    }
  };

  // Left Panel Content
  const leftPanelContent = (
    <div className="flex flex-col items-center justify-between h-full space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF3EB] text-[#F26F21]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Bảo mật chuẩn ngân hàng</span>
        </div>
        <h3 className="text-base font-bold text-[#0B2C5F]">
          Xác thực điện tử an toàn tuyệt đối
        </h3>
        <p className="text-xs text-[#5B6475] leading-relaxed max-w-xs mx-auto">
          Số điện thoại chính chủ và số CCCD gắn chip giúp BAC A BANK tự động tìm kiếm hồ sơ CIF và kích hoạt các quyền lợi ưu đãi lãi suất sẵn có của bạn.
        </p>
      </div>

      <div className="py-2">
        <ShieldPhoneIllustration className="w-44 h-44 drop-shadow-sm" />
      </div>

      <div className="w-full bg-[#F6F7FB] rounded-xl p-3.5 border border-[#E6E8EF] text-[11px] text-[#5B6475] space-y-2">
        <div className="flex items-center space-x-2 text-[#0B2C5F] font-semibold">
          <Lock className="w-3.5 h-3.5 text-[#16A34A]" />
          <span>Tuân thủ Nghị định 13/2023/NĐ-CP</span>
        </div>
        <p className="leading-relaxed">
          Mọi thông tin cá nhân và dữ liệu tín dụng được mã hóa đầu cuối và chỉ sử dụng cho mục đích thẩm định khoản vay của chính bạn.
        </p>
      </div>
    </div>
  );

  // Right Panel Content
  const rightPanelContent = (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0B2C5F]">
          Thông tin liên hệ & Số Căn cước công dân
        </h2>
        <p className="text-xs text-[#5B6475] mt-1">
          Cung cấp số thuê bao di động chính chủ để nhận mã OTP và kiểm tra điều kiện vay.
        </p>
      </div>

      {/* Customer Type Toggle */}
      <div>
        <label className="block text-xs font-bold text-[#0B2C5F] mb-2">
          {t.s1_cust_type_label}
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => updateRegistration({ customerType: 'citizen' })}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center space-x-2 ${
              registration.customerType === 'citizen'
                ? 'bg-[#0B2C5F] text-white border-[#0B2C5F] shadow-xs'
                : 'bg-[#F6F7FB] text-[#5B6475] border-[#E6E8EF] hover:border-[#0B2C5F]'
            }`}
          >
            <span>{t.s1_cust_vn}</span>
            {registration.customerType === 'citizen' && (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => updateRegistration({ customerType: 'foreign' })}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center space-x-2 ${
              registration.customerType === 'foreign'
                ? 'bg-[#0B2C5F] text-white border-[#0B2C5F]'
                : 'bg-[#F6F7FB] text-[#5B6475] border-[#E6E8EF] hover:border-[#0B2C5F]'
            }`}
          >
            <span>{t.s1_cust_foreign}</span>
          </button>
        </div>

        {registration.customerType === 'foreign' && (
          <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{t.s1_foreign_alert}</span>
          </div>
        )}
      </div>

      {/* Mobile Input */}
      <div>
        <label className="block text-xs font-bold text-[#0B2C5F] mb-1.5">
          {t.s1_phone_label}
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-xs font-bold text-[#0B2C5F] border-r border-[#E6E8EF] pr-2.5 my-2">
            +84
          </div>
          <input
            type="tel"
            value={registration.phone}
            onChange={(e) => updateRegistration({ phone: e.target.value })}
            placeholder={t.s1_phone_placeholder}
            className="w-full pl-16 pr-10 py-3 bg-[#F6F7FB] border border-[#E6E8EF] rounded-xl text-xs font-medium text-[#0B2C5F] focus:outline-none focus:border-[#F26F21] focus:bg-white transition-all font-mono"
          />
          {isPhoneValid && (
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
            </div>
          )}
        </div>
      </div>

      {/* CCCD Input + Send OTP Button */}
      <div>
        <label className="block text-xs font-bold text-[#0B2C5F] mb-1.5">
          {t.s1_cccd_label}
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              maxLength={12}
              value={registration.cccd}
              onChange={(e) => updateRegistration({ cccd: e.target.value })}
              placeholder={t.s1_cccd_placeholder}
              className="w-full px-3.5 py-3 bg-[#F6F7FB] border border-[#E6E8EF] rounded-xl text-xs font-medium text-[#0B2C5F] focus:outline-none focus:border-[#F26F21] focus:bg-white transition-all font-mono"
            />
            {isCccdValid && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!isPhoneValid || !isCccdValid || (registration.otpSent && timer > 0)}
            onClick={handleSendOtp}
            className="px-4 py-3 bg-[#0B2C5F] hover:bg-[#061B3D] disabled:bg-slate-300 text-white font-bold text-xs rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
          >
            {registration.otpSent && timer > 0
              ? `${t.s1_btn_resend_otp} (${timer}s)`
              : t.s1_btn_send_otp}
          </button>
        </div>
      </div>

      {/* OTP Input section (visible after OTP sent) */}
      {registration.otpSent && (
        <div className="p-4 bg-[#FFF3EB] border border-[#F26F21]/30 rounded-2xl space-y-3 animate-fade-in">
          <label className="block text-xs font-bold text-[#0B2C5F]">
            {t.s1_otp_label}
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={6}
              value={inputOtp}
              onChange={(e) => setInputOtp(e.target.value)}
              placeholder="123456"
              className="w-full px-4 py-2.5 bg-white border border-[#F26F21]/40 rounded-xl text-sm font-bold text-[#0B2C5F] tracking-widest text-center focus:outline-none font-mono"
            />
            <button
              type="button"
              onClick={handleVerifyOtp}
              className="px-5 py-2.5 bg-[#F26F21] hover:bg-[#D95F17] text-white font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0"
            >
              Xác thực
            </button>
          </div>
          {otpError && (
            <p className="text-[11px] text-[#DC2626] font-medium">{otpError}</p>
          )}
        </div>
      )}

      {/* Recognized Customer Banner (When OTP verified) */}
      {registration.otpVerified && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start space-x-3 animate-fade-in">
          <div className="w-8 h-8 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-emerald-900">
              {t.s1_recognized_welcome}
            </h4>
            <p className="text-[11px] text-emerald-700 leading-relaxed">
              {t.s1_recognized_cif}
            </p>
            <div className="pt-1 flex flex-wrap gap-2 text-[10px] font-mono text-emerald-800">
              <span className="bg-emerald-100 px-2 py-0.5 rounded">
                CIF: {customer.cif}
              </span>
              <span className="bg-emerald-100 px-2 py-0.5 rounded">
                TK: {customer.currentAccount}
              </span>
              <span className="bg-emerald-100 px-2 py-0.5 rounded">
                CN: {customer.managingBranch}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Consent Checkboxes & Accordions */}
      <div className="space-y-2 pt-2 border-t border-[#E6E8EF]">
        {/* Accordion 1: Decree 13 */}
        <div className="border border-[#E6E8EF] rounded-xl overflow-hidden bg-[#F6F7FB]">
          <div className="p-3 flex items-center justify-between text-xs">
            <label className="flex items-center space-x-2.5 cursor-pointer flex-1">
              <input
                type="checkbox"
                checked={registration.consentD13}
                onChange={(e) => updateRegistration({ consentD13: e.target.checked })}
                className="w-4 h-4 text-[#F26F21] rounded accent-[#F26F21]"
              />
              <span className="font-semibold text-[#0B2C5F] text-[11px]">
                {t.s1_consent_d13_title}
              </span>
            </label>
            <button
              type="button"
              onClick={() =>
                setExpandedConsent(expandedConsent === 'd13' ? null : 'd13')
              }
              className="text-[#5B6475] hover:text-[#0B2C5F] p-1"
            >
              {expandedConsent === 'd13' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          {expandedConsent === 'd13' && (
            <div className="px-3 pb-3 text-[11px] text-[#5B6475] border-t border-[#E6E8EF] pt-2 bg-white">
              {t.s1_consent_d13_content}
            </div>
          )}
        </div>

        {/* Accordion 2: CIC */}
        <div className="border border-[#E6E8EF] rounded-xl overflow-hidden bg-[#F6F7FB]">
          <div className="p-3 flex items-center justify-between text-xs">
            <label className="flex items-center space-x-2.5 cursor-pointer flex-1">
              <input
                type="checkbox"
                checked={registration.consentCIC}
                onChange={(e) => updateRegistration({ consentCIC: e.target.checked })}
                className="w-4 h-4 text-[#F26F21] rounded accent-[#F26F21]"
              />
              <span className="font-semibold text-[#0B2C5F] text-[11px]">
                {t.s1_consent_cic_title}
              </span>
            </label>
            <button
              type="button"
              onClick={() =>
                setExpandedConsent(expandedConsent === 'cic' ? null : 'cic')
              }
              className="text-[#5B6475] hover:text-[#0B2C5F] p-1"
            >
              {expandedConsent === 'cic' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          {expandedConsent === 'cic' && (
            <div className="px-3 pb-3 text-[11px] text-[#5B6475] border-t border-[#E6E8EF] pt-2 bg-white">
              {t.s1_consent_cic_content}
            </div>
          )}
        </div>

        {/* Accordion 3: e-Transaction */}
        <div className="border border-[#E6E8EF] rounded-xl overflow-hidden bg-[#F6F7FB]">
          <div className="p-3 flex items-center justify-between text-xs">
            <label className="flex items-center space-x-2.5 cursor-pointer flex-1">
              <input
                type="checkbox"
                checked={registration.consentETran}
                onChange={(e) => updateRegistration({ consentETran: e.target.checked })}
                className="w-4 h-4 text-[#F26F21] rounded accent-[#F26F21]"
              />
              <span className="font-semibold text-[#0B2C5F] text-[11px]">
                {t.s1_consent_etran_title}
              </span>
            </label>
            <button
              type="button"
              onClick={() =>
                setExpandedConsent(expandedConsent === 'etran' ? null : 'etran')
              }
              className="text-[#5B6475] hover:text-[#0B2C5F] p-1"
            >
              {expandedConsent === 'etran' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          {expandedConsent === 'etran' && (
            <div className="px-3 pb-3 text-[11px] text-[#5B6475] border-t border-[#E6E8EF] pt-2 bg-white">
              {t.s1_consent_etran_content}
            </div>
          )}
        </div>
      </div>

      {/* Main CTA */}
      <div className="pt-4">
        <button
          type="button"
          disabled={
            !registration.otpVerified ||
            !registration.consentD13 ||
            !registration.consentCIC ||
            !registration.consentETran
          }
          onClick={handleNext}
          className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md group"
        >
          <span>{t.s1_btn_continue}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );

  return (
    <TwoPanelShell
      eyebrow={t.s1_eyebrow}
      title={t.s1_h1}
      subtitle={t.s1_sub}
      leftPanelContent={leftPanelContent}
      rightPanelContent={rightPanelContent}
    />
  );
};
