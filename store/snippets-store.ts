import { create } from 'zustand';
import {
  addCodeSnippet,
  getCodeSnippets,
  updateCodeSnippet,
  deleteCodeSnippet,
} from '@/lib/firebase-helpers';
import type { CodeSnippet } from '@/types/firebase';

interface SnippetsStore {
  snippets: CodeSnippet[];
  selectedLanguage: string | null;
  isLoading: boolean;
  
  // Actions
  fetchSnippets: (userId: string) => Promise<void>;
  addSnippet: (userId: string, snippet: Omit<CodeSnippet, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  updateSnippet: (snippetId: string, updates: Partial<Omit<CodeSnippet, 'id' | 'userId' | 'createdAt'>>) => Promise<void>;
  deleteSnippet: (snippetId: string) => Promise<void>;
  setSelectedLanguage: (language: string | null) => void;
  getFilteredSnippets: () => CodeSnippet[];
}

export const useSnippetsStore = create<SnippetsStore>((set, get) => ({
  snippets: [],
  selectedLanguage: null,
  isLoading: false,

  fetchSnippets: async (userId: string) => {
    set({ isLoading: true });
    try {
      const snippets = await getCodeSnippets(userId);
      set({ snippets, isLoading: false });
    } catch (error) {
      console.error('Error fetching snippets:', error);
      set({ isLoading: false });
    }
  },

  addSnippet: async (userId: string, snippet) => {
    try {
      const newSnippet: Omit<CodeSnippet, 'id'> = {
        ...snippet,
        userId,
        createdAt: new Date(),
      };
      await addCodeSnippet(userId, newSnippet);
      await get().fetchSnippets(userId);
    } catch (error) {
      console.error('Error adding snippet:', error);
    }
  },

  updateSnippet: async (snippetId: string, updates) => {
    try {
      await updateCodeSnippet(snippetId, updates);
      set(state => ({
        snippets: state.snippets.map(s =>
          s.id === snippetId ? { ...s, ...updates } : s
        ),
      }));
    } catch (error) {
      console.error('Error updating snippet:', error);
    }
  },

  deleteSnippet: async (snippetId: string) => {
    try {
      await deleteCodeSnippet(snippetId);
      set(state => ({
        snippets: state.snippets.filter(s => s.id !== snippetId),
      }));
    } catch (error) {
      console.error('Error deleting snippet:', error);
    }
  },

  setSelectedLanguage: (language: string | null) => {
    set({ selectedLanguage: language });
  },

  getFilteredSnippets: () => {
    const { snippets, selectedLanguage } = get();
    if (!selectedLanguage) return snippets;
    return snippets.filter(s => s.language === selectedLanguage);
  },
}));
