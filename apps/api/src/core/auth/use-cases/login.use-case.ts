export class LoginUseCase {
  async execute(_input: { email: string; password: string }): Promise<{ accessToken: string; refreshToken: string }> {
    throw new Error('Not implemented');
  }
}
