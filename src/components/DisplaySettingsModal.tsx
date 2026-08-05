import React from 'react';
import { Settings, Volume2, VolumeX, Eye, Sparkles, Check, Languages } from 'lucide-react';
import { DisplaySettings } from '../types';
import { saveDisplaySettings } from '../utils/storage';
import { playSoundEffect } from '../utils/audio';

interface DisplaySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: DisplaySettings;
  onUpdateSettings: (newSettings: DisplaySettings) => void;
}

export const DisplaySettingsModal: React.FC<DisplaySettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings
}) => {
  if (!isOpen) return null;

  const handleToggleRomaji = (show: boolean) => {
    const updated = { ...settings, showRomaji: show };
    onUpdateSettings(updated);
    saveDisplaySettings(updated);
    playSoundEffect('click');
  };

  const handleToggleAudio = (enabled: boolean) => {
    const updated = { ...settings, autoPlayAudio: enabled };
    onUpdateSettings(updated);
    saveDisplaySettings(updated);
    playSoundEffect('click');
  };

  const handleToggleSoundFX = (enabled: boolean) => {
    const updated = { ...settings, soundEffects: enabled };
    onUpdateSettings(updated);
    saveDisplaySettings(updated);
    playSoundEffect('click');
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
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2 text-stone-900 font-bold text-base">
            <Settings className="w-4 h-4 text-rose-600" />
            <span>Cài Đặt Chế Độ Học & Hiển Thị</span>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 text-lg"
          >
            ✕
          </button>
        </div>

        {/* Romaji vs Japanese Only Mode - Highlighted Requirement */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
            <Languages className="w-4 h-4 text-rose-500" />
            <span>Chế độ phiên âm trong bài học:</span>
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => handleToggleRomaji(true)}
              className={`p-3 rounded-2xl border text-left transition-all ${
                settings.showRomaji
                  ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-200 text-rose-950 shadow-xs'
                  : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-700'
              }`}
            >
              <div className="flex items-center justify-between font-bold text-xs">
                <span>🔤 Kèm Romaji</span>
                {settings.showRomaji && <Check className="w-3.5 h-3.5 text-rose-600" />}
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Tiếng Nhật kèm phiên âm La-tinh hỗ trợ ghi nhớ
              </p>
            </button>

            <button
              onClick={() => handleToggleRomaji(false)}
              className={`p-3 rounded-2xl border text-left transition-all ${
                !settings.showRomaji
                  ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-200 text-rose-950 shadow-xs'
                  : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-700'
              }`}
            >
              <div className="flex items-center justify-between font-bold text-xs">
                <span>🎌 Chỉ tiếng Nhật</span>
                {!settings.showRomaji && <Check className="w-3.5 h-3.5 text-rose-600" />}
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Ẩn toàn bộ Romaji để thử thách phản xạ chữ Nhật thuần túy
              </p>
            </button>
          </div>
        </div>

        {/* Audio Toggles */}
        <div className="space-y-2.5 pt-2 border-t border-stone-100">
          <label className="text-xs font-bold text-stone-700 block">
            Âm thanh & Phát âm chuẩn:
          </label>

          <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
            <div className="flex items-center gap-2 text-stone-800">
              <Volume2 className="w-4 h-4 text-rose-600" />
              <span>Tự động phát âm tiếng Nhật khi mở bài</span>
            </div>
            <input
              type="checkbox"
              checked={settings.autoPlayAudio}
              onChange={e => handleToggleAudio(e.target.checked)}
              className="rounded text-rose-600 focus:ring-rose-400 w-4 h-4 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
            <div className="flex items-center gap-2 text-stone-800">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Hiệu ứng âm thanh chuông khi làm bài</span>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEffects}
              onChange={e => handleToggleSoundFX(e.target.checked)}
              className="rounded text-rose-600 focus:ring-rose-400 w-4 h-4 cursor-pointer"
            />
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors shadow-xs"
        >
          Xác Nhận & Đóng Cài Đặt
        </button>
      </div>
    </div>
  );
};
