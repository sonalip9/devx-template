import { second } from './cycle_b.js';

export function first(): number {
  return second();
}
