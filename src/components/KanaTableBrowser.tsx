import React, { useState } from 'react';
import { Volume2, Sparkles, BookOpen, Layers } from 'lucide-react';
import { KanaItem, KanaScript, DisplaySettings } from '../types';
import { SEION_KANA, DAKUON_KANA, HANDAKUON_KANA, YOON_KANA, SPECIAL_KANA_RULES } from '../data/kanaData';
import { playJapaneseSpeech, playSoundEffect } from '../utils/audio';

interface KanaTableBrowserProps {
  displaySettings: DisplaySettings;
  onSelectKanaForPractice?: (item: KanaItem) => void;
}

export const KanaTableBrowser: React.FC<KanaTableBrowserProps> = ({
  displaySettings,
  onSelectKanaForPractice
}) => {
  const [activeScript, setActiveScript] = useState<KanaScript>('hiragana');
  const [activeTab, setActiveTab] = useState<'seion' | 'dakuon' | 'handakuon' | 'yoon' | 'special'>('seion');
  const [activeModalKana, setActiveModalKana] = useState<KanaItem | null>(null);

  const getDataset = () => {
    switch (activeTab) {
      case 'seion':
        return SEION_KANA;
      case 'dakuon':
        return DAKUON_KANA;
      case 'handakuon':
        return HANDAKUON_KANA;
      case 'yoon':
        return YOON_KANA;
      case 'special':
        return SPECIAL_KANA_RULES;
    }
  };

  const currentDataset = getDataset();

  const handleTileClick = (item: KanaItem) => {
    playSoundEffect('click');
    const char = activeScript === 'katakana' ? item.katakana : item.hiragana;
    playJapaneseSpeech(char);
    setActiveModalKana(item);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="washi-card rounded-2xl p-6 border border-[#E5D5C5] text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Bảng Tra Cứu & Phát Âm Chuẩn</span>
        </div>
        <h2 className="text-2xl font-bold text-[#2C2825]">
          Bảng Chữ Cái Tiếng Nhật Toàn Diện
        </h2>
        <p className="text-xs sm:text-sm text-[#786C5E] max-w-xl mx-auto mt-1">
          Bao gồm đầy đủ Hiragana & Katakana, Âm cơ bản (Seion), Âm đục (Dakuon), Âm bán đục (Handakuon), Âm ghép (Yoon), Âm ngắt và Trường âm kéo dài.
        </p>

        {/* Script Switcher */}
        <div className="flex justify-center mt-5">
          <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200">
            <button
              onClick={() => {
                setActiveScript('hiragana');
                playSoundEffect('click');
              }}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeScript === 'hiragana'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Hiragana (Chữ mềm ひらがな)
            </button>
            <button
              onClick={() => {
                setActiveScript('katakana');
                playSoundEffect('click');
              }}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeScript === 'katakana'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Katakana (Chữ cứng カタカナ)
            </button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { id: 'seion', name: 'Âm cơ bản (46 chữ)' },
          { id: 'dakuon', name: 'Âm đục (Tenten ゛)' },
          { id: 'handakuon', name: 'Âm bán đục (Maru ゜)' },
          { id: 'yoon', name: 'Âm ghép (Yoon)' },
          { id: 'special', name: 'Âm ngắt & Âm dài (Trường âm)' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as typeof activeTab);
              playSoundEffect('click');
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-white/80 hover:bg-white text-[#4A3F35] border border-[#E8DFD8]'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Kana Tile Matrix */}
      <div className="washi-card rounded-2xl p-5 sm:p-6 border border-[#E5D5C5]">
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
          {currentDataset.map(item => {
            const char = activeScript === 'katakana' ? item.katakana : item.hiragana;
            return (
              <button
                key={item.id}
                onClick={() => handleTileClick(item)}
                className="group p-3 rounded-xl bg-white hover:bg-rose-50/80 border border-[#E8DFD8] hover:border-rose-300 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center relative overflow-hidden"
              >
                {/* Character */}
                <span className="font-jp text-3xl font-bold text-[#1E293B] group-hover:text-rose-600 transition-colors">
                  {char}
                </span>

                {/* Romaji (controlled by display settings if enabled) */}
                {displaySettings.showRomaji ? (
                  <span className="text-xs font-semibold text-[#786C5E] group-hover:text-rose-700 mt-1">
                    {item.romaji}
                  </span>
                ) : (
                  <span className="text-[10px] text-stone-300 group-hover:text-stone-500 mt-1">
                    •••
                  </span>
                )}

                {/* Quick Audio Icon Hover */}
                <span className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 text-rose-500 transition-opacity">
                  <Volume2 className="w-3 h-3" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail Modal Popover for Selected Kana */}
      {activeModalKana && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveModalKana(null)}
        >
          <div
            className="washi-card max-w-sm w-full rounded-2xl p-6 border border-rose-200 shadow-2xl relative text-center space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-2 text-xs text-stone-500 font-semibold uppercase">
              <span>Chi tiết ký tự</span>
              <button
                onClick={() => setActiveModalKana(null)}
                className="text-stone-400 hover:text-stone-700 text-base"
              >
                ✕
              </button>
            </div>

            {/* Big Dual Display */}
            <div className="flex items-center justify-center gap-6 py-2">
              <div className="text-center">
                <span className="text-xs text-rose-600 font-semibold block mb-1">Hiragana</span>
                <span className="font-jp text-5xl font-bold text-[#1E293B]">
                  {activeModalKana.hiragana}
                </span>
              </div>
              <div className="h-12 w-px bg-stone-200" />
              <div className="text-center">
                <span className="text-xs text-indigo-600 font-semibold block mb-1">Katakana</span>
                <span className="font-jp text-5xl font-bold text-[#1E293B]">
                  {activeModalKana.katakana}
                </span>
              </div>
            </div>

            <div className="bg-stone-50 p-3 rounded-xl border border-stone-200">
              <div className="text-lg font-bold text-[#1E293B]">
                {activeModalKana.romaji}
              </div>
              {activeModalKana.vietnameseSound && (
                <div className="text-xs text-rose-700 font-medium">
                  Phát âm tương đương: [{activeModalKana.vietnameseSound}]
                </div>
              )}
            </div>

            {activeModalKana.exampleWord && (
              <div className="text-xs text-left bg-rose-50/70 p-3 rounded-xl border border-rose-100">
                <span className="font-bold text-rose-900 block mb-1">Từ vựng mẫu:</span>
                <div className="font-semibold text-stone-900 text-sm">
                  {activeModalKana.exampleWord.japanese} ({activeModalKana.exampleWord.romaji})
                </div>
                <div className="text-stone-600">
                  Nghĩa: {activeModalKana.exampleWord.meaningVi}
                </div>
              </div>
            )}

            {activeModalKana.tip && (
              <p className="text-xs text-stone-500 italic">
                Mẹo nhớ: {activeModalKana.tip}
              </p>
            )}

            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => {
                  const char = activeScript === 'katakana' ? activeModalKana.katakana : activeModalKana.hiragana;
                  playJapaneseSpeech(char);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors shadow-xs"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Nghe phát âm chuẩn</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
