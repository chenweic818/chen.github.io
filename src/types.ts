/**
 * @license
 * Apache-2.0
 * 智匯中樞 (Synapse Hub) - Data Types & Interfaces
 */

export type CategoryType = '重要' | '一般' | '活動' | '講義' | '維護';

export interface MessageItem {
  id: string;
  category: CategoryType;
  title: string;
  content: string; // Supports markdown list '- ' or '* '
  timestamp: string; // ISO string e.g. 2026-08-08T14:30:00
  isPinned?: boolean;
}

export interface ProgressEntry {
  id: string;
  time: string; // YYYY-MM-DD HH:mm (enforced to :00 or :30 minutes)
  content: string;
  category?: string;
  tags?: string[];
  createdAt: string;
}

export interface NoteVersion {
  id: string;
  content: string;
  timestamp: string;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string; // HTML string or plain text with code blocks
  type: 'normal' | 'code';
  updatedAt: string;
  history: NoteVersion[]; // Max 5 previous versions
}

export interface PomodoroRecord {
  id: string;
  date: string; // YYYY-MM-DD
  duration: number; // in minutes
  timestamp: string; // ISO timestamp
  mode: 'focus' | 'break';
}

export type ThemeMode = 'dark' | 'light';

export interface AppData {
  messages: MessageItem[];
  progress: ProgressEntry[];
  notes: NoteItem[];
  pomodoroRecords: PomodoroRecord[];
  theme: ThemeMode;
}
