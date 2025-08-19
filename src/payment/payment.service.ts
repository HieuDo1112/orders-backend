import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from 'src/orders/entities/order.entity';
import { OrderStatus } from 'src/orders/constants/order-status.enum';
import { Repository } from 'typeorm';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async process(orderId: string): Promise<void> {
    const result =
      Math.random() > 0.5 ? OrderStatus.CONFIRMED : OrderStatus.DECLINED;
    await this.orderRepository.update(orderId, { status: result });

    if (result === OrderStatus.CONFIRMED) {
      setTimeout(async () => {
        const current = await this.orderRepository.findOneBy({ id: orderId });

        if (
          current &&
          current.status !== OrderStatus.CANCELLED &&
          current.status !== OrderStatus.DECLINED
        ) {
          await this.orderRepository.update(orderId, {
            status: OrderStatus.DELIVERED,
          });
        }
      }, 20000);
    }
  }
}
