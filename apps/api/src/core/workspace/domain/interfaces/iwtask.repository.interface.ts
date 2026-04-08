import { WTaskEntity } from '../entities/wtask.entity';

export interface IWTaskRepository {
  findById(id: string): Promise<WTaskEntity | null>;
  findAll(boardId: string): Promise<WTaskEntity[]>;
  create(data: Omit<WTaskEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WTaskEntity>;
  update(id: string, data: Partial<WTaskEntity>): Promise<WTaskEntity>;
  delete(id: string): Promise<void>;
}
