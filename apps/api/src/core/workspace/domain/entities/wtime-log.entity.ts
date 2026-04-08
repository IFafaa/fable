export class WTimeLogEntity {
  id: string;
  taskId: string;
  userId: string;
  minutes: number;
  loggedAt: Date;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
