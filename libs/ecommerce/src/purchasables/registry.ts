import type { PurchasableSource } from './purchasable.contract';
import productPurchasable from './product.purchasable';
import classPurchasable from './class.purchasable';
import dropInPurchasable from './drop-in.purchasable';
import classCardPurchasable, { CLASS_CARD_SOURCE_TYPE } from './class-card.purchasable';
import workshopPurchasable from './workshop.purchasable';
import eventPurchasable from './event.purchasable';
import ledgerBalancePurchasable, { LEDGER_BALANCE_SOURCE_TYPE } from './ledger-balance.purchasable';
// inithium:anchor:imports

// Every source a cart line may point at. A workspace makes another collection purchasable by
// writing a PurchasableSource (e.g. libs/ecommerce/src/purchasables/class.purchasable.ts) and
// listing it here; a plugin does the same through a merge injection at these anchors. The backend
// has no import.meta.glob equivalent for zero-edit discovery, so this stays an explicit list -
// the same trade-off page-seeds/registry.ts documents.
export const purchasableSources: PurchasableSource[] = [
  productPurchasable,
  classPurchasable,
  dropInPurchasable,
  classCardPurchasable,
  workshopPurchasable,
  eventPurchasable,
  ledgerBalancePurchasable,
  // inithium:anchor:sources
];

// Never discounted, whatever a code targets (their resolvers set excludeFromDiscounts): class cards
// are already a discount, and a balance payment settles charges at their posted amount.
const DISCOUNT_EXEMPT_SOURCE_TYPES: readonly string[] = [CLASS_CARD_SOURCE_TYPE, LEDGER_BALANCE_SOURCE_TYPE];

export const discountableSourceTypes = (): string[] =>
  purchasableSources.map((source) => source.sourceType).filter((type) => !DISCOUNT_EXEMPT_SOURCE_TYPES.includes(type));

export const findPurchasableSource =(sourceType: string): PurchasableSource | undefined =>
  purchasableSources.find((source) => source.sourceType === sourceType);
