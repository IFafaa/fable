import { WTaskChecklist } from '../entities/wtask-checklist.entity';

export interface IWTaskChecklistRepository {
  findByTaskId(taskId: string): Promise<WTaskChecklist[]>;
  findById(id: string): Promise<WTaskChecklist | null>;
  create(data: Omit<WTaskChecklist, 'id' | 'createdAt' | 'updatedAt'>): Promise<WTaskChecklist>;
  toggle(id: string): Promise<WTaskChecklist>;
  delete(id: string): Promise<void>;
}
