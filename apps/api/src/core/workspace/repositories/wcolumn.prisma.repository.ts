import { Injectable } from '@nestjs/common';
import { Column as PrismaColumn } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WColumn } from '../domain/entities/wcolumn.entity';
import { IWColumnRepository } from '../domain/interfaces/iwcolumn.repository.interface';

class WColumnMapper {
  static toDomain(raw: PrismaColumn): WColumn {
    return new WColumn(
      raw.id,
      raw.boardId,
      raw.name,
      raw.color,
      raw.position,
      raw.createdAt,
      raw.updatedAt,
      raw.deletedAt,
    );
  }
}

@Injectable()
export class WColumnPrismaRepository implements IWColumnRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<WColumn | null> {
    const row = await this.prisma.column.findFirst({ where: { id, deletedAt: null } });
    return row ? WColumnMapper.toDomain(row) : null;
  }

  async findByBoardId(boardId: string): Promise<WColumn[]> {
    const rows = await this.prisma.column.findMany({
      where: { boardId, deletedAt: null },
      orderBy: { position: 'asc' },
    });
    return rows.map(WColumnMapper.toDomain);
  }

  async create(data: Omit<WColumn, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WColumn> {
    const row = await this.prisma.column.create({
      data: {
        id: uuidv4(),
        boardId: data.boardId,
        name: data.name,
        color: data.color,
        position: data.position ?? 0,
      },
    });
    return WColumnMapper.toDomain(row);
  }

  async update(id: string, data: Partial<Pick<WColumn, 'name' | 'color' | 'position' | 'updatedAt'>>): Promise<WColumn> {
    const row = await this.prisma.column.update({
      where: { id },
      data: { ...data, updatedAt: new Date() },
    });
    return WColumnMapper.toDomain(row);
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.column.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
