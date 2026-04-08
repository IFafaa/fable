export class UpdateBoardUseCase {
  async execute(_input: { id: string; name?: string; description?: string; viewType?: string }): Promise<void> {
    throw new Error('Not implemented');
  }
}
