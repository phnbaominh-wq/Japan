import { UserAccount, PracticeSessionResult, DisplaySettings, ReminderConfig } from '../types';
import { savePracticeSessionToFirestore, saveUserToFirestore } from '../firebase';

const USERS_STORAGE_KEY = 'road_to_japan_users';
const CURRENT_USER_ID_KEY = 'road_to_japan_current_user_id';
const SESSIONS_STORAGE_KEY = 'road_to_japan_sessions';
const SETTINGS_STORAGE_KEY = 'road_to_japan_display_settings';
const REMINDER_STORAGE_KEY = 'road_to_japan_reminder_config';

// Pre-seeded Admin & Demo Learner accounts
const DEFAULT_USERS: (UserAccount & { password?: string })[] = [
  {
    id: 'user_admin_gdreed',
    username: 'Gdreed',
    password: '14121234',
    displayName: 'Gdreed (Admin Sensei)',
    isAdmin: true,
    avatar: '🌸',
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
    xp: 2850,
    streak: 18,
    lastStudyDate: new Date().toISOString().split('T')[0],
    dailyGoalMinutes: 20,
    completedLessonIds: ['u1_l1', 'u1_l2', 'u2_l1', 'u3_l1', 'u4_l1'],
    currentRoadmapStage: 5,
    customRoadmapNotes: 'Quản trị viên hệ thống & Người hướng dẫn lộ trình tiếng Nhật'
  },
  {
    id: 'user_sakura_learner',
    username: 'SakuraHana',
    password: '123',
    displayName: 'Sakura Learner',
    isAdmin: false,
    avatar: '🎋',
    createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
    xp: 450,
    streak: 5,
    lastStudyDate: new Date().toISOString().split('T')[0],
    dailyGoalMinutes: 15,
    completedLessonIds: ['u1_l1', 'u1_l2'],
    currentRoadmapStage: 2,
    customRoadmapNotes: 'Mục tiêu: Đạt N5 trong 3 tháng và giao tiếp đời sống'
  }
];

const DEFAULT_SETTINGS: DisplaySettings = {
  showRomaji: true, // Kèm phiên âm La-tinh theo mặc định cho người mới học, có thể tắt
  autoPlayAudio: true,
  soundEffects: true,
  strokeGuideline: true
};

const DEFAULT_REMINDER: ReminderConfig = {
  enabled: true,
  time: '20:00',
  dailyGoalMinutes: 15,
  notificationsAllowed: false
};

// Seed sample session history
const DEFAULT_SESSIONS: PracticeSessionResult[] = [
  {
    id: 'sess_sample_1',
    userId: 'user_sakura_learner',
    username: 'SakuraHana',
    timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
    script: 'hiragana',
    mode: 'all',
    totalQuestions: 46,
    correctCount: 42,
    wrongCount: 4,
    accuracy: 91.3,
    durationSeconds: 180,
    itemsTested: [],
    usedWhiteboard: false,
    notes: 'Luyện viết ra giấy toàn bộ bảng chữ cái Hiragana'
  },
  {
    id: 'sess_sample_2',
    userId: 'user_admin_gdreed',
    username: 'Gdreed',
    timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000,
    script: 'katakana',
    mode: 'custom',
    categoryFilter: ['dakuon', 'handakuon', 'yoon'],
    totalQuestions: 25,
    correctCount: 25,
    wrongCount: 0,
    accuracy: 100,
    durationSeconds: 120,
    itemsTested: [],
    usedWhiteboard: true,
    notes: 'Luyện âm đục và âm ghép trên bảng vẽ điện tử'
  }
];

export function getUsers(): (UserAccount & { password?: string })[] {
  if (typeof window === 'undefined') return DEFAULT_USERS;
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    const parsed = JSON.parse(raw);
    // Ensure Gdreed always exists with correct credentials
    const hasAdmin = parsed.some((u: UserAccount) => u.username === 'Gdreed');
    if (!hasAdmin) {
      parsed.push(DEFAULT_USERS[0]);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return DEFAULT_USERS;
  }
}

export function saveUsers(users: (UserAccount & { password?: string })[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

export function getCurrentUser(): UserAccount {
  const users = getUsers();
  if (typeof window === 'undefined') return users[0];
  try {
    const currentId = localStorage.getItem(CURRENT_USER_ID_KEY);
    const user = users.find(u => u.id === currentId);
    if (user) return user;
    // Default to the first user or create a guest learner
    localStorage.setItem(CURRENT_USER_ID_KEY, users[0].id);
    return users[0];
  } catch {
    return users[0];
  }
}

export function setCurrentUserId(userId: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CURRENT_USER_ID_KEY, userId);
}

export function updateUserAccount(updated: Partial<UserAccount> & { id: string }): UserAccount {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === updated.id);
  if (idx !== -1) {
    users[idx] = { ...users[idx], ...updated };
    saveUsers(users);
    // Background sync to Firestore if authenticated
    saveUserToFirestore(users[idx]).catch(err => {
      console.warn('Background Firestore user sync:', err);
    });
    return users[idx];
  }
  return users[0];
}

// Session History Storage
export function getPracticeSessions(): PracticeSessionResult[] {
  if (typeof window === 'undefined') return DEFAULT_SESSIONS;
  try {
    const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(DEFAULT_SESSIONS));
      return DEFAULT_SESSIONS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_SESSIONS;
  }
}

export function savePracticeSession(session: PracticeSessionResult): void {
  const sessions = getPracticeSessions();
  sessions.unshift(session);
  if (typeof window === 'undefined') return;
  localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));

  // Sync to Firestore
  savePracticeSessionToFirestore(session).catch(err => {
    console.warn('Background Firestore session sync:', err);
  });

  // Also update user's last study date, streak and XP
  const today = new Date().toISOString().split('T')[0];
  const user = getCurrentUser();
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  let newStreak = user.streak;
  if (user.lastStudyDate === yesterday) {
    newStreak += 1;
  } else if (user.lastStudyDate !== today) {
    newStreak = 1;
  }

  const earnedXp = Math.max(10, Math.round(session.correctCount * 3));
  updateUserAccount({
    id: user.id,
    lastStudyDate: today,
    streak: newStreak,
    xp: user.xp + earnedXp
  });
}

// Display Settings
export function getDisplaySettings(): DisplaySettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveDisplaySettings(settings: DisplaySettings): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

// Reminder Config
export function getReminderConfig(): ReminderConfig {
  if (typeof window === 'undefined') return DEFAULT_REMINDER;
  try {
    const raw = localStorage.getItem(REMINDER_STORAGE_KEY);
    if (!raw) return DEFAULT_REMINDER;
    return { ...DEFAULT_REMINDER, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_REMINDER;
  }
}

export function saveReminderConfig(config: ReminderConfig): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(config));
}
