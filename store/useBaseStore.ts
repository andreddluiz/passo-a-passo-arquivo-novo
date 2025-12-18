
import { create } from 'zustand';
import { Base } from '../types';

interface BaseStore {
  bases: Base[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  setBases: (bases: Base[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
}

export const useBaseStore = create<BaseStore>((set) => ({
  bases: [],
  loading: true,
  error: null,
  searchQuery: '',

  setBases: (bases) => set({ bases, loading: false }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}));
