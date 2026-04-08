import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { AUser } from '../../auth/domain/entities/auser.entity';
import { CreateTaskUseCase } from '../use-cases/task/create-task.use-case';
import { UpdateTaskUseCase } from '../use-cases/task/update-task.use-case';
import { DeleteTaskUseCase } from '../use-cases/task/delete-task.use-case';
import { MoveTaskUseCase } from '../use-cases/task/move-task.use-case';
import { CreateTaskDto } from '../dtos/create-task.dto';
import { UpdateTaskDto } from '../dtos/update-task.dto';
import { MoveTaskDto } from '../dtos/move-task.dto';
import { IWTaskRepository } from '../domain/interfaces/iwtask.repository.interface';
import { Inject } from '@nestjs/common';

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class WTaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
    private readonly moveTaskUseCase: MoveTaskUseCase,
    @Inject('IWTaskRepository')
    private readonly taskRepo: IWTaskRepository,
  ) {}

  @Get()
  async findAll(@Query('boardId') boardId: string) {
    return this.taskRepo.findByBoardId(boardId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.taskRepo.findById(id);
  }

  @Post()
  async create(@Body() dto: CreateTaskDto, @CurrentUser() user: AUser) {
    return this.createTaskUseCase.execute(dto, user.id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
    return this.updateTaskUseCase.execute(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.deleteTaskUseCase.execute(id);
  }

  @Patch(':id/move')
  async move(@Param('id') id: string, @Body() dto: MoveTaskDto, @CurrentUser() user: AUser) {
    return this.moveTaskUseCase.execute(id, dto, user.id);
  }
}
