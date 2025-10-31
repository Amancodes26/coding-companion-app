/**
 * Firebase Data Models for DevCompanion App
 * 
 * Firestore Collections Structure:
 * - users/{userId}
 * - coding_sessions/{sessionId}
 * - learning_topics/{topicId}
 * - learning_tasks/{taskId}
 * - reminders/{reminderId}
 * - code_snippets/{snippetId}
 * - pomodoro_sessions/{pomodoroId}
 */

export interface User {
  id: string;
  email: string;
  displayName: string;
  createdAt: Date;
  preferences: {
    theme: 'light' | 'dark' | 'auto';
    notifications: boolean;
    pomodoroFocusMinutes: number;
    pomodoroBreakMinutes: number;
  };
}

export interface CodingSession {
  id: string;
  userId: string;
  projectName: string;
  duration: number; // in minutes
  date: Date;
  commits?: number;
  language?: string;
  notes?: string;
}

export interface LearningTopic {
  id: string;
  userId: string;
  name: string;
  color: string; // Hex color code or predefined color name
  createdAt: Date;
  streak: number;
  icon?: string;
  order: number; // For custom ordering
}

export interface LearningTask {
  id: string;
  topicId: string;
  userId: string;
  title: string;
  completed: boolean;
  completedAt?: Date;
  notes?: string;
  dueDate?: Date;
  createdAt: Date;
  priority?: 'low' | 'medium' | 'high';
}

export interface Reminder {
  id: string;
  userId: string;
  title: string;
  description?: string;
  dueDate: Date;
  category: 'assignment' | 'practice' | 'interview' | 'meeting' | 'other';
  completed: boolean;
  notificationSent: boolean;
  createdAt: Date;
  priority?: 'low' | 'medium' | 'high';
}

export interface CodeSnippet {
  id: string;
  userId: string;
  title: string;
  code: string;
  language: string; // e.g., 'javascript', 'python', 'typescript'
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  category?: string;
  description?: string;
  isFavorite?: boolean;
}

export interface PomodoroSession {
  id: string;
  userId: string;
  date: Date;
  duration: number; // 25 for focus, 5 for break
  type: 'focus' | 'break';
  completed: boolean;
  projectName?: string;
}

// Helper types for statistics
export interface DailyStats {
  date: Date;
  codingMinutes: number;
  tasksCompleted: number;
  pomodoroSessions: number;
  streak: number;
}

export interface StreakData {
  current: number;
  longest: number;
  lastActiveDate: Date;
}
