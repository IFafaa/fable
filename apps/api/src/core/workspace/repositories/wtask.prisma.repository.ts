import { Task as PrismaTask } from "@prisma/client";
import { WTask } from "../domain/entities/wtask.entity";

class WTaskMapper {
  static toDomain(raw: PrismaTask): WTask { throw new Error("Not implemented"); }
  static toPersistence(entity: WTask): Omit<PrismaTask, "id" | "createdAt" | "updatedAt" | "deletedAt"> { throw new Error("Not implemented"); }
}

import { Injectable } from '@nestjs/common';
import { WTaskEntity } from '../domain/entities/wtask.entity';
import { IWTaskRepository } from '../domain/interfaces/iwtask.repository.interface';

@Injectable()
export class WTaskPrismaRepository implements IWTaskRepository {
  async findById(_id: string): Promise<WTaskEntity | null> {
    throw new Error('Not implemented');
  }

  async findAll(_boardId: string): Promise<WTaskEntity[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<WTaskEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WTaskEntity> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<WTaskEntity>): Promise<WTaskEntity> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
