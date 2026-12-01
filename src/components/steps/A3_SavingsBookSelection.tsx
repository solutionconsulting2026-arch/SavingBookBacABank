import React, { useState } from 'react';
import {
  Vault,
  Lock,
  CheckCircle2,
  AlertTriangle,
  UploadCloud,
  FileCheck2,
  Users,
  Send,
  ArrowRight,
  Info,
  Calendar,
  Percent,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations, formatVND, formatPercent } from '../../locales/i18n';
import { TwoPanelShell } from '../layout/TwoPanelShell';
import { SavingsVaultIllustration } from '../illustrations/Illustrations';

export const A3_SavingsBookSelection: React.FC = () => {
  const {
    language,
    savingsBooks,
    selectedBookNos,
    toggleSelectBook,
    loan,
    paperBookUploaded,
    uploadPaperSavingsBook,
    thirdPartyConsentPending,
    thirdPartyConsentGranted,
    requestThirdPartyConsent,
    grantThirdPartyConsent,
    setStep,
  } = useJourneyStore();

  const t = translations[language];

  const [activeTab, setActiveTab] = useState<'online' | 'paper' | 'thirdparty'>('online');
  const [thirdPartyName, setThirdPartyName] = useState('Nguyễn Văn Hùng');
  const [thirdPartyCccd, setThirdPartyCccd] = useState('001085009876');
  const [thirdPartyPhone, setThirdPartyPhone] = useState('0988 765 432');

  const handleNext = () => {
    if (selectedBookNos.length > 0) {
      setStep(4);
    }
  };

  // Left Panel Content
  const leftPanelContent = (
    <div className="flex flex-col items-center justify-between h-full space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF3EB] text-[#F26F21]">
          <Vault className="w-3.5 h-3.5" />
          <span>Core Banking BAC A BANK</span>
        </div>
        <h3 className="text-base font-bold text-[#0B2C5F]">
          Giữ nguyên lãi suất tiền gửi
        </h3>
        <p className="text-xs text-[#5B6475] leading-relaxed max-w-xs mx-auto">
          Sổ tiết kiệm của bạn được phong tỏa bảo đảm khoản vay trên hệ thống Core Banking nhưng vẫn sinh lãi 100% theo đúng thỏa thuận ban đầu đến ngày đáo hạn.
        </p>
      </div>

      <div className="py-2">
        <SavingsVaultIllustration className="w-44 h-44 drop-shadow-sm" />
      </div>

      <div className="w-full bg-[#F6F7FB] rounded-xl p-3.5 border border-[#E6E8EF] text-[11px] text-[#5B6475] space-y-2">
        <div className="flex items-center space-x-2 text-[#0B2C5F] font-semibold">
          <Lock className="w-3.5 h-3.5 text-[#F26F21]" />
          <span>Lệnh phong tỏa tự động</span>
        </div>
        <p className="leading-relaxed">
          Không cần mang nộp sổ vật lý đến ngân hàng (đối với sổ tiết kiệm online). Tiền gửi tự động giải tỏa ngay sau khi hoàn tất trả nợ khoản vay.
        </p>
      </div>
    </div>
  );

  // Right Panel Content
  const rightPanelContent = (
    <div className="space-y-6">
      {/* 3 Tabs: Online vs Paper vs Third-party */}
      <div className="flex p-1 bg-[#F6F7FB] rounded-2xl border border-[#E6E8EF] overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('online')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'online'
              ? 'bg-[#0B2C5F] text-white shadow-xs'
              : 'text-[#5B6475] hover:text-[#0B2C5F]'
          }`}
        >
          {t.s3_tab_online}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('paper')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center justify-center space-x-1 ${
            activeTab === 'paper'
              ? 'bg-[#0B2C5F] text-white shadow-xs'
              : 'text-[#5B6475] hover:text-[#0B2C5F]'
          }`}
        >
          <span>{t.s3_tab_paper}</span>
          {paperBookUploaded && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('thirdparty')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center justify-center space-x-1 ${
            activeTab === 'thirdparty'
              ? 'bg-[#0B2C5F] text-white shadow-xs'
              : 'text-[#5B6475] hover:text-[#0B2C5F]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>{t.s3_tab_thirdparty}</span>
        </button>
      </div>

      {/* Tab 1: Online Savings Books */}
      {activeTab === 'online' && (
        <div className="space-y-3">
          <p className="text-xs text-[#5B6475]">
            Chọn một hoặc nhiều sổ tiết kiệm để tối ưu hạn mức vay mong muốn (Tối đa 95% giá trị gốc):
          </p>

          <div className="space-y-2.5">
            {savingsBooks
              .filter((b) => !b.isPaper && !b.isThirdParty)
              .map((book) => {
                const isSelected = selectedBookNos.includes(book.bookNo);

                return (
                  <div
                    key={book.bookNo}
                    onClick={() => book.eligible && toggleSelectBook(book.bookNo)}
                    className={`p-4 rounded-2xl border transition-all ${
                      book.eligible
                        ? isSelected
                          ? 'border-[#F26F21] bg-[#FFF3EB] shadow-xs cursor-pointer'
                          : 'border-[#E6E8EF] bg-white hover:border-[#CBD5E1] cursor-pointer'
                        : 'border-[#E6E8EF] bg-slate-50/70 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start space-x-3">
                        {/* Checkbox */}
                        <div className="pt-0.5">
                          {book.eligible ? (
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectBook(book.bookNo)}
                              className="w-4 h-4 text-[#F26F21] rounded accent-[#F26F21] cursor-pointer"
                            />
                          ) : (
                            <Lock className="w-4 h-4 text-slate-400" />
                          )}
                        </div>

                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono text-xs font-bold text-[#0B2C5F]">
                              {book.bookNo}
                            </span>
                            {book.eligible ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                {t.s3_badge_eligible}
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-600">
                                {t.s3_badge_ineligible}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#5B6475] mt-0.5">{book.typeLabelVi}</p>
                          <div className="flex items-center space-x-3 text-[11px] text-slate-400 mt-1.5 font-mono">
                            <span>Lãi suất: {book.interestRate}%/năm</span>
                            <span>•</span>
                            <span>Đáo hạn: {book.maturityDate}</span>
                          </div>
                        </div>
                      </div>

                      {/* Principal Amount */}
                      <div className="text-right">
                        <span className="text-sm font-black text-[#0B2C5F] font-mono block">
                          {formatVND(book.principal)}
                        </span>
                        {book.eligible && (
                          <span className="text-[10px] text-emerald-700 font-semibold block mt-0.5">
                            Vay tối đa: {formatVND(book.principal * 0.95)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Ineligible Explanation */}
                    {!book.eligible && book.ineligibleReasonVi && (
                      <div className="mt-2.5 pt-2 border-t border-slate-200/80 text-[11px] text-amber-800 flex items-center space-x-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                        <span>{book.ineligibleReasonVi}</span>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Tab 2: Paper Savings Book Upload */}
      {activeTab === 'paper' && (
        <div className="space-y-4">
          <div className="p-6 rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-slate-50 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF3EB] text-[#F26F21] flex items-center justify-center mx-auto">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#0B2C5F]">{t.s3_paper_upload_title}</h4>
              <p className="text-[11px] text-[#5B6475] mt-1">{t.s3_paper_upload_sub}</p>
            </div>

            {!paperBookUploaded ? (
              <button
                type="button"
                onClick={uploadPaperSavingsBook}
                className="py-2.5 px-5 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs shadow-xs transition-all cursor-pointer inline-flex items-center space-x-2"
              >
                <FileCheck2 className="w-4 h-4 text-[#F7A823]" />
                <span>Mô phỏng chụp ảnh & quét OCR sổ giấy</span>
              </button>
            ) : (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-semibold flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{t.s3_paper_ocr_success}</span>
              </div>
            )}
          </div>

          {paperBookUploaded && (
            <div className="p-4 rounded-2xl border border-emerald-300 bg-emerald-50/30 space-y-2 text-xs">
              <div className="flex justify-between font-bold text-[#0B2C5F]">
                <span>Sổ giấy: STK-2026-009941</span>
                <span className="font-mono text-emerald-700">600.000.000 ₫</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Kỳ hạn 12 tháng · Lãi suất 5,60%/năm · Đáo hạn: 15/03/2027
              </p>
              <div className="pt-2 border-t border-emerald-200 text-[10px] text-amber-800 font-medium">
                * Lưu ý: Khách hàng cần bàn giao bản gốc sổ tiết kiệm giấy tại quầy giao dịch trước khi nhận giải ngân (Hệ thống đã thêm Biên bản bàn giao STK vào hợp đồng).
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Third-Party Book */}
      {activeTab === 'thirdparty' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl border border-[#E6E8EF] bg-[#F6F7FB] space-y-3.5">
            <h4 className="text-xs font-bold text-[#0B2C5F] flex items-center space-x-2">
              <Users className="w-4 h-4 text-[#F26F21]" />
              <span>{t.s3_thirdparty_title}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] text-[#5B6475] font-semibold mb-1">
                  {t.s3_thirdparty_owner_name}
                </label>
                <input
                  type="text"
                  value={thirdPartyName}
                  onChange={(e) => setThirdPartyName(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E6E8EF] rounded-xl font-bold text-[#0B2C5F]"
                />
              </div>

              <div>
                <label className="block text-[11px] text-[#5B6475] font-semibold mb-1">
                  {t.s3_thirdparty_owner_cccd}
                </label>
                <input
                  type="text"
                  value={thirdPartyCccd}
                  onChange={(e) => setThirdPartyCccd(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E6E8EF] rounded-xl font-mono text-[#0B2C5F]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] text-[#5B6475] font-semibold mb-1">
                  {t.s3_thirdparty_owner_phone}
                </label>
                <input
                  type="text"
                  value={thirdPartyPhone}
                  onChange={(e) => setThirdPartyPhone(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E6E8EF] rounded-xl font-mono text-[#0B2C5F]"
                />
              </div>
            </div>

            <div className="pt-2">
              {!thirdPartyConsentPending && !thirdPartyConsentGranted && (
                <button
                  type="button"
                  onClick={requestThirdPartyConsent}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 text-[#F7A823]" />
                  <span>{t.s3_thirdparty_btn_request}</span>
                </button>
              )}

              {thirdPartyConsentPending && (
                <div className="space-y-2">
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-center justify-between">
                    <span>{t.s3_thirdparty_status_pending}</span>
                    <button
                      type="button"
                      onClick={grantThirdPartyConsent}
                      className="px-3 py-1 bg-[#16A34A] text-white rounded-lg font-bold text-[11px] cursor-pointer"
                    >
                      Mô phỏng chủ sổ bấm Đồng ý
                    </button>
                  </div>
                </div>
              )}

              {thirdPartyConsentGranted && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-bold flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t.s3_thirdparty_status_done}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Running Total & Collateral Tally Card */}
      <div className="p-5 rounded-2xl bg-[#FFF3EB] border border-[#F26F21]/30 space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="text-[#5B6475]">{t.s3_summary_selected}</span>
          <span className="font-bold text-[#0B2C5F] font-mono">
            {selectedBookNos.length} sổ tiết kiệm
          </span>
        </div>

        <div className="flex justify-between items-center text-xs">
          <span className="text-[#5B6475]">{t.s3_summary_total_pledged}</span>
          <span className="font-bold text-[#0B2C5F] font-mono text-sm">
            {formatVND(loan.totalPledgedValue)}
          </span>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-[#F26F21]/20">
          <span className="text-xs font-bold text-[#0B2C5F]">{t.s3_summary_max_loan}</span>
          <span className="text-base font-black text-[#16A34A] font-mono">
            {formatVND(loan.maxLoanLimit)}
          </span>
        </div>

        <p className="text-[11px] text-amber-800 pt-1 leading-relaxed">
          {t.s3_notice_blockade}
        </p>
      </div>

      {/* Main CTA */}
      <div className="pt-2">
        <button
          type="button"
          disabled={selectedBookNos.length === 0}
          onClick={handleNext}
          className="w-full py-3.5 px-6 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md group"
        >
          <span>{t.s3_btn_continue}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );

  return (
    <TwoPanelShell
      eyebrow={t.s3_eyebrow}
      title={t.s3_h1}
      subtitle={t.s3_sub}
      leftPanelContent={leftPanelContent}
      rightPanelContent={rightPanelContent}
    />
  );
};
