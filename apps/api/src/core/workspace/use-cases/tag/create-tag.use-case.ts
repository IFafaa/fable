import { Inject, Injectable } from '@nestjs/common';
import { IWTagRepository } from '../../domain/interfaces/iwtag.repository.interface';
import { CreateTagDto } from '../../dtos/create-tag.dto';
import { WTag } from '../../domain/entities/wtag.entity';

@Injectable()
export class CreateTagUseCase {
  constructor(
    @Inject('IWTagRepository')
    private readonly tagRepo: IWTagRepository,
  ) {}

  async execute(dto: CreateTagDto): Promise<WTag> {
    return this.tagRepo.create({ workspaceId: dto.workspaceId, name: dto.name, color: dto.color ?? null });
  }
}
