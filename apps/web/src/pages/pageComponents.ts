import type { PageComponentMap } from '@inithium/ui';
import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { SignupPage } from './SignupPage';
import { ForgotPasswordPage } from './ForgotPasswordPage';
import { ResetPasswordPage } from './ResetPasswordPage';
import { PrivacyPolicyPage } from './PrivacyPolicyPage';
import { ProfilePage } from './ProfilePage';
// inithium:block:gallery:imports:start
import { GalleryPage } from './GalleryPage';
// inithium:block:gallery:imports:end
// inithium:block:contact:imports:start
import { ContactPage } from './ContactPage';
// inithium:block:contact:imports:end
// inithium:block:staff:imports:start
import { StaffPage } from './StaffPage';
// inithium:block:staff:imports:end
// inithium:block:policy:imports:start
import { PoliciesPage } from './PoliciesPage';
// inithium:block:policy:imports:end
// inithium:block:classes:imports:start
import { ClassesPage } from './ClassesPage';
import { ClassDetailPage } from './ClassDetailPage';
import { ProgramPage } from './ProgramPage';
// inithium:block:classes:imports:end
// inithium:block:ecommerce:imports:start
import { ProductsPage } from './ProductsPage';
import { CartPage } from './CartPage';
import { CheckoutPage } from './CheckoutPage';
import { OrderPage } from './OrderPage';
// inithium:block:ecommerce:imports:end
// inithium:block:workshops:imports:start
import { WorkshopsPage } from './WorkshopsPage';
import { WorkshopDetailPage } from './WorkshopDetailPage';
// inithium:block:workshops:imports:end
// inithium:block:events:imports:start
import { EventsPage } from './EventsPage';
import { EventDetailPage } from './EventDetailPage';
// inithium:block:events:imports:end
// inithium:block:calendar:imports:start
import { CalendarPage } from './CalendarPage';
// inithium:block:calendar:imports:end
// inithium:anchor:imports

// Keyed by Page.slug, matching libs/db/src/page-seeds/registry.ts's own seeded records: home
// ("/"), login ("/login"), signup ("/signup"), privacy-policy ("/privacy-policy"), profile
// ("/profile/:id"). A plugin that adds its own page(s) appends its own slug(s) here via a
// merge-strategy injection - every entry here has a corresponding page-seed reconciled by
// ensureSeededPages() at API boot, and must still be added here by hand alongside its seed (no
// mechanism auto-derives this map from the seed registry).
export const pageComponents: PageComponentMap = {
  home: HomePage,
  login: LoginPage,
  signup: SignupPage,
  'forgot-password': ForgotPasswordPage,
  'reset-password': ResetPasswordPage,
  'privacy-policy': PrivacyPolicyPage,
  profile: ProfilePage,
// inithium:block:gallery:components:start
  gallery: GalleryPage,
// inithium:block:gallery:components:end
// inithium:block:contact:components:start
  contact: ContactPage,
// inithium:block:contact:components:end
// inithium:block:staff:components:start
  staff: StaffPage,
// inithium:block:staff:components:end
// inithium:block:policy:components:start
  policies: PoliciesPage,
// inithium:block:policy:components:end
// inithium:block:classes:components:start
  classes: ClassesPage,
  'class-detail': ClassDetailPage,
  'program-detail': ProgramPage,
// inithium:block:classes:components:end
// inithium:block:ecommerce:components:start
  merch: ProductsPage,
  cart: CartPage,
  checkout: CheckoutPage,
  order: OrderPage,
// inithium:block:ecommerce:components:end
// inithium:block:workshops:components:start
  workshops: WorkshopsPage,
  'workshop-detail': WorkshopDetailPage,
// inithium:block:workshops:components:end
// inithium:block:events:components:start
  events: EventsPage,
  'event-detail': EventDetailPage,
// inithium:block:events:components:end
// inithium:block:calendar:components:start
  calendar: CalendarPage,
// inithium:block:calendar:components:end
  // inithium:anchor:components
};
