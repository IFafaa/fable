import { Inject, Injectable } from '@nestjs/common';
import { IWColumnRepository } from '../../domain/interfaces/iwcolumn.repository.interface';
import { CreateColumnDto } from '../../dtos/create-column.dto';
import { WColumn } from '../../domain/entities/wcolumn.entity';

@Injectable()
export class CreateColumnUseCase {
  constructor(
    @Inject('IWColumnRepository')
    private readonly columnRepo: IWColumnRepository,
  ) {}

  async execute(dto: CreateColumnDto): Promise<WColumn> {
    const existing = await this.columnRepo.findByBoardId(dto.boardId);
    const position = dto.position ?? (existing.length > 0 ? Math.max(...existing.map(c => c.position)) + 1 : 0);
    return this.columnRepo.create({
      boardId: dto.boardId,
      name: dto.name,
      color: dto.color ?? null,
      position,
    });
  }
}
