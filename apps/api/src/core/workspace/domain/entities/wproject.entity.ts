export class WProject {
  constructor(
    public readonly id: string,
    public workspaceId: string,
    public name: string,
    public description: string | null,
    public color: string | null,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
  isDeleted() { return this.deletedAt !== null; }
}
