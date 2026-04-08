import { Injectable } from '@nestjs/common';
import { User as PrismaUser } from '@prisma/client';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WUser } from '../domain/entities/wuser.entity';
import { IWUserRepository } from '../domain/interfaces/iwuser.repository.interface';

class WUserMapper {
  static toDomain(raw: PrismaUser): WUser {
    return new WUser(raw.id, raw.email, raw.name, raw.avatarUrl, raw.createdAt);
  }
}

@Injectable()
export class WUserPrismaRepository implements IWUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<WUser | null> {
    const row = await this.prisma.user.findFirst({ where: { id, deletedAt: null } });
    return row ? WUserMapper.toDomain(row) : null;
  }

  async findAll(): Promise<WUser[]> {
    const rows = await this.prisma.user.findMany({ where: { deletedAt: null } });
    return rows.map(WUserMapper.toDomain);
  }
}
