import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { env } from "../../infra/config/env";
import { PrismaService } from "../../infra/database/prisma.service";
import { AuthController } from "./controllers/auth.controller";
import { AUserPrismaRepository } from "./repositories/auser.prisma.repository";
import { JwtStrategy } from "./strategies/jwt.strategy";
import { LoginUseCase } from "./use-cases/login.use-case";
import { RegisterUseCase } from "./use-cases/register.use-case";
import { RefreshTokenUseCase } from "./use-cases/refresh-token.use-case";

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: env.JWT_SECRET,
      signOptions: { expiresIn: "1d" },
    }),
  ],
  controllers: [AuthController],
  providers: [
    PrismaService,
    LoginUseCase,
    RegisterUseCase,
    RefreshTokenUseCase,
    JwtStrategy,
    { provide: "IAUserRepository", useClass: AUserPrismaRepository },
  ],
  exports: [JwtModule],
})
export class AuthModule {}
