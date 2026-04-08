import { Injectable } from "@nestjs/common";
import { User as PrismaUser } from "@prisma/client";
import { PrismaService } from "../../../infra/database/prisma.service";
import { AUser } from "../domain/entities/auser.entity";
import { IAUserRepository } from "../domain/interfaces/iauser.repository.interface";

class AUserMapper {
  static toDomain(raw: PrismaUser): AUser {
    return new AUser(
      raw.id,
      raw.email,
      raw.name,
      raw.passwordHash,
      raw.avatarUrl,
      raw.createdAt,
      raw.updatedAt,
      raw.deletedAt,
    );
  }

  static toPersistence(entity: AUser) {
    return {
      email: entity.email,
      name: entity.name,
      passwordHash: entity.passwordHash,
      avatarUrl: entity.avatarUrl,
    };
  }
}

@Injectable()
export class AUserPrismaRepository implements IAUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<AUser | null> {
    const user = await this.prisma.user.findUnique({ where: { id, deletedAt: null } });
    return user ? AUserMapper.toDomain(user) : null;
  }

  async findByEmail(email: string): Promise<AUser | null> {
    const user = await this.prisma.user.findFirst({ where: { email, deletedAt: null } });
    return user ? AUserMapper.toDomain(user) : null;
  }

  async create(data: Omit<AUser, "id" | "createdAt" | "updatedAt" | "deletedAt" | "isDeleted">): Promise<AUser> {
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        passwordHash: data.passwordHash,
        avatarUrl: data.avatarUrl,
      },
    });
    return AUserMapper.toDomain(user);
  }

  async save(entity: AUser): Promise<AUser> {
    const user = await this.prisma.user.update({
      where: { id: entity.id },
      data: AUserMapper.toPersistence(entity),
    });
    return AUserMapper.toDomain(user);
  }
}
