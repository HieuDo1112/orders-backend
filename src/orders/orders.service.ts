import { Injectable } from '@nestjs/common';
import { OrderStatus } from './constants/order-status.enum';
import { orderMachine } from './statemachine/order.machine';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { PaymentService } from 'src/payment/payment.service';
import { getNextOrderStatus } from './helper/order-status.helper';
import { canTransitionTo } from './helper/canTransitionTo';
@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    private readonly paymentService: PaymentService,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const order = this.orderRepository.create({
      ...createOrderDto,
      status: OrderStatus.CREATED,
      createdAt: new Date(),
    });
    const savedOrder = await this.orderRepository.save(order);
    this.paymentService.process(savedOrder.id);
    return savedOrder;
  }

  async findAll(): Promise<Order[]> {
    return this.orderRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findById(id: string): Promise<Order | null> {
    return this.orderRepository.findOneBy({ id });
  }

  async cancel(id: string): Promise<boolean> {
    const order = await this.orderRepository.findOneBy({ id });
    if (
      !order ||
      [OrderStatus.CANCELLED, OrderStatus.DELIVERED].includes(order.status)
    ) {
      return false;
    }

    const isAllowed = canTransitionTo(order.status, 'CANCEL');
    if (!isAllowed) return false;

    await this.orderRepository.update(id, { status: OrderStatus.CANCELLED });
    return true;
  }
}
