import { WTaskLink } from '../entities/wtask-link.entity';

export interface IWTaskLinkRepository {
  findByTaskId(taskId: string): Promise<WTaskLink[]>;
  create(data: Omit<WTaskLink, 'id' | 'createdAt'>): Promise<WTaskLink>;
  delete(id: string): Promise<void>;
}
