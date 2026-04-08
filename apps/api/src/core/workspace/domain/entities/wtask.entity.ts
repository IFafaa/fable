export class WTaskEntity {
  id: string;
  boardId: string;
  columnId: string;
  title: string;
  description?: string | null;
  priority: string;
  type: string;
  storyPoints?: number | null;
  dueDate?: Date | null;
  position: number;
  assigneeId?: string | null;
  createdById: string;
  estimatedHours?: number | null;
  recurrence?: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
