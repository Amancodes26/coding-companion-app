import { create } from 'zustand';
import { useCodingStore } from './coding-store';
import { useLearningStore } from './learning-store';
import { useRemindersStore } from './reminders-store';
import { usePomodoroStore } from './pomodoro-store';
import { useSnippetsStore } from './snippets-store';

interface DailyStats {
  streak: number;
  codingMinutes: number;
  tasksCompleted: number;
  tasksTotal: number;
  pomodoroSessions: number;
}

interface DashboardStore {
  stats: DailyStats;
  isLoading: boolean;
  
  // Actions
  refreshStats: (userId: string) => Promise<void>;
  getMotivationalQuote: () => string;
}

const motivationalQuotes = [
  "Code is like humor. When you have to explain it, it's bad.",
  "First, solve the problem. Then, write the code.",
  "Experience is the name everyone gives to their mistakes.",
  "Programming isn't about what you know; it's about what you can figure out.",
  "The best error message is the one that never shows up.",
  "Make it work, make it right, make it fast.",
  "Code never lies, comments sometimes do.",
  "Simplicity is the soul of efficiency.",
  "Clean code always looks like it was written by someone who cares.",
  "Today's accomplishments were yesterday's impossibilities.",
];

export const useDashboardStore = create<DashboardStore>((set, get) => ({
  stats: {
    streak: 0,
    codingMinutes: 0,
    tasksCompleted: 0,
    tasksTotal: 0,
    pomodoroSessions: 0,
  },
  isLoading: false,

  refreshStats: async (userId: string) => {
    set({ isLoading: true });
    
    try {
      // Wait a bit to ensure all stores are ready
      await new Promise(resolve => setTimeout(resolve, 100));

      const codingStore = useCodingStore.getState();
      const learningStore = useLearningStore.getState();
      const pomodoroStore = usePomodoroStore.getState();

      // Fetch data from all stores
      await Promise.all([
        codingStore.fetchSessions(userId),
        learningStore.fetchTopics(userId),
        learningStore.fetchTasks(userId),
        pomodoroStore.fetchSessions(userId),
      ]);

      // Calculate stats
      const stats: DailyStats = {
        streak: codingStore.currentStreak,
        codingMinutes: codingStore.todayMinutes,
        tasksCompleted: learningStore.tasks.filter((t: any) => t.completed).length,
        tasksTotal: learningStore.tasks.length,
        pomodoroSessions: pomodoroStore.todaySessions,
      };

      set({ stats, isLoading: false });
    } catch (error) {
      console.error('Error refreshing stats:', error);
      set({ isLoading: false });
    }
  },

  getMotivationalQuote: () => {
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    return motivationalQuotes[randomIndex];
  },
}));
