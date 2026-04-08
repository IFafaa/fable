import { Project as PrismaProject } from "@prisma/client";
import { WProject } from "../domain/entities/wproject.entity";

class WProjectMapper {
  static toDomain(raw: PrismaProject): WProject { throw new Error("Not implemented"); }
  static toPersistence(entity: WProject): Omit<PrismaProject, "id" | "createdAt" | "updatedAt" | "deletedAt"> { throw new Error("Not implemented"); }
}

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
