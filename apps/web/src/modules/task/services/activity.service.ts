import { http } from '../../../shared/services/http.client';

export interface ActivityLog {
  id: string;
  entityType: string;
  entityId: string;
  userId: string;
  action: string;
  diff: string | null;
  createdAt: string;
}

export const activityService = {
  getByTask: (taskId: string) => http.get<ActivityLog[]>(`/tasks/${taskId}/activity`),
};
