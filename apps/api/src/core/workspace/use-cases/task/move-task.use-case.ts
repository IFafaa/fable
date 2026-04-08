import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { IWTaskRepository } from '../../domain/interfaces/iwtask.repository.interface';
import { MoveTaskDto } from '../../dtos/move-task.dto';
import { WTask } from '../../domain/entities/wtask.entity';
import { TaskMovedEvent } from '../../domain/events/task-moved.event';

@Injectable()
export class MoveTaskUseCase {
  constructor(
    @Inject('IWTaskRepository')
    private readonly taskRepo: IWTaskRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(taskId: string, dto: MoveTaskDto, movedById: string): Promise<WTask> {
    const existing = await this.taskRepo.findById(taskId);
    if (!existing) throw new NotFoundException('Task not found');

    const fromColumnId = existing.columnId;
    const task = await this.taskRepo.updatePosition(taskId, dto.columnId, dto.position);

    if (fromColumnId !== dto.columnId) {
      this.eventEmitter.emit('task.moved', new TaskMovedEvent(taskId, fromColumnId, dto.columnId, movedById));
    }
    return task;
  }
}
