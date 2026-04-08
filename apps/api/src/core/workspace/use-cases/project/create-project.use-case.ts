import { Inject, Injectable } from '@nestjs/common';
import { IWProjectRepository } from '../../domain/interfaces/iwproject.repository.interface';
import { CreateProjectDto } from '../../dtos/create-project.dto';
import { WProject } from '../../domain/entities/wproject.entity';

@Injectable()
export class CreateProjectUseCase {
  constructor(
    @Inject('IWProjectRepository')
    private readonly projectRepo: IWProjectRepository,
  ) {}

  async execute(dto: CreateProjectDto): Promise<WProject> {
    return this.projectRepo.create({
      workspaceId: dto.workspaceId,
      name: dto.name,
      description: dto.description ?? null,
      color: dto.color ?? null,
    });
  }
}
