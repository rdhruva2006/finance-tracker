import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity('investments')
export class Investment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.investments, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  investmentName: string;

  @Column()
  investmentType: string;

  @Column('decimal')
  investedAmount: number;

  @Column('decimal')
  currentValue: number;

  @Column({ type: 'date' })
  purchaseDate: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
