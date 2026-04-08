export class WBoardEntity {
  id: string;
  projectId: string;
  name: string;
  description?: string | null;
  viewType: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
