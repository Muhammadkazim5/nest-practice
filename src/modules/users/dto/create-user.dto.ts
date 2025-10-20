import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsOptional()
  @IsNumber()
  employee_id?: number;

  @IsNotEmpty()
  @IsString()
  username: string;

  @IsNotEmpty()
  @IsString()
  password_hash: string;

  @IsNotEmpty()
  @IsNumber()
  role_id: number;
}

export class UpdateUserDto {
  @IsOptional()
  @IsNumber()
  employee_id?: number;

  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @IsString()
  password_hash?: string;

  @IsOptional()
  @IsNumber()
  role_id?: number;
}
