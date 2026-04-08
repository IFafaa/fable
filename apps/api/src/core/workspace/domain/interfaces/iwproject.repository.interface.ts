import { WProjectEntity } from '../entities/wproject.entity';

export interface IWProjectRepository {
  findById(id: string): Promise<WProjectEntity | null>;
  findAll(workspaceId: string): Promise<WProjectEntity[]>;
  create(data: Omit<WProjectEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WProjectEntity>;
  update(id: string, data: Partial<WProjectEntity>): Promise<WProjectEntity>;
  delete(id: string): Promise<void>;
}
