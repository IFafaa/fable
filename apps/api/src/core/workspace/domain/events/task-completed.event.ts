export class TaskCompletedEvent {
  constructor(
    public readonly taskId: string,
    public readonly completedById: string,
    public readonly completedAt: Date,
  ) {}
}
