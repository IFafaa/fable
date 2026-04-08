import { http } from '../../../shared/services/http.client';
import { Tag, CreateTagPayload, UpdateTagPayload } from '../types';

export const tagService = {
  getByWorkspace: (workspaceId: string) => http.get<Tag[]>(`/tags?workspaceId=${workspaceId}`),
  create: (data: CreateTagPayload) => http.post<Tag>('/tags', data),
  update: (id: string, data: UpdateTagPayload) => http.patch<Tag>(`/tags/${id}`, data),
  remove: (id: string) => http.delete<void>(`/tags/${id}`),
  assignToTask: (tagId: string, taskId: string) => http.post<void>(`/tags/${tagId}/tasks/${taskId}`, {}),
  removeFromTask: (tagId: string, taskId: string) => http.delete<void>(`/tags/${tagId}/tasks/${taskId}`),
};
