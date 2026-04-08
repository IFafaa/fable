import { Injectable } from '@nestjs/common';
import { Board as PrismaBoard } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WBoard } from '../domain/entities/wboard.entity';
import { IWBoardRepository } from '../domain/interfaces/iwboard.repository.interface';

class WBoardMapper {
  static toDomain(raw: PrismaBoard): WBoard {
    return new WBoard(
      raw.id,
      raw.projectId,
      raw.name,
      raw.description,
      raw.viewType,
      raw.createdAt,
      raw.updatedAt,
      raw.deletedAt,
    );
  }
}

@Injectable()
export class WBoardPrismaRepository implements IWBoardRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<WBoard | null> {
    const row = await this.prisma.board.findFirst({ where: { id, deletedAt: null } });
    return row ? WBoardMapper.toDomain(row) : null;
  }

  async findByProjectId(projectId: string): Promise<WBoard[]> {
    const rows = await this.prisma.board.findMany({ where: { projectId, deletedAt: null } });
    return rows.map(WBoardMapper.toDomain);
  }

  async create(data: Omit<WBoard, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WBoard> {
    const row = await this.prisma.board.create({
      data: {
        id: uuidv4(),
        projectId: data.projectId,
        name: data.name,
        description: data.description,
        viewType: data.viewType ?? 'KANBAN',
      },
    });
    return WBoardMapper.toDomain(row);
  }

  async update(id: string, data: Partial<Pick<WBoard, 'name' | 'description' | 'viewType' | 'updatedAt'>>): Promise<WBoard> {
    const row = await this.prisma.board.update({
      where: { id },
      data: { ...data, updatedAt: new Date() },
    });
    return WBoardMapper.toDomain(row);
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.board.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
