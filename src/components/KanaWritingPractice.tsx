import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Volume2,
  PenTool,
  FileText,
  Sparkles,
  ChevronRight,
  Filter,
  Check,
  Award,
  Layers,
  HelpCircle,
  Save,
  BookOpen
} from 'lucide-react';
import { KanaItem, KanaScript, PracticeSessionResult, UserAccount, DisplaySettings } from '../types';
import { ALL_KANA_ITEMS, KANA_ROW_GROUPS } from '../data/kanaData';
import { WhiteboardCanvas } from './WhiteboardCanvas';
import { playJapaneseSpeech, playSoundEffect } from '../utils/audio';
import { savePracticeSession, updateUserAccount } from '../utils/storage';

interface KanaWritingPracticeProps {
  currentUser: UserAccount;
  displaySettings: DisplaySettings;
  onSessionSaved?: () => void;
  onOpenTableBrowser?: () => void;
  onOpenSettingsModal?: () => void;
  onUserUpdated?: (user: UserAccount) => void;
}

export const KanaWritingPractice: React.FC<KanaWritingPracticeProps> = ({
  currentUser,
  displaySettings,
  onSessionSaved,
  onOpenTableBrowser,
  onOpenSettingsModal,
  onUserUpdated
}) => {
  // Setup state
  const [practiceState, setPracticeState] = useState<'setup' | 'practicing' | 'review'>('setup');
  const [selectedScript, setSelectedScript] = useState<KanaScript | 'both'>('hiragana');
  const [practiceMode, setPracticeMode] = useState<'all' | 'custom'>('all');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['seion', 'dakuon', 'handakuon', 'yoon', 'special']);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>(['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa']);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [useWhiteboard, setUseWhiteboard] = useState<boolean>(true);

  // Active session state
  const [sessionQueue, setSessionQueue] = useState<KanaItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(0);

  // Review & Grading state
  const [reviewMarks, setReviewMarks] = useState<{ [id: string]: boolean }>({});
  const [manualCorrectInput, setManualCorrectInput] = useState<number>(0);
  const [manualWrongInput, setManualWrongInput] = useState<number>(0);
  const [sessionNotes, setSessionNotes] = useState<string>('');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  // Filter pool based on selected categories & rows
  const availableItems = useMemo(() => {
    return ALL_KANA_ITEMS.filter(k => selectedCategories.includes(k.category));
  }, [selectedCategories]);

  // Start Practice session
  const handleStartPractice = () => {
    let pool: KanaItem[] = [];

    if (practiceMode === 'all') {
      // Mode 1: Học hết bảng chữ cái (theo các danh mục đã tick)
      pool = [...availableItems];
    } else {
      // Mode 2: Chọn các chữ sẽ học
      if (selectedItemIds.length > 0) {
        pool = ALL_KANA_ITEMS.filter(k => selectedItemIds.includes(k.id));
      } else {
        // Fallback to row selection
        pool = ALL_KANA_ITEMS.filter(k => selectedRowIds.includes(k.row) || selectedRowIds.includes(k.category));
      }
    }

    if (pool.length === 0) {
      pool = ALL_KANA_ITEMS.slice(0, 5); // Fallback to basic row A
    }

    // Shuffle pool randomly
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setSessionQueue(shuffled);
    setCurrentIndex(0);
    setStartTime(Date.now());
    setPracticeState('practicing');
    setIsSaved(false);

    // Initialize all as correct by default for quick grading
    const initialMarks: { [id: string]: boolean } = {};
    shuffled.forEach(item => {
      initialMarks[item.id] = true;
    });
    setReviewMarks(initialMarks);
    setManualCorrectInput(shuffled.length);
    setManualWrongInput(0);

    playSoundEffect('click');
  };

  const handleNextCard = () => {
    playSoundEffect('click');
    if (currentIndex < sessionQueue.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Completed all items -> Move to Review & Grading Screen
      setPracticeState('review');
      playSoundEffect('complete');
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const currentItem = sessionQueue[currentIndex];

  // Auto-play audio if settings enabled
  useEffect(() => {
    if (practiceState === 'practicing' && currentItem && displaySettings.autoPlayAudio) {
      const char = selectedScript === 'katakana' ? currentItem.katakana : currentItem.hiragana;
      // Slight delay for smooth card entry
      const timer = setTimeout(() => {
        playJapaneseSpeech(char);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, practiceState, currentItem, selectedScript, displaySettings.autoPlayAudio]);

  // Handle self-grading toggle on review table
  const toggleMark = (id: string) => {
    playSoundEffect('click');
    setReviewMarks(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      // Recalculate counts
      const correct = Object.values(updated).filter(Boolean).length;
      setManualCorrectInput(correct);
      setManualWrongInput(sessionQueue.length - correct);
      return updated;
    });
  };

  const handleSaveResult = () => {
    const total = sessionQueue.length;
    const correct = Math.max(0, Math.min(total, manualCorrectInput));
    const wrong = total - correct;
    const accuracy = total > 0 ? Number(((correct / total) * 100).toFixed(1)) : 0;
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);

    const result: PracticeSessionResult = {
      id: `session_${Date.now()}`,
      userId: currentUser.id,
      username: currentUser.username,
      timestamp: Date.now(),
      script: selectedScript,
      mode: practiceMode,
      categoryFilter: selectedCategories,
      totalQuestions: total,
      correctCount: correct,
      wrongCount: wrong,
      accuracy,
      durationSeconds,
      itemsTested: sessionQueue.map(item => ({
        item,
        userMarkedCorrect: reviewMarks[item.id] ?? true
      })),
      usedWhiteboard: useWhiteboard,
      notes: sessionNotes || (practiceMode === 'all' ? 'Luyện toàn bộ bảng chữ cái' : 'Luyện chữ cái tự chọn')
    };

    savePracticeSession(result);
    setIsSaved(true);
    playSoundEffect('correct');

    // Award XP based on correct answers (5 XP per correct kana)
    const earnedXp = correct * 5;
    const today = new Date().toISOString().split('T')[0];
    const updatedUser = updateUserAccount({
      id: currentUser.id,
      xp: (currentUser.xp || 0) + earnedXp,
      lastStudyDate: today
    });
    if (onUserUpdated) onUserUpdated(updatedUser);

    if (onSessionSaved) onSessionSaved();
  };

  // Keyboard shortcut listener for active practice
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (practiceState !== 'practicing') return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        handleNextCard();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [practiceState, currentIndex, sessionQueue.length]);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 md:py-8">
      {/* View 1: Setup Screen */}
      {practiceState === 'setup' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header Banner */}
          <div className="washi-card rounded-2xl p-6 md:p-8 text-center relative overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-800 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span>Luyện Viết Bảng Chữ Cái Tiếng Nhật</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2C2825] tracking-tight mb-2">
              Bảng chữ cái Hiragana & Katakana
            </h1>
            <p className="text-sm md:text-base text-[#6B5E52] max-w-2xl mx-auto">
              Hệ thống sẽ hiển thị ngẫu nhiên các phiên âm La-tinh (Romaji). Bạn có thể viết ra giấy hoặc vẽ trên bảng điện tử, sau đó đối chiếu đáp án ở bảng tổng kết.
            </p>

            {onOpenTableBrowser && (
              <div className="mt-4 flex justify-center">
                <button
                  onClick={onOpenTableBrowser}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-white border border-[#E5D5C5] text-xs font-semibold text-[#786C5E] hover:text-rose-600 hover:border-rose-300 transition-all shadow-xs"
                >
                  <BookOpen className="w-3.5 h-3.5 text-rose-500" />
                  <span>Xem & Tra cứu toàn bộ bảng Hiragana / Katakana</span>
                </button>
              </div>
            )}
          </div>

          {/* Configuration Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Step 1: Chọn bảng chữ cái */}
            <div className="washi-card rounded-2xl p-5 border border-[#E5D5C5] space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#3B332C]">
                <div className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs font-bold">1</div>
                <span>Chọn bảng chữ cái cần luyện:</span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'hiragana', name: 'Hiragana', sub: 'Chữ mềm (ひらがな)' },
                  { id: 'katakana', name: 'Katakana', sub: 'Chữ cứng (カタカナ)' },
                  { id: 'both', name: 'Cả hai', sub: 'Tổng hợp 2 bảng' }
                ].map(script => (
                  <button
                    key={script.id}
                    onClick={() => {
                      setSelectedScript(script.id as KanaScript | 'both');
                      playSoundEffect('click');
                    }}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      selectedScript === script.id
                        ? 'bg-rose-500 text-white border-rose-600 shadow-sm'
                        : 'bg-white/80 hover:bg-white text-[#4A3F35] border-[#E8DFD8]'
                    }`}
                  >
                    <div className="font-bold text-sm">{script.name}</div>
                    <div className={`text-[11px] mt-0.5 ${selectedScript === script.id ? 'text-rose-100' : 'text-[#8A7C6E]'}`}>
                      {script.sub}
                    </div>
                  </button>
                ))}
              </div>

              {/* Mode 1 vs Mode 2 Selection */}
              <div className="pt-2 border-t border-[#EFE8E1]">
                <div className="flex items-center gap-2 text-sm font-bold text-[#3B332C] mb-2.5">
                  <div className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs font-bold">2</div>
                  <span>Chọn chế độ luyện tập:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      setPracticeMode('all');
                      playSoundEffect('click');
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      practiceMode === 'all'
                        ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-200'
                        : 'bg-white/80 hover:bg-white border-[#E8DFD8]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#2C2825]">Chế độ 1: Toàn bộ</span>
                      {practiceMode === 'all' && <Check className="w-4 h-4 text-rose-600" />}
                    </div>
                    <p className="text-xs text-[#786C5E] mt-1">
                      Học hết toàn bộ bảng chữ cái lần lượt xuất hiện ngẫu nhiên.
                    </p>
                  </button>

                  <button
                    onClick={() => {
                      setPracticeMode('custom');
                      playSoundEffect('click');
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      practiceMode === 'custom'
                        ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-200'
                        : 'bg-white/80 hover:bg-white border-[#E8DFD8]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#2C2825]">Chế độ 2: Tự chọn</span>
                      {practiceMode === 'custom' && <Check className="w-4 h-4 text-rose-600" />}
                    </div>
                    <p className="text-xs text-[#786C5E] mt-1">
                      Chỉ luyện các hàng hoặc các ký tự cụ thể mà bạn muốn ôn.
                    </p>
                  </button>
                </div>
              </div>

              {/* Tool Option: Paper vs Whiteboard Canvas */}
              <div className="pt-2 border-t border-[#EFE8E1]">
                <span className="text-xs font-semibold text-[#6B5E52] block mb-2">Công cụ viết chữ:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setUseWhiteboard(true)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                      useWhiteboard
                        ? 'bg-rose-50 border-rose-300 text-rose-800 shadow-xs'
                        : 'bg-white border-stone-200 text-stone-600'
                    }`}
                  >
                    <PenTool className="w-3.5 h-3.5 text-rose-500" />
                    <span>Bảng vẽ điện tử trên màn hình</span>
                  </button>

                  <button
                    onClick={() => setUseWhiteboard(false)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                      !useWhiteboard
                        ? 'bg-rose-50 border-rose-300 text-rose-800 shadow-xs'
                        : 'bg-white border-stone-200 text-stone-600'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-amber-600" />
                    <span>Tự viết ra giấy ngoài đời</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2: Bộ lọc âm (Cơ bản, Đục, Bán đục, Ghép, Âm dài/ngắn) */}
            <div className="washi-card rounded-2xl p-5 border border-[#E5D5C5] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#3B332C]">
                  <Filter className="w-4 h-4 text-rose-600" />
                  <span>Phân loại âm tiếng Nhật:</span>
                </div>
                <span className="text-xs text-rose-700 font-medium">
                  {availableItems.length} ký tự khả dụng
                </span>
              </div>

              {/* Category Checkboxes */}
              <div className="space-y-2">
                {[
                  { id: 'seion', name: 'Âm cơ bản (Seion - 46 chữ)', desc: 'Hàng A, Ka, Sa, Ta, Na, Ha, Ma, Ya, Ra, Wa, N' },
                  { id: 'dakuon', name: 'Âm đục (Dakuon - Tenten ゛)', desc: 'Ga, Za, Da, Ba' },
                  { id: 'handakuon', name: 'Âm bán đục (Handakuon - Maru ゜)', desc: 'Hàng Pa, Pi, Pu, Pe, Po' },
                  { id: 'yoon', name: 'Âm ghép (Yoon - Kya, Sha, Cha...)', desc: 'Kết hợp chữ nhỏ ya, yu, yo' },
                  { id: 'special', name: 'Âm ngắt & Âm dài (Sokuon & Chouon)', desc: 'Xử lý chữ っ nhỏ và trường âm kéo dài' }
                ].map(cat => {
                  const isChecked = selectedCategories.includes(cat.id);
                  return (
                    <label
                      key={cat.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-rose-50/70 border-rose-200 text-[#2C2825]'
                          : 'bg-white/60 border-[#E8DFD8] text-[#786C5E] opacity-75'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {
                          if (isChecked) {
                            if (selectedCategories.length > 1) {
                              setSelectedCategories(selectedCategories.filter(c => c !== cat.id));
                            }
                          } else {
                            setSelectedCategories([...selectedCategories, cat.id]);
                          }
                          playSoundEffect('click');
                        }}
                        className="mt-0.5 rounded text-rose-600 focus:ring-rose-400"
                      />
                      <div className="flex-1 text-xs">
                        <span className="font-semibold text-sm text-[#2C2825] block">{cat.name}</span>
                        <span className="text-[#8A7C6E]">{cat.desc}</span>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* If in Mode 2 (Custom), show Row selector */}
              {practiceMode === 'custom' && (
                <div className="pt-3 border-t border-[#EFE8E1] space-y-2">
                  <span className="text-xs font-bold text-[#4A3F35] block">
                    Chọn các hàng bạn muốn luyện tập:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {KANA_ROW_GROUPS.map(group => {
                      const isSelected = selectedRowIds.includes(group.id);
                      return (
                        <button
                          key={group.id}
                          onClick={() => {
                            if (isSelected) {
                              if (selectedRowIds.length > 1) {
                                setSelectedRowIds(selectedRowIds.filter(r => r !== group.id));
                              }
                            } else {
                              setSelectedRowIds([...selectedRowIds, group.id]);
                            }
                            playSoundEffect('click');
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                            isSelected
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                          }`}
                        >
                          {group.nameVi.split(' ')[0]} {group.nameVi.split(' ')[1] || ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Big Start Button */}
          <div className="flex justify-center pt-2">
            <button
              onClick={handleStartPractice}
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold text-base shadow-lg shadow-rose-600/25 hover:shadow-rose-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Bắt Đầu Luyện Viết Ngay</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* View 2: Active Practice Session */}
      {practiceState === 'practicing' && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Top Session Progress Bar */}
          <div className="washi-card rounded-2xl px-5 py-3.5 flex items-center justify-between border border-[#E5D5C5]">
            <div className="flex items-center gap-2 text-xs font-bold text-[#6B5E52]">
              <span className="text-rose-600 font-bold text-sm">
                Chữ {currentIndex + 1} / {sessionQueue.length}
              </span>
              <span>•</span>
              <span className="uppercase text-stone-500">
                {selectedScript === 'both' ? 'Hiragana / Katakana' : selectedScript}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Progress pill indicator */}
              <div className="w-28 sm:w-40 h-2 rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-rose-500 rounded-full transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / sessionQueue.length) * 100}%` }}
                />
              </div>

              <button
                onClick={() => {
                  if (window.confirm('Bạn có chắc muốn thoát buổi luyện tập này?')) {
                    setPracticeState('setup');
                  }
                }}
                className="text-xs text-stone-500 hover:text-red-600 font-medium transition-colors"
              >
                Thoát
              </button>
            </div>
          </div>

          {/* Main Flashcard & Whiteboard Area */}
          <div className={`grid grid-cols-1 ${useWhiteboard ? 'lg:grid-cols-2' : ''} gap-6 items-center`}>
            {/* Left Prompt Card */}
            <div className="washi-card rounded-3xl p-6 sm:p-10 border border-[#E5D5C5] shadow-lg text-center flex flex-col items-center justify-between min-h-[380px] sm:min-h-[420px]">
              <div className="w-full flex items-center justify-between text-xs text-[#8A7C6E]">
                <span className="font-semibold uppercase tracking-wider">
                  Phiên âm La-tinh (Romaji)
                </span>
                <button
                  onClick={() => {
                    const char = selectedScript === 'katakana' ? currentItem.katakana : currentItem.hiragana;
                    playJapaneseSpeech(char);
                  }}
                  className="flex items-center gap-1 text-rose-600 hover:text-rose-700 bg-rose-50 px-2 py-1 rounded-full text-xs font-medium transition-colors"
                  title="Nghe phát âm chuẩn"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Nghe âm</span>
                </button>
              </div>

              {/* Big Centered Romaji Prompt */}
              <div className="my-6">
                <motion.div
                  key={currentItem.id + currentIndex}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="font-cinzel text-6xl sm:text-8xl font-extrabold text-[#1E293B] tracking-wide select-none"
                >
                  {currentItem.romaji}
                </motion.div>

                {currentItem.vietnameseSound && (
                  <p className="text-xs sm:text-sm text-rose-700 font-medium mt-2">
                    Âm đọc: [{currentItem.vietnameseSound}]
                  </p>
                )}

                <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                  <PenTool className="w-3 h-3 text-amber-700" />
                  <span>
                    {useWhiteboard
                      ? 'Hãy vẽ chữ Nhật tương ứng lên bảng trắng bên phải'
                      : 'Hãy viết chữ Nhật tương ứng ra giấy của bạn'}
                  </span>
                </div>
              </div>

              {/* Next Button */}
              <div className="w-full flex flex-col items-center gap-2">
                <button
                  onClick={handleNextCard}
                  className="w-full max-w-sm py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold text-base shadow-md hover:shadow-rose-600/30 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>
                    {currentIndex < sessionQueue.length - 1 ? 'Xong, Chữ Tiếp Theo' : 'Hoàn Thành & Kiểm Tra Đáp Án'}
                  </span>
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="text-[11px] text-[#A89F91]">
                  Mẹo: Nhấn phím <kbd className="px-1.5 py-0.5 bg-stone-100 border rounded text-[10px]">Space</kbd> hoặc <kbd className="px-1.5 py-0.5 bg-stone-100 border rounded text-[10px]">Enter</kbd> để chuyển tiếp nhanh
                </span>
              </div>
            </div>

            {/* Right Whiteboard (if enabled) */}
            {useWhiteboard && (
              <div className="w-full flex justify-center">
                <WhiteboardCanvas
                  currentKana={currentItem}
                  scriptMode={selectedScript === 'katakana' ? 'katakana' : 'hiragana'}
                  showGuidelineDefault={false}
                />
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* View 3: Review & Self-Grading Comparative Table */}
      {practiceState === 'review' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          {/* Completion Celebration Card */}
          <div className="washi-card rounded-3xl p-6 sm:p-8 border border-[#E5D5C5] text-center relative overflow-hidden">
            <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3 shadow-inner">
              <Award className="w-8 h-8" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#2C2825]">
              Đã Hoàn Thành Buổi Luyện Viết!
            </h2>
            <p className="text-sm text-[#6B5E52] max-w-xl mx-auto mt-1">
              Hãy đối chiếu các chữ bạn đã viết ra giấy (hoặc trên bảng vẽ) với đáp án chuẩn bên dưới. Đánh dấu hoặc nhập số câu đúng để lưu vào lịch sử học tập.
            </p>

            {/* Score Stats Summary */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mt-5 pt-4 border-t border-[#EFE8E1]">
              <div className="bg-white/90 p-3 rounded-xl border border-[#E8DFD8]">
                <div className="text-xs text-[#8A7C6E]">Tổng số chữ</div>
                <div className="text-xl font-bold text-[#2C2825]">{sessionQueue.length}</div>
              </div>

              <div className="bg-emerald-50/90 p-3 rounded-xl border border-emerald-200">
                <div className="text-xs text-emerald-800">Số câu đúng</div>
                <div className="text-xl font-bold text-emerald-700">{manualCorrectInput}</div>
              </div>

              <div className="bg-rose-50/90 p-3 rounded-xl border border-rose-200">
                <div className="text-xs text-rose-800">Tỷ lệ chính xác</div>
                <div className="text-xl font-bold text-rose-700">
                  {sessionQueue.length > 0
                    ? `${((manualCorrectInput / sessionQueue.length) * 100).toFixed(0)}%`
                    : '100%'}
                </div>
              </div>
            </div>
          </div>

          {/* Self-Grade Manual Input Bar */}
          <div className="washi-card rounded-2xl p-4 sm:p-5 border border-[#E5D5C5] flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-sm font-bold text-[#3B332C] block">
                Tự nhập kết quả điểm số:
              </span>
              <p className="text-xs text-[#786C5E]">
                Bạn có thể tick chọn ở từng dòng trong bảng bên dưới HOẶC tự điền số câu đúng/sai tại đây:
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <label className="text-xs font-semibold text-emerald-700">Đúng:</label>
                <input
                  type="number"
                  min="0"
                  max={sessionQueue.length}
                  value={manualCorrectInput}
                  onChange={e => {
                    const val = parseInt(e.target.value) || 0;
                    const clamped = Math.max(0, Math.min(sessionQueue.length, val));
                    setManualCorrectInput(clamped);
                    setManualWrongInput(sessionQueue.length - clamped);
                  }}
                  className="w-16 px-2 py-1 rounded-lg border border-emerald-300 bg-emerald-50/60 font-bold text-emerald-800 text-center text-sm"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <label className="text-xs font-semibold text-rose-700">Sai:</label>
                <input
                  type="number"
                  min="0"
                  max={sessionQueue.length}
                  value={manualWrongInput}
                  onChange={e => {
                    const val = parseInt(e.target.value) || 0;
                    const clamped = Math.max(0, Math.min(sessionQueue.length, val));
                    setManualWrongInput(clamped);
                    setManualCorrectInput(sessionQueue.length - clamped);
                  }}
                  className="w-16 px-2 py-1 rounded-lg border border-rose-300 bg-rose-50/60 font-bold text-rose-800 text-center text-sm"
                />
              </div>
            </div>
          </div>

          {/* Comparative Answer Table (Bảng đối chiếu đáp án) */}
          <div className="washi-card rounded-2xl border border-[#E5D5C5] overflow-hidden shadow-sm">
            <div className="p-4 bg-[#F8F4EE] border-b border-[#E8DFD8] flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#2C2825] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600" />
                <span>Bảng Đối Chiếu Đáp Án (Phiên âm & Chữ Nhật Tương Ứng)</span>
              </h3>
              <span className="text-xs text-[#8A7C6E]">
                Nhấn vào dòng để đánh dấu Đúng / Sai
              </span>
            </div>

            <div className="overflow-x-auto max-h-[480px]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FAF7F2] text-[#786C5E] text-xs font-bold uppercase sticky top-0 border-b border-[#E8DFD8] z-10">
                  <tr>
                    <th className="py-3 px-4 w-12 text-center">STT</th>
                    <th className="py-3 px-4">Romaji</th>
                    <th className="py-3 px-4">Hiragana</th>
                    <th className="py-3 px-4">Katakana</th>
                    <th className="py-3 px-4">Phát âm & Từ ví dụ</th>
                    <th className="py-3 px-4 text-center w-28">Đánh giá</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8E1]">
                  {sessionQueue.map((item, idx) => {
                    const isCorrect = reviewMarks[item.id] ?? true;
                    return (
                      <tr
                        key={item.id + idx}
                        onClick={() => toggleMark(item.id)}
                        className={`transition-colors cursor-pointer ${
                          isCorrect ? 'hover:bg-emerald-50/40' : 'bg-rose-50/30 hover:bg-rose-50/60'
                        }`}
                      >
                        <td className="py-3.5 px-4 text-center text-xs text-[#8A7C6E] font-medium">
                          {idx + 1}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-base text-[#1E293B]">
                          {item.romaji}
                        </td>
                        <td className="py-3.5 px-4 font-jp text-2xl font-bold text-rose-600">
                          {item.hiragana}
                        </td>
                        <td className="py-3.5 px-4 font-jp text-2xl font-bold text-indigo-600">
                          {item.katakana}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                playJapaneseSpeech(item.hiragana);
                              }}
                              className="p-1 rounded-full text-stone-500 hover:text-rose-600 hover:bg-rose-50"
                              title="Nghe phát âm"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                            <div className="text-xs">
                              {item.exampleWord && (
                                <span className="text-[#6B5E52]">
                                  <span className="font-semibold text-[#2C2825]">{item.exampleWord.japanese}</span> ({item.exampleWord.meaningVi})
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              isCorrect
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Đúng</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Cần luyện lại</span>
                              </>
                            )}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Notes input & Save Action */}
          <div className="washi-card rounded-2xl p-5 border border-[#E5D5C5] space-y-4">
            <div>
              <label className="text-xs font-bold text-[#4A3F35] block mb-1.5">
                Ghi chú cho buổi học này (tùy chọn):
              </label>
              <input
                type="text"
                placeholder="Ví dụ: Cần chú ý nét móc chữ sa và chi, nét gấp khúc chữ ku..."
                value={sessionNotes}
                onChange={e => setSessionNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D5C5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                onClick={() => {
                  setPracticeState('setup');
                  playSoundEffect('click');
                }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 font-medium text-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Luyện Tập Lại Bảng Khác</span>
              </button>

              <button
                onClick={handleSaveResult}
                disabled={isSaved}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white shadow-md transition-all ${
                  isSaved
                    ? 'bg-emerald-600 cursor-default'
                    : 'bg-gradient-to-r from-rose-600 to-pink-600 hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Đã Lưu Vào Lịch Sử Học Tập!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Lưu Kết Quả Vào Mục Lịch Sử</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
