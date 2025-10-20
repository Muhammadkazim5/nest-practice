import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  employee_id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password_hash: string;

  @Column()
  role_id: number;

  @OneToOne('Employee', 'user')
  @JoinColumn({ name: 'employee_id' })
  employee: any;

  @ManyToOne('Role', 'users')
  @JoinColumn({ name: 'role_id' })
  role: any;

  @CreateDateColumn()
  created_at: Date;
}
