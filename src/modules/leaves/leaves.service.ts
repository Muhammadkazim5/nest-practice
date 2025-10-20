import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Leave, LeaveStatus } from './entities/leave.entity';
import { CreateLeaveDto } from './dto/create-leave.dto';
import { UpdateLeaveDto } from './dto/update-leave.dto';

@Injectable()
export class LeavesService {
  constructor(
    @InjectRepository(Leave)
    private leaveRepository: Repository<Leave>,
  ) {}

  async create(createLeaveDto: CreateLeaveDto): Promise<Leave> {
    const leave = this.leaveRepository.create(createLeaveDto);
    return this.leaveRepository.save(leave);
  }

  async findAll(): Promise<Leave[]> {
    return this.leaveRepository.find({
      relations: ['employee', 'leaveType', 'approvedBy'],
    });
  }

  async findOne(id: number): Promise<Leave> {
    const leave = await this.leaveRepository.findOne({
      where: { id },
      relations: ['employee', 'leaveType', 'approvedBy'],
    });

    if (!leave) {
      throw new NotFoundException(`Leave with ID ${id} not found`);
    }

    return leave;
  }

  async findByEmployee(employeeId: number): Promise<Leave[]> {
    return this.leaveRepository.find({
      where: { employee_id: employeeId },
      relations: ['employee', 'leaveType', 'approvedBy'],
      order: { start_date: 'DESC' },
    });
  }

  async findByStatus(status: string): Promise<Leave[]> {
    return this.leaveRepository.find({
      where: { status: status as LeaveStatus },
      relations: ['employee', 'leaveType', 'approvedBy'],
      order: { created_at: 'DESC' },
    });
  }

  async update(id: number, updateLeaveDto: UpdateLeaveDto): Promise<Leave> {
    const leave = await this.findOne(id);
    Object.assign(leave, updateLeaveDto);
    return this.leaveRepository.save(leave);
  }

  async remove(id: number): Promise<void> {
    const leave = await this.findOne(id);
    await this.leaveRepository.remove(leave);
  }
}
