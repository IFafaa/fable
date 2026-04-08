import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { IWWorkspaceRepository } from '../../domain/interfaces/iwworkspace.repository.interface';
import { CreateWorkspaceDto } from '../../dtos/create-workspace.dto';
import { WWorkspace } from '../../domain/entities/wworkspace.entity';

@Injectable()
export class CreateWorkspaceUseCase {
  constructor(
    @Inject('IWWorkspaceRepository')
    private readonly workspaceRepo: IWWorkspaceRepository,
  ) {}

  async execute(dto: CreateWorkspaceDto, ownerId: string): Promise<WWorkspace> {
    const slug = dto.slug ?? dto.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + uuidv4().slice(0, 6);
    const workspace = await this.workspaceRepo.create({ name: dto.name, slug, ownerId });
    // Also add owner as member via raw prisma — handled in controller/service layer
    return workspace;
  }
}
