import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export const Trim = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));

export class CreateWorkshopDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @MinLength(3)
  customerName: string;

  @Trim()
  @IsString()
  @IsOptional()
  @MaxLength(100)
  productName?: string;

  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @MinLength(3)
  region: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  meters: number;
}
