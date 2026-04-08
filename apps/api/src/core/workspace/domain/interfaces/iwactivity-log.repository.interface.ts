import { WActivityLog } from '../entities/wactivity-log.entity';

export interface IWActivityLogRepository {
  findByEntityId(entityId: string): Promise<WActivityLog[]>;
  create(data: Omit<WActivityLog, 'id' | 'createdAt'>): Promise<WActivityLog>;
}
