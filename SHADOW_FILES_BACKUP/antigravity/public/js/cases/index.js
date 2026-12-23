import { case1 } from './case1.js';
import { case2 } from './case2.js';
import { case3 } from './case3.js';
import { case4 } from './case4.js';
import { case5 } from './case5.js';

export const CASES = [case1, case2, case3, case4, case5];
export const CASE_IDS = CASES.map(c => c.id);

export function getCaseById(id) {
  return CASES.find(c => c.id === id) || CASES[0];
}
