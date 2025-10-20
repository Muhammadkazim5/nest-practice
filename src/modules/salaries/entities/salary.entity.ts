import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Salary {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  employee_id: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  base_salary: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  allowance: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  deductions: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  net_salary: number;

  @Column({ type: 'date' })
  effective_date: Date;

  @ManyToOne('Employee', 'salaries')
  @JoinColumn({ name: 'employee_id' })
  employee: any;

  @CreateDateColumn()
  created_at: Date;
}
