import { Inject, Injectable } from '@nestjs/common';
import { IWTaskLinkRepository } from '../../domain/interfaces/iwtask-link.repository.interface';

@Injectable()
export class RemoveLinkUseCase {
  constructor(
    @Inject('IWTaskLinkRepository')
    private readonly linkRepo: IWTaskLinkRepository,
  ) {}

  async execute(id: string): Promise<void> {
    return this.linkRepo.delete(id);
  }
}
