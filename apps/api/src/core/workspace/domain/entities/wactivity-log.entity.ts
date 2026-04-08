export class WActivityLog {
  constructor(
    public readonly id: string,
    public entityType: string,
    public entityId: string,
    public userId: string,
    public action: string,
    public diff: string | null,
    public readonly createdAt: Date,
  ) {}
}
