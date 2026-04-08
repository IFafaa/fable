import { Module } from "@nestjs/common";
import { AuthModule } from "./core/auth/auth.module";
import { WorkspaceModule } from "./core/workspace/workspace.module";

@Module({
  imports: [AuthModule, WorkspaceModule],
})
export class AppModule {}
