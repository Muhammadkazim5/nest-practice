import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDesignationDto } from './dto/create-designation.dto';
import { UpdateDesignationDto } from './dto/update-designation.dto';
import { Designation } from './entities/designation.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class DesignationsService {
  constructor(
    @InjectRepository(Designation)
    private designationRepository: Repository<Designation>,
  ) {}

  async create(
    createDesignationDto: CreateDesignationDto,
  ): Promise<Designation> {
    if (!createDesignationDto.name || !createDesignationDto.grade) {
      throw new BadRequestException('Name and grade are required fields');
    }
    const designation = this.designationRepository.create(createDesignationDto);
    return this.designationRepository.save(designation);
  }

  async findAll(): Promise<Designation[]> {
    return this.designationRepository.find();
  }

  async findOne(id: number): Promise<Designation> {
    const designation = await this.designationRepository.findOne({
      where: { id },
    });
    if (!designation) {
      throw new NotFoundException('Designation not found');
    }
    return designation;
  }

  async update(
    id: number,
    updateDesignationDto: UpdateDesignationDto,
  ): Promise<Designation> {
    const designation = await this.designationRepository.findOne({
      where: { id },
    });
    if (!designation) {
      throw new NotFoundException('Designation not found');
    }
    this.designationRepository.merge(designation, updateDesignationDto);
    return this.designationRepository.save(designation);
  }

  async remove(id: number): Promise<void> {
    const designation = await this.designationRepository.findOne({
      where: { id },
    });
    if (!designation) {
      throw new NotFoundException('Designation not found');
    }
    await this.designationRepository.remove(designation);
  }
}
