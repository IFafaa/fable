import { create } from 'zustand';
import { Task } from '../types';
import { Column } from '../../board/types';

interface TaskState {
  tasks: Task[];
  columns: Column[];
  setTasks: (tasks: Task[]) => void;
  setColumns: (columns: Column[]) => void;
  updateTaskPosition: (taskId: string, columnId: string, position: number) => void;
}

export const useTaskStore = create<TaskState>()((set) => ({
  tasks: [],
  columns: [],
  setTasks: (tasks) => set({ tasks }),
  setColumns: (columns) => set({ columns }),
  updateTaskPosition: (taskId, columnId, position) =>
    set((state) => ({
      tasks: state.tasks.map(t =>
        t.id === taskId ? { ...t, columnId, position } : t
      ),
    })),
}));
