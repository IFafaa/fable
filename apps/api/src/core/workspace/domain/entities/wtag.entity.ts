export class WTag {
  constructor(
    public readonly id: string,
    public workspaceId: string,
    public name: string,
    public color: string | null,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
  isDeleted() { return this.deletedAt !== null; }
}
