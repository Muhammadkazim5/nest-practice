import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesService } from './employees.service';
import { EmployeesController } from './employees.controller';
import { Employee } from './entities/employee.entity';
import { Department } from '../departments/entities/department.entity';
import { Designation } from '../designations/entities/designation.entity';
@Module({
  imports: [TypeOrmModule.forFeature([Employee, Department, Designation])],
  controllers: [EmployeesController],
  providers: [EmployeesService],
})
export class EmployeesModule {}
