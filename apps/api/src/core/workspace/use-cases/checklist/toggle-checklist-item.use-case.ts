import { Inject, Injectable } from '@nestjs/common';
import { IWTaskChecklistRepository } from '../../domain/interfaces/iwtask-checklist.repository.interface';
import { WTaskChecklist } from '../../domain/entities/wtask-checklist.entity';

@Injectable()
export class ToggleChecklistItemUseCase {
  constructor(
    @Inject('IWTaskChecklistRepository')
    private readonly checklistRepo: IWTaskChecklistRepository,
  ) {}

  async execute(id: string): Promise<WTaskChecklist> {
    return this.checklistRepo.toggle(id);
  }
}
