import { Inject, Injectable } from '@nestjs/common';
import { IWTagRepository } from '../../domain/interfaces/iwtag.repository.interface';

@Injectable()
export class AssignTagUseCase {
  constructor(
    @Inject('IWTagRepository')
    private readonly tagRepo: IWTagRepository,
  ) {}

  async execute(taskId: string, tagId: string): Promise<void> {
    return this.tagRepo.assignToTask(taskId, tagId);
  }
}
