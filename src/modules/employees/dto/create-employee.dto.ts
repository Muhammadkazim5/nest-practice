import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsPhoneNumber,
  IsString,
  IsDateString,
  IsOptional,
} from 'class-validator';
import { EmployeeStatus } from '../entities/employee.entity';

export class CreateEmployeeDto {
  @IsString()
  @IsNotEmpty()
  first_name: string;

  @IsString()
  @IsNotEmpty()
  last_name: string;

  @IsString()
  @IsNotEmpty()
  gender: string;

  @IsDateString()
  @IsNotEmpty()
  date_of_birth: string;

  @IsString()
  @IsNotEmpty()
  cnic: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsPhoneNumber()
  @IsNotEmpty()
  phone: string;

  @IsDateString()
  @IsNotEmpty()
  hire_date: string;

  @IsString()
  @IsNotEmpty()
  status: EmployeeStatus;

  @IsNumber()
  @IsOptional()
  department_id?: number;

  @IsNumber()
  @IsOptional()
  designation_id?: number;

  @IsNumber()
  @IsOptional()
  supervisor_id?: number;
}
