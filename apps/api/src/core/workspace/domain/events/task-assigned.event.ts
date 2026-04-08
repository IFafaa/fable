export class TaskAssignedEvent {
  constructor(
    public readonly taskId: string,
    public readonly assigneeId: string,
    public readonly assignedById: string,
  ) {}
}
