import { IsArray, IsNumber, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class ColumnOrderItem {
  @IsString()
  id!: string;

  @IsNumber()
  position!: number;
}

export class ReorderColumnDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ColumnOrderItem)
  columns!: ColumnOrderItem[];
}
