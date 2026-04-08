import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { CreateColumnUseCase } from '../use-cases/column/create-column.use-case';
import { ReorderColumnUseCase } from '../use-cases/column/reorder-column.use-case';
import { DeleteColumnUseCase } from '../use-cases/column/delete-column.use-case';
import { CreateColumnDto } from '../dtos/create-column.dto';
import { ReorderColumnDto } from '../dtos/reorder-column.dto';
import { IWColumnRepository } from '../domain/interfaces/iwcolumn.repository.interface';
import { Inject } from '@nestjs/common';

@ApiTags("columns")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('columns')
export class WColumnController {
  constructor(
    private readonly createColumnUseCase: CreateColumnUseCase,
    private readonly reorderColumnUseCase: ReorderColumnUseCase,
    private readonly deleteColumnUseCase: DeleteColumnUseCase,
    @Inject('IWColumnRepository')
    private readonly columnRepo: IWColumnRepository,
  ) {}

  @Get()
  async findAll(@Query('boardId') boardId: string) {
    return this.columnRepo.findByBoardId(boardId);
  }

  @Post()
  async create(@Body() dto: CreateColumnDto) {
    return this.createColumnUseCase.execute(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<CreateColumnDto>) {
    return this.columnRepo.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.deleteColumnUseCase.execute(id);
  }

  @Post('reorder')
  async reorder(@Body() dto: ReorderColumnDto) {
    return this.reorderColumnUseCase.execute(dto);
  }
}
