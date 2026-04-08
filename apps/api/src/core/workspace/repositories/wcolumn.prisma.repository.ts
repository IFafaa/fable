import { Column as PrismaColumn } from "@prisma/client";
import { WColumn } from "../domain/entities/wcolumn.entity";

class WColumnMapper {
  static toDomain(raw: PrismaColumn): WColumn { throw new Error("Not implemented"); }
  static toPersistence(entity: WColumn): Omit<PrismaColumn, "id" | "createdAt" | "updatedAt" | "deletedAt"> { throw new Error("Not implemented"); }
}

import { Injectable } from '@nestjs/common';
import { WColumnEntity } from '../domain/entities/wcolumn.entity';
import { IWColumnRepository } from '../domain/interfaces/iwcolumn.repository.interface';

@Injectable()
export class WColumnPrismaRepository implements IWColumnRepository {
  async findById(_id: string): Promise<WColumnEntity | null> {
    throw new Error('Not implemented');
  }

  async findAll(_boardId: string): Promise<WColumnEntity[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<WColumnEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WColumnEntity> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<WColumnEntity>): Promise<WColumnEntity> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
