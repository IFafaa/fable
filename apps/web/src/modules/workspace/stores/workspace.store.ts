import { create } from 'zustand';
import { Workspace } from '../types';

interface WorkspaceState {
  workspaces: Workspace[];
  currentWorkspaceId: string | null;
  setWorkspaces: (workspaces: Workspace[]) => void;
  setCurrentWorkspaceId: (id: string | null) => void;
  currentWorkspace: () => Workspace | null;
}

export const useWorkspaceStore = create<WorkspaceState>()((set, get) => ({
  workspaces: [],
  currentWorkspaceId: null,
  setWorkspaces: (workspaces) => set({ workspaces }),
  setCurrentWorkspaceId: (id) => set({ currentWorkspaceId: id }),
  currentWorkspace: () => get().workspaces.find(w => w.id === get().currentWorkspaceId) ?? null,
}));
