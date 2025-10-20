import {
  IsNotEmpty,
  IsNumber,
  IsDateString,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreatePromotionDto {
  @IsNotEmpty()
  @IsNumber()
  employee_id: number;

  @IsNotEmpty()
  @IsNumber()
  old_designation_id: number;

  @IsNotEmpty()
  @IsNumber()
  new_designation_id: number;

  @IsNotEmpty()
  @IsDateString()
  promotion_date: string;

  @IsNotEmpty()
  @IsString()
  order_no: string;
}

export class UpdatePromotionDto {
  @IsOptional()
  @IsNumber()
  employee_id?: number;

  @IsOptional()
  @IsNumber()
  old_designation_id?: number;

  @IsOptional()
  @IsNumber()
  new_designation_id?: number;

  @IsOptional()
  @IsDateString()
  promotion_date?: string;

  @IsOptional()
  @IsString()
  order_no?: string;
}
