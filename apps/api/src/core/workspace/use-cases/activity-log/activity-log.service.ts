import { Inject, Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { IWActivityLogRepository } from '../../domain/interfaces/iwactivity-log.repository.interface';
import { TaskCreatedEvent } from '../../domain/events/task-created.event';
import { TaskMovedEvent } from '../../domain/events/task-moved.event';
import { TaskAssignedEvent } from '../../domain/events/task-assigned.event';
import { TaskCompletedEvent } from '../../domain/events/task-completed.event';

@Injectable()
export class ActivityLogService {
  constructor(
    @Inject('IWActivityLogRepository')
    private readonly activityLogRepo: IWActivityLogRepository,
  ) {}

  @OnEvent('task.created')
  async handleTaskCreated(event: TaskCreatedEvent) {
    await this.activityLogRepo.create({
      entityType: 'task',
      entityId: event.taskId,
      userId: event.createdById,
      action: 'created',
      diff: JSON.stringify({ title: event.title }),
    });
  }

  @OnEvent('task.moved')
  async handleTaskMoved(event: TaskMovedEvent) {
    await this.activityLogRepo.create({
      entityType: 'task',
      entityId: event.taskId,
      userId: event.movedById,
      action: 'moved',
      diff: JSON.stringify({ fromColumnId: event.fromColumnId, toColumnId: event.toColumnId }),
    });
  }

  @OnEvent('task.assigned')
  async handleTaskAssigned(event: TaskAssignedEvent) {
    await this.activityLogRepo.create({
      entityType: 'task',
      entityId: event.taskId,
      userId: event.assignedById,
      action: 'assigned',
      diff: JSON.stringify({ assigneeId: event.assigneeId }),
    });
  }

  @OnEvent('task.completed')
  async handleTaskCompleted(event: TaskCompletedEvent) {
    await this.activityLogRepo.create({
      entityType: 'task',
      entityId: event.taskId,
      userId: event.completedById,
      action: 'completed',
      diff: JSON.stringify({ completedAt: event.completedAt }),
    });
  }
}
