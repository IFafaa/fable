import { Module } from '@nestjs/common';
import { WWorkspaceController } from './controllers/wworkspace.controller';
import { WProjectController } from './controllers/wproject.controller';
import { WBoardController } from './controllers/wboard.controller';
import { WColumnController } from './controllers/wcolumn.controller';
import { WTaskController } from './controllers/wtask.controller';

@Module({
  controllers: [
    WWorkspaceController,
    WProjectController,
    WBoardController,
    WColumnController,
    WTaskController,
  ],
  providers: [],
})
export class WorkspaceModule {}
