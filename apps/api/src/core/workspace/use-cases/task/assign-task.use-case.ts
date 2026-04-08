import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { IWTaskRepository } from '../../domain/interfaces/iwtask.repository.interface';
import { WTask } from '../../domain/entities/wtask.entity';
import { TaskAssignedEvent } from '../../domain/events/task-assigned.event';

@Injectable()
export class AssignTaskUseCase {
  constructor(
    @Inject('IWTaskRepository')
    private readonly taskRepo: IWTaskRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(taskId: string, assigneeId: string | null): Promise<WTask> {
    const existing = await this.taskRepo.findById(taskId);
    if (!existing) throw new NotFoundException('Task not found');

    const task = await this.taskRepo.update(taskId, { assigneeId });
    if (assigneeId) {
      this.eventEmitter.emit('task.assigned', new TaskAssignedEvent(taskId, assigneeId, ''));
    }
    return task;
  }
}
