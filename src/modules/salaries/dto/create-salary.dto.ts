import {
  IsNotEmpty,
  IsNumber,
  IsDateString,
  IsOptional,
} from 'class-validator';

export class CreateSalaryDto {
  @IsNotEmpty()
  @IsNumber()
  employee_id: number;

  @IsNotEmpty()
  @IsNumber()
  base_salary: number;

  @IsNotEmpty()
  @IsNumber()
  allowance: number;

  @IsNotEmpty()
  @IsNumber()
  deductions: number;

  @IsNotEmpty()
  @IsNumber()
  net_salary: number;

  @IsNotEmpty()
  @IsDateString()
  effective_date: string;
}

export class UpdateSalaryDto {
  @IsOptional()
  @IsNumber()
  employee_id?: number;

  @IsOptional()
  @IsNumber()
  base_salary?: number;

  @IsOptional()
  @IsNumber()
  allowance?: number;

  @IsOptional()
  @IsNumber()
  deductions?: number;

  @IsOptional()
  @IsNumber()
  net_salary?: number;

  @IsOptional()
  @IsDateString()
  effective_date?: string;
}
