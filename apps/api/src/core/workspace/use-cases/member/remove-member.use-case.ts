import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infra/database/prisma.service';

@Injectable()
export class RemoveMemberUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(workspaceId: string, userId: string): Promise<void> {
    await this.prisma.workspaceMember.deleteMany({ where: { workspaceId, userId } });
  }
}
