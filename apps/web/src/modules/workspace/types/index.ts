export interface Workspace {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface CreateWorkspacePayload {
  name: string;
  slug?: string;
}

export interface UpdateWorkspacePayload {
  name?: string;
  slug?: string;
}
