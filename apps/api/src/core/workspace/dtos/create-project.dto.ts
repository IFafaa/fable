import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProjectDto {
  @ApiProperty({ example: "workspace-uuid" })
  @IsString()
  @IsNotEmpty()
  workspaceId!: string;

  @ApiProperty({ example: "Backend API" })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({ example: "API project description" })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: "#6366f1" })
  @IsString()
  @IsOptional()
  color?: string;
}
