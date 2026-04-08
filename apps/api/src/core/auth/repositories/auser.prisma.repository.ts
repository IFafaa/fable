import { User as PrismaUser } from "@prisma/client";
import { AUser } from "../domain/entities/auser.entity";

class AUserMapper {
  static toDomain(raw: PrismaUser): AUser {
    // TODO: implement mapping from Prisma model to domain entity
    throw new Error("Not implemented");
  }

  static toPersistence(entity: AUser): Omit<PrismaUser, "id" | "createdAt" | "updatedAt" | "deletedAt"> {
    // TODO: implement mapping from domain entity to Prisma input
    throw new Error("Not implemented");
  }
}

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
