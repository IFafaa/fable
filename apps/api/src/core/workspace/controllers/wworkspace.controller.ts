import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { AUser } from '../../auth/domain/entities/auser.entity';
import { CreateWorkspaceUseCase } from '../use-cases/workspace/create-workspace.use-case';
import { UpdateWorkspaceUseCase } from '../use-cases/workspace/update-workspace.use-case';
import { DeleteWorkspaceUseCase } from '../use-cases/workspace/delete-workspace.use-case';
import { CreateWorkspaceDto } from '../dtos/create-workspace.dto';
import { UpdateWorkspaceDto } from '../dtos/update-workspace.dto';
import { IWWorkspaceRepository } from '../domain/interfaces/iwworkspace.repository.interface';
import { Inject } from '@nestjs/common';

@ApiTags("workspaces")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('workspaces')
export class WWorkspaceController {
  constructor(
    private readonly createWorkspaceUseCase: CreateWorkspaceUseCase,
    private readonly updateWorkspaceUseCase: UpdateWorkspaceUseCase,
    private readonly deleteWorkspaceUseCase: DeleteWorkspaceUseCase,
    @Inject('IWWorkspaceRepository')
    private readonly workspaceRepo: IWWorkspaceRepository,
  ) {}

  @Get()
  async findAll(@CurrentUser() user: AUser) {
    return this.workspaceRepo.findByMemberId(user.id);
  }

  @Post()
  async create(@Body() dto: CreateWorkspaceDto, @CurrentUser() user: AUser) {
    return this.createWorkspaceUseCase.execute(dto, user.id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateWorkspaceDto) {
    return this.updateWorkspaceUseCase.execute(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.deleteWorkspaceUseCase.execute(id);
  }
}
