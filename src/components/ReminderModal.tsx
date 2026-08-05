import React, { useState } from 'react';
import { Bell, Clock, Target, Flame, Sparkles, Check, ShieldCheck } from 'lucide-react';
import { ReminderConfig } from '../types';
import { JAPANESE_MOTIVATIONAL_QUOTES } from '../data/quotesData';
import { saveReminderConfig } from '../utils/storage';
import { playSoundEffect } from '../utils/audio';

interface ReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ReminderConfig;
  onUpdateConfig: (newConfig: ReminderConfig) => void;
}

export const ReminderModal: React.FC<ReminderModalProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateConfig
}) => {
  const [enabled, setEnabled] = useState(config.enabled);
  const [time, setTime] = useState(config.time || '20:00');
  const [goalMinutes, setGoalMinutes] = useState(config.dailyGoalMinutes || 15);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [permissionStatus, setPermissionStatus] = useState<string>(
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'default'
  );

  if (!isOpen) return null;

  const currentQuote = JAPANESE_MOTIVATIONAL_QUOTES[quoteIdx % JAPANESE_MOTIVATIONAL_QUOTES.length];

  const handleRequestPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const res = await Notification.requestPermission();
        setPermissionStatus(res);
        if (res === 'granted') {
          new Notification('Road to Japan 🌸', {
            body: 'Đã kích hoạt nhắc nhở thông minh! Hãy duy trì chuỗi học tập mỗi ngày nhé.',
            icon: '/favicon.ico'
          });
        }
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const handleSave = () => {
    const updated: ReminderConfig = {
      enabled,
      time,
      dailyGoalMinutes: goalMinutes,
      notificationsAllowed: permissionStatus === 'granted'
    };
    onUpdateConfig(updated);
    saveReminderConfig(updated);
    playSoundEffect('correct');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="washi-card max-w-md w-full rounded-3xl p-6 sm:p-7 border border-rose-200 shadow-2xl relative space-y-5"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2 text-stone-900 font-bold text-base">
            <Bell className="w-4 h-4 text-rose-600" />
            <span>Hệ Thống Nhắc Nhở Thông Minh Hàng Ngày</span>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 text-lg"
          >
            ✕
          </button>
        </div>

        {/* Daily Motivation Quote Box */}
        <div className="bg-rose-50/70 p-3.5 rounded-2xl border border-rose-200/80 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-rose-800 uppercase">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-rose-600" />
              Châm ngôn duy trì động lực mỗi ngày:
            </span>
            <button
              type="button"
              onClick={() => {
                setQuoteIdx(prev => prev + 1);
                playSoundEffect('click');
              }}
              className="text-rose-600 hover:underline"
            >
              Đổi câu khác
            </button>
          </div>
          <div className="font-jp font-bold text-sm text-stone-900">
            {currentQuote.japanese}
          </div>
          <div className="text-xs text-rose-900 font-mono">
            {currentQuote.romaji}
          </div>
          <p className="text-xs text-stone-600 italic">
            “{currentQuote.vietnamese}” — {currentQuote.author}
          </p>
        </div>

        {/* Form Settings */}
        <div className="space-y-4 text-xs">
          {/* Toggle Enable */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-stone-200">
            <div className="space-y-0.5">
              <span className="font-bold text-stone-800 block text-sm">
                Bật nhắc nhở thông minh
              </span>
              <p className="text-stone-500 text-[11px]">
                Nhắc nhở học tập để không bị gián đoạn chuỗi Streak
              </p>
            </div>
            <input
              type="checkbox"
              checked={enabled}
              onChange={e => setEnabled(e.target.checked)}
              className="w-4 h-4 rounded text-rose-600 focus:ring-rose-400 cursor-pointer"
            />
          </div>

          {/* Daily Time Picker */}
          <div>
            <label className="font-bold text-stone-700 block mb-1.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              <span>Thời gian nhắc nhở mỗi ngày:</span>
            </label>
            <input
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 bg-white font-bold text-stone-800 text-sm focus:ring-2 focus:ring-rose-400"
            />
          </div>

          {/* Daily Target Minutes */}
          <div>
            <label className="font-bold text-stone-700 block mb-1.5 flex items-center gap-1">
              <Target className="w-3.5 h-3.5 text-rose-600" />
              <span>Mục tiêu rèn luyện mỗi ngày:</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 15, 20].map(mins => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setGoalMinutes(mins)}
                  className={`py-2 rounded-xl border font-bold text-xs transition-all ${
                    goalMinutes === mins
                      ? 'bg-rose-600 text-white border-rose-700 shadow-xs'
                      : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {mins} phút
                </button>
              ))}
            </div>
          </div>

          {/* Browser Notification Permission */}
          {permissionStatus !== 'granted' && (
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
              <div className="text-amber-900 text-[11px]">
                Cho phép thông báo đẩy trên trình duyệt
              </div>
              <button
                type="button"
                onClick={handleRequestPermission}
                className="px-2.5 py-1 rounded-lg bg-amber-200 text-amber-950 font-bold text-[11px] hover:bg-amber-300 transition-colors"
              >
                Cấp quyền
              </button>
            </div>
          )}
        </div>

        <button
          onClick={handleSave}
          className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors shadow-xs"
        >
          Lưu Cài Đặt Nhắc Nhở
        </button>
      </div>
    </div>
  );
};
