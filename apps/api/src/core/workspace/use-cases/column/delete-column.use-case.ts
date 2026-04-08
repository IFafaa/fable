import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWColumnRepository } from '../../domain/interfaces/iwcolumn.repository.interface';

@Injectable()
export class DeleteColumnUseCase {
  constructor(
    @Inject('IWColumnRepository')
    private readonly columnRepo: IWColumnRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const existing = await this.columnRepo.findById(id);
    if (!existing) throw new NotFoundException('Column not found');
    await this.columnRepo.softDelete(id);
  }
}
