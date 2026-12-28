import { describe, expect, it } from 'vitest';
import { AGE_OVERRIDE_OPTION, hasStaffAgeOverride } from './age-override';
import type { PurchasableLineRef } from './purchasable.contract';

const ref = (options: Record<string, string>): PurchasableLineRef => ({ sourceType: 'class', sourceId: 's1', options, quantity: 1 });
const now = new Date('2027-01-05T12:00:00Z');

describe('hasStaffAgeOverride', () => {
  it('applies on a staff order with a reason', () => {
    expect(hasStaffAgeOverride(ref({ [AGE_OVERRIDE_OPTION]: 'Placed by instructor' }), { userId: 'u', now, staffOrder: true })).toBe(true);
  });

  it('is ignored on a shopper cart even when the option is sent', () => {
    expect(hasStaffAgeOverride(ref({ [AGE_OVERRIDE_OPTION]: 'Placed by instructor' }), { userId: 'u', now })).toBe(false);
  });

  it('needs a non-blank reason', () => {
    expect(hasStaffAgeOverride(ref({ [AGE_OVERRIDE_OPTION]: '   ' }), { userId: 'u', now, staffOrder: true })).toBe(false);
    expect(hasStaffAgeOverride(ref({}), { userId: 'u', now, staffOrder: true })).toBe(false);
  });
});
