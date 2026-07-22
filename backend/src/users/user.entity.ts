import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Investment } from '../investments/investment.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @OneToMany(() => Investment, (investment) => investment.user)
  investments: Investment[];
}
