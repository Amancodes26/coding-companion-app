import { create } from 'zustand';
import { 
  addLearningTopic, 
  getLearningTopics, 
  updateLearningTopic,
  deleteLearningTopic,
  addLearningTask,
  getLearningTasks,
  updateLearningTask,
  deleteLearningTask
} from '@/lib/firebase-helpers';
import type { LearningTopic, LearningTask } from '@/types/firebase';

interface LearningStore {
  topics: LearningTopic[];
  tasks: LearningTask[];
  isLoading: boolean;
  expandedTopicId: string | null;
  
  // Topic Actions
  fetchTopics: (userId: string) => Promise<void>;
  addTopic: (userId: string, topic: Omit<LearningTopic, 'id' | 'userId'>) => Promise<void>;
  updateTopic: (topicId: string, updates: Partial<LearningTopic>) => Promise<void>;
  deleteTopic: (topicId: string) => Promise<void>;
  
  // Task Actions
  fetchTasks: (userId: string, topicId?: string) => Promise<void>;
  addTask: (userId: string, task: Omit<LearningTask, 'id' | 'userId'>) => Promise<void>;
  toggleTask: (taskId: string) => Promise<void>;
  updateTask: (taskId: string, updates: Partial<LearningTask>) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  
  // UI Actions
  setExpandedTopic: (topicId: string | null) => void;
}

export const useLearningStore = create<LearningStore>((set, get) => ({
  topics: [],
  tasks: [],
  isLoading: false,
  expandedTopicId: null,

  // Topic Actions
  fetchTopics: async (userId: string) => {
    set({ isLoading: true });
    try {
      const topics = await getLearningTopics(userId);
      set({ topics, isLoading: false });
    } catch (error) {
      console.error('Error fetching topics:', error);
      set({ isLoading: false });
    }
  },

  addTopic: async (userId: string, topic) => {
    try {
      await addLearningTopic(userId, topic);
      await get().fetchTopics(userId);
    } catch (error) {
      console.error('Error adding topic:', error);
    }
  },

  updateTopic: async (topicId: string, updates) => {
    try {
      await updateLearningTopic(topicId, updates);
      set(state => ({
        topics: state.topics.map(t => 
          t.id === topicId ? { ...t, ...updates } : t
        )
      }));
    } catch (error) {
      console.error('Error updating topic:', error);
    }
  },

  deleteTopic: async (topicId: string) => {
    try {
      await deleteLearningTopic(topicId);
      set(state => ({
        topics: state.topics.filter(t => t.id !== topicId)
      }));
    } catch (error) {
      console.error('Error deleting topic:', error);
    }
  },

  // Task Actions
  fetchTasks: async (userId: string, topicId?: string) => {
    set({ isLoading: true });
    try {
      const tasks = await getLearningTasks(userId, topicId);
      set({ tasks, isLoading: false });
    } catch (error) {
      console.error('Error fetching tasks:', error);
      set({ isLoading: false });
    }
  },

  addTask: async (userId: string, task) => {
    try {
      await addLearningTask(userId, task);
      await get().fetchTasks(userId);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  },

  toggleTask: async (taskId: string) => {
    const task = get().tasks.find(t => t.id === taskId);
    if (!task) return;

    const updates: Partial<LearningTask> = {
      completed: !task.completed,
      completedAt: !task.completed ? new Date() : undefined,
    };

    try {
      await updateLearningTask(taskId, updates);
      set(state => ({
        tasks: state.tasks.map(t =>
          t.id === taskId ? { ...t, ...updates } : t
        )
      }));
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  },

  updateTask: async (taskId: string, updates) => {
    try {
      await updateLearningTask(taskId, updates);
      set(state => ({
        tasks: state.tasks.map(t =>
          t.id === taskId ? { ...t, ...updates } : t
        )
      }));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  },

  deleteTask: async (taskId: string) => {
    try {
      await deleteLearningTask(taskId);
      set(state => ({
        tasks: state.tasks.filter(t => t.id !== taskId)
      }));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  },

  // UI Actions
  setExpandedTopic: (topicId: string | null) => {
    set({ expandedTopicId: topicId });
  },
}));
