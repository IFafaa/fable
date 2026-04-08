import { Injectable } from '@nestjs/common';
import { AUserEntity } from '../domain/entities/auser.entity';
import { IAUserRepository } from '../domain/interfaces/iauser.repository.interface';

@Injectable()
export class AUserPrismaRepository implements IAUserRepository {
  async findById(_id: string): Promise<AUserEntity | null> {
    throw new Error('Not implemented');
  }

  async findByEmail(_email: string): Promise<AUserEntity | null> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<AUserEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<AUserEntity> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<AUserEntity>): Promise<AUserEntity> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
