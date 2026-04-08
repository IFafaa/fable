import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infra/database/prisma.service';
import { UpdateMemberRoleDto } from '../../dtos/update-member-role.dto';

@Injectable()
export class UpdateMemberRoleUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(workspaceId: string, userId: string, dto: UpdateMemberRoleDto): Promise<void> {
    await this.prisma.workspaceMember.update({
      where: { userId_workspaceId: { userId, workspaceId } },
      data: { role: dto.role },
    });
  }
}
