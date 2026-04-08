import { Inject, Injectable } from '@nestjs/common';
import { IWTaskChecklistRepository } from '../../domain/interfaces/iwtask-checklist.repository.interface';

@Injectable()
export class DeleteChecklistItemUseCase {
  constructor(
    @Inject('IWTaskChecklistRepository')
    private readonly checklistRepo: IWTaskChecklistRepository,
  ) {}

  async execute(id: string): Promise<void> {
    return this.checklistRepo.delete(id);
  }
}
