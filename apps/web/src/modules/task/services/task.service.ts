import { http } from '../../../shared/services/http.client';
import { Task, CreateTaskPayload, UpdateTaskPayload, MoveTaskPayload } from '../types';

export const taskService = {
  getByBoard: (boardId: string) => http.get<Task[]>(`/tasks?boardId=${boardId}`),
  getById: (id: string) => http.get<Task>(`/tasks/${id}`),
  create: (data: CreateTaskPayload) => http.post<Task>('/tasks', data),
  update: (id: string, data: UpdateTaskPayload) => http.patch<Task>(`/tasks/${id}`, data),
  remove: (id: string) => http.delete<void>(`/tasks/${id}`),
  move: (id: string, data: MoveTaskPayload) => http.patch<Task>(`/tasks/${id}/move`, data),
};
