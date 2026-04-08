import { Inject, Injectable } from '@nestjs/common';
import { IWTaskChecklistRepository } from '../../domain/interfaces/iwtask-checklist.repository.interface';
import { CreateChecklistItemDto } from '../../dtos/create-checklist-item.dto';
import { WTaskChecklist } from '../../domain/entities/wtask-checklist.entity';

@Injectable()
export class CreateChecklistItemUseCase {
  constructor(
    @Inject('IWTaskChecklistRepository')
    private readonly checklistRepo: IWTaskChecklistRepository,
  ) {}

  async execute(taskId: string, dto: CreateChecklistItemDto): Promise<WTaskChecklist> {
    return this.checklistRepo.create({ taskId, title: dto.title, completed: false, position: 0 });
  }
}
