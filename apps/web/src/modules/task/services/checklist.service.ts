import { http } from '../../../shared/services/http.client';

export interface ChecklistItem {
  id: string;
  taskId: string;
  title: string;
  completed: boolean;
  position: number;
  createdAt: string;
  updatedAt: string;
}

export const checklistService = {
  getByTask: (taskId: string) => http.get<ChecklistItem[]>(`/tasks/${taskId}/checklist`),
  create: (taskId: string, title: string) => http.post<ChecklistItem>(`/tasks/${taskId}/checklist`, { title }),
  toggle: (taskId: string, itemId: string) =>
    http.patch<ChecklistItem>(`/tasks/${taskId}/checklist/${itemId}/toggle`, {}),
  delete: (taskId: string, itemId: string) => http.delete<void>(`/tasks/${taskId}/checklist/${itemId}`),
};
