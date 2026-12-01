import React, { useEffect } from 'react';
import {
  SlidersHorizontal,
  X,
  FastForward,
  RotateCcw,
  CheckCircle2,
  Clock,
  FileQuestion,
  XCircle,
  Building2,
} from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations } from '../../locales/i18n';
import { DemoScenarioId } from '../../types';

export const DemoScenarioController: React.FC = () => {
  const {
    language,
    isDemoPanelOpen,
    openDemoPanel,
    toggleDemoPanel,
    scenario,
    setScenario,
    fastForwardApproval,
    resetDemo,
    setStep,
    currentStep,
  } = useJourneyStore();

  const t = translations[language];

  // Listen to Shift + D shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        e.preventDefault();
        toggleDemoPanel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleDemoPanel]);

  if (!isDemoPanelOpen) return null;

  const scenarios: {
    id: DemoScenarioId;
    title: string;
    desc: string;
    icon: any;
    badgeColor: string;
  }[] =
    language === 'vi'
      ? [
          {
            id: 'happy_path',
            title: '1. Phê duyệt tức thì (Happy Path)',
            desc: 'Khoản vay 600 triệu cầm cố sổ 800 triệu -> Phê duyệt tự động trong 3 phút -> Ký số OTP -> Giải ngân ngay.',
            icon: CheckCircle2,
            badgeColor: 'bg-emerald-100 text-emerald-800',
          },
          {
            id: 'referred',
            title: '2. Thẩm định Chi nhánh & Hội sở (1,5 Tỷ)',
            desc: 'Khoản vay lớn trên 1 tỷ đồng kết hợp sổ bên thứ 3 -> Chuyển thẩm định Chi nhánh & Ban Thẩm định Hội sở chính -> Tua nhanh phê duyệt.',
            icon: Clock,
            badgeColor: 'bg-amber-100 text-amber-800',
          },
          {
            id: 'additional_doc',
            title: '3. Yêu cầu bổ sung chứng từ',
            desc: 'Thẩm định yêu cầu cung cấp hóa đơn/hợp đồng chứng minh mục đích vay -> Khách hàng tải ảnh chứng từ trong app -> Tiếp tục xử lý.',
            icon: FileQuestion,
            badgeColor: 'bg-blue-100 text-blue-800',
          },
          {
            id: 'decline',
            title: '4. Từ chối do nợ quá hạn CIC Nhóm 3',
            desc: 'Hệ thống tra cứu CIC phát hiện nợ xấu nhóm 3 tại tổ chức tín dụng khác -> Từ chối lịch sự & Form yêu cầu chuyên viên hỗ trợ lại.',
            icon: XCircle,
            badgeColor: 'bg-red-100 text-red-800',
          },
          {
            id: 'o2o_handoff',
            title: '5. Trải nghiệm O2O (Tiếp tục tại quầy)',
            desc: 'Khách hàng nhập đến bước 4 -> Chọn Hoàn tất tại quầy -> Tạo mã QR và lịch hẹn -> Teller mở lại chính xác dữ liệu mà không cần nhập lại.',
            icon: Building2,
            badgeColor: 'bg-purple-100 text-purple-800',
          },
        ]
      : [
          {
            id: 'happy_path',
            title: '1. Instant Approval (Happy Path)',
            desc: '600M VND loan secured by 800M book -> Auto-approved in 3 mins -> OTP e-sign -> Instant disbursement.',
            icon: CheckCircle2,
            badgeColor: 'bg-emerald-100 text-emerald-800',
          },
          {
            id: 'referred',
            title: '2. Branch & Head Office Review (1.5B VND)',
            desc: 'High-value loan > 1B VND with third-party book -> Referred to Branch & Head Office Credit Committee -> Fast-forward approval.',
            icon: Clock,
            badgeColor: 'bg-amber-100 text-amber-800',
          },
          {
            id: 'additional_doc',
            title: '3. Additional Document Requested',
            desc: 'Review requests invoice/proof of loan purpose -> Customer uploads document in-app -> Assessment resumes.',
            icon: FileQuestion,
            badgeColor: 'bg-blue-100 text-blue-800',
          },
          {
            id: 'decline',
            title: '4. Decline (CIC Group 3 Overdue)',
            desc: 'CIC check detects Group 3 overdue debt at another institution -> Polite decline with advisor callback request.',
            icon: XCircle,
            badgeColor: 'bg-red-100 text-red-800',
          },
          {
            id: 'o2o_handoff',
            title: '5. O2O Handoff (Continue at Branch)',
            desc: 'Customer pauses at Step 4 -> Picks Continue at Branch -> Generates QR & booking -> Teller opens exact saved application.',
            icon: Building2,
            badgeColor: 'bg-purple-100 text-purple-800',
          },
        ];

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-scale-up">
      <div className="bg-[#0B2C5F] text-white rounded-3xl p-5 shadow-2xl border-2 border-[#F7A823] space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#163A75]">
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="w-5 h-5 text-[#F7A823]" />
            <div>
              <h3 className="font-extrabold text-xs tracking-wider uppercase text-white">
                {t.demo_title}
              </h3>
              <p className="text-[10px] text-slate-300">
                {t.demo_sub}
              </p>
            </div>
          </div>
          <button
            onClick={() => openDemoPanel(false)}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-[#163A75] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Scenario Buttons */}
        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {scenarios.map((sc) => {
            const isCurrent = scenario === sc.id;
            const IconComponent = sc.icon;

            return (
              <button
                key={sc.id}
                onClick={() => setScenario(sc.id)}
                className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer border ${
                  isCurrent
                    ? 'bg-white/15 border-[#F7A823] shadow-inner'
                    : 'bg-[#061B3D]/70 border-transparent hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 font-bold text-xs text-white">
                    <IconComponent className="w-3.5 h-3.5 text-[#F7A823]" />
                    <span>{sc.title}</span>
                  </div>
                  {isCurrent && (
                    <span className="text-[9px] font-bold bg-[#F26F21] text-white px-1.5 py-0.2 rounded">
                      {t.demo_active_badge}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-300 mt-1 leading-relaxed pl-5.5">
                  {sc.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Quick Fast-Forward Action */}
        {scenario === 'referred' && (
          <button
            onClick={fastForwardApproval}
            className="w-full py-2.5 px-4 bg-[#16A34A] hover:bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow-md cursor-pointer transition-colors"
          >
            <FastForward className="w-4 h-4" />
            <span>{t.demo_btn_fast_forward}</span>
          </button>
        )}

        {/* Step Quick Jump Bar */}
        <div className="pt-2 border-t border-[#163A75]">
          <span className="text-[10px] text-slate-400 font-semibold block mb-1.5">
            {t.demo_quick_jump}
          </span>
          <div className="grid grid-cols-8 gap-1">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((s) => (
              <button
                key={s}
                onClick={() => setStep(s)}
                className={`py-1 text-[11px] font-bold rounded-lg border text-center transition-all cursor-pointer ${
                  currentStep === s
                    ? 'bg-[#F26F21] text-white border-[#F26F21]'
                    : 'bg-[#061B3D] text-slate-300 border-[#163A75] hover:border-white'
                }`}
              >
                {s === 0 ? 'Home' : language === 'vi' ? `B${s}` : `S${s}`}
              </button>
            ))}
          </div>
        </div>

        {/* Reset Button */}
        <button
          onClick={resetDemo}
          className="w-full py-2 px-4 bg-[#163A75] hover:bg-[#1e488f] text-slate-200 hover:text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.demo_btn_reset}</span>
        </button>
      </div>
    </div>
  );
};
