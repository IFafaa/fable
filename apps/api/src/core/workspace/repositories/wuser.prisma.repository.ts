import { User as PrismaUser } from "@prisma/client";
import { WUser } from "../domain/entities/wuser.entity";

class WUserMapper {
  static toDomain(raw: PrismaUser): WUser { throw new Error("Not implemented"); }
  static toPersistence(entity: WUser): Omit<PrismaUser, "id" | "createdAt" | "updatedAt" | "deletedAt"> { throw new Error("Not implemented"); }
}

import { Injectable } from '@nestjs/common';
import { WUserEntity } from '../domain/entities/wuser.entity';
import { IWUserRepository } from '../domain/interfaces/iwuser.repository.interface';

@Injectable()
export class WUserPrismaRepository implements IWUserRepository {
  async findById(_id: string): Promise<WUserEntity | null> {
    throw new Error('Not implemented');
  }

  async findAll(): Promise<WUserEntity[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<WUserEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<WUserEntity> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<WUserEntity>): Promise<WUserEntity> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
