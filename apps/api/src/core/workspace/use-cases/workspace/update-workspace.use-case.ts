export class UpdateWorkspaceUseCase {
  async execute(_input: { id: string; name?: string; slug?: string }): Promise<void> {
    throw new Error('Not implemented');
  }
}
