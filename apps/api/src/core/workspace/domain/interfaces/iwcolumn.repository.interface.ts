import { WColumnEntity } from '../entities/wcolumn.entity';

export interface IWColumnRepository {
  findById(id: string): Promise<WColumnEntity | null>;
  findAll(boardId: string): Promise<WColumnEntity[]>;
  create(data: Omit<WColumnEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WColumnEntity>;
  update(id: string, data: Partial<WColumnEntity>): Promise<WColumnEntity>;
  delete(id: string): Promise<void>;
}
