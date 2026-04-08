export class WColumn {
  constructor(
    public readonly id: string,
    public boardId: string,
    public name: string,
    public color: string | null,
    public position: number,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
  isDeleted() { return this.deletedAt !== null; }
}
