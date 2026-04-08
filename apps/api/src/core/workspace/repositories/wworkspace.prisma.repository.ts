import { Injectable } from '@nestjs/common';
import { Workspace as PrismaWorkspace } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WWorkspace } from '../domain/entities/wworkspace.entity';
import { IWWorkspaceRepository } from '../domain/interfaces/iwworkspace.repository.interface';

class WWorkspaceMapper {
  static toDomain(raw: PrismaWorkspace): WWorkspace {
    return new WWorkspace(
      raw.id,
      raw.name,
      raw.slug,
      raw.ownerId,
      raw.createdAt,
      raw.updatedAt,
      raw.deletedAt,
    );
  }

  static toPersistence(entity: Omit<WWorkspace, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>) {
    return {
      name: entity.name,
      slug: entity.slug,
      ownerId: entity.ownerId,
    };
  }
}

@Injectable()
export class WWorkspacePrismaRepository implements IWWorkspaceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<WWorkspace | null> {
    const ws = await this.prisma.workspace.findFirst({ where: { id, deletedAt: null } });
    return ws ? WWorkspaceMapper.toDomain(ws) : null;
  }

  async findByOwnerId(ownerId: string): Promise<WWorkspace[]> {
    const rows = await this.prisma.workspace.findMany({ where: { ownerId, deletedAt: null } });
    return rows.map(WWorkspaceMapper.toDomain);
  }

  async findByMemberId(userId: string): Promise<WWorkspace[]> {
    const rows = await this.prisma.workspace.findMany({
      where: {
        deletedAt: null,
        members: { some: { userId } },
      },
    });
    return rows.map(WWorkspaceMapper.toDomain);
  }

  async create(data: Omit<WWorkspace, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WWorkspace> {
    const ws = await this.prisma.workspace.create({
      data: { id: uuidv4(), ...WWorkspaceMapper.toPersistence(data) },
    });
    return WWorkspaceMapper.toDomain(ws);
  }

  async update(id: string, data: Partial<Pick<WWorkspace, 'name' | 'slug' | 'updatedAt'>>): Promise<WWorkspace> {
    const ws = await this.prisma.workspace.update({
      where: { id },
      data: { ...data, updatedAt: new Date() },
    });
    return WWorkspaceMapper.toDomain(ws);
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.workspace.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
