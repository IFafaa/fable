import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { projectService } from '../services/project.service';
import { CreateProjectPayload } from '../types';

export function useProjects(workspaceId: string) {
  return useQuery({
    queryKey: ['projects', workspaceId],
    queryFn: () => projectService.getByWorkspace(workspaceId),
    enabled: !!workspaceId,
  });
}

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateProjectPayload) => projectService.create(data),
    onSuccess: (_data, vars) => qc.invalidateQueries({ queryKey: ['projects', vars.workspaceId] }),
  });
}
