export type KanaCategory = 'seion' | 'dakuon' | 'handakuon' | 'yoon' | 'special';

export type KanaScript = 'hiragana' | 'katakana';

export interface KanaItem {
  id: string;
  romaji: string;
  hiragana: string;
  katakana: string;
  row: string; // 'a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa', 'dakuon', 'handakuon', 'yoon', 'special'
  category: KanaCategory;
  vietnameseSound?: string;
  exampleWord?: {
    japanese: string;
    romaji: string;
    meaningVi: string;
  };
  strokeCount?: number;
  tip?: string;
}

export interface PracticeSessionResult {
  id: string;
  userId: string;
  username: string;
  timestamp: number;
  script: KanaScript | 'both';
  mode: 'all' | 'custom';
  categoryFilter?: string[];
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  accuracy: number;
  durationSeconds: number;
  itemsTested: {
    item: KanaItem;
    userMarkedCorrect?: boolean;
  }[];
  usedWhiteboard: boolean;
  notes?: string;
}

export interface UserAccount {
  id: string;
  username: string;
  displayName: string;
  isAdmin: boolean;
  avatar: string;
  createdAt: number;
  xp: number;
  streak: number;
  lastStudyDate: string; // YYYY-MM-DD
  dailyGoalMinutes: number;
  completedLessonIds: string[];
  currentRoadmapStage: number;
  customRoadmapNotes?: string;
}

export interface DisplaySettings {
  showRomaji: boolean; // true = kèm phiên âm la-tinh, false = chỉ tiếng Nhật
  autoPlayAudio: boolean;
  soundEffects: boolean;
  strokeGuideline: boolean;
}

export interface ReminderConfig {
  enabled: boolean;
  time: string; // HH:MM
  dailyGoalMinutes: number;
  notificationsAllowed: boolean;
  lastReminderShown?: string;
}

// Course & Curriculum Types (Duolingo-style progressive path)
export type ExerciseType = 
  | 'multiple_choice'
  | 'word_match'
  | 'sentence_builder'
  | 'fill_blank'
  | 'listening'
  | 'flashcard'
  | 'dialogue';

export interface WordPair {
  id: string;
  jp: string;
  romaji: string;
  vi: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  promptVi: string;
  promptJp?: string;
  promptRomaji?: string;
  audioText?: string;
  options?: string[]; // for multiple choice
  correctAnswer: string | string[]; // string or array for ordered words
  pairs?: WordPair[]; // for word_match
  dialogueLines?: { speaker: string; jp: string; romaji: string; vi: string }[];
  hint?: string;
  explanation?: string;
}

export interface CourseLesson {
  id: string;
  titleVi: string;
  titleJp: string;
  descriptionVi: string;
  xpReward: number;
  estimatedMinutes: number;
  grammarNote?: {
    title: string;
    points: { title: string; explanation: string; exampleJp: string; exampleRomaji: string; exampleVi: string }[];
  };
  vocabulary: {
    jp: string;
    romaji: string;
    vi: string;
    kanji?: string;
    type?: string;
  }[];
  exercises: Exercise[];
}

export interface CourseUnit {
  id: string;
  unitNumber: number;
  level: 'N5 Cơ bản' | 'N5 Nâng cao' | 'N4 Trung cấp' | 'N3 Giao tiếp Đời sống';
  titleVi: string;
  titleJp: string;
  descriptionVi: string;
  iconName: string;
  colorTheme: string;
  lessons: CourseLesson[];
}

export interface DailyQuote {
  japanese: string;
  romaji: string;
  vietnamese: string;
  author: string;
}
