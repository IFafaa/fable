import { WUserEntity } from '../entities/wuser.entity';

export interface IWUserRepository {
  findById(id: string): Promise<WUserEntity | null>;
  findAll(): Promise<WUserEntity[]>;
  create(data: Omit<WUserEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WUserEntity>;
  update(id: string, data: Partial<WUserEntity>): Promise<WUserEntity>;
  delete(id: string): Promise<void>;
}
