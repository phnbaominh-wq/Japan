/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Flame, Bell, Heart, Volume2, Info } from 'lucide-react';
import { UserAccount, DisplaySettings, ReminderConfig } from './types';
import {
  getCurrentUser,
  getDisplaySettings,
  getReminderConfig,
  saveDisplaySettings,
  saveReminderConfig,
  updateUserAccount,
  setCurrentUserId
} from './utils/storage';
import { JAPANESE_MOTIVATIONAL_QUOTES } from './data/quotesData';

import { SakuraCanvas } from './components/SakuraCanvas';
import { FujiBackground } from './components/FujiBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar, NavTab } from './components/Navbar';

import { KanaWritingPractice } from './components/KanaWritingPractice';
import { KanaTableBrowser } from './components/KanaTableBrowser';
import { CourseView } from './components/CourseView';
import { PersonalRoadmap } from './components/PersonalRoadmap';
import { HistoryView } from './components/HistoryView';
import { AdminPortal } from './components/AdminPortal';

import { AuthModal } from './components/AuthModal';
import { DisplaySettingsModal } from './components/DisplaySettingsModal';
import { ReminderModal } from './components/ReminderModal';
import { playJapaneseSpeech, playSoundEffect } from './utils/audio';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserAccount>(() => getCurrentUser());
  const [displaySettings, setDisplaySettings] = useState<DisplaySettings>(() => getDisplaySettings());
  const [reminderConfig, setReminderConfig] = useState<ReminderConfig>(() => getReminderConfig());
  const [currentTab, setCurrentTab] = useState<NavTab>('practice');

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [reminderModalOpen, setReminderModalOpen] = useState(false);

  // Motivational Quote
  const [quoteIndex, setQuoteIndex] = useState(0);
  const currentQuote = JAPANESE_MOTIVATIONAL_QUOTES[quoteIndex % JAPANESE_MOTIVATIONAL_QUOTES.length];

  // Daily streak check on app launch
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (currentUser.lastStudyDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      const isConsecutive = currentUser.lastStudyDate === yesterday;
      const newStreak = isConsecutive ? currentUser.streak + 1 : (currentUser.streak > 0 ? currentUser.streak : 1);

      const updated = updateUserAccount({
        id: currentUser.id,
        streak: newStreak,
        lastStudyDate: today
      });
      setCurrentUser(updated);
    }
  }, []);

  const handleLogout = () => {
    // Switch to guest or default user
    setCurrentUserId('user_gdreed_admin');
    setCurrentUser(getCurrentUser());
    playSoundEffect('click');
  };

  return (
    <div className="min-h-screen relative bg-[#FAF7F2] text-[#2C2825] flex flex-col font-sans selection:bg-rose-200 selection:text-rose-900">
      {/* Interactive Custom Sakura Cursor */}
      <CustomCursor />

      {/* Atmospheric Background Layers */}
      <FujiBackground />
      <SakuraCanvas />

      {/* Sticky Header Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        currentUser={currentUser}
        displaySettings={displaySettings}
        reminderConfig={reminderConfig}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onOpenSettingsModal={() => setSettingsModalOpen(true)}
        onOpenReminderModal={() => setReminderModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Daily Motivation Floating Bar */}
      <aside aria-label="Châm ngôn tiếng Nhật mỗi ngày" className="w-full max-w-5xl mx-auto px-4 pt-3">
        <div className="p-2.5 sm:px-4 sm:py-2 rounded-2xl bg-white/70 backdrop-blur-xs border border-[#E8DFD8] shadow-2xs flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="font-bold text-rose-800 hidden sm:inline">
              Châm ngôn hôm nay:
            </span>
            <span className="font-jp font-semibold text-stone-900">
              {currentQuote.japanese}
            </span>
            {displaySettings.showRomaji && (
              <span className="text-stone-500 font-mono hidden md:inline">
                ({currentQuote.romaji})
              </span>
            )}
            <span className="text-stone-600 hidden lg:inline">
              — “{currentQuote.vietnamese}”
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => playJapaneseSpeech(currentQuote.japanese)}
              className="text-stone-400 hover:text-rose-600 p-1"
              title="Phát âm châm ngôn"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setQuoteIndex(prev => prev + 1);
                playSoundEffect('click');
              }}
              className="text-[11px] font-semibold text-rose-600 hover:underline"
            >
              Đổi câu khác 🌸
            </button>
          </div>
        </div>
      </aside>

      {/* Main Dynamic View Content */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          {currentTab === 'practice' && (
            <motion.div
              key="practice"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <KanaWritingPractice
                currentUser={currentUser}
                displaySettings={displaySettings}
                onOpenSettingsModal={() => setSettingsModalOpen(true)}
                onUserUpdated={setCurrentUser}
              />
            </motion.div>
          )}

          {currentTab === 'table' && (
            <motion.div
              key="table"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <KanaTableBrowser
                displaySettings={displaySettings}
                onSelectKanaForPractice={() => setCurrentTab('practice')}
              />
            </motion.div>
          )}

          {currentTab === 'course' && (
            <motion.div
              key="course"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <CourseView
                currentUser={currentUser}
                displaySettings={displaySettings}
                onOpenSettingsModal={() => setSettingsModalOpen(true)}
                onUserUpdated={setCurrentUser}
              />
            </motion.div>
          )}

          {currentTab === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <PersonalRoadmap
                currentUser={currentUser}
                onNavigateToPractice={() => setCurrentTab('practice')}
                onNavigateToCourse={() => setCurrentTab('course')}
              />
            </motion.div>
          )}

          {currentTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <HistoryView currentUser={currentUser} />
            </motion.div>
          )}

          {currentTab === 'admin' && currentUser.isAdmin && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <AdminPortal
                currentAdmin={currentUser}
                onSelectUserToView={() => setCurrentTab('history')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#E5D5C5]/80 bg-[#FAF7F2]/80 backdrop-blur-xs py-6 text-center text-xs text-[#8A7C6E] space-y-1 mt-12">
        <div className="flex items-center justify-center gap-1 font-semibold text-[#554B41]">
          <span>Road to Japan</span>
          <span>•</span>
          <span className="font-jp">日本の道</span>
          <span>•</span>
          <span>Chinh phục tiếng Nhật từ nền tảng</span>
        </div>
        <p className="text-[11px] text-stone-500">
          Thiết kế tối giản Nhật Bản với cánh hoa anh đào, núi Phú Sĩ và lộ trình học cá nhân hóa.
        </p>
      </footer>

      {/* Global Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={user => {
          setCurrentUser(user);
        }}
      />

      <DisplaySettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        settings={displaySettings}
        onUpdateSettings={setDisplaySettings}
      />

      <ReminderModal
        isOpen={reminderModalOpen}
        onClose={() => setReminderModalOpen(false)}
        config={reminderConfig}
        onUpdateConfig={setReminderConfig}
      />
    </div>
  );
}
