import { Inject, Injectable } from '@nestjs/common';
import { IWTaskLinkRepository } from '../../domain/interfaces/iwtask-link.repository.interface';
import { AddLinkDto } from '../../dtos/add-link.dto';
import { WTaskLink } from '../../domain/entities/wtask-link.entity';

@Injectable()
export class AddLinkUseCase {
  constructor(
    @Inject('IWTaskLinkRepository')
    private readonly linkRepo: IWTaskLinkRepository,
  ) {}

  async execute(taskId: string, dto: AddLinkDto): Promise<WTaskLink> {
    return this.linkRepo.create({ taskId, url: dto.url, label: dto.label ?? null });
  }
}
