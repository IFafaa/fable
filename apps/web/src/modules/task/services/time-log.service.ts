import { http } from '../../../shared/services/http.client';

export interface TimeLog {
  id: string;
  taskId: string;
  userId: string;
  minutes: number;
  loggedAt: string;
  notes: string | null;
  createdAt: string;
}

export interface TimeLogResponse {
  logs: TimeLog[];
  totalMinutes: number;
}

export const timeLogService = {
  getByTask: (taskId: string) => http.get<TimeLogResponse>(`/tasks/${taskId}/time-logs`),
  create: (taskId: string, minutes: number, notes?: string, loggedAt?: string) =>
    http.post<TimeLog>(`/tasks/${taskId}/time-logs`, { minutes, notes, loggedAt }),
  delete: (taskId: string, logId: string) => http.delete<void>(`/tasks/${taskId}/time-logs/${logId}`),
};
