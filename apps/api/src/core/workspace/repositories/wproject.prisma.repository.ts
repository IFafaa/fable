import { Injectable } from '@nestjs/common';
import { WProjectEntity } from '../domain/entities/wproject.entity';
import { IWProjectRepository } from '../domain/interfaces/iwproject.repository.interface';

@Injectable()
export class WProjectPrismaRepository implements IWProjectRepository {
  async findById(_id: string): Promise<WProjectEntity | null> {
    throw new Error('Not implemented');
  }

  async findAll(_workspaceId: string): Promise<WProjectEntity[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<WProjectEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WProjectEntity> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<WProjectEntity>): Promise<WProjectEntity> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
