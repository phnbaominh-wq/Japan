import React from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  Lock,
  Flame,
  Clock,
  Target,
  Compass,
  ArrowRight,
  User,
  GraduationCap
} from 'lucide-react';
import { UserAccount } from '../types';
import { JAPANESE_COURSE_CURRICULUM } from '../data/courseData';

interface PersonalRoadmapProps {
  currentUser: UserAccount;
  onNavigateToPractice?: () => void;
  onNavigateToCourse?: () => void;
}

export const PersonalRoadmap: React.FC<PersonalRoadmapProps> = ({
  currentUser,
  onNavigateToPractice,
  onNavigateToCourse
}) => {
  const totalLessons = JAPANESE_COURSE_CURRICULUM.reduce((acc, u) => acc + u.lessons.length, 0);
  const completedCount = currentUser.completedLessonIds.length;
  const progressPercent = totalLessons > 0 ? Math.min(100, Math.round((completedCount / totalLessons) * 100)) : 0;

  const STAGES = [
    {
      stageNumber: 1,
      level: 'Khởi đầu (Foundations)',
      title: 'Làm chủ Bảng Chữ Cái & Ngữ Âm Chuẩn',
      description: 'Thành thạo 46 chữ cái Hiragana, Katakana, âm đục (Dakuon), âm ghép (Yoon) và âm ngắt/âm dài.',
      target: 'Phản xạ viết và đọc không cần suy nghĩ trong 3 giây',
      estimatedDays: '7 - 14 ngày',
      isCompleted: completedCount >= 2
    },
    {
      stageNumber: 2,
      level: 'JLPT N5 (Sơ cấp 1)',
      title: 'Giao Tiếp Cơ Bản & Đời Sống Hàng Ngày',
      description: 'Chào hỏi, giới thiệu bản thân, chỉ định vị trí, mua sắm (Ikura), đếm giờ phút và gọi món tại nhà hàng Nhật.',
      target: 'Nắm vững 150 từ vựng và 20 mẫu ngữ pháp thiết yếu',
      estimatedDays: '30 - 45 ngày',
      isCompleted: completedCount >= 4
    },
    {
      stageNumber: 3,
      level: 'JLPT N4 (Sơ trung cấp)',
      title: 'Diễn Đạt Linh Hoạt & Đời Sống Thực Tế',
      description: 'Làm chủ thể Te (て) nối câu, thể Nai (ない) xin đừng, thể Ta (た) trải nghiệm, hỏi đường đi tàu điện và khám bệnh.',
      target: 'Tự tin du lịch tự túc hoặc sinh sống tại Nhật Bản',
      estimatedDays: '60 - 90 ngày',
      isCompleted: completedCount >= 6
    },
    {
      stageNumber: 4,
      level: 'JLPT N3 (Trung cấp & Giao tiếp tự nhiên)',
      title: 'Giao Tiếp Tự Nhiên & Môi Trường Công Sở',
      description: 'Văn hóa chào hỏi công ty (Otsukaresama desu), kính ngữ cơ bản, trình bày quan điểm cá nhân và phỏng vấn việc làm.',
      target: 'Đủ điều kiện làm việc trong doanh nghiệp Nhật Bản',
      estimatedDays: '90 - 120 ngày',
      isCompleted: completedCount >= 7
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 md:py-8 space-y-6">
      {/* Header Profile Summary */}
      <div className="washi-card rounded-3xl p-6 sm:p-8 border border-[#E5D5C5] shadow-sm relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-rose-100 border border-rose-200 flex items-center justify-center text-3xl shadow-inner">
              {currentUser.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#2C2825]">
                  {currentUser.displayName}
                </h1>
                {currentUser.isAdmin && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                    Admin
                  </span>
                )}
              </div>
              <p className="text-xs text-[#786C5E] mt-0.5">
                Tài khoản: @{currentUser.username} • Lộ trình cá nhân hóa
              </p>
              {currentUser.customRoadmapNotes && (
                <p className="text-xs text-rose-800 font-medium italic mt-1">
                  “{currentUser.customRoadmapNotes}”
                </p>
              )}
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-center min-w-[90px]">
              <div className="flex items-center justify-center gap-1 text-xs text-amber-800 font-semibold">
                <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                <span>Streak</span>
              </div>
              <div className="text-lg font-bold text-amber-950 mt-0.5">
                {currentUser.streak} Ngày
              </div>
            </div>

            <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 text-center min-w-[90px]">
              <div className="flex items-center justify-center gap-1 text-xs text-rose-800 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                <span>Tổng XP</span>
              </div>
              <div className="text-lg font-bold text-rose-950 mt-0.5">
                {currentUser.xp} XP
              </div>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-6 pt-5 border-t border-[#EFE8E1] space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#4A3F35]">
            <span>Tiến độ hoàn thành lộ trình tổng thể</span>
            <span className="text-rose-700">{progressPercent}% ({completedCount} / {totalLessons} bài học)</span>
          </div>
          <div className="w-full h-3 rounded-full bg-stone-200 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stage-by-Stage Roadmap Timeline */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#2C2825] flex items-center gap-2">
            <Compass className="w-5 h-5 text-rose-600" />
            <span>Các Cột Mốc Trong Lộ Trình Của Bạn</span>
          </h2>
          <span className="text-xs text-[#786C5E]">Học vững chắc • Không vội vàng</span>
        </div>

        <div className="space-y-4">
          {STAGES.map((st, idx) => {
            return (
              <motion.div
                key={st.stageNumber}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className={`washi-card rounded-2xl p-5 sm:p-6 border transition-all ${
                  st.isCompleted
                    ? 'bg-emerald-50/40 border-emerald-200/80 shadow-xs'
                    : 'border-[#E5D5C5] shadow-xs'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-xl">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          st.isCompleted
                            ? 'bg-emerald-600 text-white'
                            : 'bg-stone-800 text-white'
                        }`}
                      >
                        Giai đoạn {st.stageNumber}
                      </span>
                      <span className="text-xs font-semibold text-rose-700">
                        {st.level}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#2C2825] pt-0.5">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B5E52] leading-relaxed">
                      {st.description}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#786C5E]">
                      <div className="flex items-center gap-1">
                        <Target className="w-3.5 h-3.5 text-rose-500" />
                        <span>Mục tiêu: {st.target}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        <span>Thời lượng khuyến nghị: {st.estimatedDays}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    {st.isCompleted ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Đã đạt chuẩn</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                        <span>Đang thực hiện</span>
                      </span>
                    )}

                    {st.stageNumber === 1 && onNavigateToPractice && (
                      <button
                        onClick={onNavigateToPractice}
                        className="mt-2 text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                      >
                        <span>Luyện viết bảng chữ cái</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {st.stageNumber > 1 && onNavigateToCourse && (
                      <button
                        onClick={onNavigateToCourse}
                        className="mt-2 text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                      >
                        <span>Vào làm bài tập</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
