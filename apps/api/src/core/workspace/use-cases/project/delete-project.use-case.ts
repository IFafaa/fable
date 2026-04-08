import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWProjectRepository } from '../../domain/interfaces/iwproject.repository.interface';

@Injectable()
export class DeleteProjectUseCase {
  constructor(
    @Inject('IWProjectRepository')
    private readonly projectRepo: IWProjectRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const existing = await this.projectRepo.findById(id);
    if (!existing) throw new NotFoundException('Project not found');
    await this.projectRepo.softDelete(id);
  }
}
