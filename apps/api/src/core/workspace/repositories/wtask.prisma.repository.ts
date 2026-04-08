import { Injectable } from '@nestjs/common';
import { Task as PrismaTask } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WTask } from '../domain/entities/wtask.entity';
import { IWTaskRepository } from '../domain/interfaces/iwtask.repository.interface';

class WTaskMapper {
  static toDomain(raw: PrismaTask): WTask {
    return new WTask(
      raw.id,
      raw.boardId,
      raw.columnId,
      raw.title,
      raw.description,
      raw.priority,
      raw.type,
      raw.storyPoints,
      raw.dueDate,
      raw.position,
      raw.assigneeId,
      raw.createdById,
      raw.estimatedHours,
      raw.recurrence,
      raw.createdAt,
      raw.updatedAt,
      raw.deletedAt,
    );
  }
}

@Injectable()
export class WTaskPrismaRepository implements IWTaskRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<WTask | null> {
    const row = await this.prisma.task.findFirst({ where: { id, deletedAt: null } });
    return row ? WTaskMapper.toDomain(row) : null;
  }

  async findByBoardId(boardId: string): Promise<WTask[]> {
    const rows = await this.prisma.task.findMany({
      where: { boardId, deletedAt: null },
      orderBy: { position: 'asc' },
    });
    return rows.map(WTaskMapper.toDomain);
  }

  async findByColumnId(columnId: string): Promise<WTask[]> {
    const rows = await this.prisma.task.findMany({
      where: { columnId, deletedAt: null },
      orderBy: { position: 'asc' },
    });
    return rows.map(WTaskMapper.toDomain);
  }

  async create(data: Omit<WTask, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted' | 'isOverdue'>): Promise<WTask> {
    const row = await this.prisma.task.create({
      data: {
        id: uuidv4(),
        boardId: data.boardId,
        columnId: data.columnId,
        title: data.title,
        description: data.description,
        priority: data.priority ?? 'MEDIUM',
        type: data.type ?? 'TASK',
        storyPoints: data.storyPoints,
        dueDate: data.dueDate,
        position: data.position ?? 0,
        assigneeId: data.assigneeId,
        createdById: data.createdById,
        estimatedHours: data.estimatedHours,
        recurrence: data.recurrence,
      },
    });
    return WTaskMapper.toDomain(row);
  }

  async update(id: string, data: Partial<WTask>): Promise<WTask> {
    const row = await this.prisma.task.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        priority: data.priority,
        type: data.type,
        storyPoints: data.storyPoints,
        dueDate: data.dueDate,
        assigneeId: data.assigneeId,
        estimatedHours: data.estimatedHours,
        recurrence: data.recurrence,
        updatedAt: new Date(),
      },
    });
    return WTaskMapper.toDomain(row);
  }

  async updatePosition(id: string, columnId: string, position: number): Promise<WTask> {
    const row = await this.prisma.task.update({
      where: { id },
      data: { columnId, position, updatedAt: new Date() },
    });
    return WTaskMapper.toDomain(row);
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.task.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
