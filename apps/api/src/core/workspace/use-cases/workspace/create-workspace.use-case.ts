export class CreateWorkspaceUseCase {
  async execute(_input: { name: string; slug: string; ownerId: string }): Promise<{ id: string }> {
    throw new Error('Not implemented');
  }
}
