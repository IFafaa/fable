import { create } from 'zustand';
import { Board } from '../types';

type ViewType = 'kanban' | 'list';

interface BoardState {
  boards: Board[];
  currentBoardId: string | null;
  currentView: ViewType;
  setBoards: (boards: Board[]) => void;
  setCurrentBoardId: (id: string | null) => void;
  setCurrentView: (view: ViewType) => void;
  currentBoard: () => Board | null;
}

export const useBoardStore = create<BoardState>()((set, get) => ({
  boards: [],
  currentBoardId: null,
  currentView: 'kanban',
  setBoards: (boards) => set({ boards }),
  setCurrentBoardId: (id) => set({ currentBoardId: id }),
  setCurrentView: (view) => set({ currentView: view }),
  currentBoard: () => get().boards.find(b => b.id === get().currentBoardId) ?? null,
}));
