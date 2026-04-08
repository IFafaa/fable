export class CreateBoardUseCase {
  async execute(_input: { projectId: string; name: string; description?: string; viewType?: string }): Promise<{ id: string }> {
    throw new Error('Not implemented');
  }
}
