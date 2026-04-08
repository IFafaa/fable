import { Controller, Post, Body } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  @Post('login')
  async login(@Body() _body: unknown) {}

  @Post('register')
  async register(@Body() _body: unknown) {}

  @Post('refresh')
  async refresh(@Body() _body: unknown) {}
}
