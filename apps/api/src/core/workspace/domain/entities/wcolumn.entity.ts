export class WColumnEntity {
  id: string;
  boardId: string;
  name: string;
  color?: string | null;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
