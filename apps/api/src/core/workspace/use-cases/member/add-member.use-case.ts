import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../infra/database/prisma.service';
import { AddMemberDto } from '../../dtos/add-member.dto';

@Injectable()
export class AddMemberUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(workspaceId: string, dto: AddMemberDto): Promise<void> {
    const user = await this.prisma.user.findFirst({ where: { email: dto.email } });
    if (!user) throw new NotFoundException('User not found');
    await this.prisma.workspaceMember.upsert({
      where: { userId_workspaceId: { userId: user.id, workspaceId } },
      create: { userId: user.id, workspaceId, role: dto.role ?? 'MEMBER' },
      update: { role: dto.role ?? 'MEMBER' },
    });
  }
}
