import { WWorkspace } from '../entities/wworkspace.entity';

export interface IWWorkspaceRepository {
  findById(id: string): Promise<WWorkspace | null>;
  findByOwnerId(ownerId: string): Promise<WWorkspace[]>;
  findByMemberId(userId: string): Promise<WWorkspace[]>;
  create(data: Omit<WWorkspace, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WWorkspace>;
  update(id: string, data: Partial<Pick<WWorkspace, 'name' | 'slug' | 'updatedAt'>>): Promise<WWorkspace>;
  softDelete(id: string): Promise<void>;
}
