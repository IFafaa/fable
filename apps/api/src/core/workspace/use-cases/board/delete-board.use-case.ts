import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWBoardRepository } from '../../domain/interfaces/iwboard.repository.interface';

@Injectable()
export class DeleteBoardUseCase {
  constructor(
    @Inject('IWBoardRepository')
    private readonly boardRepo: IWBoardRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const existing = await this.boardRepo.findById(id);
    if (!existing) throw new NotFoundException('Board not found');
    await this.boardRepo.softDelete(id);
  }
}
