import mongoose from 'mongoose';
import { DbProvider, DbConfig } from '../../contracts/db-provider.contract';
import { UserRepository } from '../../contracts/user.contract';
import { PageRepository } from '../../contracts/page.contract';
import { NotificationRepository } from '../../contracts/notification.contract';
import { SettingsRepository } from '../../contracts/settings.contract';
import { PasswordResetTokenRepository } from '../../contracts/password-reset-token.contract';
import { createMongoUserRepository } from './user.repository';
import { createMongoPageRepository } from './page.repository';
import { createMongoNotificationRepository } from './notification.repository';
import { createMongoSettingsRepository } from './settings.repository';
import { createMongoPasswordResetTokenRepository } from './password-reset-token.repository';
import { UserModel } from './models/userModel';
import { PageModel } from '../../schemas/page.schema';
import { NotificationModel } from '../../schemas/notification.schema';
import { SettingsModel } from '../../schemas/settings.schema';
import { PasswordResetTokenModel } from '../../schemas/password-reset-token.schema';
// inithium:block:gallery:imports:start
import { GalleryRepository } from '../../contracts/gallery-image.contract';
import { createMongoGalleryImageRepository } from './gallery-image.repository';
import { GalleryImageModel } from '../../schemas/gallery-image.schema';
// inithium:block:gallery:imports:end
// inithium:block:contact:imports:start
import { CommunicationRepository } from '../../contracts/communication.contract';
import { createMongoCommunicationRepository } from './communication.repository';
import { CommunicationModel } from '../../schemas/communication.schema';
// inithium:block:contact:imports:end
// inithium:block:staff:imports:start
import { StaffRepository } from '../../contracts/staff.contract';
import { createMongoStaffRepository } from './staff.repository';
import { StaffModel } from '../../schemas/staff.schema';
// inithium:block:staff:imports:end
// inithium:block:time:imports:start
import { TimeEntryRepository } from '../../contracts/time-entry.contract';
import { TimeEntryTypeRepository } from '../../contracts/time-entry-type.contract';
import { TimeSettingsRepository } from '../../contracts/time-settings.contract';
import { TimeAuditLogRepository } from '../../contracts/time-audit-log.contract';
import { createMongoTimeEntryRepository } from './time-entry.repository';
import { createMongoTimeEntryTypeRepository } from './time-entry-type.repository';
import { createMongoTimeSettingsRepository } from './time-settings.repository';
import { createMongoTimeAuditLogRepository } from './time-audit-log.repository';
import { TimeEntryModel } from '../../schemas/time-entry.schema';
import { TimeEntryTypeModel } from '../../schemas/time-entry-type.schema';
import { TimeSettingsModel } from '../../schemas/time-settings.schema';
import { TimeAuditLogModel } from '../../schemas/time-audit-log.schema';
// inithium:block:time:imports:end
// inithium:block:policy:imports:start
import { PolicyRepository } from '../../contracts/policy.contract';
import { createMongoPolicyRepository } from './policy.repository';
import { PolicyCategoryModel } from '../../schemas/policy.schema';
import { PolicyConsentRepository } from '../../contracts/policy-consent.contract';
import { createMongoPolicyConsentRepository } from './policy-consent.repository';
import { PolicyConsentModel } from '../../schemas/policy-consent.schema';
// inithium:block:policy:imports:end
import { LedgerEntryRepository } from '../../contracts/ledger-entry.contract';
import { createMongoLedgerEntryRepository } from './ledger-entry.repository';
import { LedgerEntryModel } from '../../schemas/ledger-entry.schema';
// inithium:block:classes:imports:start
import { ProgramRepository } from '../../contracts/program.contract';
import { CourseRepository } from '../../contracts/course.contract';
import { ClassSectionRepository } from '../../contracts/class-section.contract';
import { SchoolYearRepository } from '../../contracts/school-year.contract';
import { createMongoProgramRepository } from './program.repository';
import { createMongoCourseRepository } from './course.repository';
import { createMongoClassSectionRepository } from './class-section.repository';
import { createMongoSchoolYearRepository } from './school-year.repository';
import { ProgramModel } from '../../schemas/program.schema';
import { CourseModel } from '../../schemas/course.schema';
import { ClassSectionModel } from '../../schemas/class-section.schema';
import { SchoolYearModel } from '../../schemas/school-year.schema';
import { ClassRegistrationRepository } from '../../contracts/class-registration.contract';
import { createMongoClassRegistrationRepository } from './class-registration.repository';
import { ClassRegistrationModel } from '../../schemas/class-registration.schema';
import { DropInRegistrationRepository } from '../../contracts/drop-in-registration.contract';
import { createMongoDropInRegistrationRepository } from './drop-in-registration.repository';
import { DropInRegistrationModel, DropInSeatModel } from '../../schemas/drop-in-registration.schema';
import { ClassCardRedemptionRepository, ClassCardRepository, ClassCardTypeRepository } from '../../contracts/class-card.contract';
import {
  createMongoClassCardRedemptionRepository,
  createMongoClassCardRepository,
  createMongoClassCardTypeRepository,
} from './class-card.repository';
import { ClassCardModel, ClassCardRedemptionModel, ClassCardTypeModel } from '../../schemas/class-card.schema';
import { PrivateLessonExceptionRepository, PrivateLessonRepository } from '../../contracts/private-lesson.contract';
import { createMongoPrivateLessonExceptionRepository, createMongoPrivateLessonRepository } from './private-lesson.repository';
import { PrivateLessonExceptionModel, PrivateLessonModel } from '../../schemas/private-lesson.schema';
// inithium:block:classes:imports:end
// inithium:block:children:imports:start
import { ChildRepository } from '../../contracts/child.contract';
import { createMongoChildRepository } from './child.repository';
import { ChildModel } from '../../schemas/child.schema';
// inithium:block:children:imports:end
// inithium:block:ecommerce:imports:start
import { ProductRepository } from '../../contracts/product.contract';
import { CartRepository } from '../../contracts/cart.contract';
import { OrderRepository } from '../../contracts/order.contract';
import { DiscountRepository } from '../../contracts/discount.contract';
import { BillingSubscriptionRepository } from '../../contracts/billing-subscription.contract';
import { ShippingMethodRepository } from '../../contracts/shipping-method.contract';
import { PaymentCustomerRepository } from '../../contracts/payment-customer.contract';
import { PaymentEventRepository } from '../../contracts/payment-event.contract';
import { createMongoProductRepository } from './product.repository';
import { createMongoCartRepository } from './cart.repository';
import { createMongoOrderRepository } from './order.repository';
import { createMongoDiscountRepository } from './discount.repository';
import { createMongoBillingSubscriptionRepository } from './billing-subscription.repository';
import { createMongoShippingMethodRepository } from './shipping-method.repository';
import { createMongoPaymentCustomerRepository } from './payment-customer.repository';
import { createMongoPaymentEventRepository } from './payment-event.repository';
import { ProductModel } from '../../schemas/product.schema';
import { CartModel } from '../../schemas/cart.schema';
import { OrderModel } from '../../schemas/order.schema';
import { DiscountModel } from '../../schemas/discount.schema';
import { BillingSubscriptionModel } from '../../schemas/billing-subscription.schema';
import { ShippingMethodModel } from '../../schemas/shipping-method.schema';
import { PaymentCustomerModel } from '../../schemas/payment-customer.schema';
import { PaymentEventModel } from '../../schemas/payment-event.schema';
// inithium:block:ecommerce:imports:end
// inithium:block:storage:imports:start
import { AssetRepository } from '../../contracts/asset.contract';
import { createMongoAssetRepository } from './asset.repository';
import { AssetModel } from '../../schemas/asset.schema';
// inithium:block:storage:imports:end
// inithium:block:workshops:imports:start
import { WorkshopRepository } from '../../contracts/workshop.contract';
import { WorkshopRegistrationRepository } from '../../contracts/workshop-registration.contract';
import { createMongoWorkshopRepository } from './workshop.repository';
import { createMongoWorkshopRegistrationRepository } from './workshop-registration.repository';
import { WorkshopModel } from '../../schemas/workshop.schema';
import { WorkshopRegistrationModel } from '../../schemas/workshop-registration.schema';
// inithium:block:workshops:imports:end
// inithium:block:events:imports:start
import { EventRepository } from '../../contracts/event.contract';
import { createMongoEventRepository } from './event.repository';
import { EventModel } from '../../schemas/event.schema';
// inithium:block:events:imports:end
// inithium:block:calendar:imports:start
import { CalendarEntryRepository, HolidayOpeningRepository } from '../../contracts/calendar.contract';
import { createMongoCalendarEntryRepository, createMongoHolidayOpeningRepository } from './calendar.repository';
import { CalendarEntryModel } from '../../schemas/calendar-entry.schema';
import { HolidayOpeningModel } from '../../schemas/holiday-opening.schema';
// inithium:block:calendar:imports:end
// inithium:anchor:imports

const userRepository = createMongoUserRepository(UserModel);
const pageRepository = createMongoPageRepository(PageModel);
const notificationRepository = createMongoNotificationRepository(NotificationModel);
const settingsRepository = createMongoSettingsRepository(SettingsModel);
const passwordResetTokenRepository = createMongoPasswordResetTokenRepository(PasswordResetTokenModel);
// inithium:block:gallery:repository-instances:start
const galleryRepository = createMongoGalleryImageRepository(GalleryImageModel);
// inithium:block:gallery:repository-instances:end
// inithium:block:contact:repository-instances:start
const communicationRepository = createMongoCommunicationRepository(CommunicationModel);
// inithium:block:contact:repository-instances:end
// inithium:block:staff:repository-instances:start
const staffRepository = createMongoStaffRepository(StaffModel);
// inithium:block:staff:repository-instances:end
// inithium:block:time:repository-instances:start
const timeEntryRepository = createMongoTimeEntryRepository(TimeEntryModel);
const timeEntryTypeRepository = createMongoTimeEntryTypeRepository(TimeEntryTypeModel);
const timeSettingsRepository = createMongoTimeSettingsRepository(TimeSettingsModel);
const timeAuditLogRepository = createMongoTimeAuditLogRepository(TimeAuditLogModel);
// inithium:block:time:repository-instances:end
// inithium:block:policy:repository-instances:start
const policyRepository = createMongoPolicyRepository(PolicyCategoryModel);
const policyConsentRepository = createMongoPolicyConsentRepository(PolicyConsentModel);
// inithium:block:policy:repository-instances:end
const ledgerEntryRepository = createMongoLedgerEntryRepository(LedgerEntryModel);
// inithium:block:classes:repository-instances:start
const programRepository = createMongoProgramRepository(ProgramModel);
const courseRepository = createMongoCourseRepository(CourseModel);
const classSectionRepository = createMongoClassSectionRepository(ClassSectionModel);
const schoolYearRepository = createMongoSchoolYearRepository(SchoolYearModel);
const classRegistrationRepository = createMongoClassRegistrationRepository(ClassRegistrationModel);
const dropInRegistrationRepository = createMongoDropInRegistrationRepository(DropInRegistrationModel, DropInSeatModel);
const classCardTypeRepository = createMongoClassCardTypeRepository(ClassCardTypeModel);
const classCardRepository = createMongoClassCardRepository(ClassCardModel);
const classCardRedemptionRepository = createMongoClassCardRedemptionRepository(ClassCardRedemptionModel);
const privateLessonRepository = createMongoPrivateLessonRepository(PrivateLessonModel);
const privateLessonExceptionRepository = createMongoPrivateLessonExceptionRepository(PrivateLessonExceptionModel);
// inithium:block:classes:repository-instances:end
// inithium:block:children:repository-instances:start
const childRepository = createMongoChildRepository(ChildModel);
// inithium:block:children:repository-instances:end
// inithium:block:ecommerce:repository-instances:start
const productRepository = createMongoProductRepository(ProductModel);
const cartRepository = createMongoCartRepository(CartModel);
const orderRepository = createMongoOrderRepository(OrderModel);
const discountRepository = createMongoDiscountRepository(DiscountModel);
const billingSubscriptionRepository = createMongoBillingSubscriptionRepository(BillingSubscriptionModel);
const shippingMethodRepository = createMongoShippingMethodRepository(ShippingMethodModel);
const paymentCustomerRepository = createMongoPaymentCustomerRepository(PaymentCustomerModel);
const paymentEventRepository = createMongoPaymentEventRepository(PaymentEventModel);
// inithium:block:ecommerce:repository-instances:end
// inithium:block:storage:repository-instances:start
const assetRepository = createMongoAssetRepository(AssetModel);
// inithium:block:storage:repository-instances:end
// inithium:block:workshops:repository-instances:start
const workshopRepository = createMongoWorkshopRepository(WorkshopModel);
const workshopRegistrationRepository = createMongoWorkshopRegistrationRepository(WorkshopRegistrationModel);
// inithium:block:workshops:repository-instances:end
// inithium:block:events:repository-instances:start
const eventRepository = createMongoEventRepository(EventModel);
// inithium:block:events:repository-instances:end
// inithium:block:calendar:repository-instances:start
const calendarEntryRepository = createMongoCalendarEntryRepository(CalendarEntryModel);
const holidayOpeningRepository = createMongoHolidayOpeningRepository(HolidayOpeningModel);
// inithium:block:calendar:repository-instances:end
// inithium:anchor:repository-instances

export const mongoProvider: DbProvider = {
  name: 'MongoDB',
  connect: async (config: DbConfig) => {
    if (!config.uri) {
      throw new Error('MongoDB URI is required in DbConfig');
    }
    if (mongoose.connection.readyState >= 1) {
      return;
    }
    await mongoose.connect(config.uri);
  },
  disconnect: async () => {
    await mongoose.disconnect();
  },
  getUserRepository: (): UserRepository => userRepository,
  getPageRepository: (): PageRepository => pageRepository,
  getNotificationRepository: (): NotificationRepository => notificationRepository,
  getSettingRepository: (): SettingsRepository => settingsRepository,
  getPasswordResetTokenRepository: (): PasswordResetTokenRepository => passwordResetTokenRepository,
// inithium:block:gallery:members:start
  getGalleryRepository: (): GalleryRepository => galleryRepository,
// inithium:block:gallery:members:end
// inithium:block:contact:members:start
  getCommunicationRepository: (): CommunicationRepository => communicationRepository,
// inithium:block:contact:members:end
// inithium:block:staff:members:start
  getStaffRepository: (): StaffRepository => staffRepository,
// inithium:block:staff:members:end
// inithium:block:time:members:start
  getTimeEntryRepository: (): TimeEntryRepository => timeEntryRepository,
  getTimeEntryTypeRepository: (): TimeEntryTypeRepository => timeEntryTypeRepository,
  getTimeSettingsRepository: (): TimeSettingsRepository => timeSettingsRepository,
  getTimeAuditLogRepository: (): TimeAuditLogRepository => timeAuditLogRepository,
// inithium:block:time:members:end
// inithium:block:policy:members:start
  getPolicyRepository: (): PolicyRepository => policyRepository,
  getPolicyConsentRepository: (): PolicyConsentRepository => policyConsentRepository,
// inithium:block:policy:members:end
  getLedgerEntryRepository: (): LedgerEntryRepository => ledgerEntryRepository,
// inithium:block:classes:members:start
  getProgramRepository: (): ProgramRepository => programRepository,
  getCourseRepository: (): CourseRepository => courseRepository,
  getClassSectionRepository: (): ClassSectionRepository => classSectionRepository,
  getSchoolYearRepository: (): SchoolYearRepository => schoolYearRepository,
  getClassRegistrationRepository: (): ClassRegistrationRepository => classRegistrationRepository,
  getDropInRegistrationRepository: (): DropInRegistrationRepository => dropInRegistrationRepository,
  getClassCardTypeRepository: (): ClassCardTypeRepository => classCardTypeRepository,
  getClassCardRepository: (): ClassCardRepository => classCardRepository,
  getClassCardRedemptionRepository: (): ClassCardRedemptionRepository => classCardRedemptionRepository,
  getPrivateLessonRepository: (): PrivateLessonRepository => privateLessonRepository,
  getPrivateLessonExceptionRepository: (): PrivateLessonExceptionRepository => privateLessonExceptionRepository,
// inithium:block:classes:members:end
// inithium:block:children:members:start
  getChildRepository: (): ChildRepository => childRepository,
// inithium:block:children:members:end
// inithium:block:ecommerce:members:start
  getProductRepository: (): ProductRepository => productRepository,
  getCartRepository: (): CartRepository => cartRepository,
  getOrderRepository: (): OrderRepository => orderRepository,
  getDiscountRepository: (): DiscountRepository => discountRepository,
  getBillingSubscriptionRepository: (): BillingSubscriptionRepository => billingSubscriptionRepository,
  getShippingMethodRepository: (): ShippingMethodRepository => shippingMethodRepository,
  getPaymentCustomerRepository: (): PaymentCustomerRepository => paymentCustomerRepository,
  getPaymentEventRepository: (): PaymentEventRepository => paymentEventRepository,
// inithium:block:ecommerce:members:end
// inithium:block:storage:members:start
  getAssetRepository: (): AssetRepository => assetRepository,
// inithium:block:storage:members:end
// inithium:block:workshops:members:start
  getWorkshopRepository: (): WorkshopRepository => workshopRepository,
  getWorkshopRegistrationRepository: (): WorkshopRegistrationRepository => workshopRegistrationRepository,
// inithium:block:workshops:members:end
// inithium:block:events:members:start
  getEventRepository: (): EventRepository => eventRepository,
// inithium:block:events:members:end
// inithium:block:calendar:members:start
  getCalendarEntryRepository: (): CalendarEntryRepository => calendarEntryRepository,
  getHolidayOpeningRepository: (): HolidayOpeningRepository => holidayOpeningRepository,
// inithium:block:calendar:members:end
  // inithium:anchor:members
};
