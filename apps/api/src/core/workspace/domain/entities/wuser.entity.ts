export class WUser {
  constructor(
    public readonly id: string,
    public email: string,
    public name: string,
    public avatarUrl: string | null,
    public readonly createdAt: Date,
  ) {}
}
