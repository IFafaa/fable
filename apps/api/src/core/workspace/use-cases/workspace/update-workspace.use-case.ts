import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IWWorkspaceRepository } from '../../domain/interfaces/iwworkspace.repository.interface';
import { UpdateWorkspaceDto } from '../../dtos/update-workspace.dto';
import { WWorkspace } from '../../domain/entities/wworkspace.entity';

@Injectable()
export class UpdateWorkspaceUseCase {
  constructor(
    @Inject('IWWorkspaceRepository')
    private readonly workspaceRepo: IWWorkspaceRepository,
  ) {}

  async execute(id: string, dto: UpdateWorkspaceDto): Promise<WWorkspace> {
    const existing = await this.workspaceRepo.findById(id);
    if (!existing) throw new NotFoundException('Workspace not found');
    return this.workspaceRepo.update(id, dto);
  }
}
