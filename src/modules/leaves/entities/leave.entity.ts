import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Leave {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  employee_id: number;

  @Column()
  leave_type_id: number;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date' })
  end_date: Date;

  @Column({ length: 20 })
  status: LeaveStatus;

  @Column({ nullable: true })
  approved_by: number;

  @ManyToOne('Employee', 'leaves')
  @JoinColumn({ name: 'employee_id' })
  employee: any;

  @ManyToOne('LeaveType', 'leaves')
  @JoinColumn({ name: 'leave_type_id' })
  leaveType: any;

  @ManyToOne('Employee', 'approvedLeaves')
  @JoinColumn({ name: 'approved_by' })
  approvedBy: any;

  @CreateDateColumn()
  created_at: Date;
}

export enum LeaveStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
}
