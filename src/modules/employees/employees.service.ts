import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { Repository } from 'typeorm';
import { Department } from '../departments/entities/department.entity';
import { Designation } from '../designations/entities/designation.entity';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
    @InjectRepository(Department)
    private departmentRepository: Repository<Department>,
    @InjectRepository(Designation)
    private designationRepository: Repository<Designation>,
  ) {}
  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    const { department_id, designation_id } = createEmployeeDto;
    const department = await this.departmentRepository.findOne({
      where: { id: department_id },
    });
    if (!department) {
      throw new NotFoundException('Department not found');
    }
    const designation = await this.designationRepository.findOne({
      where: { id: designation_id },
    });
    if (!designation) {
      throw new NotFoundException('Designation not found');
    }
    const employee = this.employeeRepository.create({
      first_name: createEmployeeDto.first_name,
      last_name: createEmployeeDto.last_name,
      email: createEmployeeDto.email,
      phone: createEmployeeDto.phone,
      gender: createEmployeeDto.gender,
      date_of_birth: new Date(createEmployeeDto.date_of_birth),
      hire_date: new Date(createEmployeeDto.hire_date),
      status: createEmployeeDto.status,
      cnic: createEmployeeDto.cnic,
      supervisor_id: createEmployeeDto.supervisor_id,
      department,
      designation,
    });
    return this.employeeRepository.save(employee);
  }

  async findAll(): Promise<Employee[]> {
    return this.employeeRepository.find({
      relations: ['department', 'designation'],
    });
  }

  async findOne(id: number): Promise<Employee> {
    const employee = await this.employeeRepository.findOne({
      where: { id },
      relations: ['department', 'designation'],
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
    const employee = await this.employeeRepository.findOne({
      where: { id },
      relations: ['department', 'designation'],
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const { department_id, designation_id, ...rest } =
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

    if (designation_id !== undefined) {
      const designation = await this.designationRepository.findOne({
        where: { id: designation_id },
      });
      if (!designation) {
        throw new NotFoundException('Designation not found');
      }
      employee.designation = designation;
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
