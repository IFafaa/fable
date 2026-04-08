import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTaskDto {
  @ApiProperty({ example: "board-uuid" })
  @IsString()
  @IsNotEmpty()
  boardId!: string;

  @ApiProperty({ example: "column-uuid" })
  @IsString()
  @IsNotEmpty()
  columnId!: string;

  @ApiProperty({ example: "Fix login bug" })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiPropertyOptional({ example: "Detailed description of the task" })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: "HIGH", enum: ["LOW", "MEDIUM", "HIGH", "URGENT"] })
  @IsString()
  @IsOptional()
  priority?: string;

  @ApiPropertyOptional({ example: "TASK", enum: ["TASK", "BUG", "STORY", "EPIC"] })
  @IsString()
  @IsOptional()
  type?: string;

  @ApiPropertyOptional({ example: 3 })
  @IsNumber()
  @IsOptional()
  storyPoints?: number;

  @ApiPropertyOptional({ example: "2026-12-31" })
  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @ApiPropertyOptional({ example: "user-uuid" })
  @IsString()
  @IsOptional()
  assigneeId?: string;

  @ApiPropertyOptional({ example: 8 })
  @IsNumber()
  @IsOptional()
  estimatedHours?: number;
}
