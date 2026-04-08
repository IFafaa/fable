export interface Board {
  id: string;
  projectId: string;
  name: string;
  description: string | null;
  viewType: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface Column {
  id: string;
  boardId: string;
  name: string;
  color: string | null;
  position: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface CreateBoardPayload {
  projectId: string;
  name: string;
  description?: string;
  viewType?: string;
}

export interface UpdateBoardPayload {
  name?: string;
  description?: string;
  viewType?: string;
}

export interface CreateColumnPayload {
  boardId: string;
  name: string;
  color?: string;
  position?: number;
}

export interface ReorderColumnPayload {
  columns: { id: string; position: number }[];
}
