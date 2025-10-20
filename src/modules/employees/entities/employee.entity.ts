import { Department } from 'src/modules/departments/entities/department.entity';
import { Designation } from 'src/modules/designations/entities/designation.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  first_name: string;

  @Column({ nullable: true })
  last_name: string;

  @Column({ length: 10, nullable: true })
  gender?: string;

  @Column({ type: 'date', nullable: true })
  date_of_birth: Date;

  @Column({ length: 15, unique: true, nullable: true })
  cnic?: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column({ type: 'date', nullable: true })
  hire_date?: Date;

  @Column({ length: 20, nullable: true })
  status?: EmployeeStatus;

  @Column({ nullable: true })
  department_id?: number;

  @Column({ nullable: true })
  designation_id?: number;

  @Column({ nullable: true })
  supervisor_id?: number;

  @ManyToOne(() => Department, (department) => department.employees)
  @JoinColumn({ name: 'department_id' })
  department: Department;

  @ManyToOne(() => Designation, (designation) => designation.employees)
  @JoinColumn({ name: 'designation_id' })
  designation: Designation;

  @ManyToOne('Employee', 'subordinates')
  @JoinColumn({ name: 'supervisor_id' })
  supervisor: any;

  @OneToMany('Employee', 'supervisor')
  subordinates: any[];

  @OneToMany('Salary', 'employee')
  salaries: any[];

  @OneToMany('Attendance', 'employee')
  attendances: any[];

  @OneToMany('Leave', 'employee')
  leaves: any[];

  @OneToMany('PerformanceReview', 'employee')
  performanceReviews: any[];

  @OneToMany('PerformanceReview', 'reviewer')
  reviewsGiven: any[];

  @OneToMany('Leave', 'approvedBy')
  approvedLeaves: any[];

  @OneToMany('Promotion', 'employee')
  promotions: any[];

  @OneToOne('User', 'employee')
  user: any;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

export enum EmployeeStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  ON_LEAVE = 'on_leave',
  RESIGNED = 'resigned',
  TERMINATED = 'terminated',
  RETIRED = 'retired',
  OTHER = 'other',
}
