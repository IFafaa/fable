export class WTimeLog {
  constructor(
    public readonly id: string,
    public taskId: string,
    public userId: string,
    public minutes: number,
    public loggedAt: Date,
    public notes: string | null,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
}
