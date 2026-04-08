import { Injectable } from '@nestjs/common';
import { Tag as PrismaTag } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WTag } from '../domain/entities/wtag.entity';
import { IWTagRepository } from '../domain/interfaces/iwtag.repository.interface';

class WTagMapper {
  static toDomain(raw: PrismaTag): WTag {
    return new WTag(
      raw.id,
      raw.workspaceId,
      raw.name,
      raw.color,
      raw.createdAt,
      raw.updatedAt,
      raw.deletedAt,
    );
  }
}

@Injectable()
export class WTagPrismaRepository implements IWTagRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<WTag | null> {
    const row = await this.prisma.tag.findFirst({ where: { id, deletedAt: null } });
    return row ? WTagMapper.toDomain(row) : null;
  }

  async findByWorkspaceId(workspaceId: string): Promise<WTag[]> {
    const rows = await this.prisma.tag.findMany({
      where: { workspaceId, deletedAt: null },
      orderBy: { createdAt: 'asc' },
    });
    return rows.map(WTagMapper.toDomain);
  }

  async create(data: Omit<WTag, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WTag> {
    const row = await this.prisma.tag.create({
      data: { id: uuidv4(), workspaceId: data.workspaceId, name: data.name, color: data.color },
    });
    return WTagMapper.toDomain(row);
  }

  async update(id: string, data: Partial<WTag>): Promise<WTag> {
    const row = await this.prisma.tag.update({
      where: { id },
      data: { name: data.name, color: data.color, updatedAt: new Date() },
    });
    return WTagMapper.toDomain(row);
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.tag.update({ where: { id }, data: { deletedAt: new Date() } });
  }

  async assignToTask(taskId: string, tagId: string): Promise<void> {
    await this.prisma.taskTag.upsert({
      where: { taskId_tagId: { taskId, tagId } },
      create: { taskId, tagId },
      update: {},
    });
  }

  async removeFromTask(taskId: string, tagId: string): Promise<void> {
    await this.prisma.taskTag.deleteMany({ where: { taskId, tagId } });
  }
}
