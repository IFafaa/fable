export class WBoard {
  constructor(
    public readonly id: string,
    public projectId: string,
    public name: string,
    public description: string | null,
    public viewType: string,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
  isDeleted() { return this.deletedAt !== null; }
}
