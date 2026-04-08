import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { boardService } from '../services/board.service';
import { CreateBoardPayload, CreateColumnPayload, ReorderColumnPayload } from '../types';

export function useBoards(projectId: string) {
  return useQuery({
    queryKey: ['boards', projectId],
    queryFn: () => boardService.getByProject(projectId),
    enabled: !!projectId,
  });
}

export function useCreateBoard() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateBoardPayload) => boardService.create(data),
    onSuccess: (_data, vars) => qc.invalidateQueries({ queryKey: ['boards', vars.projectId] }),
  });
}

export function useColumns(boardId: string) {
  return useQuery({
    queryKey: ['columns', boardId],
    queryFn: () => boardService.getColumns(boardId),
    enabled: !!boardId,
  });
}

export function useCreateColumn() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateColumnPayload) => boardService.createColumn(data),
    onSuccess: (_data, vars) => qc.invalidateQueries({ queryKey: ['columns', vars.boardId] }),
  });
}

export function useReorderColumns(boardId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ReorderColumnPayload) => boardService.reorderColumns(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['columns', boardId] }),
  });
}
