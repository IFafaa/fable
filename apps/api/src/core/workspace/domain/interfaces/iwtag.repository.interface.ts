import { WTag } from '../entities/wtag.entity';

export interface IWTagRepository {
  findById(id: string): Promise<WTag | null>;
  findByWorkspaceId(workspaceId: string): Promise<WTag[]>;
  create(data: Omit<WTag, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WTag>;
  update(id: string, data: Partial<WTag>): Promise<WTag>;
  softDelete(id: string): Promise<void>;
  assignToTask(taskId: string, tagId: string): Promise<void>;
  removeFromTask(taskId: string, tagId: string): Promise<void>;
}
