import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Promotion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  employee_id: number;

  @Column()
  old_designation_id: number;

  @Column()
  new_designation_id: number;

  @Column({ type: 'date' })
  promotion_date: Date;

  @Column()
  order_no: string;

  @ManyToOne('Employee', 'promotions')
  @JoinColumn({ name: 'employee_id' })
  employee: any;

  @ManyToOne('Designation')
  @JoinColumn({ name: 'old_designation_id' })
  oldDesignation: any;

  @ManyToOne('Designation')
  @JoinColumn({ name: 'new_designation_id' })
  newDesignation: any;

  @CreateDateColumn()
  created_at: Date;
}
