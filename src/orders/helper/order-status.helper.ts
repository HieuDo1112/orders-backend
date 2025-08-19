import { orderMachine } from '../statemachine/order.machine';
import { OrderStatus } from '../constants/order-status.enum';

export function getNextOrderStatus(
  currentStatus: OrderStatus,
  event: string,
): OrderStatus | null {
  const nextState = orderMachine.transition(currentStatus, { type: event });

  if (nextState.changed) {
    return nextState.value as OrderStatus;
  }

  return null;
}
