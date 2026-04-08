import { WTag } from '../entities/wtag.entity';

export interface IWTagRepository {
  findById(id: string): Promise<WTag | null>;
  findByWorkspaceId(workspaceId: string): Promise<WTag[]>;
}
