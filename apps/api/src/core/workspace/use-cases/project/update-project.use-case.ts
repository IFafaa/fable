export class UpdateProjectUseCase {
  async execute(_input: { id: string; name?: string; description?: string; color?: string }): Promise<void> {
    throw new Error('Not implemented');
  }
}
