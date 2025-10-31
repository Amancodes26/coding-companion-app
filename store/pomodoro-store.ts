import { create } from 'zustand';
import { addPomodoroSession, getPomodoroSessions } from '@/lib/firebase-helpers';
import type { PomodoroSession } from '@/types/firebase';

interface PomodoroStore {
  sessions: PomodoroSession[];
  todaySessions: number;
  isLoading: boolean;
  
  // Actions
  fetchSessions: (userId: string, date?: Date) => Promise<void>;
  addSession: (userId: string, session: Omit<PomodoroSession, 'id' | 'userId'>) => Promise<void>;
  getTodaySessions: () => number;
}

export const usePomodoroStore = create<PomodoroStore>((set, get) => ({
  sessions: [],
  todaySessions: 0,
  isLoading: false,

  fetchSessions: async (userId: string, date?: Date) => {
    set({ isLoading: true });
    try {
      const sessions = await getPomodoroSessions(userId, date || new Date());
      const todaySessions = sessions.filter(s => s.type === 'focus' && s.completed).length;
      set({ sessions, todaySessions, isLoading: false });
    } catch (error) {
      console.error('Error fetching pomodoro sessions:', error);
      set({ isLoading: false });
    }
  },

  addSession: async (userId: string, session) => {
    try {
      await addPomodoroSession(userId, session);
      await get().fetchSessions(userId, new Date());
    } catch (error) {
      console.error('Error adding pomodoro session:', error);
    }
  },

  getTodaySessions: () => {
    return get().todaySessions;
  },
}));
