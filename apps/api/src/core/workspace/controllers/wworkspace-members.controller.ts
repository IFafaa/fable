import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { AddMemberUseCase } from '../use-cases/member/add-member.use-case';
import { UpdateMemberRoleUseCase } from '../use-cases/member/update-member-role.use-case';
import { RemoveMemberUseCase } from '../use-cases/member/remove-member.use-case';
import { AddMemberDto } from '../dtos/add-member.dto';
import { UpdateMemberRoleDto } from '../dtos/update-member-role.dto';
import { PrismaService } from '../../../infra/database/prisma.service';

@ApiTags("workspace-members")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('workspaces/:workspaceId/members')
export class WWorkspaceMembersController {
  constructor(
    private readonly addMemberUseCase: AddMemberUseCase,
    private readonly updateMemberRoleUseCase: UpdateMemberRoleUseCase,
    private readonly removeMemberUseCase: RemoveMemberUseCase,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  async findAll(@Param('workspaceId') workspaceId: string) {
    return this.prisma.workspaceMember.findMany({
      where: { workspaceId },
      include: { user: { select: { id: true, email: true, name: true, avatarUrl: true } } },
    });
  }

  @Post()
  async addMember(@Param('workspaceId') workspaceId: string, @Body() dto: AddMemberDto) {
    return this.addMemberUseCase.execute(workspaceId, dto);
  }

  @Patch(':userId')
  async updateRole(
    @Param('workspaceId') workspaceId: string,
    @Param('userId') userId: string,
    @Body() dto: UpdateMemberRoleDto,
  ) {
    return this.updateMemberRoleUseCase.execute(workspaceId, userId, dto);
  }

  @Delete(':userId')
  async removeMember(@Param('workspaceId') workspaceId: string, @Param('userId') userId: string) {
    return this.removeMemberUseCase.execute(workspaceId, userId);
  }
}
