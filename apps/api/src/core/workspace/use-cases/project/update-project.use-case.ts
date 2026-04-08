import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWProjectRepository } from '../../domain/interfaces/iwproject.repository.interface';
import { UpdateProjectDto } from '../../dtos/update-project.dto';
import { WProject } from '../../domain/entities/wproject.entity';

@Injectable()
export class UpdateProjectUseCase {
  constructor(
    @Inject('IWProjectRepository')
    private readonly projectRepo: IWProjectRepository,
  ) {}

  async execute(id: string, dto: UpdateProjectDto): Promise<WProject> {
    const existing = await this.projectRepo.findById(id);
    if (!existing) throw new NotFoundException('Project not found');
    return this.projectRepo.update(id, dto);
  }
}
