import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { CreateTagUseCase } from '../use-cases/tag/create-tag.use-case';
import { UpdateTagUseCase } from '../use-cases/tag/update-tag.use-case';
import { DeleteTagUseCase } from '../use-cases/tag/delete-tag.use-case';
import { AssignTagUseCase } from '../use-cases/tag/assign-tag.use-case';
import { RemoveTagUseCase } from '../use-cases/tag/remove-tag.use-case';
import { IWTagRepository } from '../domain/interfaces/iwtag.repository.interface';
import { Inject } from '@nestjs/common';
import { CreateTagDto } from '../dtos/create-tag.dto';
import { UpdateTagDto } from '../dtos/update-tag.dto';

@ApiTags("tags")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tags')
export class WTagController {
  constructor(
    private readonly createTagUseCase: CreateTagUseCase,
    private readonly updateTagUseCase: UpdateTagUseCase,
    private readonly deleteTagUseCase: DeleteTagUseCase,
    private readonly assignTagUseCase: AssignTagUseCase,
    private readonly removeTagUseCase: RemoveTagUseCase,
    @Inject('IWTagRepository')
    private readonly tagRepo: IWTagRepository,
  ) {}

  @Get()
  async findAll(@Query('workspaceId') workspaceId: string) {
    return this.tagRepo.findByWorkspaceId(workspaceId);
  }

  @Post()
  async create(@Body() dto: CreateTagDto) {
    return this.createTagUseCase.execute(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateTagDto) {
    return this.updateTagUseCase.execute(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.deleteTagUseCase.execute(id);
  }

  @Post(':tagId/tasks/:taskId')
  async assign(@Param('tagId') tagId: string, @Param('taskId') taskId: string) {
    return this.assignTagUseCase.execute(taskId, tagId);
  }

  @Delete(':tagId/tasks/:taskId')
  async removeFromTask(@Param('tagId') tagId: string, @Param('taskId') taskId: string) {
    return this.removeTagUseCase.execute(taskId, tagId);
  }
}
