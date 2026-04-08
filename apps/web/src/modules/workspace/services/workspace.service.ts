import { http } from '../../../shared/services/http.client';
import { Workspace, CreateWorkspacePayload, UpdateWorkspacePayload } from '../types';

export const workspaceService = {
  getAll: () => http.get<Workspace[]>('/workspaces'),
  create: (data: CreateWorkspacePayload) => http.post<Workspace>('/workspaces', data),
  update: (id: string, data: UpdateWorkspacePayload) => http.patch<Workspace>(`/workspaces/${id}`, data),
  remove: (id: string) => http.delete<void>(`/workspaces/${id}`),
};
