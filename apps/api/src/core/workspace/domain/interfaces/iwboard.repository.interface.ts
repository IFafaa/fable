import { WBoardEntity } from '../entities/wboard.entity';

export interface IWBoardRepository {
  findById(id: string): Promise<WBoardEntity | null>;
  findAll(projectId: string): Promise<WBoardEntity[]>;
  create(data: Omit<WBoardEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WBoardEntity>;
  update(id: string, data: Partial<WBoardEntity>): Promise<WBoardEntity>;
  delete(id: string): Promise<void>;
}
