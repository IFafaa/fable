import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { CreateProjectUseCase } from '../use-cases/project/create-project.use-case';
import { UpdateProjectUseCase } from '../use-cases/project/update-project.use-case';
import { DeleteProjectUseCase } from '../use-cases/project/delete-project.use-case';
import { CreateProjectDto } from '../dtos/create-project.dto';
import { UpdateProjectDto } from '../dtos/update-project.dto';
import { IWProjectRepository } from '../domain/interfaces/iwproject.repository.interface';
import { Inject } from '@nestjs/common';

@ApiTags("projects")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('projects')
export class WProjectController {
  constructor(
    private readonly createProjectUseCase: CreateProjectUseCase,
    private readonly updateProjectUseCase: UpdateProjectUseCase,
    private readonly deleteProjectUseCase: DeleteProjectUseCase,
    @Inject('IWProjectRepository')
    private readonly projectRepo: IWProjectRepository,
  ) {}

  @Get()
  async findAll(@Query('workspaceId') workspaceId: string) {
    return this.projectRepo.findByWorkspaceId(workspaceId);
  }

  @Post()
  async create(@Body() dto: CreateProjectDto) {
    return this.createProjectUseCase.execute(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateProjectDto) {
    return this.updateProjectUseCase.execute(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.deleteProjectUseCase.execute(id);
  }
}
