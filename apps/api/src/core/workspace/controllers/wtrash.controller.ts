import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { PrismaService } from '../../../infra/database/prisma.service';

class RestoreEntityDto {
  type!: 'task' | 'board' | 'project';
  id!: string;
}

@ApiTags("trash")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('trash')
export class WTrashController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async getTrash(@Query('workspaceId') workspaceId: string) {
    const [tasks, boards, projects] = await Promise.all([
      this.prisma.task.findMany({
        where: {
          deletedAt: { not: null },
          board: { project: { workspaceId } },
        },
        select: { id: true, title: true, deletedAt: true, boardId: true },
      }),
      this.prisma.board.findMany({
        where: { deletedAt: { not: null }, project: { workspaceId } },
        select: { id: true, name: true, deletedAt: true, projectId: true },
      }),
      this.prisma.project.findMany({
        where: { deletedAt: { not: null }, workspaceId },
        select: { id: true, name: true, deletedAt: true },
      }),
    ]);
    return { tasks, boards, projects };
  }

  @Post('restore')
  async restore(@Body() dto: RestoreEntityDto) {
    const data = { deletedAt: null };
    if (dto.type === 'task') await this.prisma.task.update({ where: { id: dto.id }, data });
    else if (dto.type === 'board') await this.prisma.board.update({ where: { id: dto.id }, data });
    else if (dto.type === 'project') await this.prisma.project.update({ where: { id: dto.id }, data });
    return { restored: true };
  }
}
