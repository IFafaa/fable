import { WUser } from '../entities/wuser.entity';

export interface IWUserRepository {
  findById(id: string): Promise<WUser | null>;
  findAll(): Promise<WUser[]>;
}
