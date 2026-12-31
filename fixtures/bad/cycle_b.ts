import { first } from './cycle_a.js';

export function second(): number {
  return first();
}
