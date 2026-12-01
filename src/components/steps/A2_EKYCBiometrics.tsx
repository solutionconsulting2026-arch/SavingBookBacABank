import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Camera,
  Check,
  FileCheck2,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations } from '../../locales/i18n';
import { TwoPanelShell } from '../layout/TwoPanelShell';
import { NfcChipIllustration } from '../illustrations/Illustrations';

export const A2_EKYCBiometrics: React.FC = () => {
  const {
    language,
    ekyc,
    uploadOcrFront,
    uploadOcrBack,
    setStep,
    customer,
  } = useJourneyStore();

  const t = translations[language];

  const isVerified = ekyc.ocrVerified || (ekyc.ocrFrontUploaded && ekyc.ocrBackUploaded);

  const handleNext = () => {
    if (isVerified) {
      setStep(3);
    }
  };

  // Left Panel Content
  const leftPanelContent = (
    <div className="flex flex-col items-center justify-between h-full space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF3EB] text-[#F26F21]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Đối soát C06 - Bộ Công an</span>
        </div>
        <h3 className="text-base font-bold text-[#0B2C5F]">
          Trích xuất thông tin CCCD tự động
        </h3>
        <p className="text-xs text-[#5B6475] leading-relaxed max-w-xs mx-auto">
          Công nghệ OCR chuẩn ICAO 9303 giúp tự động đọc chính xác dữ liệu từ Căn cước công dân gắn chip và đối chiếu trực tiếp với Cơ sở dữ liệu quốc gia về dân cư.
        </p>
      </div>

      <div className="py-2">
        <NfcChipIllustration className="w-44 h-44 drop-shadow-sm" />
      </div>

      <div className="w-full bg-[#F6F7FB] rounded-xl p-3.5 border border-[#E6E8EF] text-[11px] text-[#5B6475] space-y-1.5">
        <div className="flex items-center space-x-2 text-[#16A34A] font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Bảo mật dữ liệu cá nhân</span>
        </div>
        <p className="leading-relaxed">
          Ảnh chụp và dữ liệu số hóa được mã hóa an toàn theo Nghị định 13/2023/NĐ-CP, đảm bảo tính pháp lý và độ chính xác tuyệt đối cho hồ sơ vay vốn.
        </p>
      </div>
    </div>
  );

  // Right Panel Content
  const rightPanelContent = (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h2 className="text-lg font-bold text-[#0B2C5F]">
          {t.s2_h1}
        </h2>
        <p className="text-xs text-[#5B6475] mt-0.5">
          Tải lên hoặc chụp ảnh 2 mặt thẻ CCCD gắn chip của bạn
        </p>
      </div>

      {/* 2-Side Photo Upload Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Front Photo Card */}
        <div
          onClick={uploadOcrFront}
          className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
            ekyc.ocrFrontUploaded
              ? 'border-emerald-500 bg-emerald-50/40 shadow-xs'
              : 'border-dashed border-[#CBD5E1] bg-slate-50/70 hover:border-[#F26F21] hover:bg-white'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#0B2C5F]">
                {t.s2_ocr_front_label}
              </span>
              {ekyc.ocrFrontUploaded ? (
                <span className="inline-flex items-center text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                  <Check className="w-3 h-3 mr-0.5" /> Đã tải lên
                </span>
              ) : (
                <span className="text-[10px] text-slate-400 font-medium">Bắt buộc</span>
              )}
            </div>

            {/* Front Preview Mockup */}
            <div className="h-28 rounded-xl bg-white border border-[#E6E8EF] p-2.5 flex flex-col justify-between relative overflow-hidden shadow-2xs">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-9 rounded bg-slate-200 flex items-center justify-center text-slate-400">
                    <Camera className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-1">
                    <div className="w-16 h-2 bg-slate-300 rounded" />
                    <div className="w-20 h-1.5 bg-slate-200 rounded" />
                  </div>
                </div>
                <div className="w-4 h-3 rounded bg-amber-400" />
              </div>

              <div className="space-y-1">
                <div className="w-24 h-1.5 bg-[#0B2C5F]/70 rounded" />
                <div className="w-28 h-2 bg-[#F26F21]/80 rounded font-mono text-[8px] text-slate-600">
                  {ekyc.ocrFrontUploaded ? '001188012345' : '••••••••••••'}
                </div>
              </div>

              {ekyc.ocrFrontUploaded && (
                <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center backdrop-blur-2xs">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 text-center">
            <span className="text-[11px] font-semibold text-[#F26F21] hover:underline">
              {ekyc.ocrFrontUploaded ? 'Bấm để chụp lại mặt trước' : 'Bấm để chụp / tải ảnh mặt trước'}
            </span>
          </div>
        </div>

        {/* Back Photo Card */}
        <div
          onClick={uploadOcrBack}
          className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
            ekyc.ocrBackUploaded
              ? 'border-emerald-500 bg-emerald-50/40 shadow-xs'
              : 'border-dashed border-[#CBD5E1] bg-slate-50/70 hover:border-[#F26F21] hover:bg-white'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#0B2C5F]">
                {t.s2_ocr_back_label}
              </span>
              {ekyc.ocrBackUploaded ? (
                <span className="inline-flex items-center text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                  <Check className="w-3 h-3 mr-0.5" /> Đã tải lên
                </span>
              ) : (
                <span className="text-[10px] text-slate-400 font-medium">Bắt buộc</span>
              )}
            </div>

            {/* Back Preview Mockup */}
            <div className="h-28 rounded-xl bg-white border border-[#E6E8EF] p-2.5 flex flex-col justify-between relative overflow-hidden shadow-2xs">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="w-20 h-1.5 bg-slate-300 rounded" />
                  <div className="w-14 h-1.5 bg-slate-200 rounded" />
                </div>
                <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center text-[7px] text-white font-mono">
                  QR
                </div>
              </div>

              {/* MRZ Lines */}
              <div className="space-y-1 font-mono text-[6px] text-slate-400">
                <div className="w-full h-1 bg-slate-200 rounded" />
                <div className="w-full h-1 bg-slate-200 rounded" />
              </div>

              {ekyc.ocrBackUploaded && (
                <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center backdrop-blur-2xs">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 text-center">
            <span className="text-[11px] font-semibold text-[#F26F21] hover:underline">
              {ekyc.ocrBackUploaded ? 'Bấm để chụp lại mặt sau' : 'Bấm để chụp / tải ảnh mặt sau'}
            </span>
          </div>
        </div>
      </div>

      {/* OCR Validation Badges */}
      {isVerified && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2 animate-fade-in">
          <div className="flex items-center space-x-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{t.s2_ocr_confidence}</span>
          </div>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-200 text-emerald-800">
            {t.s2_ocr_verified_badge}
          </span>
        </div>
      )}

      {/* Extracted Verified ID Data Card */}
      {isVerified && (
        <div className="p-5 rounded-2xl bg-[#F6F7FB] border border-[#E6E8EF] space-y-4 animate-fade-in shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E8EF]">
            <span className="text-xs font-bold text-[#0B2C5F] flex items-center space-x-2">
              <FileCheck2 className="w-4 h-4 text-[#16A34A]" />
              <span>Dữ liệu Căn cước công dân trích xuất qua OCR (Khớp C06)</span>
            </span>
            <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
              Chính chủ 100%
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5 text-xs">
            <div>
              <span className="text-slate-400 text-[11px] block">{t.s2_data_fullname}</span>
              <span className="font-bold text-[#0B2C5F] uppercase text-sm">{customer.fullName}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[11px] block">{t.s2_data_cccd}</span>
              <span className="font-bold text-[#0B2C5F] font-mono text-sm">{customer.cccd}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[11px] block">{t.s2_data_dob}</span>
              <span className="font-semibold text-[#0B2C5F]">{customer.dob}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[11px] block">{t.s2_data_issuedate}</span>
              <span className="font-semibold text-[#0B2C5F]">{customer.issueDate}</span>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 text-[11px] block">{t.s2_data_place}</span>
              <span className="font-medium text-[#0B2C5F]">{customer.issuePlace}</span>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 text-[11px] block">{t.s2_data_address}</span>
              <span className="font-medium text-[#0B2C5F]">{customer.address}</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Continue Button */}
      <div className="pt-2">
        <button
          type="button"
          disabled={!isVerified}
          onClick={handleNext}
          className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md group"
        >
          <span>{t.s2_btn_continue}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );

  return (
    <TwoPanelShell
      eyebrow={t.s2_eyebrow}
      title={t.s2_h1}
      subtitle={t.s2_sub}
      leftPanelContent={leftPanelContent}
      rightPanelContent={rightPanelContent}
    />
  );
};
