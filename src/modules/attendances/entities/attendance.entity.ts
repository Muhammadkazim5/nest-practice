import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Attendance {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  employee_id: number;

  @Column({ type: 'date' })
  date: Date;

  @Column({ type: 'time', nullable: true })
  check_in: string;

  @Column({ type: 'time', nullable: true })
  check_out: string;

  @Column({ length: 20 })
  status: AttendanceStatus;

  @Column({ type: 'text', nullable: true })
  remarks: string;

  @ManyToOne('Employee', 'attendances')
  @JoinColumn({ name: 'employee_id' })
  employee: any;

  @CreateDateColumn()
  created_at: Date;
}

export enum AttendanceStatus {
  PRESENT = 'Present',
  ABSENT = 'Absent',
  LEAVE = 'Leave',
  LATE = 'Late',
  HALF_DAY = 'Half Day',
}
