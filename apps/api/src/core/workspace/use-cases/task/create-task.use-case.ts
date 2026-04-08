export class CreateTaskUseCase {
  async execute(_input: { boardId: string; columnId: string; title: string; createdById: string }): Promise<{ id: string }> {
    throw new Error('Not implemented');
  }
}
