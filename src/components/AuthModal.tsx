import React, { useState } from 'react';
import { User, Lock, Sparkles, Shield, UserPlus, LogIn, CheckCircle2, Cloud, Globe } from 'lucide-react';
import { UserAccount } from '../types';
import { getUsers, saveUsers, setCurrentUserId, getCurrentUser } from '../utils/storage';
import { signInWithGoogle, syncFirebaseUserDoc } from '../firebase';
import { playSoundEffect } from '../utils/audio';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserAccount) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setIsGoogleLoading(true);
    try {
      const fbUser = await signInWithGoogle();
      const currentUserLocal = getCurrentUser();
      const syncedUser = await syncFirebaseUserDoc(fbUser, currentUserLocal);
      
      const users = getUsers();
      const existingIdx = users.findIndex(u => u.id === syncedUser.id);
      if (existingIdx >= 0) {
        users[existingIdx] = syncedUser;
      } else {
        users.push(syncedUser);
      }
      saveUsers(users);
      setCurrentUserId(syncedUser.id);

      playSoundEffect('complete');
      onLoginSuccess(syncedUser);
      onClose();
    } catch (err: unknown) {
      console.error('Firebase Google Auth error:', err);
      setErrorMsg('Không thể đăng nhập bằng Google. Vui lòng thử lại hoặc dùng tài khoản nội bộ.');
      playSoundEffect('wrong');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const users = getUsers();
    const cleanUser = username.trim();
    const found = users.find(
      u => u.username.toLowerCase() === cleanUser.toLowerCase() && u.password === password
    );

    if (found) {
      setCurrentUserId(found.id);
      playSoundEffect('correct');
      onLoginSuccess(found);
      onClose();
    } else {
      setErrorMsg('Tên đăng nhập hoặc mật khẩu không chính xác.');
      playSoundEffect('wrong');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.');
      return;
    }

    const users = getUsers();
    const cleanUser = username.trim();
    if (users.some(u => u.username.toLowerCase() === cleanUser.toLowerCase())) {
      setErrorMsg('Tên tài khoản này đã được sử dụng. Vui lòng chọn tên khác.');
      return;
    }

    const newUser: UserAccount & { password?: string } = {
      id: `user_${Date.now()}`,
      username: cleanUser,
      password: password.trim(),
      displayName: displayName.trim() || cleanUser,
      isAdmin: false,
      avatar: '🌸',
      createdAt: Date.now(),
      xp: 0,
      streak: 1,
      lastStudyDate: new Date().toISOString().split('T')[0],
      dailyGoalMinutes: 15,
      completedLessonIds: [],
      currentRoadmapStage: 1,
      customRoadmapNotes: 'Bắt đầu hành trình chinh phục tiếng Nhật'
    };

    users.push(newUser);
    saveUsers(users);
    setCurrentUserId(newUser.id);
    playSoundEffect('complete');
    onLoginSuccess(newUser);
    onClose();
  };

  const handleQuickLoginAdmin = () => {
    setUsername('Gdreed');
    setPassword('14121234');
    setIsRegister(false);
    playSoundEffect('click');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="washi-card max-w-md w-full rounded-3xl p-6 sm:p-8 border border-rose-200 shadow-2xl relative space-y-5"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 text-lg"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto text-xl shadow-inner">
            {isRegister ? <UserPlus className="w-6 h-6" /> : <LogIn className="w-6 h-6" />}
          </div>
          <h2 className="text-xl font-bold text-[#2C2825]">
            {isRegister ? 'Tạo Tài Khoản Học Viên Mới' : 'Đăng Nhập Road to Japan'}
          </h2>
          <p className="text-xs text-[#786C5E]">
            Mỗi tài khoản có lịch sử luyện viết và lộ trình học cá nhân riêng biệt.
          </p>
        </div>

        {/* Google Firebase Login Button */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isGoogleLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-white border border-stone-300 hover:border-rose-400 hover:bg-rose-50/40 text-stone-800 font-bold text-xs shadow-xs flex items-center justify-center gap-2.5 transition-all disabled:opacity-50"
          >
            {isGoogleLoading ? (
              <div className="w-4 h-4 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.16 0 9.97 0 12s.45 3.84 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
            )}
            <span>Đăng nhập với Google (Lưu đám mây Firebase)</span>
          </button>

          <div className="flex items-center gap-2 text-stone-400 text-[11px]">
            <div className="flex-1 h-px bg-stone-200" />
            <span>hoặc tài khoản cục bộ</span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>
        </div>

        {/* Quick Fill Admin Button */}
        <div className="p-3 bg-amber-50/80 rounded-2xl border border-amber-200/80 text-xs text-amber-900 flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-medium">
            <Shield className="w-4 h-4 text-amber-700" />
            <span>Tài khoản Admin: <strong>Gdreed</strong></span>
          </div>
          <button
            type="button"
            onClick={handleQuickLoginAdmin}
            className="px-2.5 py-1 rounded-lg bg-amber-200/80 hover:bg-amber-300 font-bold text-[11px] text-amber-950 transition-colors"
          >
            Điền nhanh
          </button>
        </div>

        {errorMsg && (
          <div className="p-2.5 rounded-xl bg-rose-100 border border-rose-300 text-rose-900 text-xs font-semibold text-center">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={isRegister ? handleRegister : handleLogin} className="space-y-3.5">
          {isRegister && (
            <div>
              <label className="text-xs font-bold text-[#4A3F35] block mb-1">
                Tên hiển thị:
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Ví dụ: Minh Sensei, Sakura..."
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E5D5C5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-[#4A3F35] block mb-1">
              Tên tài khoản (Username):
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="Nhập username..."
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E5D5C5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#4A3F35] block mb-1">
              Mật khẩu:
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="Nhập mật khẩu..."
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E5D5C5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold text-sm shadow-md hover:shadow-rose-600/30 hover:scale-[1.01] active:scale-[0.98] transition-all"
          >
            {isRegister ? 'Hoàn Tất Đăng Ký' : 'Đăng Nhập'}
          </button>
        </form>

        {/* Toggle Mode */}
        <div className="text-center pt-1 text-xs text-[#786C5E]">
          {isRegister ? (
            <span>
              Đã có tài khoản?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsRegister(false);
                  setErrorMsg(null);
                }}
                className="font-bold text-rose-600 hover:underline"
              >
                Đăng nhập ngay
              </button>
            </span>
          ) : (
            <span>
              Chưa có tài khoản?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsRegister(true);
                  setErrorMsg(null);
                }}
                className="font-bold text-rose-600 hover:underline"
              >
                Đăng ký tài khoản mới
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
