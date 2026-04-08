import { Inject, Injectable } from '@nestjs/common';
import { IWTimeLogRepository } from '../../domain/interfaces/iwtime-log.repository.interface';
import { CreateTimeLogDto } from '../../dtos/create-time-log.dto';
import { WTimeLog } from '../../domain/entities/wtime-log.entity';

@Injectable()
export class CreateTimeLogUseCase {
  constructor(
    @Inject('IWTimeLogRepository')
    private readonly timeLogRepo: IWTimeLogRepository,
  ) {}

  async execute(taskId: string, dto: CreateTimeLogDto, userId: string): Promise<WTimeLog> {
    return this.timeLogRepo.create({
      taskId,
      userId,
      minutes: dto.minutes,
      loggedAt: dto.loggedAt ? new Date(dto.loggedAt) : new Date(),
      notes: dto.notes ?? null,
    });
  }
}
