import {
  IsNotEmpty,
  IsNumber,
  IsDateString,
  IsOptional,
  IsString,
  Min,
  Max,
} from 'class-validator';

export class CreatePerformanceReviewDto {
  @IsNotEmpty()
  @IsNumber()
  employee_id: number;

  @IsNotEmpty()
  @IsNumber()
  reviewer_id: number;

  @IsNotEmpty()
  @IsDateString()
  review_date: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  @Max(10)
  score: number;

  @IsOptional()
  @IsString()
  remarks?: string;
}

export class UpdatePerformanceReviewDto {
  @IsOptional()
  @IsNumber()
  employee_id?: number;

  @IsOptional()
  @IsNumber()
  reviewer_id?: number;

  @IsOptional()
  @IsDateString()
  review_date?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  score?: number;

  @IsOptional()
  @IsString()
  remarks?: string;
}
