import { orderMachine } from '../statemachine/order.machine';
import { OrderStatus } from '../constants/order-status.enum';

export function canTransitionTo(
  currentStatus: OrderStatus,
  event: string,
): boolean {
  const result = orderMachine.transition(currentStatus, { type: event });

  return result.changed === true;
}
