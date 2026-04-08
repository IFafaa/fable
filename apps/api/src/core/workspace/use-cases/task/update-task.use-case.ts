import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWTaskRepository } from '../../domain/interfaces/iwtask.repository.interface';
import { UpdateTaskDto } from '../../dtos/update-task.dto';
import { WTask } from '../../domain/entities/wtask.entity';

@Injectable()
export class UpdateTaskUseCase {
  constructor(
    @Inject('IWTaskRepository')
    private readonly taskRepo: IWTaskRepository,
  ) {}

  async execute(id: string, dto: UpdateTaskDto): Promise<WTask> {
    const existing = await this.taskRepo.findById(id);
    if (!existing) throw new NotFoundException('Task not found');
    return this.taskRepo.update(id, {
      ...dto,
      dueDate: dto.dueDate ? new Date(dto.dueDate) : existing.dueDate,
    });
  }
}
