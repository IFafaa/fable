import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class MoveTaskDto {
  @IsString()
  @IsNotEmpty()
  columnId!: string;

  @IsNumber()
  position!: number;
}
