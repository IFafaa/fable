export class WTagEntity {
  id: string;
  workspaceId: string;
  name: string;
  color?: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
