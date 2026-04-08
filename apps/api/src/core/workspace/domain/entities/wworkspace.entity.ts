export class WWorkspace {
  constructor(
    public readonly id: string,
    public name: string,
    public slug: string,
    public ownerId: string,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
  isDeleted() { return this.deletedAt !== null; }
}
