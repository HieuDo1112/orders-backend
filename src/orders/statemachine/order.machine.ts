import { createMachine } from 'xstate';

export const orderMachine = createMachine({
  id: 'order',
  initial: 'created',
  states: {
    created: {
      on: {
        CONFIRM: 'confirmed',
        DECLINE: 'declined',
        CANCEL: 'cancelled',
      },
    },
    confirmed: {
      on: {
        DELIVER: 'delivered',
        CANCEL: 'cancelled',
      },
    },
    declined: {},
    cancelled: {},
    delivered: {},
  },
});
