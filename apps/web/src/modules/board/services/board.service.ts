import { http } from '../../../shared/services/http.client';
import { Board, Column, CreateBoardPayload, UpdateBoardPayload, CreateColumnPayload, ReorderColumnPayload } from '../types';

export const boardService = {
  getByProject: (projectId: string) => http.get<Board[]>(`/boards?projectId=${projectId}`),
  create: (data: CreateBoardPayload) => http.post<Board>('/boards', data),
  update: (id: string, data: UpdateBoardPayload) => http.patch<Board>(`/boards/${id}`, data),
  remove: (id: string) => http.delete<void>(`/boards/${id}`),
  getColumns: (boardId: string) => http.get<Column[]>(`/columns?boardId=${boardId}`),
  createColumn: (data: CreateColumnPayload) => http.post<Column>('/columns', data),
  reorderColumns: (data: ReorderColumnPayload) => http.post<void>('/columns/reorder', data),
};
