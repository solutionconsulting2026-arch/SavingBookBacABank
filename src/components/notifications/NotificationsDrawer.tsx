import React from 'react';
import { X, Bell, MessageSquare, Mail, CheckCircle2 } from 'lucide-react';
import { useJourneyStore } from '../../store/useJourneyStore';
import { translations } from '../../locales/i18n';

export const NotificationsDrawer: React.FC = () => {
  const {
    language,
    isNotificationsOpen,
    openNotifications,
    notifications,
  } = useJourneyStore();

  const t = translations[language];

  if (!isNotificationsOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between animate-slide-left border-l border-[#E6E8EF]">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#E6E8EF]">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] text-[#F26F21] flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-[#0B2C5F] text-sm">
                {t.header_nav_notifications} (SMS / Email)
              </h3>
            </div>
            <button
              onClick={() => openNotifications(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Messages */}
          <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-140px)] pr-1">
            {notifications.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">
                {t.notif_empty}
              </p>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E6E8EF] space-y-2 hover:border-[#F26F21]/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      {item.channel === 'sms' ? (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#0B2C5F] text-white">
                          <MessageSquare className="w-2.5 h-2.5" />
                          <span>SMS Brandname</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#F26F21] text-white">
                          <Mail className="w-2.5 h-2.5" />
                          <span>Email Alert</span>
                        </span>
                      )}
                      <span className="text-[11px] font-bold text-[#0B2C5F]">
                        {item.sender}
                      </span>
                    </div>

                    <span className="text-[10px] text-slate-400 font-mono">
                      {language === 'vi' ? item.timestamp : (item.timestampEn || item.timestamp)}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-[#0B2C5F]">
                    {language === 'vi' ? item.title : (item.titleEn || item.title)}
                  </h4>

                  <p className="text-xs text-[#5B6475] leading-relaxed bg-white p-2.5 rounded-xl border border-slate-200/60 font-mono text-[11px]">
                    {language === 'vi' ? item.message : (item.messageEn || item.message)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-4 border-t border-[#E6E8EF] text-[11px] text-slate-400 text-center">
          {t.notif_footer}
        </div>
      </div>
    </div>
  );
};
