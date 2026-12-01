import React, { useState } from 'react';
import {
  X,
  Clock,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  FileCheck2,
  Building2,
  Calendar,
  ArrowRight,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations, formatVND } from '../../locales/i18n';

export const ApplicationTrackerModal: React.FC = () => {
  const {
    language,
    isTrackerOpen,
    openTracker,
    trackerStages,
    loan,
    additionalDocRequested,
    additionalDocUploaded,
    uploadAdditionalDocument,
    uploadedFileName,
    setStep,
  } = useJourneyStore();

  const t = translations[language];

  const [selectedFile, setSelectedFile] = useState<string>('Hoa_don_mua_sam_noi_that.pdf');

  if (!isTrackerOpen) return null;

  const handleUploadDoc = () => {
    uploadAdditionalDocument(selectedFile);
  };

  const handleResumeJourney = () => {
    openTracker(false);
    // If approved, go to e-contract
    const isApproved = trackerStages.some((s) => s.id === 'approved' && s.status === 'completed');
    if (isApproved) {
      setStep(6);
    } else {
      setStep(4);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-auto animate-scale-up border border-[#E6E8EF]">
        {/* Close Button */}
        <button
          onClick={() => openTracker(false)}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-pulse" />
            <span className="text-xs font-bold text-[#F26F21] uppercase tracking-wider">
              {t.tracker_title}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0B2C5F]">
            {t.tracker_ref_label} {loan.refNo}
          </h2>
          <p className="text-xs text-[#5B6475]">
            {t.tracker_customer_line} <strong className="text-[#0B2C5F] font-mono">{formatVND(loan.loanAmount)}</strong>
          </p>
        </div>

        {/* SLA Banner */}
        <div className="p-3.5 bg-[#FFF3EB] border border-[#F26F21]/30 rounded-2xl flex items-center space-x-3 text-xs text-[#0B2C5F]">
          <Clock className="w-4 h-4 text-[#F26F21] shrink-0" />
          <span className="leading-relaxed">{t.tracker_sla_banner}</span>
        </div>

        {/* Additional Document Requested Alert (Scenario 3) */}
        {additionalDocRequested && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 space-y-3">
            <div className="flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-amber-900">
                  {t.tracker_doc_req_alert}
                </h4>
                <p className="text-[11px] text-amber-700 mt-0.5">
                  {t.tracker_doc_req_sub}
                </p>
              </div>
            </div>

            {!additionalDocUploaded ? (
              <div className="pt-1 flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={selectedFile}
                  onChange={(e) => setSelectedFile(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white border border-amber-300 rounded-xl text-xs font-mono text-[#0B2C5F]"
                />
                <button
                  type="button"
                  onClick={handleUploadDoc}
                  className="py-2 px-4 bg-[#F26F21] hover:bg-[#D95F17] text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>{t.tracker_doc_upload_btn}</span>
                </button>
              </div>
            ) : (
              <div className="p-2.5 bg-white rounded-xl border border-emerald-300 text-xs font-bold text-emerald-800 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{t.tracker_doc_uploaded_success} ({uploadedFileName})</span>
              </div>
            )}
          </div>
        )}

        {/* Timeline with stages */}
        <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E6E8EF]">
          {trackerStages
            .filter((s) => !s.isHeadOfficeOnly || loan.loanAmount > 1000000000)
            .map((stage) => {
              const isCompleted = stage.status === 'completed';
              const isInProgress = stage.status === 'in_progress';

              return (
                <div key={stage.id} className="relative">
                  {/* Timeline circle icon */}
                  <div
                    className={`absolute -left-6 top-0 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      isCompleted
                        ? 'bg-[#16A34A] border-white text-white ring-2 ring-[#16A34A]/20'
                        : isInProgress
                        ? 'bg-[#F26F21] border-white text-white ring-4 ring-[#F26F21]/20 animate-pulse'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {isCompleted && <span className="text-[9px]">✓</span>}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-xs font-bold ${
                          isCompleted
                            ? 'text-[#0B2C5F]'
                            : isInProgress
                            ? 'text-[#F26F21]'
                            : 'text-slate-400'
                        }`}
                      >
                        {language === 'vi' ? stage.labelVi : stage.labelEn}
                      </span>
                      {stage.timestamp && (
                        <span className="text-[10px] text-slate-400 font-mono">
                          {stage.timestamp}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 text-[11px] text-[#5B6475]">
                      <span className="font-medium">
                        {t.tracker_time_prefix} {language === 'vi' ? stage.slaVi : stage.slaEn}
                      </span>
                      {isInProgress && (
                        <span className="px-1.5 py-0.2 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">
                          {t.tracker_status_in_progress}
                        </span>
                      )}
                    </div>

                    {(stage.noteVi || stage.noteEn) && (
                      <p className="text-[11px] text-slate-500 italic bg-slate-50 p-2 rounded-lg border border-slate-100">
                        {language === 'vi' ? stage.noteVi : stage.noteEn}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#E6E8EF] flex justify-between items-center">
          <span className="text-[11px] text-slate-400">
            {t.tracker_sync_footer}
          </span>
          <button
            type="button"
            onClick={handleResumeJourney}
            className="py-2.5 px-5 rounded-xl bg-[#0B2C5F] hover:bg-[#061B3D] text-white font-bold text-xs flex items-center space-x-1.5 cursor-pointer shadow-xs"
          >
            <span>{t.tracker_btn_resume}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
