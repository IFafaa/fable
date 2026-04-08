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
import { WTagController } from './controllers/wtag.controller';
import { WWorkspaceMembersController } from './controllers/wworkspace-members.controller';
import { WTrashController } from './controllers/wtrash.controller';

// Repositories
import { WWorkspacePrismaRepository } from './repositories/wworkspace.prisma.repository';
import { WProjectPrismaRepository } from './repositories/wproject.prisma.repository';
import { WBoardPrismaRepository } from './repositories/wboard.prisma.repository';
import { WColumnPrismaRepository } from './repositories/wcolumn.prisma.repository';
import { WTaskPrismaRepository } from './repositories/wtask.prisma.repository';
import { WTagPrismaRepository } from './repositories/wtag.prisma.repository';
import { WTaskChecklistPrismaRepository } from './repositories/wtask-checklist.prisma.repository';
import { WTaskLinkPrismaRepository } from './repositories/wtask-link.prisma.repository';
import { WTimeLogPrismaRepository } from './repositories/wtime-log.prisma.repository';
import { WActivityLogPrismaRepository } from './repositories/wactivity-log.prisma.repository';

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

// Use Cases — Tag
import { CreateTagUseCase } from './use-cases/tag/create-tag.use-case';
import { UpdateTagUseCase } from './use-cases/tag/update-tag.use-case';
import { DeleteTagUseCase } from './use-cases/tag/delete-tag.use-case';
import { AssignTagUseCase } from './use-cases/tag/assign-tag.use-case';
import { RemoveTagUseCase } from './use-cases/tag/remove-tag.use-case';

// Use Cases — Checklist
import { CreateChecklistItemUseCase } from './use-cases/checklist/create-checklist-item.use-case';
import { ToggleChecklistItemUseCase } from './use-cases/checklist/toggle-checklist-item.use-case';
import { DeleteChecklistItemUseCase } from './use-cases/checklist/delete-checklist-item.use-case';

// Use Cases — Link
import { AddLinkUseCase } from './use-cases/link/add-link.use-case';
import { RemoveLinkUseCase } from './use-cases/link/remove-link.use-case';

// Use Cases — Dependency
import { AddDependencyUseCase } from './use-cases/dependency/add-dependency.use-case';
import { RemoveDependencyUseCase } from './use-cases/dependency/remove-dependency.use-case';

// Use Cases — TimeLog
import { CreateTimeLogUseCase } from './use-cases/time-log/create-time-log.use-case';
import { DeleteTimeLogUseCase } from './use-cases/time-log/delete-time-log.use-case';

// Use Cases — Member
import { AddMemberUseCase } from './use-cases/member/add-member.use-case';
import { UpdateMemberRoleUseCase } from './use-cases/member/update-member-role.use-case';
import { RemoveMemberUseCase } from './use-cases/member/remove-member.use-case';

// Services
import { ActivityLogService } from './use-cases/activity-log/activity-log.service';

@Module({
  imports: [AuthModule, EventEmitterModule.forRoot()],
  controllers: [
    WWorkspaceController,
    WProjectController,
    WBoardController,
    WColumnController,
    WTaskController,
    WTagController,
    WWorkspaceMembersController,
    WTrashController,
  ],
  providers: [
    PrismaService,

    // Repository bindings
    { provide: 'IWWorkspaceRepository', useClass: WWorkspacePrismaRepository },
    { provide: 'IWProjectRepository', useClass: WProjectPrismaRepository },
    { provide: 'IWBoardRepository', useClass: WBoardPrismaRepository },
    { provide: 'IWColumnRepository', useClass: WColumnPrismaRepository },
    { provide: 'IWTaskRepository', useClass: WTaskPrismaRepository },
    { provide: 'IWTagRepository', useClass: WTagPrismaRepository },
    { provide: 'IWTaskChecklistRepository', useClass: WTaskChecklistPrismaRepository },
    { provide: 'IWTaskLinkRepository', useClass: WTaskLinkPrismaRepository },
    { provide: 'IWTimeLogRepository', useClass: WTimeLogPrismaRepository },
    { provide: 'IWActivityLogRepository', useClass: WActivityLogPrismaRepository },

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

    // Tag use cases
    CreateTagUseCase,
    UpdateTagUseCase,
    DeleteTagUseCase,
    AssignTagUseCase,
    RemoveTagUseCase,

    // Checklist use cases
    CreateChecklistItemUseCase,
    ToggleChecklistItemUseCase,
    DeleteChecklistItemUseCase,

    // Link use cases
    AddLinkUseCase,
    RemoveLinkUseCase,

    // Dependency use cases
    AddDependencyUseCase,
    RemoveDependencyUseCase,

    // TimeLog use cases
    CreateTimeLogUseCase,
    DeleteTimeLogUseCase,

    // Member use cases
    AddMemberUseCase,
    UpdateMemberRoleUseCase,
    RemoveMemberUseCase,

    // Services
    ActivityLogService,
  ],
})
export class WorkspaceModule {}
