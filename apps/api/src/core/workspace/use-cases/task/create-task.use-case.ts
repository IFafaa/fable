import { Inject, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { IWTaskRepository } from '../../domain/interfaces/iwtask.repository.interface';
import { CreateTaskDto } from '../../dtos/create-task.dto';
import { WTask } from '../../domain/entities/wtask.entity';
import { TaskCreatedEvent } from '../../domain/events/task-created.event';

@Injectable()
export class CreateTaskUseCase {
  constructor(
    @Inject('IWTaskRepository')
    private readonly taskRepo: IWTaskRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(dto: CreateTaskDto, createdById: string): Promise<WTask> {
    const existing = await this.taskRepo.findByColumnId(dto.columnId);
    const position = existing.length > 0 ? Math.max(...existing.map(t => t.position)) + 1 : 0;

    const task = await this.taskRepo.create({
      boardId: dto.boardId,
      columnId: dto.columnId,
      title: dto.title,
      description: dto.description ?? null,
      priority: dto.priority ?? 'MEDIUM',
      type: dto.type ?? 'TASK',
      storyPoints: dto.storyPoints ?? null,
      dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
      position,
      assigneeId: dto.assigneeId ?? null,
      createdById,
      estimatedHours: dto.estimatedHours ?? null,
      recurrence: null,
    });

    this.eventEmitter.emit('task.created', new TaskCreatedEvent(task.id, task.boardId, createdById, task.title));
    return task;
  }
}
