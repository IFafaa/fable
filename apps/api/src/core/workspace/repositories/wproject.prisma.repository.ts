import { Injectable } from '@nestjs/common';
import { Project as PrismaProject } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WProject } from '../domain/entities/wproject.entity';
import { IWProjectRepository } from '../domain/interfaces/iwproject.repository.interface';

class WProjectMapper {
  static toDomain(raw: PrismaProject): WProject {
    return new WProject(
      raw.id,
      raw.workspaceId,
      raw.name,
      raw.description,
      raw.color,
      raw.createdAt,
      raw.updatedAt,
      raw.deletedAt,
    );
  }
}

@Injectable()
export class WProjectPrismaRepository implements IWProjectRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<WProject | null> {
    const row = await this.prisma.project.findFirst({ where: { id, deletedAt: null } });
    return row ? WProjectMapper.toDomain(row) : null;
  }

  async findByWorkspaceId(workspaceId: string): Promise<WProject[]> {
    const rows = await this.prisma.project.findMany({ where: { workspaceId, deletedAt: null } });
    return rows.map(WProjectMapper.toDomain);
  }

  async create(data: Omit<WProject, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WProject> {
    const row = await this.prisma.project.create({
      data: {
        id: uuidv4(),
        workspaceId: data.workspaceId,
        name: data.name,
        description: data.description,
        color: data.color,
      },
    });
    return WProjectMapper.toDomain(row);
  }

  async update(id: string, data: Partial<Pick<WProject, 'name' | 'description' | 'color' | 'updatedAt'>>): Promise<WProject> {
    const row = await this.prisma.project.update({
      where: { id },
      data: { ...data, updatedAt: new Date() },
    });
    return WProjectMapper.toDomain(row);
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.project.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
