import { Injectable } from '@nestjs/common';
import { TaskChecklist as PrismaTaskChecklist } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WTaskChecklist } from '../domain/entities/wtask-checklist.entity';
import { IWTaskChecklistRepository } from '../domain/interfaces/iwtask-checklist.repository.interface';

class WTaskChecklistMapper {
  static toDomain(raw: PrismaTaskChecklist): WTaskChecklist {
    return new WTaskChecklist(
      raw.id,
      raw.taskId,
      raw.title,
      raw.completed,
      raw.position,
      raw.createdAt,
      raw.updatedAt,
    );
  }
}

@Injectable()
export class WTaskChecklistPrismaRepository implements IWTaskChecklistRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByTaskId(taskId: string): Promise<WTaskChecklist[]> {
    const rows = await this.prisma.taskChecklist.findMany({
      where: { taskId },
      orderBy: { position: 'asc' },
    });
    return rows.map(WTaskChecklistMapper.toDomain);
  }

  async findById(id: string): Promise<WTaskChecklist | null> {
    const row = await this.prisma.taskChecklist.findFirst({ where: { id } });
    return row ? WTaskChecklistMapper.toDomain(row) : null;
  }

  async create(data: Omit<WTaskChecklist, 'id' | 'createdAt' | 'updatedAt'>): Promise<WTaskChecklist> {
    const existing = await this.prisma.taskChecklist.count({ where: { taskId: data.taskId } });
    const row = await this.prisma.taskChecklist.create({
      data: {
        id: uuidv4(),
        taskId: data.taskId,
        title: data.title,
        completed: data.completed ?? false,
        position: data.position ?? existing,
      },
    });
    return WTaskChecklistMapper.toDomain(row);
  }

  async toggle(id: string): Promise<WTaskChecklist> {
    const item = await this.prisma.taskChecklist.findFirst({ where: { id } });
    const row = await this.prisma.taskChecklist.update({
      where: { id },
      data: { completed: !item?.completed, updatedAt: new Date() },
    });
    return WTaskChecklistMapper.toDomain(row);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.taskChecklist.delete({ where: { id } });
  }
}
