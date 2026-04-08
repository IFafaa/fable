import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { AuthModule } from '../auth/auth.module';
import { PrismaService } from '../../infra/database/prisma.service';

// Controllers
import { WWorkspaceController } from './controllers/wworkspace.controller';
import { WProjectController } from './controllers/wproject.controller';
import { WBoardController } from './controllers/wboard.controller';
import { WColumnController } from './controllers/wcolumn.controller';
import { WTaskController } from './controllers/wtask.controller';

// Repositories
import { WWorkspacePrismaRepository } from './repositories/wworkspace.prisma.repository';
import { WProjectPrismaRepository } from './repositories/wproject.prisma.repository';
import { WBoardPrismaRepository } from './repositories/wboard.prisma.repository';
import { WColumnPrismaRepository } from './repositories/wcolumn.prisma.repository';
import { WTaskPrismaRepository } from './repositories/wtask.prisma.repository';

// Use Cases — Workspace
import { CreateWorkspaceUseCase } from './use-cases/workspace/create-workspace.use-case';
import { UpdateWorkspaceUseCase } from './use-cases/workspace/update-workspace.use-case';
import { DeleteWorkspaceUseCase } from './use-cases/workspace/delete-workspace.use-case';

// Use Cases — Project
import { CreateProjectUseCase } from './use-cases/project/create-project.use-case';
import { UpdateProjectUseCase } from './use-cases/project/update-project.use-case';
import { DeleteProjectUseCase } from './use-cases/project/delete-project.use-case';

// Use Cases — Board
import { CreateBoardUseCase } from './use-cases/board/create-board.use-case';
import { UpdateBoardUseCase } from './use-cases/board/update-board.use-case';
import { DeleteBoardUseCase } from './use-cases/board/delete-board.use-case';

// Use Cases — Column
import { CreateColumnUseCase } from './use-cases/column/create-column.use-case';
import { ReorderColumnUseCase } from './use-cases/column/reorder-column.use-case';
import { DeleteColumnUseCase } from './use-cases/column/delete-column.use-case';

// Use Cases — Task
import { CreateTaskUseCase } from './use-cases/task/create-task.use-case';
import { UpdateTaskUseCase } from './use-cases/task/update-task.use-case';
import { DeleteTaskUseCase } from './use-cases/task/delete-task.use-case';
import { MoveTaskUseCase } from './use-cases/task/move-task.use-case';
import { AssignTaskUseCase } from './use-cases/task/assign-task.use-case';

@Module({
  imports: [AuthModule, EventEmitterModule.forRoot()],
  controllers: [
    WWorkspaceController,
    WProjectController,
    WBoardController,
    WColumnController,
    WTaskController,
  ],
  providers: [
    PrismaService,

    // Repository bindings
    { provide: 'IWWorkspaceRepository', useClass: WWorkspacePrismaRepository },
    { provide: 'IWProjectRepository', useClass: WProjectPrismaRepository },
    { provide: 'IWBoardRepository', useClass: WBoardPrismaRepository },
    { provide: 'IWColumnRepository', useClass: WColumnPrismaRepository },
    { provide: 'IWTaskRepository', useClass: WTaskPrismaRepository },

    // Workspace use cases
    CreateWorkspaceUseCase,
    UpdateWorkspaceUseCase,
    DeleteWorkspaceUseCase,

    // Project use cases
    CreateProjectUseCase,
    UpdateProjectUseCase,
    DeleteProjectUseCase,

    // Board use cases
    CreateBoardUseCase,
    UpdateBoardUseCase,
    DeleteBoardUseCase,

    // Column use cases
    CreateColumnUseCase,
    ReorderColumnUseCase,
    DeleteColumnUseCase,

    // Task use cases
    CreateTaskUseCase,
    UpdateTaskUseCase,
    DeleteTaskUseCase,
    MoveTaskUseCase,
    AssignTaskUseCase,
  ],
})
export class WorkspaceModule {}
