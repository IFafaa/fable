import { http } from '../../../shared/services/http.client';
import { Project, CreateProjectPayload, UpdateProjectPayload } from '../types';

export const projectService = {
  getByWorkspace: (workspaceId: string) => http.get<Project[]>(`/projects?workspaceId=${workspaceId}`),
  create: (data: CreateProjectPayload) => http.post<Project>('/projects', data),
  update: (id: string, data: UpdateProjectPayload) => http.patch<Project>(`/projects/${id}`, data),
  remove: (id: string) => http.delete<void>(`/projects/${id}`),
};
