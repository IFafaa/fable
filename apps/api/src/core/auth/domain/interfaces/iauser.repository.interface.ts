import { AUser } from "../entities/auser.entity";

export interface IAUserRepository {
  findById(id: string): Promise<AUser | null>;
  findByEmail(email: string): Promise<AUser | null>;
  create(user: Omit<AUser, "id" | "createdAt" | "updatedAt" | "deletedAt" | "isDeleted">): Promise<AUser>;
  save(user: AUser): Promise<AUser>;
}
