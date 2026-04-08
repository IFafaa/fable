import { Inject, Injectable } from '@nestjs/common';
import { IWTimeLogRepository } from '../../domain/interfaces/iwtime-log.repository.interface';

@Injectable()
export class DeleteTimeLogUseCase {
  constructor(
    @Inject('IWTimeLogRepository')
    private readonly timeLogRepo: IWTimeLogRepository,
  ) {}

  async execute(id: string): Promise<void> {
    return this.timeLogRepo.delete(id);
  }
}
