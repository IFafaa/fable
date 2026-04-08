import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { CreateBoardUseCase } from '../use-cases/board/create-board.use-case';
import { UpdateBoardUseCase } from '../use-cases/board/update-board.use-case';
import { DeleteBoardUseCase } from '../use-cases/board/delete-board.use-case';
import { CreateBoardDto } from '../dtos/create-board.dto';
import { UpdateBoardDto } from '../dtos/update-board.dto';
import { IWBoardRepository } from '../domain/interfaces/iwboard.repository.interface';
import { Inject } from '@nestjs/common';

@ApiTags("boards")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('boards')
export class WBoardController {
  constructor(
    private readonly createBoardUseCase: CreateBoardUseCase,
    private readonly updateBoardUseCase: UpdateBoardUseCase,
    private readonly deleteBoardUseCase: DeleteBoardUseCase,
    @Inject('IWBoardRepository')
    private readonly boardRepo: IWBoardRepository,
  ) {}

  @Get()
  async findAll(@Query('projectId') projectId: string) {
    return this.boardRepo.findByProjectId(projectId);
  }

  @Post()
  async create(@Body() dto: CreateBoardDto) {
    return this.createBoardUseCase.execute(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateBoardDto) {
    return this.updateBoardUseCase.execute(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.deleteBoardUseCase.execute(id);
  }
}
