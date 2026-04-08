export class TaskMovedEvent {
  constructor(
    public readonly taskId: string,
    public readonly fromColumnId: string,
    public readonly toColumnId: string,
    public readonly movedById: string,
  ) {}
}
