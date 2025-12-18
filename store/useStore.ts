
import { create } from 'zustand';
import { ShiftFlowState, User, ShiftEntry } from '../types';

interface StoreActions {
  setUser: (user: User | null) => void;
  setEntries: (entries: ShiftEntry[]) => void;
  addEntry: (entry: ShiftEntry) => void;
  setLoading: (loading: boolean) => void;
  setInitializing: (isInitializing: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export const useStore = create<ShiftFlowState & StoreActions>((set) => ({
  user: null,
  isAuthenticated: false,
  isInitializing: true,
  entries: [],
  loading: false,
  error: null,

  setUser: (user) => set({ user, isAuthenticated: !!user, isInitializing: false }),
  setEntries: (entries) => set({ entries }),
  addEntry: (entry) => set((state) => ({ entries: [entry, ...state.entries] })),
  setLoading: (loading) => set({ loading }),
  setInitializing: (isInitializing) => set({ isInitializing }),
  setError: (error) => set({ error }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
