import { AUserEntity } from '../entities/auser.entity';

export interface IAUserRepository {
  findById(id: string): Promise<AUserEntity | null>;
  findByEmail(email: string): Promise<AUserEntity | null>;
  create(data: Omit<AUserEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<AUserEntity>;
  update(id: string, data: Partial<AUserEntity>): Promise<AUserEntity>;
  delete(id: string): Promise<void>;
}
