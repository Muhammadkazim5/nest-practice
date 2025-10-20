import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { PerformanceReviewsService } from './performance-reviews.service';
import { CreatePerformanceReviewDto } from './dto/create-performance-review.dto';
import { UpdatePerformanceReviewDto } from './dto/update-performance-review.dto';

@Controller('performance-reviews')
export class PerformanceReviewsController {
  constructor(
    private readonly performanceReviewsService: PerformanceReviewsService,
  ) {}

  @Post()
  create(@Body() createPerformanceReviewDto: CreatePerformanceReviewDto) {
    return this.performanceReviewsService.create(createPerformanceReviewDto);
  }

  @Get()
  findAll() {
    return this.performanceReviewsService.findAll();
  }

  @Get('employee/:employeeId')
  findByEmployee(@Param('employeeId', ParseIntPipe) employeeId: number) {
    return this.performanceReviewsService.findByEmployee(employeeId);
  }

  @Get('reviewer/:reviewerId')
  findByReviewer(@Param('reviewerId', ParseIntPipe) reviewerId: number) {
    return this.performanceReviewsService.findByReviewer(reviewerId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.performanceReviewsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePerformanceReviewDto: UpdatePerformanceReviewDto,
  ) {
    return this.performanceReviewsService.update(
      id,
      updatePerformanceReviewDto,
    );
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.performanceReviewsService.remove(id);
  }
}
