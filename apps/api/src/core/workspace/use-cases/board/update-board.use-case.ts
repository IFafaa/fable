import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWBoardRepository } from '../../domain/interfaces/iwboard.repository.interface';
import { UpdateBoardDto } from '../../dtos/update-board.dto';
import { WBoard } from '../../domain/entities/wboard.entity';

@Injectable()
export class UpdateBoardUseCase {
  constructor(
    @Inject('IWBoardRepository')
    private readonly boardRepo: IWBoardRepository,
  ) {}

  async execute(id: string, dto: UpdateBoardDto): Promise<WBoard> {
    const existing = await this.boardRepo.findById(id);
    if (!existing) throw new NotFoundException('Board not found');
    return this.boardRepo.update(id, dto);
  }
}
