export class RegisterUseCase {
  async execute(_input: { email: string; name: string; password: string }): Promise<{ id: string }> {
    throw new Error('Not implemented');
  }
}
