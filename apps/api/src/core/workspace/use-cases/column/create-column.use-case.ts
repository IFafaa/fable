export class CreateColumnUseCase {
  async execute(_input: { boardId: string; name: string; color?: string; position?: number }): Promise<{ id: string }> {
    throw new Error('Not implemented');
  }
}
