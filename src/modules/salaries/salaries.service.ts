import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Salary } from './entities/salary.entity';
import { CreateSalaryDto } from './dto/create-salary.dto';
import { UpdateSalaryDto } from './dto/update-salary.dto';

@Injectable()
export class SalariesService {
  constructor(
    @InjectRepository(Salary)
    private salaryRepository: Repository<Salary>,
  ) {}

  async create(createSalaryDto: CreateSalaryDto): Promise<Salary> {
    const salary = this.salaryRepository.create(createSalaryDto);
    return this.salaryRepository.save(salary);
  }

  async findAll(): Promise<Salary[]> {
    return this.salaryRepository.find({
      relations: ['employee'],
    });
  }

  async findOne(id: number): Promise<Salary> {
    const salary = await this.salaryRepository.findOne({
      where: { id },
      relations: ['employee'],
    });

    if (!salary) {
      throw new NotFoundException(`Salary with ID ${id} not found`);
    }

    return salary;
  }

  async findByEmployee(employeeId: number): Promise<Salary[]> {
    return this.salaryRepository.find({
      where: { employee_id: employeeId },
      relations: ['employee'],
      order: { effective_date: 'DESC' },
    });
  }

  async update(id: number, updateSalaryDto: UpdateSalaryDto): Promise<Salary> {
    const salary = await this.findOne(id);
    Object.assign(salary, updateSalaryDto);
    return this.salaryRepository.save(salary);
  }

  async remove(id: number): Promise<void> {
    const salary = await this.findOne(id);
    await this.salaryRepository.remove(salary);
  }
}
