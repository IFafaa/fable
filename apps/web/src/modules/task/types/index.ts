export interface Task {
  id: string;
  boardId: string;
  columnId: string;
  title: string;
  description: string | null;
  priority: string;
  type: string;
  storyPoints: number | null;
  dueDate: string | null;
  position: number;
  assigneeId: string | null;
  createdById: string;
  estimatedHours: number | null;
  recurrence: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface CreateTaskPayload {
  boardId: string;
  columnId: string;
  title: string;
  description?: string;
  priority?: string;
  type?: string;
  storyPoints?: number;
  dueDate?: string;
  assigneeId?: string;
  estimatedHours?: number;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  priority?: string;
  type?: string;
  storyPoints?: number;
  dueDate?: string;
  assigneeId?: string;
  estimatedHours?: number;
  recurrence?: string;
}

export interface MoveTaskPayload {
  columnId: string;
  position: number;
}
