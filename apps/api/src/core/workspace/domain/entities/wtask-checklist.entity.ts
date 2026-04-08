export class WTaskChecklist {
  constructor(
    public readonly id: string,
    public taskId: string,
    public title: string,
    public completed: boolean,
    public position: number,
    public readonly createdAt: Date,
    public updatedAt: Date,
  ) {}
}
