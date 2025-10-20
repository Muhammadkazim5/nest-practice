import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class PerformanceReview {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  employee_id: number;

  @Column()
  reviewer_id: number;

  @Column({ type: 'date' })
  review_date: Date;

  @Column({ type: 'int' })
  score: number;

  @Column({ type: 'text', nullable: true })
  remarks: string;

  @ManyToOne('Employee', 'performanceReviews')
  @JoinColumn({ name: 'employee_id' })
  employee: any;

  @ManyToOne('Employee', 'reviewsGiven')
  @JoinColumn({ name: 'reviewer_id' })
  reviewer: any;

  @CreateDateColumn()
  created_at: Date;
}
