import { WColumn } from '../entities/wcolumn.entity';

export interface IWColumnRepository {
  findById(id: string): Promise<WColumn | null>;
  findByBoardId(boardId: string): Promise<WColumn[]>;
  create(data: Omit<WColumn, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WColumn>;
  update(id: string, data: Partial<Pick<WColumn, 'name' | 'color' | 'position' | 'updatedAt'>>): Promise<WColumn>;
  softDelete(id: string): Promise<void>;
}
