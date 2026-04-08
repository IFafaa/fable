import { Inject, Injectable } from '@nestjs/common';
import { IWColumnRepository } from '../../domain/interfaces/iwcolumn.repository.interface';
import { ReorderColumnDto } from '../../dtos/reorder-column.dto';

@Injectable()
export class ReorderColumnUseCase {
  constructor(
    @Inject('IWColumnRepository')
    private readonly columnRepo: IWColumnRepository,
  ) {}

  async execute(dto: ReorderColumnDto): Promise<void> {
    await Promise.all(
      dto.columns.map(({ id, position }) => this.columnRepo.update(id, { position })),
    );
  }
}
