import { WWorkspaceEntity } from '../entities/wworkspace.entity';

export interface IWWorkspaceRepository {
  findById(id: string): Promise<WWorkspaceEntity | null>;
  findAll(): Promise<WWorkspaceEntity[]>;
  create(data: Omit<WWorkspaceEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WWorkspaceEntity>;
  update(id: string, data: Partial<WWorkspaceEntity>): Promise<WWorkspaceEntity>;
  delete(id: string): Promise<void>;
}
