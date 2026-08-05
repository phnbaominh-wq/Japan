import React, { useState } from 'react';
import {
  ShieldAlert,
  Users,
  Award,
  BookOpen,
  CheckCircle2,
  Edit3,
  Flame,
  Search,
  Sparkles,
  Save,
  Check
} from 'lucide-react';
import { UserAccount, PracticeSessionResult } from '../types';
import { getUsers, saveUsers, getPracticeSessions, updateUserAccount } from '../utils/storage';
import { playSoundEffect } from '../utils/audio';

interface AdminPortalProps {
  currentAdmin: UserAccount;
  onSelectUserToView: (user: UserAccount) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  currentAdmin,
  onSelectUserToView
}) => {
  const [usersList, setUsersList] = useState(() => getUsers());
  const [allSessions] = useState<PracticeSessionResult[]>(() => getPracticeSessions());
  const [searchTerm, setSearchTerm] = useState('');
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState<string>('');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  const filteredUsers = usersList.filter(
    u =>
      u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.displayName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStartEdit = (user: UserAccount) => {
    setEditingUserId(user.id);
    setEditNotes(user.customRoadmapNotes || '');
    playSoundEffect('click');
  };

  const handleSaveUserNotes = (userId: string) => {
    const updated = updateUserAccount({
      id: userId,
      customRoadmapNotes: editNotes
    });
    setUsersList(getUsers());
    setEditingUserId(null);
    setSaveSuccessMsg(`Đã cập nhật lộ trình cho học viên!`);
    playSoundEffect('correct');
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 md:py-8 space-y-6">
      {/* Admin Header */}
      <div className="washi-card rounded-3xl p-6 sm:p-8 border border-rose-300 shadow-sm relative overflow-hidden bg-gradient-to-br from-rose-50/80 to-stone-50">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold uppercase tracking-wider">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Cổng Quản Trị Hệ Thống (Admin Sensei)</span>
            </div>
            <h1 className="text-2xl font-bold text-[#2C2825]">
              Quản Lý Người Dùng & Lộ Trình Toàn Bộ Học Viên
            </h1>
            <p className="text-xs sm:text-sm text-[#786C5E]">
              Đăng nhập với tư cách: <strong className="text-rose-700">@{currentAdmin.username}</strong> ({currentAdmin.displayName})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-white rounded-2xl border border-stone-200 text-center min-w-[90px]">
              <div className="text-[11px] text-stone-500 font-medium">Tổng học viên</div>
              <div className="text-xl font-bold text-stone-900">{usersList.length}</div>
            </div>
            <div className="p-3 bg-rose-100 rounded-2xl border border-rose-200 text-center min-w-[90px]">
              <div className="text-[11px] text-rose-800 font-medium">Tổng buổi luyện</div>
              <div className="text-xl font-bold text-rose-950">{allSessions.length}</div>
            </div>
          </div>
        </div>

        {saveSuccessMsg && (
          <div className="mt-4 p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-700" />
            <span>{saveSuccessMsg}</span>
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Tìm kiếm tài khoản học viên theo tên hoặc username..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5D5C5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
      </div>

      {/* Users Table / Cards */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-[#2C2825] flex items-center gap-2">
          <Users className="w-4 h-4 text-rose-600" />
          <span>Danh Sách Tài Khoản & Tiến Độ Học</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredUsers.map(u => {
            const userSessions = allSessions.filter(s => s.userId === u.id);
            const isEditing = editingUserId === u.id;

            return (
              <div
                key={u.id}
                className="washi-card rounded-2xl p-5 border border-[#E5D5C5] shadow-xs space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-xl">
                      {u.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm text-[#2C2825]">
                          {u.displayName}
                        </span>
                        {u.isAdmin && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] bg-rose-600 text-white font-bold">
                            Admin
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-stone-500 font-mono">@{u.username}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectUserToView(u)}
                    className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-rose-50 text-xs font-semibold text-stone-700 hover:text-rose-700 transition-colors"
                  >
                    Xem lịch sử
                  </button>
                </div>

                {/* Progress Details */}
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-[#EFE8E1] text-center text-xs">
                  <div>
                    <span className="text-stone-500 block text-[10px]">Chuỗi Streak</span>
                    <span className="font-bold text-amber-700">{u.streak} ngày 🔥</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[10px]">Tổng điểm XP</span>
                    <span className="font-bold text-rose-700">{u.xp} XP</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[10px]">Bài hoàn thành</span>
                    <span className="font-bold text-stone-900">{u.completedLessonIds.length} bài</span>
                  </div>
                </div>

                {/* Roadmap Notes & Guidance */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-stone-600 font-medium">
                    <span>Lộ trình & Định hướng:</span>
                    {!isEditing && (
                      <button
                        onClick={() => handleStartEdit(u)}
                        className="text-rose-600 hover:text-rose-800 flex items-center gap-1 text-[11px]"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Sửa ghi chú</span>
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-2 pt-1">
                      <textarea
                        value={editNotes}
                        onChange={e => setEditNotes(e.target.value)}
                        rows={2}
                        className="w-full p-2 rounded-xl border border-rose-300 bg-white text-xs focus:ring-1 focus:ring-rose-500"
                        placeholder="Nhập ghi chú định hướng lộ trình học cho học viên..."
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingUserId(null)}
                          className="px-2.5 py-1 rounded-lg text-xs text-stone-500 hover:bg-stone-100"
                        >
                          Hủy
                        </button>
                        <button
                          onClick={() => handleSaveUserNotes(u.id)}
                          className="px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white flex items-center gap-1"
                        >
                          <Save className="w-3 h-3" />
                          <span>Lưu</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-stone-700 bg-[#FAF7F2] p-2 rounded-xl border border-stone-200/80 italic text-[11px]">
                      {u.customRoadmapNotes || 'Chưa có ghi chú lộ trình riêng biệt.'}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
