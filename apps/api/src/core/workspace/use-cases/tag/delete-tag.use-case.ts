import { Inject, Injectable } from '@nestjs/common';
import { IWTagRepository } from '../../domain/interfaces/iwtag.repository.interface';

@Injectable()
export class DeleteTagUseCase {
  constructor(
    @Inject('IWTagRepository')
    private readonly tagRepo: IWTagRepository,
  ) {}

  async execute(id: string): Promise<void> {
    return this.tagRepo.softDelete(id);
  }
}
