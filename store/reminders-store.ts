import { create } from 'zustand';
import { addReminder, getReminders, updateReminder, deleteReminder } from '@/lib/firebase-helpers';
import { scheduleReminder, cancelNotification } from '@/lib/notifications';
import type { Reminder } from '@/types/firebase';

interface RemindersStore {
  reminders: Reminder[];
  isLoading: boolean;
  
  // Actions
  fetchReminders: (userId: string, includeCompleted?: boolean) => Promise<void>;
  addReminder: (userId: string, reminder: Omit<Reminder, 'id' | 'userId'>) => Promise<void>;
  toggleReminder: (reminderId: string) => Promise<void>;
  updateReminder: (reminderId: string, updates: Partial<Reminder>) => Promise<void>;
  deleteReminder: (reminderId: string) => Promise<void>;
}

export const useRemindersStore = create<RemindersStore>((set, get) => ({
  reminders: [],
  isLoading: false,

  fetchReminders: async (userId: string, includeCompleted = false) => {
    set({ isLoading: true });
    try {
      const reminders = await getReminders(userId, includeCompleted);
      set({ reminders, isLoading: false });
    } catch (error) {
      console.error('Error fetching reminders:', error);
      set({ isLoading: false });
    }
  },

  addReminder: async (userId: string, reminder) => {
    try {
      const reminderId = await addReminder(userId, reminder);
      
      // Schedule notification
      if (reminderId) {
        await scheduleReminder(
          reminder.title,
          reminder.description || '',
          reminder.dueDate,
          reminderId
        );
      }
      
      await get().fetchReminders(userId);
    } catch (error) {
      console.error('Error adding reminder:', error);
    }
  },

  toggleReminder: async (reminderId: string) => {
    const reminder = get().reminders.find(r => r.id === reminderId);
    if (!reminder) return;

    const updates: Partial<Reminder> = {
      completed: !reminder.completed,
    };

    try {
      await updateReminder(reminderId, updates);
      
      // Cancel notification if completing
      if (!reminder.completed) {
        // Note: You'd need to store notification IDs to cancel them
        // This is a simplified version
      }
      
      set(state => ({
        reminders: state.reminders.map(r =>
          r.id === reminderId ? { ...r, ...updates } : r
        )
      }));
    } catch (error) {
      console.error('Error toggling reminder:', error);
    }
  },

  updateReminder: async (reminderId: string, updates) => {
    try {
      await updateReminder(reminderId, updates);
      set(state => ({
        reminders: state.reminders.map(r =>
          r.id === reminderId ? { ...r, ...updates } : r
        )
      }));
    } catch (error) {
      console.error('Error updating reminder:', error);
    }
  },

  deleteReminder: async (reminderId: string) => {
    try {
      await deleteReminder(reminderId);
      set(state => ({
        reminders: state.reminders.filter(r => r.id !== reminderId)
      }));
    } catch (error) {
      console.error('Error deleting reminder:', error);
    }
  },
}));
