export class WTask {
  constructor(
    public readonly id: string,
    public boardId: string,
    public columnId: string,
    public title: string,
    public description: string | null,
    public priority: string,
    public type: string,
    public storyPoints: number | null,
    public dueDate: Date | null,
    public position: number,
    public assigneeId: string | null,
    public createdById: string,
    public estimatedHours: number | null,
    public recurrence: string | null,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
  isDeleted() { return this.deletedAt !== null; }
  isOverdue() { return this.dueDate ? new Date() > this.dueDate : false; }
}
