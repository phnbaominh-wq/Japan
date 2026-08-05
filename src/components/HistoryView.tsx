import React, { useState, useMemo } from 'react';
import {
  History,
  CheckCircle2,
  XCircle,
  Calendar,
  Clock,
  Award,
  PenTool,
  FileText,
  Filter,
  Trash2,
  BookOpen
} from 'lucide-react';
import { UserAccount, PracticeSessionResult } from '../types';
import { getPracticeSessions } from '../utils/storage';

interface HistoryViewProps {
  currentUser: UserAccount;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ currentUser }) => {
  const [sessions, setSessions] = useState<PracticeSessionResult[]>(() => getPracticeSessions());
  const [filterScript, setFilterScript] = useState<string>('all');

  // If user is Admin, they can see all, else only current user's history
  const userSessions = useMemo(() => {
    let list = currentUser.isAdmin
      ? sessions
      : sessions.filter(s => s.userId === currentUser.id);

    if (filterScript !== 'all') {
      list = list.filter(s => s.script === filterScript);
    }
    return list;
  }, [sessions, currentUser, filterScript]);

  const stats = useMemo(() => {
    if (userSessions.length === 0) return { totalSessions: 0, avgAccuracy: 0, totalQuestions: 0, totalCorrect: 0 };
    const totalSessions = userSessions.length;
    const totalQuestions = userSessions.reduce((acc, s) => acc + s.totalQuestions, 0);
    const totalCorrect = userSessions.reduce((acc, s) => acc + s.correctCount, 0);
    const avgAccuracy = totalQuestions > 0 ? ((totalCorrect / totalQuestions) * 100).toFixed(1) : '0';

    return { totalSessions, avgAccuracy, totalQuestions, totalCorrect };
  }, [userSessions]);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 md:py-8 space-y-6">
      {/* Header Banner */}
      <div className="washi-card rounded-3xl p-6 sm:p-8 border border-[#E5D5C5] shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold uppercase tracking-wider">
              <History className="w-3.5 h-3.5" />
              <span>Nhật Ký & Thống Kê Học Tập</span>
            </div>
            <h1 className="text-2xl font-bold text-[#2C2825]">
              Lịch Sử Luyện Viết Bảng Chữ Cái
            </h1>
            <p className="text-xs sm:text-sm text-[#786C5E]">
              {currentUser.isAdmin
                ? 'Tài khoản Admin: Đang hiển thị toàn bộ lịch sử của tất cả học viên'
                : `Hồ sơ học tập của @${currentUser.username}`}
            </p>
          </div>

          {/* Aggregate Metrics */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="p-3 bg-white rounded-2xl border border-stone-200 text-center min-w-[80px]">
              <div className="text-[11px] text-stone-500 font-medium">Số buổi luyện</div>
              <div className="text-lg font-bold text-stone-900">{stats.totalSessions}</div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-center min-w-[80px]">
              <div className="text-[11px] text-emerald-700 font-medium">Chính xác TB</div>
              <div className="text-lg font-bold text-emerald-800">{stats.avgAccuracy}%</div>
            </div>

            <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 text-center min-w-[80px]">
              <div className="text-[11px] text-rose-700 font-medium">Tổng số chữ</div>
              <div className="text-lg font-bold text-rose-800">{stats.totalQuestions}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-stone-600 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-stone-500" />
            Lọc theo:
          </span>
          {['all', 'hiragana', 'katakana', 'both'].map(f => (
            <button
              key={f}
              onClick={() => setFilterScript(f)}
              className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                filterScript === f
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
              }`}
            >
              {f === 'all' && 'Tất cả'}
              {f === 'hiragana' && 'Hiragana'}
              {f === 'katakana' && 'Katakana'}
              {f === 'both' && 'Tổng hợp'}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions History List */}
      {userSessions.length === 0 ? (
        <div className="washi-card rounded-2xl p-12 text-center border border-[#E5D5C5] space-y-3">
          <BookOpen className="w-10 h-10 text-stone-300 mx-auto" />
          <h3 className="text-base font-bold text-stone-700">Chưa có lịch sử học tập</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Hãy bắt đầu một buổi luyện viết bảng chữ cái Hiragana hoặc Katakana để theo dõi tiến độ tại đây.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {userSessions.map(session => {
            const dateStr = new Date(session.timestamp).toLocaleString('vi-VN', {
              dateStyle: 'medium',
              timeStyle: 'short'
            });

            return (
              <div
                key={session.id}
                className="washi-card rounded-2xl p-4 sm:p-5 border border-[#E5D5C5] hover:border-rose-300 transition-all shadow-xs flex flex-wrap items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-stone-900 bg-stone-100 px-2 py-0.5 rounded-md">
                      {session.script === 'both'
                        ? 'Hiragana & Katakana'
                        : session.script.toUpperCase()}
                    </span>
                    <span className="text-rose-700 font-medium">
                      {session.mode === 'all' ? 'Toàn bộ bảng chữ cái' : 'Chữ cái tự chọn'}
                    </span>
                    {currentUser.isAdmin && (
                      <span className="text-xs text-purple-700 bg-purple-50 px-2 py-0.5 rounded font-mono">
                        👤 @{session.username}
                      </span>
                    )}
                    <span className="text-stone-400">•</span>
                    <span className="flex items-center gap-1 text-stone-500">
                      <Calendar className="w-3 h-3" />
                      <span>{dateStr}</span>
                    </span>
                  </div>

                  {session.notes && (
                    <p className="text-xs text-[#5C5046] italic">
                      “{session.notes}”
                    </p>
                  )}

                  <div className="flex items-center gap-2 text-[11px] text-[#8A7C6E]">
                    {session.usedWhiteboard ? (
                      <span className="flex items-center gap-1 text-rose-700">
                        <PenTool className="w-3 h-3" />
                        <span>Bảng vẽ điện tử</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-amber-800">
                        <FileText className="w-3 h-3" />
                        <span>Viết ra giấy</span>
                      </span>
                    )}
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{session.durationSeconds} giây</span>
                    </span>
                  </div>
                </div>

                {/* Score Stats */}
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-emerald-700 font-bold flex items-center gap-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {session.correctCount} đúng
                      </span>
                      <span className="text-rose-700 font-bold flex items-center gap-0.5">
                        <XCircle className="w-3.5 h-3.5" />
                        {session.wrongCount} sai
                      </span>
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">
                      Tổng {session.totalQuestions} ký tự
                    </div>
                  </div>

                  <div
                    className={`px-3 py-1.5 rounded-xl font-bold text-sm text-center min-w-[65px] ${
                      session.accuracy >= 90
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : session.accuracy >= 70
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-rose-100 text-rose-900 border border-rose-300'
                    }`}
                  >
                    {session.accuracy}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
