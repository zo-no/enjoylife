import { create } from 'zustand';

type UiState = {
  selectedSessionId: string | null;
  sidebarCollapsed: boolean;
  setSelectedSessionId: (sessionId: string | null) => void;
  setSidebarCollapsed: (value: boolean) => void;
};

// Keep this store for client-only UI state.
// Server truth should continue to live in React Query.
export const useUiStore = create<UiState>((set) => ({
  selectedSessionId: null,
  sidebarCollapsed: false,
  setSelectedSessionId: (selectedSessionId) => set({ selectedSessionId }),
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
}));
