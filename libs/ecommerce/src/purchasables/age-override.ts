import type { PurchasableContext, PurchasableLineRef } from './purchasable.contract';

// Line option carrying staff's reason for registering a dancer outside the offering's age range.
// The reason stays on the order line's options as the record of who allowed what: the order keeps
// createdByUserId, and its line description says the requirement was waived.
export const AGE_OVERRIDE_OPTION = 'ageOverrideReason';

export const hasStaffAgeOverride = (ref: PurchasableLineRef, ctx: PurchasableContext): boolean =>
  ctx.staffOrder === true && Boolean(ref.options[AGE_OVERRIDE_OPTION]?.trim());

export const AGE_OVERRIDE_NOTE = 'Age requirement waived by staff';
