import { of, lastValueFrom } from 'rxjs';
import { ResponseInterceptor } from './response.interceptor';

describe('ResponseInterceptor', () => {
  it('wraps response data in success envelope', async () => {
    const interceptor = new ResponseInterceptor();
    const result = interceptor.intercept({} as any, {
      handle: () => of({ ok: true }),
    } as any);

    await expect(lastValueFrom(result)).resolves.toEqual({
      success: true,
      data: { ok: true },
    });
  });
});
