import { WTask } from '../entities/wtask.entity';

export interface IWTaskRepository {
  findById(id: string): Promise<WTask | null>;
  findByBoardId(boardId: string): Promise<WTask[]>;
  findByColumnId(columnId: string): Promise<WTask[]>;
  create(data: Omit<WTask, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted' | 'isOverdue'>): Promise<WTask>;
  update(id: string, data: Partial<WTask>): Promise<WTask>;
  updatePosition(id: string, columnId: string, position: number): Promise<WTask>;
  softDelete(id: string): Promise<void>;
}
