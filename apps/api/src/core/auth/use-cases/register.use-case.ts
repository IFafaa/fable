import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { IAUserRepository } from "../domain/interfaces/iauser.repository.interface";
import { RegisterDto } from "../dtos/register.dto";

@Injectable()
export class RegisterUseCase {
  constructor(
    @Inject("IAUserRepository")
    private readonly userRepository: IAUserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async execute(dto: RegisterDto) {
    const existing = await this.userRepository.findByEmail(dto.email);
    if (existing) throw new ConflictException("Email already in use");

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.userRepository.create({
      email: dto.email,
      name: dto.name,
      passwordHash,
      avatarUrl: null,
    });

    const accessToken = this.jwtService.sign({ sub: user.id, email: user.email });
    return { user: { id: user.id, email: user.email, name: user.name }, accessToken };
  }
}
