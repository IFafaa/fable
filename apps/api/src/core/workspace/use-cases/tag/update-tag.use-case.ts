import { Inject, Injectable } from '@nestjs/common';
import { IWTagRepository } from '../../domain/interfaces/iwtag.repository.interface';
import { UpdateTagDto } from '../../dtos/update-tag.dto';
import { WTag } from '../../domain/entities/wtag.entity';

@Injectable()
export class UpdateTagUseCase {
  constructor(
    @Inject('IWTagRepository')
    private readonly tagRepo: IWTagRepository,
  ) {}

  async execute(id: string, dto: UpdateTagDto): Promise<WTag> {
    return this.tagRepo.update(id, dto);
  }
}
