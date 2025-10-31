import { create } from 'zustand';
import { addCodingSession, getCodingSessions } from '@/lib/firebase-helpers';
import type { CodingSession } from '@/types/firebase';

interface CodingStore {
  sessions: CodingSession[];
  currentProject: string;
  isTracking: boolean;
  startTime: Date | null;
  elapsedSeconds: number;
  currentStreak: number;
  todayMinutes: number;
  
  // Actions
  startTracking: (projectName: string) => void;
  stopTracking: (userId: string) => Promise<void>;
  fetchSessions: (userId: string) => Promise<void>;
  updateElapsedTime: () => void;
  getCurrentStreak: () => number;
  getTodayMinutes: () => number;
}

export const useCodingStore = create<CodingStore>((set, get) => ({
  sessions: [],
  currentProject: '',
  isTracking: false,
  startTime: null,
  elapsedSeconds: 0,
  currentStreak: 0,
  todayMinutes: 0,

  startTracking: (projectName: string) => {
    set({ 
      isTracking: true, 
      currentProject: projectName, 
      startTime: new Date(),
      elapsedSeconds: 0
    });
  },

  stopTracking: async (userId: string) => {
    const { startTime, currentProject, elapsedSeconds } = get();
    if (!startTime) return;

    const duration = Math.floor(elapsedSeconds / 60); // Convert to minutes
    
    try {
      await addCodingSession(userId, {
        projectName: currentProject,
        duration,
        date: new Date(),
      });
      
      // Refresh sessions
      await get().fetchSessions(userId);
      
      set({ 
        isTracking: false, 
        startTime: null, 
        currentProject: '',
        elapsedSeconds: 0
      });
    } catch (error) {
      console.error('Error saving session:', error);
    }
  },

  updateElapsedTime: () => {
    const { startTime, isTracking } = get();
    if (!isTracking || !startTime) return;

    const now = new Date();
    const elapsed = Math.floor((now.getTime() - startTime.getTime()) / 1000);
    set({ elapsedSeconds: elapsed });
  },

  fetchSessions: async (userId: string) => {
    try {
      const sessions = await getCodingSessions(userId, 30);
      set({ sessions });
      
      // Calculate streak and today's minutes
      const streak = get().getCurrentStreak();
      const todayMinutes = get().getTodayMinutes();
      set({ currentStreak: streak, todayMinutes });
    } catch (error) {
      console.error('Error fetching sessions:', error);
    }
  },

  getCurrentStreak: () => {
    const { sessions } = get();
    if (sessions.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Sort sessions by date (newest first)
    const sortedSessions = [...sessions].sort((a, b) => 
      b.date.getTime() - a.date.getTime()
    );

    // Get unique dates
    const uniqueDates = new Set<string>();
    sortedSessions.forEach(session => {
      const dateStr = new Date(session.date).toDateString();
      uniqueDates.add(dateStr);
    });

    const dates = Array.from(uniqueDates).sort((a, b) => 
      new Date(b).getTime() - new Date(a).getTime()
    );

    // Calculate streak
    for (let i = 0; i < dates.length; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      
      if (dates[i] === checkDate.toDateString()) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  },

  getTodayMinutes: () => {
    const { sessions } = get();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todaySessions = sessions.filter(session => {
      const sessionDate = new Date(session.date);
      sessionDate.setHours(0, 0, 0, 0);
      return sessionDate.getTime() === today.getTime();
    });

    return todaySessions.reduce((total, session) => total + session.duration, 0);
  },
}));
