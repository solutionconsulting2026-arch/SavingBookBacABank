import React from 'react';
import { Globe, Bell, FileText, SlidersHorizontal, Home } from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations } from '../../locales/i18n';

export const Header: React.FC = () => {
  const {
    language,
    toggleLanguage,
    currentStep,
    setStep,
    openTracker,
    openNotifications,
    notifications,
    toggleDemoPanel,
    isDemoPanelOpen,
  } = useJourneyStore();

  const t = translations[language];
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="w-full bg-white border-b border-[#E6E8EF] sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        {/* Left: Brand Logo & Product Badge */}
        <div className="flex items-center space-x-3.5 sm:space-x-4">
          <button
            onClick={() => setStep(0)}
            className="flex items-center space-x-3 text-left focus:outline-none group cursor-pointer"
            title="Trang chủ BAC A BANK"
          >
            {/* Square Logo Tile */}
            <div className="w-12 h-12 rounded-xl bg-[#F26F21] flex items-center justify-center shadow-sm group-hover:bg-[#D95F17] transition-all overflow-hidden p-1.5">
              <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
                <path
                  d="M22 6C22 6 27 15 27 21C27 25 24 28 22 28C20 28 17 25 17 21C17 15 22 6 22 6Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M22 28C17 28 9 25 8 19C13 18 18 21 22 25"
                  stroke="#FFF3EB"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M22 28C27 28 35 25 36 19C31 18 26 21 22 25"
                  stroke="#FFF3EB"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="22" cy="34" r="2.5" fill="#F7A823" />
              </svg>
            </div>

            {/* Wordmark */}
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-[#0B2C5F] leading-none">
                BAC A BANK
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-[#F26F21] mt-1 uppercase">
                Ngân hàng TMCP Bắc Á
              </span>
            </div>
          </button>

          {/* Small Product Badge */}
          <div className="hidden sm:flex items-center">
            <span className="h-6 w-px bg-[#E6E8EF] mx-3" />
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-[#FFF3EB] text-[#F26F21] border border-[#F26F21]/20 uppercase tracking-wide">
              {t.header_product_badge}
            </span>
          </div>
        </div>

        {/* Right Navigation & Tools */}
        <div className="flex items-center space-x-2 sm:space-x-3.5">
          {/* Home Link if deep in journey */}
          {currentStep > 0 && (
            <button
              onClick={() => setStep(0)}
              className="hidden lg:flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#5B6475] hover:text-[#0B2C5F] hover:bg-[#F6F7FB] transition-all cursor-pointer"
            >
              <Home className="w-4 h-4 text-[#5B6475]" />
              <span>{t.header_nav_home}</span>
            </button>
          )}

          {/* Application Tracker Button */}
          <button
            onClick={() => openTracker(true)}
            className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold bg-[#F6F7FB] text-[#0B2C5F] hover:bg-[#E6E8EF] transition-all border border-[#E6E8EF] cursor-pointer"
            title="Theo dõi trạng thái hồ sơ của tôi"
          >
            <FileText className="w-4 h-4 text-[#F26F21]" />
            <span className="hidden sm:inline">{t.header_nav_tracker}</span>
            <span className="text-[10px] font-mono bg-[#0B2C5F] text-white px-1.5 py-0.5 rounded-md hidden md:inline">
              CCSTK-000418
            </span>
          </button>

          {/* Notifications Bell */}
          <button
            onClick={() => openNotifications(true)}
            className="relative p-2 rounded-xl text-[#5B6475] hover:text-[#0B2C5F] hover:bg-[#F6F7FB] transition-all cursor-pointer"
            title="Hộp thư thông báo SMS / Email"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#DC2626] text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Language Toggle VI / EN */}
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl border border-[#E6E8EF] text-xs font-bold text-[#0B2C5F] hover:bg-[#F6F7FB] transition-all cursor-pointer"
            title="Chuyển đổi ngôn ngữ / Switch language"
          >
            <Globe className="w-4 h-4 text-[#F26F21]" />
            <span className={language === 'vi' ? 'text-[#F26F21]' : 'text-slate-400'}>VI</span>
            <span className="text-slate-300">/</span>
            <span className={language === 'en' ? 'text-[#F26F21]' : 'text-slate-400'}>EN</span>
          </button>

          {/* Presenter Demo Controller Toggle */}
          <button
            onClick={toggleDemoPanel}
            className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
              isDemoPanelOpen
                ? 'bg-[#0B2C5F] text-white border-[#0B2C5F]'
                : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
            }`}
            title="Bật/Tắt bảng điều khiển Demo (Phím tắt: Shift + D)"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#F7A823]" />
            <span className="hidden xl:inline text-[11px]">Demo [Shift+D]</span>
          </button>
        </div>
      </div>
    </header>
  );
};
