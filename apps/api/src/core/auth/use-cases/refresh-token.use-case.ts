export class RefreshTokenUseCase {
  async execute(_input: { refreshToken: string }): Promise<{ accessToken: string }> {
    throw new Error('Not implemented');
  }
}
