import { Board as PrismaBoard } from "@prisma/client";
import { WBoard } from "../domain/entities/wboard.entity";

class WBoardMapper {
  static toDomain(raw: PrismaBoard): WBoard { throw new Error("Not implemented"); }
  static toPersistence(entity: WBoard): Omit<PrismaBoard, "id" | "createdAt" | "updatedAt" | "deletedAt"> { throw new Error("Not implemented"); }
}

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
