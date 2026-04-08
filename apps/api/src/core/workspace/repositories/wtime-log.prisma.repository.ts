import { Injectable } from '@nestjs/common';
import { TimeLog as PrismaTimeLog } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WTimeLog } from '../domain/entities/wtime-log.entity';
import { IWTimeLogRepository } from '../domain/interfaces/iwtime-log.repository.interface';

class WTimeLogMapper {
  static toDomain(raw: PrismaTimeLog): WTimeLog {
    return new WTimeLog(
      raw.id,
      raw.taskId,
      raw.userId,
      raw.minutes,
      raw.loggedAt,
      raw.notes,
      raw.createdAt,
      raw.updatedAt,
      raw.deletedAt,
    );
  }
}

@Injectable()
export class WTimeLogPrismaRepository implements IWTimeLogRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByTaskId(taskId: string): Promise<WTimeLog[]> {
    const rows = await this.prisma.timeLog.findMany({
      where: { taskId, deletedAt: null },
      orderBy: { loggedAt: 'desc' },
    });
    return rows.map(WTimeLogMapper.toDomain);
  }

  async getTotalMinutes(taskId: string): Promise<number> {
    const result = await this.prisma.timeLog.aggregate({
      where: { taskId, deletedAt: null },
      _sum: { minutes: true },
    });
    return result._sum.minutes ?? 0;
  }

  async create(data: Omit<WTimeLog, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>): Promise<WTimeLog> {
    const row = await this.prisma.timeLog.create({
      data: {
        id: uuidv4(),
        taskId: data.taskId,
        userId: data.userId,
        minutes: data.minutes,
        loggedAt: data.loggedAt,
        notes: data.notes,
      },
    });
    return WTimeLogMapper.toDomain(row);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.timeLog.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
