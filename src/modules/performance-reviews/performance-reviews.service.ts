import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PerformanceReview } from './entities/performance-review.entity';
import { CreatePerformanceReviewDto } from './dto/create-performance-review.dto';
import { UpdatePerformanceReviewDto } from './dto/update-performance-review.dto';

@Injectable()
export class PerformanceReviewsService {
  constructor(
    @InjectRepository(PerformanceReview)
    private performanceReviewRepository: Repository<PerformanceReview>,
  ) {}

  async create(
    createPerformanceReviewDto: CreatePerformanceReviewDto,
  ): Promise<PerformanceReview> {
    const performanceReview = this.performanceReviewRepository.create({
      ...createPerformanceReviewDto,
      review_date: new Date(createPerformanceReviewDto.review_date),
    });
    return this.performanceReviewRepository.save(performanceReview);
  }

  async findAll(): Promise<PerformanceReview[]> {
    return this.performanceReviewRepository.find({
      relations: ['employee', 'reviewer'],
    });
  }

  async findOne(id: number): Promise<PerformanceReview> {
    const performanceReview = await this.performanceReviewRepository.findOne({
      where: { id },
      relations: ['employee', 'reviewer'],
    });

    if (!performanceReview) {
      throw new NotFoundException(`Performance review with ID ${id} not found`);
    }

    return performanceReview;
  }

  async findByEmployee(employeeId: number): Promise<PerformanceReview[]> {
    return this.performanceReviewRepository.find({
      where: { employee_id: employeeId },
      relations: ['employee', 'reviewer'],
      order: { review_date: 'DESC' },
    });
  }

  async findByReviewer(reviewerId: number): Promise<PerformanceReview[]> {
    return this.performanceReviewRepository.find({
      where: { reviewer_id: reviewerId },
      relations: ['employee', 'reviewer'],
      order: { review_date: 'DESC' },
    });
  }

  async update(
    id: number,
    updatePerformanceReviewDto: UpdatePerformanceReviewDto,
  ): Promise<PerformanceReview> {
    const performanceReview = await this.findOne(id);
    Object.assign(performanceReview, updatePerformanceReviewDto);
    return this.performanceReviewRepository.save(performanceReview);
  }

  async remove(id: number): Promise<void> {
    const performanceReview = await this.findOne(id);
    await this.performanceReviewRepository.remove(performanceReview);
  }
}
