export class AssignTaskUseCase {
  async execute(_input: { taskId: string; assigneeId: string; assignedById: string }): Promise<void> {
    throw new Error('Not implemented');
  }
}
