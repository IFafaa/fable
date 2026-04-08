import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { AUser } from "../../core/auth/domain/entities/auser.entity";

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AUser => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
