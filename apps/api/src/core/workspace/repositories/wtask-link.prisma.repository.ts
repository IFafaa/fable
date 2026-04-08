import { Injectable } from '@nestjs/common';
import { TaskLink as PrismaTaskLink } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../infra/database/prisma.service';
import { WTaskLink } from '../domain/entities/wtask-link.entity';
import { IWTaskLinkRepository } from '../domain/interfaces/iwtask-link.repository.interface';

class WTaskLinkMapper {
  static toDomain(raw: PrismaTaskLink): WTaskLink {
    return new WTaskLink(raw.id, raw.taskId, raw.url, raw.label, raw.createdAt);
  }
}

@Injectable()
export class WTaskLinkPrismaRepository implements IWTaskLinkRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByTaskId(taskId: string): Promise<WTaskLink[]> {
    const rows = await this.prisma.taskLink.findMany({
      where: { taskId },
      orderBy: { createdAt: 'asc' },
    });
    return rows.map(WTaskLinkMapper.toDomain);
  }

  async create(data: Omit<WTaskLink, 'id' | 'createdAt'>): Promise<WTaskLink> {
    const row = await this.prisma.taskLink.create({
      data: { id: uuidv4(), taskId: data.taskId, url: data.url, label: data.label },
    });
    return WTaskLinkMapper.toDomain(row);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.taskLink.delete({ where: { id } });
  }
}
