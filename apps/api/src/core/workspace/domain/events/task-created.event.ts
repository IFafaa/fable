export class TaskCreatedEvent {
  constructor(
    public readonly taskId: string,
    public readonly boardId: string,
    public readonly createdById: string,
    public readonly title: string,
  ) {}
}
