import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { taskService } from '../services/task.service';
import { CreateTaskPayload, MoveTaskPayload, UpdateTaskPayload } from '../types';

export function useTasks(boardId: string) {
  return useQuery({
    queryKey: ['tasks', boardId],
    queryFn: () => taskService.getByBoard(boardId),
    enabled: !!boardId,
  });
}

export function useCreateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTaskPayload) => taskService.create(data),
    onSuccess: (_data, vars) => qc.invalidateQueries({ queryKey: ['tasks', vars.boardId] }),
  });
}

export function useUpdateTask(boardId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskPayload }) =>
      taskService.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks', boardId] }),
  });
}

export function useDeleteTask(boardId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => taskService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks', boardId] }),
  });
}

export function useMoveTask(boardId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: MoveTaskPayload }) =>
      taskService.move(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks', boardId] }),
  });
}
