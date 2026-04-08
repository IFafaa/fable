import { Injectable } from '@nestjs/common';
import { WWorkspaceEntity } from '../domain/entities/wworkspace.entity';
import { IWWorkspaceRepository } from '../domain/interfaces/iwworkspace.repository.interface';

@Injectable()
export class WWorkspacePrismaRepository implements IWWorkspaceRepository {
  async findById(_id: string): Promise<WWorkspaceEntity | null> {
    throw new Error('Not implemented');
  }

  async findAll(): Promise<WWorkspaceEntity[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<WWorkspaceEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WWorkspaceEntity> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<WWorkspaceEntity>): Promise<WWorkspaceEntity> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
