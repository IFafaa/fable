import { WTagEntity } from '../entities/wtag.entity';

export interface IWTagRepository {
  findById(id: string): Promise<WTagEntity | null>;
  findAll(workspaceId: string): Promise<WTagEntity[]>;
  create(data: Omit<WTagEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WTagEntity>;
  update(id: string, data: Partial<WTagEntity>): Promise<WTagEntity>;
  delete(id: string): Promise<void>;
}
