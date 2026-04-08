import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateBoardDto {
  @ApiProperty({ example: "project-uuid" })
  @IsString()
  @IsNotEmpty()
  projectId!: string;

  @ApiProperty({ example: "Sprint 1" })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({ example: "Sprint board description" })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: "KANBAN", enum: ["KANBAN", "LIST"] })
  @IsString()
  @IsOptional()
  viewType?: string;
}
