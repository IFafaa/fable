import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { AUser } from '../../auth/domain/entities/auser.entity';
import { CreateTaskUseCase } from '../use-cases/task/create-task.use-case';
import { UpdateTaskUseCase } from '../use-cases/task/update-task.use-case';
import { DeleteTaskUseCase } from '../use-cases/task/delete-task.use-case';
import { MoveTaskUseCase } from '../use-cases/task/move-task.use-case';
import { CreateChecklistItemUseCase } from '../use-cases/checklist/create-checklist-item.use-case';
import { ToggleChecklistItemUseCase } from '../use-cases/checklist/toggle-checklist-item.use-case';
import { DeleteChecklistItemUseCase } from '../use-cases/checklist/delete-checklist-item.use-case';
import { AddLinkUseCase } from '../use-cases/link/add-link.use-case';
import { RemoveLinkUseCase } from '../use-cases/link/remove-link.use-case';
import { AddDependencyUseCase } from '../use-cases/dependency/add-dependency.use-case';
import { RemoveDependencyUseCase } from '../use-cases/dependency/remove-dependency.use-case';
import { CreateTimeLogUseCase } from '../use-cases/time-log/create-time-log.use-case';
import { DeleteTimeLogUseCase } from '../use-cases/time-log/delete-time-log.use-case';
import { CreateTaskDto } from '../dtos/create-task.dto';
import { UpdateTaskDto } from '../dtos/update-task.dto';
import { MoveTaskDto } from '../dtos/move-task.dto';
import { CreateChecklistItemDto } from '../dtos/create-checklist-item.dto';
import { AddLinkDto } from '../dtos/add-link.dto';
import { CreateTimeLogDto } from '../dtos/create-time-log.dto';
import { IWTaskRepository } from '../domain/interfaces/iwtask.repository.interface';
import { IWTaskChecklistRepository } from '../domain/interfaces/iwtask-checklist.repository.interface';
import { IWTaskLinkRepository } from '../domain/interfaces/iwtask-link.repository.interface';
import { IWTimeLogRepository } from '../domain/interfaces/iwtime-log.repository.interface';
import { IWActivityLogRepository } from '../domain/interfaces/iwactivity-log.repository.interface';

@ApiTags("tasks")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class WTaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
    private readonly moveTaskUseCase: MoveTaskUseCase,
    private readonly createChecklistItemUseCase: CreateChecklistItemUseCase,
    private readonly toggleChecklistItemUseCase: ToggleChecklistItemUseCase,
    private readonly deleteChecklistItemUseCase: DeleteChecklistItemUseCase,
    private readonly addLinkUseCase: AddLinkUseCase,
    private readonly removeLinkUseCase: RemoveLinkUseCase,
    private readonly addDependencyUseCase: AddDependencyUseCase,
    private readonly removeDependencyUseCase: RemoveDependencyUseCase,
    private readonly createTimeLogUseCase: CreateTimeLogUseCase,
    private readonly deleteTimeLogUseCase: DeleteTimeLogUseCase,
    @Inject('IWTaskRepository') private readonly taskRepo: IWTaskRepository,
    @Inject('IWTaskChecklistRepository') private readonly checklistRepo: IWTaskChecklistRepository,
    @Inject('IWTaskLinkRepository') private readonly linkRepo: IWTaskLinkRepository,
    @Inject('IWTimeLogRepository') private readonly timeLogRepo: IWTimeLogRepository,
    @Inject('IWActivityLogRepository') private readonly activityLogRepo: IWActivityLogRepository,
  ) {}

  // --- Task CRUD ---
  @Get()
  findAll(@Query('boardId') boardId: string) {
    return this.taskRepo.findByBoardId(boardId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.taskRepo.findById(id);
  }

  @Post()
  create(@Body() dto: CreateTaskDto, @CurrentUser() user: AUser) {
    return this.createTaskUseCase.execute(dto, user.id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
    return this.updateTaskUseCase.execute(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteTaskUseCase.execute(id);
  }

  @Patch(':id/move')
  move(@Param('id') id: string, @Body() dto: MoveTaskDto, @CurrentUser() user: AUser) {
    return this.moveTaskUseCase.execute(id, dto, user.id);
  }

  // --- Checklist ---
  @Get(':taskId/checklist')
  getChecklist(@Param('taskId') taskId: string) {
    return this.checklistRepo.findByTaskId(taskId);
  }

  @Post(':taskId/checklist')
  addChecklistItem(@Param('taskId') taskId: string, @Body() dto: CreateChecklistItemDto) {
    return this.createChecklistItemUseCase.execute(taskId, dto);
  }

  @Patch(':taskId/checklist/:itemId/toggle')
  toggleChecklistItem(@Param('itemId') itemId: string) {
    return this.toggleChecklistItemUseCase.execute(itemId);
  }

  @Delete(':taskId/checklist/:itemId')
  deleteChecklistItem(@Param('itemId') itemId: string) {
    return this.deleteChecklistItemUseCase.execute(itemId);
  }

  // --- Links ---
  @Get(':taskId/links')
  getLinks(@Param('taskId') taskId: string) {
    return this.linkRepo.findByTaskId(taskId);
  }

  @Post(':taskId/links')
  addLink(@Param('taskId') taskId: string, @Body() dto: AddLinkDto) {
    return this.addLinkUseCase.execute(taskId, dto);
  }

  @Delete(':taskId/links/:linkId')
  removeLink(@Param('linkId') linkId: string) {
    return this.removeLinkUseCase.execute(linkId);
  }

  // --- Dependencies ---
  @Post(':taskId/dependencies/:dependsOnId')
  addDependency(@Param('taskId') taskId: string, @Param('dependsOnId') dependsOnId: string) {
    return this.addDependencyUseCase.execute(taskId, dependsOnId);
  }

  @Delete(':taskId/dependencies/:dependsOnId')
  removeDependency(@Param('taskId') taskId: string, @Param('dependsOnId') dependsOnId: string) {
    return this.removeDependencyUseCase.execute(taskId, dependsOnId);
  }

  // --- Time Logs ---
  @Get(':taskId/time-logs')
  async getTimeLogs(@Param('taskId') taskId: string) {
    const logs = await this.timeLogRepo.findByTaskId(taskId);
    const total = await this.timeLogRepo.getTotalMinutes(taskId);
    return { logs, totalMinutes: total };
  }

  @Post(':taskId/time-logs')
  createTimeLog(@Param('taskId') taskId: string, @Body() dto: CreateTimeLogDto, @CurrentUser() user: AUser) {
    return this.createTimeLogUseCase.execute(taskId, dto, user.id);
  }

  @Delete(':taskId/time-logs/:logId')
  deleteTimeLog(@Param('logId') logId: string) {
    return this.deleteTimeLogUseCase.execute(logId);
  }

  // --- Activity ---
  @Get(':taskId/activity')
  getActivity(@Param('taskId') taskId: string) {
    return this.activityLogRepo.findByEntityId(taskId);
  }

  // --- Tags (task-scoped shortcuts) ---
  @Post(':taskId/tags/:tagId')
  assignTag(
    @Param('taskId') taskId: string,
    @Param('tagId') tagId: string,
  ) {
    // delegated via WTagController route: DELETE /tags/:tagId/tasks/:taskId
    // keeping this route for frontend convenience
    return { taskId, tagId };
  }
}
