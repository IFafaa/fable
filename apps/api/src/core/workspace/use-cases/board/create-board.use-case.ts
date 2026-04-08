import { Inject, Injectable } from '@nestjs/common';
import { IWBoardRepository } from '../../domain/interfaces/iwboard.repository.interface';
import { CreateBoardDto } from '../../dtos/create-board.dto';
import { WBoard } from '../../domain/entities/wboard.entity';

@Injectable()
export class CreateBoardUseCase {
  constructor(
    @Inject('IWBoardRepository')
    private readonly boardRepo: IWBoardRepository,
  ) {}

  async execute(dto: CreateBoardDto): Promise<WBoard> {
    return this.boardRepo.create({
      projectId: dto.projectId,
      name: dto.name,
      description: dto.description ?? null,
      viewType: dto.viewType ?? 'KANBAN',
    });
  }
}
