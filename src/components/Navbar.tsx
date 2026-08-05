import React, { useState } from 'react';
import {
  PenTool,
  BookOpen,
  Compass,
  History,
  Shield,
  Bell,
  Settings,
  Flame,
  Sparkles,
  User,
  LogOut,
  ChevronDown,
  Layers,
  GraduationCap
} from 'lucide-react';
import { UserAccount, DisplaySettings, ReminderConfig } from '../types';
import { playSoundEffect } from '../utils/audio';

export type NavTab = 'practice' | 'table' | 'course' | 'roadmap' | 'history' | 'admin';

interface NavbarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  currentUser: UserAccount;
  displaySettings: DisplaySettings;
  reminderConfig: ReminderConfig;
  onOpenAuthModal: () => void;
  onOpenSettingsModal: () => void;
  onOpenReminderModal: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  currentUser,
  displaySettings,
  reminderConfig,
  onOpenAuthModal,
  onOpenSettingsModal,
  onOpenReminderModal,
  onLogout
}) => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode; adminOnly?: boolean }[] = [
    { id: 'practice', label: 'Luyện Viết Chữ', icon: <PenTool className="w-4 h-4" /> },
    { id: 'table', label: 'Bảng Chữ Cái', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'course', label: 'Khóa Học Tiếng Nhật', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'roadmap', label: 'Lộ Trình Của Tôi', icon: <Compass className="w-4 h-4" /> },
    { id: 'history', label: 'Lịch Sử Học', icon: <History className="w-4 h-4" /> },
    { id: 'admin', label: 'Quản Trị Admin', icon: <Shield className="w-4 h-4" />, adminOnly: true }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E5D5C5]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div
          onClick={() => {
            onSelectTab('practice');
            playSoundEffect('click');
          }}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          {/* Japanese Sakura Crest Icon */}
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <span className="font-jp-serif text-lg font-bold">日</span>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-cinzel text-base sm:text-lg font-bold tracking-tight text-[#2C2825] group-hover:text-rose-600 transition-colors">
                Road to Japan
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-100 text-rose-800 font-semibold font-jp">
                道
              </span>
            </div>
            <span className="text-[10px] text-[#8A7C6E] block -mt-0.5 font-medium tracking-wide">
              Học Tiếng Nhật & Bảng Chữ Cái
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(item => {
            if (item.adminOnly && !currentUser.isAdmin) return null;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  playSoundEffect('click');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-rose-50 text-rose-700 font-bold border border-rose-200/80 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/70'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons & User Status */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Quick Romaji Setting Toggle Pill */}
          <button
            onClick={onOpenSettingsModal}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#E5D5C5] text-xs font-semibold text-[#6B5E52] hover:border-rose-300 hover:text-rose-600 shadow-xs transition-all"
            title="Tùy chỉnh chế độ Romaji / Chỉ tiếng Nhật"
          >
            <Settings className="w-3.5 h-3.5 text-rose-500" />
            <span className="hidden sm:inline">
              {displaySettings.showRomaji ? '🔤 Kèm Romaji' : '🎌 Chỉ tiếng Nhật'}
            </span>
          </button>

          {/* Smart Reminder Bell */}
          <button
            onClick={onOpenReminderModal}
            className={`p-2 rounded-xl border transition-all relative ${
              reminderConfig.enabled
                ? 'bg-rose-50 border-rose-200 text-rose-600'
                : 'bg-white border-stone-200 text-stone-500 hover:bg-stone-50'
            }`}
            title="Nhắc nhở thông minh hàng ngày"
          >
            <Bell className="w-4 h-4" />
            {reminderConfig.enabled && (
              <span className="w-2 h-2 rounded-full bg-rose-600 absolute top-1 right-1" />
            )}
          </button>

          {/* Streak Flame Badge */}
          <div
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs font-bold shadow-xs"
            title={`${currentUser.streak} ngày học liên tiếp`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span>{currentUser.streak}</span>
          </div>

          {/* User Profile / Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-1.5 p-1 sm:px-2.5 sm:py-1.5 rounded-xl bg-white border border-[#E5D5C5] hover:border-rose-300 shadow-xs transition-all"
            >
              <span className="text-base sm:text-lg">{currentUser.avatar}</span>
              <span className="hidden md:inline font-bold text-xs text-[#2C2825] max-w-[90px] truncate">
                {currentUser.displayName}
              </span>
              <ChevronDown className="w-3 h-3 text-stone-400" />
            </button>

            {userDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-56 washi-card rounded-2xl p-2 border border-rose-200 shadow-xl z-50 space-y-1 text-xs"
                onClick={() => setUserDropdownOpen(false)}
              >
                <div className="p-2.5 border-b border-stone-100">
                  <div className="font-bold text-stone-900">{currentUser.displayName}</div>
                  <div className="text-[11px] text-stone-500">@{currentUser.username}</div>
                  {currentUser.isAdmin && (
                    <div className="text-[10px] font-bold text-rose-600 mt-1">
                      🛡️ Quyền Quản Trị Viên
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onSelectTab('roadmap')}
                  className="w-full flex items-center gap-2 p-2 rounded-xl text-left hover:bg-stone-50 text-stone-700"
                >
                  <Compass className="w-3.5 h-3.5 text-rose-500" />
                  <span>Lộ trình học cá nhân</span>
                </button>

                <button
                  onClick={() => onSelectTab('history')}
                  className="w-full flex items-center gap-2 p-2 rounded-xl text-left hover:bg-stone-50 text-stone-700"
                >
                  <History className="w-3.5 h-3.5 text-rose-500" />
                  <span>Lịch sử luyện tập</span>
                </button>

                <button
                  onClick={onOpenAuthModal}
                  className="w-full flex items-center gap-2 p-2 rounded-xl text-left hover:bg-stone-50 text-stone-700"
                >
                  <User className="w-3.5 h-3.5 text-rose-500" />
                  <span>Chuyển tài khoản / Đăng ký</span>
                </button>

                <button
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 p-2 rounded-xl text-left hover:bg-rose-50 text-rose-700 font-semibold"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Horizontal Bar */}
      <div className="lg:hidden flex items-center overflow-x-auto px-4 py-2 border-t border-[#E5D5C5]/60 gap-1.5 no-scrollbar bg-[#FAF7F2]">
        {navItems.map(item => {
          if (item.adminOnly && !currentUser.isAdmin) return null;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectTab(item.id);
                playSoundEffect('click');
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white text-stone-600 border border-stone-200'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
