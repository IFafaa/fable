import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infra/database/prisma.service';

@Injectable()
export class RemoveDependencyUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(taskId: string, dependsOnId: string): Promise<void> {
    await this.prisma.taskDependency.deleteMany({ where: { taskId, dependsOnId } });
  }
}
