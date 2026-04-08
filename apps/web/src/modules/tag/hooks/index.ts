import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { tagService } from '../services/tag.service';
import { CreateTagPayload, UpdateTagPayload } from '../types';

export function useTags(workspaceId: string) {
  return useQuery({
    queryKey: ['tags', workspaceId],
    queryFn: () => tagService.getByWorkspace(workspaceId),
    enabled: !!workspaceId,
  });
}

export function useCreateTag(workspaceId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTagPayload) => tagService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tags', workspaceId] }),
  });
}

export function useUpdateTag(workspaceId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTagPayload }) => tagService.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tags', workspaceId] }),
  });
}

export function useDeleteTag(workspaceId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => tagService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tags', workspaceId] }),
  });
}

export function useAssignTag(taskId: string) {
  return useMutation({
    mutationFn: (tagId: string) => tagService.assignToTask(tagId, taskId),
  });
}

export function useRemoveTagFromTask(taskId: string) {
  return useMutation({
    mutationFn: (tagId: string) => tagService.removeFromTask(tagId, taskId),
  });
}
