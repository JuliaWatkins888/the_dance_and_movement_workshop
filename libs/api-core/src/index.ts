import type { Express } from 'express';
import healthRouter from './routes/health.route';
import authRouter from './routes/auth.route';
import passwordResetRouter from './routes/password-reset.route';
import apiUtilsCheckRouter from './routes/api-utils-check.route';
import pagesRouter from './routes/pages.route';
import presenceRouter from './routes/presence.route';
import notificationsRouter from './routes/notifications.route';
import usersRouter from './routes/users.route';
import settingsRouter from './routes/settings.route';
import profileRouter from './routes/profile.route';
// inithium:block:gallery:imports:start
import galleryRouter from './routes/gallery.route';
// inithium:block:gallery:imports:end
// inithium:block:contact:imports:start
import contactRouter from './routes/contact.route';
// inithium:block:contact:imports:end
// inithium:block:staff:imports:start
import staffRouter from './routes/staff.route';
// inithium:block:staff:imports:end
// inithium:block:time:imports:start
import timeClockRouter from './routes/time/time-clock.route';
import timeAdminRouter from './routes/time/time-admin.route';
import timeEntryTypesRouter from './routes/time/time-entry-types.route';
import timeSettingsRouter from './routes/time/time-settings.route';
import timeExportRouter from './routes/time/time-export.route';
// inithium:block:time:imports:end
// inithium:block:policy:imports:start
import policyRouter from './routes/policy.route';
import policyConsentRouter from './routes/policy-consent.route';
// inithium:block:policy:imports:end
// inithium:block:classes:imports:start
import classesRouter from './routes/classes.route';
import classRegistrationsRouter from './routes/class-registrations.route';
import dropInsRouter from './routes/drop-ins.route';
import classCardsRouter from './routes/class-cards.route';
import privateLessonsRouter from './routes/private-lessons.route';
// inithium:block:workshops:imports:start
import workshopsRouter from './routes/workshops.route';
import workshopRegistrationsRouter from './routes/workshop-registrations.route';
// inithium:block:workshops:imports:end
// inithium:block:events:imports:start
import eventsRouter from './routes/events.route';
// inithium:block:events:imports:end
// inithium:block:calendar:imports:start
import calendarRouter from './routes/calendar.route';
// inithium:block:calendar:imports:end
// inithium:block:classes:imports:end
// inithium:block:children:imports:start
import childrenRouter from './routes/children.route';
// inithium:block:children:imports:end
// inithium:block:ecommerce:imports:start
import productsRouter from './routes/ecommerce/products.route';
import shippingMethodsRouter from './routes/ecommerce/shipping-methods.route';
import discountsRouter from './routes/ecommerce/discounts.route';
import cartRouter from './routes/ecommerce/cart.route';
import checkoutRouter from './routes/ecommerce/checkout.route';
import ordersRouter from './routes/ecommerce/orders.route';
import subscriptionsRouter from './routes/ecommerce/subscriptions.route';
import paymentHealthRouter from './routes/ecommerce/payment-health.route';
import storeRouter from './routes/ecommerce/store.route';
// inithium:block:ecommerce:imports:end
import ledgerRouter from './routes/ledger.route';
import deskRouter from './routes/desk.route';
// inithium:block:storage:imports:start
import storageRouter from './routes/storage.route';
// inithium:block:storage:imports:end
// inithium:anchor:imports

export const registerCoreRoutes = (app: Express): void => {
  app.use(healthRouter);
  app.use(authRouter);
  app.use(passwordResetRouter);
  app.use(apiUtilsCheckRouter);
  app.use(pagesRouter);
  app.use(presenceRouter);
  app.use(notificationsRouter);
  app.use(usersRouter);
  app.use(settingsRouter);
  app.use(profileRouter);
// inithium:block:gallery:routes:start
  app.use(galleryRouter);
// inithium:block:gallery:routes:end
// inithium:block:contact:routes:start
  app.use(contactRouter);
// inithium:block:contact:routes:end
// inithium:block:staff:routes:start
  app.use(staffRouter);
// inithium:block:staff:routes:end
// inithium:block:time:routes:start
  app.use(timeClockRouter);
  app.use(timeAdminRouter);
  app.use(timeEntryTypesRouter);
  app.use(timeSettingsRouter);
  app.use(timeExportRouter);
// inithium:block:time:routes:end
// inithium:block:policy:routes:start
  app.use(policyRouter);
  app.use(policyConsentRouter);
// inithium:block:policy:routes:end
// inithium:block:classes:routes:start
  app.use(classesRouter);
  app.use(classRegistrationsRouter);
  app.use(dropInsRouter);
  app.use(classCardsRouter);
  app.use(privateLessonsRouter);
// inithium:block:classes:routes:end
// inithium:block:workshops:routes:start
  app.use(workshopsRouter);
  app.use(workshopRegistrationsRouter);
// inithium:block:workshops:routes:end
// inithium:block:events:routes:start
  app.use(eventsRouter);
// inithium:block:events:routes:end
// inithium:block:calendar:routes:start
  app.use(calendarRouter);
// inithium:block:calendar:routes:end
// inithium:block:children:routes:start
  app.use(childrenRouter);
// inithium:block:children:routes:end
// inithium:block:ecommerce:routes:start
  app.use(productsRouter);
  app.use(shippingMethodsRouter);
  app.use(discountsRouter);
  app.use(cartRouter);
  app.use(checkoutRouter);
  app.use(ordersRouter);
  app.use(subscriptionsRouter);
  app.use(paymentHealthRouter);
  app.use(storeRouter);
// inithium:block:ecommerce:routes:end
  app.use(ledgerRouter);
  app.use(deskRouter);
// inithium:block:storage:routes:start
  app.use(storageRouter);
// inithium:block:storage:routes:end
  // inithium:anchor:routes
  console.log('✅ Core routes registered');
};

export { createCrudService } from './services/createCrudService';
export type { CrudRepository, CrudService } from './services/createCrudService';
