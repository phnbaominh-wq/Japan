import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  BookOpen,
  Volume2,
  CheckCircle2,
  XCircle,
  Award,
  ChevronRight,
  ArrowLeft,
  Check,
  Flame,
  Clock,
  Layers,
  Settings,
  HelpCircle,
  Play
} from 'lucide-react';
import { CourseUnit, CourseLesson, Exercise, UserAccount, DisplaySettings } from '../types';
import { JAPANESE_COURSE_CURRICULUM } from '../data/courseData';
import { playJapaneseSpeech, playSoundEffect } from '../utils/audio';
import { updateUserAccount } from '../utils/storage';

interface CourseViewProps {
  currentUser: UserAccount;
  displaySettings: DisplaySettings;
  onOpenSettingsModal: () => void;
  onUserUpdated: (user: UserAccount) => void;
}

export const CourseView: React.FC<CourseViewProps> = ({
  currentUser,
  displaySettings,
  onOpenSettingsModal,
  onUserUpdated
}) => {
  const [selectedLesson, setSelectedLesson] = useState<CourseLesson | null>(null);
  const [lessonState, setLessonState] = useState<'intro' | 'active' | 'complete'>('intro');
  const [currentExIndex, setCurrentExIndex] = useState<number>(0);

  // Exercise interaction states
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [constructedWords, setConstructedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [selectedJpPair, setSelectedJpPair] = useState<string | null>(null);
  const [selectedViPair, setSelectedViPair] = useState<string | null>(null);

  // Feedback state
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  // Start a lesson
  const handleStartLesson = (lesson: CourseLesson) => {
    setSelectedLesson(lesson);
    setLessonState('intro');
    setCurrentExIndex(0);
    resetExerciseState();
    playSoundEffect('click');
  };

  const handleBeginExercises = () => {
    setLessonState('active');
    initExercise(0);
    playSoundEffect('click');
  };

  const initExercise = (index: number) => {
    if (!selectedLesson) return;
    const ex = selectedLesson.exercises[index];
    if (!ex) return;

    resetExerciseState();

    if (ex.type === 'sentence_builder' && ex.options) {
      setAvailableWords([...ex.options].sort(() => Math.random() - 0.5));
      setConstructedWords([]);
    }

    // Auto play audio if present
    if (ex.audioText && displaySettings.autoPlayAudio) {
      setTimeout(() => {
        playJapaneseSpeech(ex.audioText!);
      }, 300);
    }
  };

  const resetExerciseState = () => {
    setSelectedOption(null);
    setConstructedWords([]);
    setAvailableWords([]);
    setMatchedPairs([]);
    setSelectedJpPair(null);
    setSelectedViPair(null);
    setFeedbackStatus('idle');
    setFeedbackMsg('');
  };

  const currentExercise: Exercise | undefined = selectedLesson?.exercises[currentExIndex];

  // Handle checking the user's answer
  const handleCheckAnswer = () => {
    if (!currentExercise) return;

    let isCorrect = false;

    if (currentExercise.type === 'multiple_choice' || currentExercise.type === 'listening' || currentExercise.type === 'fill_blank') {
      isCorrect = selectedOption === currentExercise.correctAnswer;
    } else if (currentExercise.type === 'sentence_builder') {
      const correctArr = Array.isArray(currentExercise.correctAnswer)
        ? currentExercise.correctAnswer
        : [currentExercise.correctAnswer];
      isCorrect = constructedWords.join('') === correctArr.join('');
    } else if (currentExercise.type === 'word_match') {
      isCorrect = matchedPairs.length === (currentExercise.pairs?.length || 0);
    } else if (currentExercise.type === 'dialogue') {
      isCorrect = true;
    }

    if (isCorrect) {
      setFeedbackStatus('correct');
      setFeedbackMsg(currentExercise.explanation || 'Tuyệt vời! Bạn đã trả lời hoàn toàn chính xác.');
      playSoundEffect('correct');
    } else {
      setFeedbackStatus('wrong');
      const correctStr = Array.isArray(currentExercise.correctAnswer)
        ? currentExercise.correctAnswer.join(' ')
        : currentExercise.correctAnswer;
      setFeedbackMsg(
        currentExercise.explanation || `Đáp án đúng là: ${correctStr}`
      );
      playSoundEffect('wrong');
    }
  };

  const handleNextExercise = () => {
    if (!selectedLesson) return;

    if (currentExIndex < selectedLesson.exercises.length - 1) {
      const nextIdx = currentExIndex + 1;
      setCurrentExIndex(nextIdx);
      initExercise(nextIdx);
    } else {
      // Completed the full lesson!
      setLessonState('complete');
      playSoundEffect('complete');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Update user completed lessons & XP
      const today = new Date().toISOString().split('T')[0];
      const isAlreadyCompleted = currentUser.completedLessonIds.includes(selectedLesson.id);
      const updatedCompleted = isAlreadyCompleted
        ? currentUser.completedLessonIds
        : [...currentUser.completedLessonIds, selectedLesson.id];

      const earnedXp = selectedLesson.xpReward;
      const updatedUser = updateUserAccount({
        id: currentUser.id,
        xp: currentUser.xp + earnedXp,
        completedLessonIds: updatedCompleted,
        lastStudyDate: today
      });
      onUserUpdated(updatedUser);
    }
  };

  // Word match interaction handler
  const handleSelectPairJp = (jp: string) => {
    playSoundEffect('click');
    if (selectedViPair) {
      // Check match
      const pair = currentExercise?.pairs?.find(p => p.jp === jp && p.vi === selectedViPair);
      if (pair) {
        setMatchedPairs(prev => [...prev, pair.id]);
        playSoundEffect('correct');
      } else {
        playSoundEffect('wrong');
      }
      setSelectedJpPair(null);
      setSelectedViPair(null);
    } else {
      setSelectedJpPair(jp);
    }
  };

  const handleSelectPairVi = (vi: string) => {
    playSoundEffect('click');
    if (selectedJpPair) {
      const pair = currentExercise?.pairs?.find(p => p.jp === selectedJpPair && p.vi === vi);
      if (pair) {
        setMatchedPairs(prev => [...prev, pair.id]);
        playSoundEffect('correct');
      } else {
        playSoundEffect('wrong');
      }
      setSelectedJpPair(null);
      setSelectedViPair(null);
    } else {
      setSelectedViPair(vi);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 md:py-8 space-y-6">
      {/* If in Main Roadmap View */}
      {!selectedLesson && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="washi-card rounded-2xl p-6 md:p-8 border border-[#E5D5C5] text-center relative overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/80 text-rose-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span>Khóa Học Tiếng Nhật Toàn Diện (N5 → N3)</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2C2825] tracking-tight">
              Lộ Trình Học & Giao Tiếp Đời Sống
            </h1>
            <p className="text-xs sm:text-sm text-[#6B5E52] max-w-2xl mx-auto mt-1.5">
              Học từ tốn, tích lũy vững chắc từng cấu trúc ngữ pháp và từ vựng thông dụng trong giao tiếp hàng ngày với đa dạng bài tập tương tác.
            </p>

            {/* Quick Display Setting & Audio bar */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-4 pt-3 border-t border-[#EFE8E1]">
              <button
                onClick={onOpenSettingsModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E5D5C5] text-xs font-semibold text-[#786C5E] hover:border-rose-300 hover:text-rose-600 transition-all shadow-xs"
              >
                <Settings className="w-3.5 h-3.5 text-rose-500" />
                <span>
                  Chế độ hiển thị: {displaySettings.showRomaji ? '🔤 Kèm Romaji' : '🎌 Chỉ tiếng Nhật'}
                </span>
              </button>

              <div className="flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
                <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                <span>Streak: {currentUser.streak} ngày liên tiếp</span>
              </div>
            </div>
          </div>

          {/* Units Curriculum Path */}
          <div className="space-y-8">
            {JAPANESE_COURSE_CURRICULUM.map((unit, uIdx) => {
              return (
                <div
                  key={unit.id}
                  className="washi-card rounded-3xl p-5 sm:p-7 border border-[#E5D5C5] shadow-xs space-y-4"
                >
                  {/* Unit Title Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8E1] pb-3.5">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-stone-900 text-white font-bold text-[11px]">
                          UNIT {unit.unitNumber}
                        </span>
                        <span className="text-xs font-semibold text-rose-700">
                          {unit.level}
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-[#2C2825]">
                        {unit.titleVi}
                      </h2>
                      <div className="font-jp text-xs text-[#8A7C6E]">
                        {unit.titleJp}
                      </div>
                    </div>

                    <p className="text-xs text-[#786C5E] max-w-sm">
                      {unit.descriptionVi}
                    </p>
                  </div>

                  {/* Lessons List in this Unit */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {unit.lessons.map(lesson => {
                      const isCompleted = currentUser.completedLessonIds.includes(lesson.id);
                      return (
                        <div
                          key={lesson.id}
                          onClick={() => handleStartLesson(lesson)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isCompleted
                              ? 'bg-emerald-50/50 border-emerald-200 hover:border-emerald-400 hover:shadow-sm'
                              : 'bg-white hover:bg-rose-50/50 border-[#E8DFD8] hover:border-rose-300 hover:shadow-md'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-[#2C2825]">
                                {lesson.titleVi}
                              </span>
                              {isCompleted && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-md">
                                  <Check className="w-3 h-3" />
                                  <span>Đã học</span>
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#786C5E] line-clamp-1">
                              {lesson.descriptionVi}
                            </p>
                            <div className="flex items-center gap-3 text-[11px] text-[#8A7C6E] pt-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-stone-400" />
                                <span>~{lesson.estimatedMinutes} phút</span>
                              </span>
                              <span className="flex items-center gap-1 text-amber-700 font-semibold">
                                <Sparkles className="w-3 h-3 text-amber-500" />
                                <span>+{lesson.xpReward} XP</span>
                              </span>
                            </div>
                          </div>

                          <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                            <Play className="w-4 h-4 fill-current" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* If Inside a Selected Lesson */}
      {selectedLesson && (
        <div className="space-y-6">
          {/* View: Lesson Intro / Grammar Overview */}
          {lessonState === 'intro' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="washi-card rounded-3xl p-6 sm:p-8 border border-[#E5D5C5] space-y-6 shadow-sm"
            >
              {/* Back Button */}
              <button
                onClick={() => setSelectedLesson(null)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-stone-900 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại lộ trình</span>
              </button>

              <div className="border-b border-[#EFE8E1] pb-4">
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
                  Chuẩn bị vào bài học
                </span>
                <h1 className="text-2xl font-bold text-[#2C2825] mt-1">
                  {selectedLesson.titleVi}
                </h1>
                <p className="text-sm text-[#786C5E] mt-1">
                  {selectedLesson.descriptionVi}
                </p>
              </div>

              {/* Grammar Note & Points */}
              {selectedLesson.grammarNote && (
                <div className="bg-rose-50/60 rounded-2xl p-5 border border-rose-100 space-y-4">
                  <h3 className="font-bold text-sm text-rose-950 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-rose-600" />
                    <span>{selectedLesson.grammarNote.title}</span>
                  </h3>

                  <div className="space-y-3">
                    {selectedLesson.grammarNote.points.map((pt, idx) => (
                      <div key={idx} className="bg-white/90 p-3.5 rounded-xl border border-rose-200/60 space-y-1.5">
                        <div className="font-bold text-xs text-rose-900">{pt.title}</div>
                        <p className="text-xs text-[#554B41] leading-relaxed">{pt.explanation}</p>
                        <div className="bg-[#FAF7F2] p-2 rounded-lg text-xs font-mono flex items-center justify-between">
                          <div>
                            <span className="font-jp font-bold text-stone-900 block">{pt.exampleJp}</span>
                            {displaySettings.showRomaji && (
                              <span className="text-[11px] text-rose-700 block">{pt.exampleRomaji}</span>
                            )}
                            <span className="text-[11px] text-stone-600">→ {pt.exampleVi}</span>
                          </div>
                          <button
                            onClick={() => playJapaneseSpeech(pt.exampleJp)}
                            className="p-1 text-stone-500 hover:text-rose-600"
                            title="Nghe ví dụ"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Vocabulary Preview */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-[#2C2825] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Từ vựng trọng tâm trong bài:</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedLesson.vocabulary.map((v, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white border border-[#E8DFD8] flex items-center justify-between"
                    >
                      <div>
                        <div className="font-jp font-bold text-sm text-[#1E293B]">{v.jp}</div>
                        {displaySettings.showRomaji && (
                          <div className="text-[11px] text-rose-700 font-mono">{v.romaji}</div>
                        )}
                        <div className="text-xs text-[#6B5E52]">{v.vi}</div>
                      </div>
                      <button
                        onClick={() => playJapaneseSpeech(v.jp)}
                        className="p-1.5 rounded-full text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Nghe phát âm"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Start Button */}
              <div className="pt-2 flex justify-center">
                <button
                  onClick={handleBeginExercises}
                  className="w-full max-w-md py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold text-base shadow-md hover:shadow-rose-600/30 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>Bắt Đầu Làm Bài Tập Tương Tác</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* View: Active Exercise Player */}
          {lessonState === 'active' && currentExercise && (
            <motion.div
              key={currentExIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Top Progress & Settings Bar */}
              <div className="washi-card rounded-2xl px-5 py-3.5 flex items-center justify-between border border-[#E5D5C5]">
                <button
                  onClick={() => setSelectedLesson(null)}
                  className="text-xs font-semibold text-stone-500 hover:text-stone-900"
                >
                  ✕ Thoát
                </button>

                {/* Progress Bar */}
                <div className="flex-1 max-w-xs sm:max-w-md mx-4">
                  <div className="w-full h-2.5 rounded-full bg-stone-200 overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full transition-all duration-300"
                      style={{
                        width: `${((currentExIndex + 1) / selectedLesson.exercises.length) * 100}%`
                      }}
                    />
                  </div>
                </div>

                <button
                  onClick={onOpenSettingsModal}
                  className="p-1 text-stone-500 hover:text-rose-600 rounded-lg hover:bg-stone-100"
                  title="Cài đặt hiển thị Romaji / Chỉ tiếng Nhật"
                >
                  <Settings className="w-4 h-4" />
                </button>
              </div>

              {/* Main Exercise Card */}
              <div className="washi-card rounded-3xl p-6 sm:p-8 border border-[#E5D5C5] shadow-lg space-y-6">
                {/* Prompt Header */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                    Câu {currentExIndex + 1} / {selectedLesson.exercises.length} •{' '}
                    {currentExercise.type === 'multiple_choice' && 'Trắc nghiệm'}
                    {currentExercise.type === 'word_match' && 'Nối cặp từ'}
                    {currentExercise.type === 'sentence_builder' && 'Sắp xếp câu'}
                    {currentExercise.type === 'fill_blank' && 'Điền trợ từ / từ vào chỗ trống'}
                    {currentExercise.type === 'listening' && 'Luyện nghe phát âm'}
                    {currentExercise.type === 'dialogue' && 'Hội thoại thực tế'}
                  </span>

                  <h2 className="text-lg sm:text-xl font-bold text-[#2C2825]">
                    {currentExercise.promptVi}
                  </h2>

                  {/* Optional Prompt Japanese with Audio */}
                  {currentExercise.promptJp && (
                    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center justify-between">
                      <div>
                        <div className="font-jp text-base font-bold text-[#1E293B]">
                          {currentExercise.promptJp}
                        </div>
                        {displaySettings.showRomaji && currentExercise.promptRomaji && (
                          <div className="text-xs text-rose-700 font-mono">
                            {currentExercise.promptRomaji}
                          </div>
                        )}
                      </div>
                      {currentExercise.audioText && (
                        <button
                          onClick={() => playJapaneseSpeech(currentExercise.audioText!)}
                          className="p-1.5 rounded-full text-stone-500 hover:text-rose-600 hover:bg-rose-50"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}

                  {/* Audio Listening Big Button */}
                  {currentExercise.type === 'listening' && currentExercise.audioText && (
                    <div className="py-4 text-center">
                      <button
                        onClick={() => playJapaneseSpeech(currentExercise.audioText!)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-600 text-white font-bold shadow-md hover:bg-rose-700 transition-all hover:scale-105"
                      >
                        <Volume2 className="w-5 h-5" />
                        <span>Bấm Để Nghe Lại Phát Âm</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Dynamic Exercise UI based on type */}

                {/* 1. Multiple Choice & Fill Blank & Listening Options */}
                {(currentExercise.type === 'multiple_choice' ||
                  currentExercise.type === 'fill_blank' ||
                  currentExercise.type === 'listening') &&
                  currentExercise.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {currentExercise.options.map((opt, idx) => (
                        <button
                          key={idx}
                          disabled={feedbackStatus !== 'idle'}
                          onClick={() => {
                            setSelectedOption(opt);
                            playSoundEffect('click');
                          }}
                          className={`p-4 rounded-2xl border text-left font-jp text-base font-bold transition-all ${
                            selectedOption === opt
                              ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-300 text-rose-950 shadow-xs'
                              : 'bg-white hover:bg-stone-50 border-[#E8DFD8] text-[#2C2825]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{opt}</span>
                            {selectedOption === opt && (
                              <Check className="w-4 h-4 text-rose-600" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                {/* 2. Word Matching Pairs */}
                {currentExercise.type === 'word_match' && currentExercise.pairs && (
                  <div className="space-y-4 pt-2">
                    <div className="grid grid-cols-2 gap-3">
                      {/* Left JP Column */}
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-rose-800 block text-center">
                          Tiếng Nhật (日本語)
                        </span>
                        {currentExercise.pairs.map(p => {
                          const isMatched = matchedPairs.includes(p.id);
                          const isSelected = selectedJpPair === p.jp;
                          return (
                            <button
                              key={p.id}
                              disabled={isMatched}
                              onClick={() => handleSelectPairJp(p.jp)}
                              className={`w-full p-3 rounded-xl border text-center font-jp text-sm font-bold transition-all ${
                                isMatched
                                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800 opacity-60 cursor-default'
                                  : isSelected
                                  ? 'bg-rose-50 border-rose-500 ring-2 ring-rose-300 text-rose-900'
                                  : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-800'
                              }`}
                            >
                              <div>{p.jp}</div>
                              {displaySettings.showRomaji && (
                                <div className="text-[10px] text-stone-500 font-mono">{p.romaji}</div>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Right VI Column */}
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-stone-800 block text-center">
                          Tiếng Việt
                        </span>
                        {currentExercise.pairs.map(p => {
                          const isMatched = matchedPairs.includes(p.id);
                          const isSelected = selectedViPair === p.vi;
                          return (
                            <button
                              key={p.id}
                              disabled={isMatched}
                              onClick={() => handleSelectPairVi(p.vi)}
                              className={`w-full p-3 rounded-xl border text-center text-xs font-semibold transition-all ${
                                isMatched
                                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800 opacity-60 cursor-default'
                                  : isSelected
                                  ? 'bg-rose-50 border-rose-500 ring-2 ring-rose-300 text-rose-900'
                                  : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-800'
                              }`}
                            >
                              {p.vi}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Sentence Builder / Word Bubble Constructor */}
                {currentExercise.type === 'sentence_builder' && (
                  <div className="space-y-4 pt-2">
                    {/* Sentence Drop Slot */}
                    <div className="min-h-[64px] p-3 rounded-2xl bg-stone-50 border-2 border-dashed border-stone-300 flex flex-wrap items-center gap-2">
                      {constructedWords.length === 0 ? (
                        <span className="text-xs text-stone-400 italic">
                          Chạm vào các từ bên dưới để ghép thành câu hoàn chỉnh
                        </span>
                      ) : (
                        constructedWords.map((word, idx) => (
                          <button
                            key={idx}
                            disabled={feedbackStatus !== 'idle'}
                            onClick={() => {
                              // Return word to pool
                              setConstructedWords(prev => prev.filter((_, i) => i !== idx));
                              setAvailableWords(prev => [...prev, word]);
                              playSoundEffect('click');
                            }}
                            className="px-3.5 py-2 rounded-xl bg-rose-600 text-white font-jp font-bold text-sm shadow-xs hover:bg-rose-700 transition-all"
                          >
                            {word}
                          </button>
                        ))
                      )}
                    </div>

                    {/* Word Bank Pool */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {availableWords.map((word, idx) => (
                        <button
                          key={idx}
                          disabled={feedbackStatus !== 'idle'}
                          onClick={() => {
                            setConstructedWords(prev => [...prev, word]);
                            setAvailableWords(prev => prev.filter((_, i) => i !== idx));
                            playSoundEffect('click');
                          }}
                          className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-[#1E293B] font-jp font-bold text-sm shadow-xs hover:border-rose-400 hover:bg-rose-50 transition-all"
                        >
                          {word}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Dialogue Roleplay Lines */}
                {currentExercise.type === 'dialogue' && currentExercise.dialogueLines && (
                  <div className="space-y-3 pt-2">
                    {currentExercise.dialogueLines.map((line, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-[#FFFDFB] border border-[#E8DFD8] flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <span className="text-[11px] font-bold text-rose-700 uppercase">
                            {line.speaker}:
                          </span>
                          <div className="font-jp text-base font-bold text-[#1E293B]">
                            {line.jp}
                          </div>
                          {displaySettings.showRomaji && (
                            <div className="text-xs text-rose-800 font-mono">{line.romaji}</div>
                          )}
                          <div className="text-xs text-[#6B5E52]">{line.vi}</div>
                        </div>
                        <button
                          onClick={() => playJapaneseSpeech(line.jp)}
                          className="p-2 rounded-full text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                          title="Nghe phát âm câu thoại"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Action / Feedback Banner */}
              <div className="washi-card rounded-2xl p-4 sm:p-5 border border-[#E5D5C5] shadow-md flex flex-wrap items-center justify-between gap-3">
                {feedbackStatus === 'idle' ? (
                  <>
                    <span className="text-xs text-stone-500 font-medium">
                      Hãy chọn hoặc sắp xếp đáp án trước khi bấm Kiểm tra
                    </span>
                    <button
                      onClick={handleCheckAnswer}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold text-sm shadow-sm hover:shadow-rose-600/30 hover:scale-[1.01] active:scale-[0.98] transition-all"
                    >
                      Kiểm Tra Đáp Án
                    </button>
                  </>
                ) : (
                  <div className="w-full space-y-3">
                    <div
                      className={`p-3.5 rounded-xl flex items-start gap-2.5 text-xs ${
                        feedbackStatus === 'correct'
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                          : 'bg-rose-100 text-rose-900 border border-rose-200'
                      }`}
                    >
                      {feedbackStatus === 'correct' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="font-bold text-sm mb-0.5">
                          {feedbackStatus === 'correct' ? 'Chính xác! ✨' : 'Chưa chính xác'}
                        </div>
                        <p>{feedbackMsg}</p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={handleNextExercise}
                        className="px-6 py-2.5 rounded-xl bg-stone-900 text-white font-bold text-sm hover:bg-black transition-all flex items-center gap-1.5 shadow-sm"
                      >
                        <span>
                          {currentExIndex < selectedLesson.exercises.length - 1
                            ? 'Câu Tiếp Theo'
                            : 'Hoàn Thành Bài Học'}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* View: Lesson Complete Trophy Screen */}
          {lessonState === 'complete' && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="washi-card rounded-3xl p-8 border border-[#E5D5C5] text-center space-y-6 shadow-xl max-w-lg mx-auto"
            >
              <div className="w-20 h-20 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-inner">
                <Award className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-[#2C2825]">
                  Tuyệt Vời! Đã Hoàn Thành Bài Học
                </h2>
                <p className="text-xs text-[#786C5E]">
                  Bạn đã nắm vững kiến thức bài "{selectedLesson.titleVi}".
                </p>
              </div>

              {/* Reward stats */}
              <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900">
                  <div className="text-xs text-amber-700">Điểm kinh nghiệm</div>
                  <div className="text-xl font-bold">+{selectedLesson.xpReward} XP</div>
                </div>
                <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-rose-900">
                  <div className="text-xs text-rose-700">Chuỗi ngày học</div>
                  <div className="text-xl font-bold">{currentUser.streak} Ngày 🔥</div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedLesson(null);
                  playSoundEffect('click');
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold text-sm shadow-md hover:scale-[1.01] active:scale-[0.98] transition-all"
              >
                Tiếp Tục Lộ Trình Khóa Học
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};
