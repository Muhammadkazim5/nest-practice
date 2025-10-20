import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class LeaveType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'int' })
  total_days: number;

  @OneToMany('Leave', 'leaveType')
  leaves: any[];

  @CreateDateColumn()
  created_at: Date;
}
