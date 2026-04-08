import { Injectable } from '@nestjs/common';
import { WBoardEntity } from '../domain/entities/wboard.entity';
import { IWBoardRepository } from '../domain/interfaces/iwboard.repository.interface';

@Injectable()
export class WBoardPrismaRepository implements IWBoardRepository {
  async findById(_id: string): Promise<WBoardEntity | null> {
    throw new Error('Not implemented');
  }

  async findAll(_projectId: string): Promise<WBoardEntity[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<WBoardEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WBoardEntity> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<WBoardEntity>): Promise<WBoardEntity> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
