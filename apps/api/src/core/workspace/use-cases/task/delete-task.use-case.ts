import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWTaskRepository } from '../../domain/interfaces/iwtask.repository.interface';

@Injectable()
export class DeleteTaskUseCase {
  constructor(
    @Inject('IWTaskRepository')
    private readonly taskRepo: IWTaskRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const existing = await this.taskRepo.findById(id);
    if (!existing) throw new NotFoundException('Task not found');
    await this.taskRepo.softDelete(id);
  }
}
