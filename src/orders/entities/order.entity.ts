import { OrderStatus } from '../constants/order-status.enum';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  productName: string;

  @Column()
  price: number;

  @Column({ type: 'text', default: OrderStatus.CREATED })
  status: OrderStatus;

  @Column({ type: 'datetime' })
  createdAt: Date;
}
