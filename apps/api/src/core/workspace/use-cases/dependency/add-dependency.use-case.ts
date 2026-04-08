import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infra/database/prisma.service';

@Injectable()
export class AddDependencyUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(taskId: string, dependsOnId: string): Promise<void> {
    await this.prisma.taskDependency.upsert({
      where: { taskId_dependsOnId: { taskId, dependsOnId } },
      create: { taskId, dependsOnId },
      update: {},
    });
  }
}
