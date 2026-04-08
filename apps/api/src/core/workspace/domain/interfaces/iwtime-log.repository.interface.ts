import { WTimeLog } from '../entities/wtime-log.entity';

export interface IWTimeLogRepository {
  findByTaskId(taskId: string): Promise<WTimeLog[]>;
  getTotalMinutes(taskId: string): Promise<number>;
  create(data: Omit<WTimeLog, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>): Promise<WTimeLog>;
  delete(id: string): Promise<void>;
}
