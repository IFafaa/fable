import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWWorkspaceRepository } from '../../domain/interfaces/iwworkspace.repository.interface';

@Injectable()
export class DeleteWorkspaceUseCase {
  constructor(
    @Inject('IWWorkspaceRepository')
    private readonly workspaceRepo: IWWorkspaceRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const existing = await this.workspaceRepo.findById(id);
    if (!existing) throw new NotFoundException('Workspace not found');
    await this.workspaceRepo.softDelete(id);
  }
}
