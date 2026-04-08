export class WTaskLink {
  constructor(
    public readonly id: string,
    public taskId: string,
    public url: string,
    public label: string | null,
    public readonly createdAt: Date,
  ) {}
}
