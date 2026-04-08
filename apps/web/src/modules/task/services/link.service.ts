import { http } from '../../../shared/services/http.client';

export interface TaskLink {
  id: string;
  taskId: string;
  url: string;
  label: string | null;
  createdAt: string;
}

export const linkService = {
  getByTask: (taskId: string) => http.get<TaskLink[]>(`/tasks/${taskId}/links`),
  add: (taskId: string, url: string, label?: string) =>
    http.post<TaskLink>(`/tasks/${taskId}/links`, { url, label }),
  remove: (taskId: string, linkId: string) => http.delete<void>(`/tasks/${taskId}/links/${linkId}`),
};
