import React, { useState } from 'react';
import {
  X,
  Building2,
  Calendar,
  Clock,
  QrCode,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations, formatVND } from '../../locales/i18n';

export const BranchBookingModal: React.FC = () => {
  const {
    language,
    isO2OModalOpen,
    openO2OModal,
    loan,
    customer,
    setStep,
  } = useJourneyStore();

  const t = translations[language];

  const [selectedBranch, setSelectedBranch] = useState(
    'Chi nhánh Hà Nội – PGD Lý Thường Kiệt (25 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội)'
  );
  const [bookingDate, setBookingDate] = useState('15/10/2026');
  const [timeSlot, setTimeSlot] = useState('09:30 - 10:00 Sáng');
  const [isBooked, setIsBooked] = useState(false);

  if (!isO2OModalOpen) return null;

  const handleConfirm = () => {
    setIsBooked(true);
  };

  const handleResumeOnline = () => {
    openO2OModal(false);
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-auto animate-scale-up border border-[#E6E8EF]">
        {/* Close Button */}
        <button
          onClick={() => openO2OModal(false)}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-[#F26F21]" />
            <span className="text-xs font-bold text-[#F26F21] uppercase tracking-wider">
              {t.o2o_modal_title}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0B2C5F]">
            {t.o2o_ref_code} {loan.refNo}
          </h2>
          <p className="text-xs text-[#5B6475] leading-relaxed">
            {t.o2o_modal_sub}
          </p>
        </div>

        {!isBooked ? (
          <div className="space-y-4 text-xs">
            {/* Branch Selector */}
            <div>
              <label className="block font-bold text-[#0B2C5F] mb-1.5">
                {t.o2o_branch_select}
              </label>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full p-3 bg-[#F6F7FB] border border-[#E6E8EF] rounded-xl font-medium text-[#0B2C5F] focus:outline-none focus:border-[#F26F21]"
              >
                <option value="Chi nhánh Hà Nội – PGD Lý Thường Kiệt (25 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội)">
                  {language === 'vi'
                    ? 'Chi nhánh Hà Nội – PGD Lý Thường Kiệt (Gần bạn nhất)'
                    : 'Hanoi Branch – Ly Thuong Kiet Office (Nearest to you)'}
                </option>
                <option value="Chi nhánh Cầu Giấy (Tòa nhà HITC, 239 Xuân Thủy, Cầu Giấy, Hà Nội)">
                  {language === 'vi'
                    ? 'Chi nhánh Cầu Giấy (239 Xuân Thủy, Cầu Giấy)'
                    : 'Cau Giay Branch (239 Xuan Thuy, Cau Giay)'}
                </option>
                <option value="Chi nhánh Ba Đình (45 Kim Mã, Ba Đình, Hà Nội)">
                  {language === 'vi'
                    ? 'Chi nhánh Ba Đình (45 Kim Mã, Ba Đình)'
                    : 'Ba Dinh Branch (45 Kim Ma, Ba Dinh)'}
                </option>
                <option value="Hội sở chính Nghệ An (117 Quang Trung, TP Vinh)">
                  {language === 'vi'
                    ? 'Hội sở chính (117 Quang Trung, TP Vinh, Nghệ An)'
                    : 'Head Office (117 Quang Trung, Vinh City, Nghe An)'}
                </option>
              </select>
            </div>

            {/* Date & Time Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-[#0B2C5F] mb-1.5">
                  {t.o2o_date_select}
                </label>
                <input
                  type="text"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full p-2.5 bg-[#F6F7FB] border border-[#E6E8EF] rounded-xl font-mono text-[#0B2C5F]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0B2C5F] mb-1.5">
                  {t.o2o_time_select}
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full p-2.5 bg-[#F6F7FB] border border-[#E6E8EF] rounded-xl text-[#0B2C5F]"
                >
                  <option value="08:30 - 09:00 Sáng">
                    {language === 'vi' ? '08:30 - 09:00 Sáng' : '08:30 - 09:00 AM'}
                  </option>
                  <option value="09:30 - 10:00 Sáng">
                    {language === 'vi' ? '09:30 - 10:00 Sáng' : '09:30 - 10:00 AM'}
                  </option>
                  <option value="14:00 - 14:30 Chiều">
                    {language === 'vi' ? '14:00 - 14:30 Chiều' : '02:00 - 02:30 PM'}
                  </option>
                  <option value="15:30 - 16:00 Chiều">
                    {language === 'vi' ? '15:30 - 16:00 Chiều' : '03:30 - 04:00 PM'}
                  </option>
                </select>
              </div>
            </div>

            {/* Application Data Summary Badge */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="font-bold text-[#0B2C5F] block">
                {t.o2o_saved_summary_title}
              </span>
              <p className="text-[11px] text-[#5B6475]">
                {language === 'vi' ? (
                  <>
                    Khoản vay: <strong className="text-[#0B2C5F] font-mono">{formatVND(loan.loanAmount)}</strong> · Kỳ hạn: {loan.tenorMonths} tháng · eKYC CCCD {customer.cccd} (Đã xác thực)
                  </>
                ) : (
                  <>
                    Loan: <strong className="text-[#0B2C5F] font-mono">{formatVND(loan.loanAmount)}</strong> · Tenor: {loan.tenorMonths} months · eKYC CCCD {customer.cccd} (Verified)
                  </>
                )}
              </p>
            </div>

            {/* Confirm Button */}
            <button
              type="button"
              onClick={handleConfirm}
              className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              {t.o2o_btn_confirm}
            </button>
          </div>
        ) : (
          /* Booked Confirmation Screen with QR Ticket */
          <div className="space-y-5 animate-fade-in text-center">
            <div className="p-5 bg-[#FFF3EB] border border-[#F26F21]/30 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-[#0B2C5F]">
                  {t.o2o_booked_title}
                </h3>
                <p className="text-[11px] text-amber-900 mt-1">
                  {t.o2o_booked_sms_sent}
                </p>
              </div>

              {/* QR Code Ticket */}
              <div className="bg-white p-4 rounded-xl border border-[#E6E8EF] w-48 h-48 mx-auto flex flex-col items-center justify-center shadow-xs">
                {/* SVG QR Code Illustration */}
                <svg viewBox="0 0 100 100" className="w-36 h-36">
                  <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
                  {/* Position markers */}
                  <rect x="10" y="10" width="25" height="25" fill="#0B2C5F" />
                  <rect x="15" y="15" width="15" height="15" fill="#FFFFFF" />
                  <rect x="18" y="18" width="9" height="9" fill="#F26F21" />

                  <rect x="65" y="10" width="25" height="25" fill="#0B2C5F" />
                  <rect x="70" y="15" width="15" height="15" fill="#FFFFFF" />
                  <rect x="73" y="18" width="9" height="9" fill="#F26F21" />

                  <rect x="10" y="65" width="25" height="25" fill="#0B2C5F" />
                  <rect x="15" y="70" width="15" height="15" fill="#FFFFFF" />
                  <rect x="18" y="73" width="9" height="9" fill="#F26F21" />

                  {/* Dummy data modules */}
                  <rect x="42" y="12" width="6" height="6" fill="#0B2C5F" />
                  <rect x="52" y="12" width="6" height="6" fill="#0B2C5F" />
                  <rect x="42" y="24" width="6" height="6" fill="#0B2C5F" />
                  <rect x="12" y="44" width="6" height="6" fill="#0B2C5F" />
                  <rect x="24" y="44" width="6" height="6" fill="#0B2C5F" />
                  <rect x="42" y="44" width="16" height="16" fill="#F26F21" />
                  <rect x="65" y="44" width="6" height="6" fill="#0B2C5F" />
                  <rect x="77" y="44" width="6" height="6" fill="#0B2C5F" />
                  <rect x="42" y="68" width="6" height="6" fill="#0B2C5F" />
                  <rect x="54" y="68" width="6" height="6" fill="#0B2C5F" />
                  <rect x="68" y="68" width="6" height="6" fill="#0B2C5F" />
                  <rect x="80" y="68" width="6" height="6" fill="#0B2C5F" />
                  <rect x="68" y="80" width="6" height="6" fill="#0B2C5F" />
                </svg>
                <span className="text-[10px] font-mono font-bold text-[#0B2C5F] mt-1">
                  CCSTK-2026-000418
                </span>
              </div>

              <div className="text-[11px] text-[#5B6475] leading-relaxed max-w-sm mx-auto">
                {t.o2o_qr_guide}
              </div>
            </div>

            {/* Back to Online Option */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleResumeOnline}
                className="w-full py-3 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
              >
                <span>{t.o2o_btn_back_online}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
