export class WActivityLogEntity {
  id: string;
  entityType: string;
  entityId: string;
  userId: string;
  action: string;
  diff?: string | null;
  createdAt: Date;
}
