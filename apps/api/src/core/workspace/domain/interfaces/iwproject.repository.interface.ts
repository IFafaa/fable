import { WProject } from '../entities/wproject.entity';

export interface IWProjectRepository {
  findById(id: string): Promise<WProject | null>;
  findByWorkspaceId(workspaceId: string): Promise<WProject[]>;
  create(data: Omit<WProject, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WProject>;
  update(id: string, data: Partial<Pick<WProject, 'name' | 'description' | 'color' | 'updatedAt'>>): Promise<WProject>;
  softDelete(id: string): Promise<void>;
}
