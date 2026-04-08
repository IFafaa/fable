import { Injectable } from '@nestjs/common';
import { ActivityLog as PrismaActivityLog } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WActivityLog } from '../domain/entities/wactivity-log.entity';
import { IWActivityLogRepository } from '../domain/interfaces/iwactivity-log.repository.interface';

class WActivityLogMapper {
  static toDomain(raw: PrismaActivityLog): WActivityLog {
    return new WActivityLog(
      raw.id,
      raw.entityType,
      raw.entityId,
      raw.userId,
      raw.action,
      raw.diff,
      raw.createdAt,
    );
  }
}

@Injectable()
export class WActivityLogPrismaRepository implements IWActivityLogRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEntityId(entityId: string): Promise<WActivityLog[]> {
    const rows = await this.prisma.activityLog.findMany({
      where: { entityId },
      orderBy: { createdAt: 'desc' },
    });
    return rows.map(WActivityLogMapper.toDomain);
  }

  async create(data: Omit<WActivityLog, 'id' | 'createdAt'>): Promise<WActivityLog> {
    const row = await this.prisma.activityLog.create({
      data: {
        id: uuidv4(),
        entityType: data.entityType,
        entityId: data.entityId,
        userId: data.userId,
        action: data.action,
        diff: data.diff,
      },
    });
    return WActivityLogMapper.toDomain(row);
  }
}
