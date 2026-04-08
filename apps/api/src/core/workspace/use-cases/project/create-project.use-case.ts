export class CreateProjectUseCase {
  async execute(_input: { workspaceId: string; name: string; description?: string; color?: string }): Promise<{ id: string }> {
    throw new Error('Not implemented');
  }
}
