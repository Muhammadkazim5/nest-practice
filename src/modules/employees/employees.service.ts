import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { Repository } from 'typeorm';
import { Department } from '../departments/entities/department.entity';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
    @InjectRepository(Department)
    private departmentRepository: Repository<Department>,
  ) {}
  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    const department = await this.departmentRepository.findOne({
      where: { id: createEmployeeDto.department_id },
    });
    if (!department) {
      throw new NotFoundException('Department not found');
    }
    const employee = this.employeeRepository.create({
      name: createEmployeeDto.name,
      email: createEmployeeDto.email,
      phone: createEmployeeDto.phone,
      address: createEmployeeDto.address,
      department,
    });
    return this.employeeRepository.save(employee);
  }

  async findAll(): Promise<Employee[]> {
    return this.employeeRepository.find({ relations: ['department'] });
  }

  async findOne(id: number): Promise<Employee> {
    const employee = await this.employeeRepository.findOne({
      where: { id },
      relations: ['department'],
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }

  async update(
    id: number,
    updateEmployeeDto: UpdateEmployeeDto,
  ): Promise<Employee> {
    const employee = await this.employeeRepository.findOne({ where: { id } });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const { department_id, ...rest } =
      updateEmployeeDto as Partial<CreateEmployeeDto>;

    if (department_id !== undefined) {
      const department = await this.departmentRepository.findOne({
        where: { id: department_id },
      });
      if (!department) {
        throw new NotFoundException('Department not found');
      }
      employee.department = department;
    }

    this.employeeRepository.merge(employee, rest as Partial<Employee>);
    return this.employeeRepository.save(employee);
  }

  async remove(id: number): Promise<void> {
    const result = await this.employeeRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Employee not found');
    }
  }
}
