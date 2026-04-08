import { WBoard } from '../entities/wboard.entity';

export interface IWBoardRepository {
  findById(id: string): Promise<WBoard | null>;
  findByProjectId(projectId: string): Promise<WBoard[]>;
  create(data: Omit<WBoard, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isDeleted'>): Promise<WBoard>;
  update(id: string, data: Partial<Pick<WBoard, 'name' | 'description' | 'viewType' | 'updatedAt'>>): Promise<WBoard>;
  softDelete(id: string): Promise<void>;
}
