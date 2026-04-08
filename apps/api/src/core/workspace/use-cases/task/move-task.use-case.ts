export class MoveTaskUseCase {
  async execute(_input: { taskId: string; toColumnId: string; position: number; movedById: string }): Promise<void> {
    throw new Error('Not implemented');
  }
}
