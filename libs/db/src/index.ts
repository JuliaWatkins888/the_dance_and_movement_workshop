import { DbProvider, DbConfig } from './contracts/db-provider.contract';
import { CreatePageInput, FindManyPagesOptions, NavLocation, UpdatePageInput } from './contracts/page.contract';
import { CreateUserInput, FindManyUsersOptions, UpdateUserInput } from './contracts/user.contract';
import { UpsertSettingInput } from './contracts/settings.contract';
// inithium:block:gallery:imports:start
import {
  CreateGalleryImageInput,
  FindManyGalleryImagesOptions,
  FindPublishedGalleryImagesOptions,
  UpdateGalleryImageInput,
} from './contracts/gallery-image.contract';
// inithium:block:gallery:imports:end
// inithium:block:contact:imports:start
import { AddCommunicationMessageInput, CreateCommunicationInput, FindManyCommunicationsOptions } from './contracts/communication.contract';
// inithium:block:contact:imports:end
// inithium:block:staff:imports:start
import {
  CreateStaffInput,
  FindManyStaffOptions,
  UpdateStaffInput,
} from './contracts/staff.contract';
// inithium:block:staff:imports:end
// inithium:block:time:imports:start
import {
  CreateTimeEntryInput,
  FindEntriesForUsersInRangeOptions,
  FindEntriesInRangeOptions,
  UpdateTimeEntryInput,
} from './contracts/time-entry.contract';
import { CreateTimeEntryTypeInput, UpdateTimeEntryTypeInput } from './contracts/time-entry-type.contract';
import { UpdateTimeSettingsInput } from './contracts/time-settings.contract';
import { CreateTimeAuditLogInput } from './contracts/time-audit-log.contract';
// inithium:block:time:imports:end
// inithium:block:policy:imports:start
import {
  CreatePolicyCategoryInput,
  CreatePolicyItemInput,
  UpdatePolicyCategoryInput,
  UpdatePolicyItemInput,
} from './contracts/policy.contract';
// inithium:block:policy:imports:end
// inithium:block:classes:imports:start
import { CreateProgramInput, UpdateProgramInput } from './contracts/program.contract';
import { CreateCourseInput, FindCoursesOptions, UpdateCourseInput } from './contracts/course.contract';
import { CreateClassSectionInput, FindClassSectionsOptions, UpdateClassSectionInput } from './contracts/class-section.contract';
import { CreateSchoolYearInput, UpdateSchoolYearInput } from './contracts/school-year.contract';
// inithium:block:classes:imports:end
// inithium:block:children:imports:start
import { CreateChildInput, FindManyChildrenOptions, UpdateChildInput } from './contracts/child.contract';
// inithium:block:children:imports:end
// inithium:block:storage:imports:start
import { CreateAssetInput, ListAssetsForUserOptions } from './contracts/asset.contract';
// inithium:block:storage:imports:end
// inithium:block:workshops:imports:start
import { CreateWorkshopInput, UpdateWorkshopInput } from './contracts/workshop.contract';
// inithium:block:workshops:imports:end
// inithium:block:events:imports:start
import { CreateEventInput, UpdateEventInput } from './contracts/event.contract';
// inithium:block:events:imports:end
// inithium:block:calendar:imports:start
import { CreateCalendarEntryInput, UpdateCalendarEntryInput } from './contracts/calendar.contract';
// inithium:block:calendar:imports:end
// inithium:anchor:imports
import { activeProvider as defaultProvider } from './providers/active-provider';

let activeProvider: DbProvider = defaultProvider;

export const setDbProvider = (provider: DbProvider): void => {
  activeProvider = provider;
};

export const getDbProvider = (): DbProvider => activeProvider;

export const connectDatabase = async (config: DbConfig): Promise<void> => {
  await activeProvider.connect(config);
  console.log(`Successfully connected using [${activeProvider.name}] Database Provider`);
};

export const disconnectDatabase = async (): Promise<void> => {
  await activeProvider.disconnect();
};

export const getUserRepository = () => activeProvider.getUserRepository();
export const listUsers = (options: FindManyUsersOptions) => getUserRepository().findMany(options);
export const createUser = (input: CreateUserInput) => getUserRepository().create(input);
export const updateUser = (id: string, input: UpdateUserInput) => getUserRepository().update(id, input);
export const deleteUser = (id: string) => getUserRepository().delete(id);
export const getUserRegistrationsByDay = () => getUserRepository().countRegistrationsByDay();
export const countAllUsers = () => getUserRepository().countAll();
export const transferOwnership = (newOwnerId: string) => getUserRepository().transferOwnership(newOwnerId);
export const revokeUserSessions = (id: string) => getUserRepository().revokeSessions(id);
export const getPasswordResetTokenRepository = () => activeProvider.getPasswordResetTokenRepository();

export const getPageRepository = () => activeProvider.getPageRepository();
export const findPageByRoutePattern = (routePattern: string) =>
  getPageRepository().findByRoutePattern(routePattern);
export const findPageBySlug = (slug: string) => getPageRepository().findBySlug(slug);
export const findPagesByNavLocation = (location: NavLocation) =>
  getPageRepository().findByNavLocation(location);
export const findPublishedPages = () => getPageRepository().findPublished();
export const findPluginPages = () => getPageRepository().findPluginPages();
export const listPages = (options: FindManyPagesOptions) => getPageRepository().findMany(options);
export const createPage = (input: CreatePageInput) => getPageRepository().create(input);
export const updatePage = (id: string, input: UpdatePageInput) => getPageRepository().update(id, input);
export const deletePage = (id: string) => getPageRepository().delete(id);

export const getNotificationRepository = () => activeProvider.getNotificationRepository();
export const listNotificationsForUser = (userId: string, options?: { limit?: number }) =>
  getNotificationRepository().listForUser(userId, options);
export const countUnreadNotificationsForUser = (userId: string) =>
  getNotificationRepository().countUnreadForUser(userId);
export const markNotificationAsRead = (id: string, userId: string) =>
  getNotificationRepository().markAsRead(id, userId);
export const markAllNotificationsAsReadForUser = (userId: string) =>
  getNotificationRepository().markAllAsReadForUser(userId);
export const deleteNotificationForUser = (id: string, userId: string) =>
  getNotificationRepository().deleteForUser(id, userId);
export const deleteNotificationsByActionUrls = (actionUrls: string[]) =>
  getNotificationRepository().deleteByActionUrls(actionUrls);

export const getSettingsRepository = () => activeProvider.getSettingRepository();
export const listSettings = () => getSettingsRepository().findAll();
// Returns null when nothing has been saved for this key yet - callers fall back to their own
// default, the same merge logic the CMS Settings module itself uses against its definitions.
export const getSetting = (key: string) => getSettingsRepository().findByKey(key);
export const upsertSetting = (input: UpsertSettingInput) => getSettingsRepository().upsert(input);

// inithium:block:gallery:repositories:start
export const getGalleryRepository = () => activeProvider.getGalleryRepository();
export const listGalleryImages = (options: FindManyGalleryImagesOptions) => getGalleryRepository().findMany(options);
export const listPublishedGalleryImages = (options: FindPublishedGalleryImagesOptions) =>
  getGalleryRepository().findPublished(options);
export const getGalleryImageById = (id: string) => getGalleryRepository().findById(id);
export const createGalleryImage = (input: CreateGalleryImageInput) => getGalleryRepository().create(input);
export const updateGalleryImage = (id: string, input: UpdateGalleryImageInput) =>
  getGalleryRepository().update(id, input);
export const deleteGalleryImage = (id: string) => getGalleryRepository().delete(id);

// inithium:block:gallery:repositories:end
// inithium:block:contact:repositories:start
export const getCommunicationRepository = () => activeProvider.getCommunicationRepository();
export const listCommunications = (options: FindManyCommunicationsOptions) =>
  getCommunicationRepository().findMany(options);
export const getCommunicationById = (id: string) => getCommunicationRepository().findById(id);
export const listCommunicationsForUser = (submitterUserId: string) =>
  getCommunicationRepository().findForUser(submitterUserId);
export const createCommunication = (input: CreateCommunicationInput) => getCommunicationRepository().create(input);
export const addCommunicationMessage = (id: string, input: AddCommunicationMessageInput) =>
  getCommunicationRepository().addMessage(id, input);
export const deleteCommunication = (id: string) => getCommunicationRepository().delete(id);

// inithium:block:contact:repositories:end
// inithium:block:staff:repositories:start
export const getStaffRepository = () => activeProvider.getStaffRepository();
export const listStaff = (options: FindManyStaffOptions) => getStaffRepository().findMany(options);
export const getStaffById = (id: string) => getStaffRepository().findById(id);
export const getStaffByUserId = (userId: string) => getStaffRepository().findByUserId(userId);
export const listStaffUserIds = () => getStaffRepository().listUserIds();
export const createStaff = (input: CreateStaffInput) => getStaffRepository().create(input);
export const updateStaff = (id: string, input: UpdateStaffInput) => getStaffRepository().update(id, input);
export const deleteStaff = (id: string) => getStaffRepository().delete(id);

// inithium:block:staff:repositories:end
// inithium:block:time:repositories:start
export const getTimeEntryRepository = () => activeProvider.getTimeEntryRepository();
export const findTimeEntryById = (id: string) => getTimeEntryRepository().findById(id);
export const findOpenTimeEntryByUserId = (userId: string) => getTimeEntryRepository().findOpenByUserId(userId);
export const listTimeEntriesInRange = (options: FindEntriesInRangeOptions) =>
  getTimeEntryRepository().findManyInRange(options);
export const listTimeEntriesForUsersInRange = (options: FindEntriesForUsersInRangeOptions) =>
  getTimeEntryRepository().findManyForUsersInRange(options);
export const findOverlappingTimeEntries = (userId: string, startAt: Date, endAt: Date | undefined, excludeId?: string) =>
  getTimeEntryRepository().findOverlapping(userId, startAt, endAt, excludeId);
export const countTimeEntriesByTypeId = (typeId: string) => getTimeEntryRepository().countByTypeId(typeId);
export const createTimeEntry = (input: CreateTimeEntryInput) => getTimeEntryRepository().create(input);
export const updateTimeEntry = (id: string, input: UpdateTimeEntryInput) => getTimeEntryRepository().update(id, input);
export const deleteTimeEntry = (id: string) => getTimeEntryRepository().delete(id);
export const deleteTimeEntriesInRange = (from: Date, to: Date) => getTimeEntryRepository().deleteInRange(from, to);

export const getTimeEntryTypeRepository = () => activeProvider.getTimeEntryTypeRepository();
// Self-seeding: the very first caller to ever ask for entry types (an employee's clock-in
// screen, or the settings admin screen) gets "General" for free. There is no main.ts boot hook
// available to plugins (see this plugin's db-provider.contract.ts fragment header note) - this
// mirrors the same lazy-provisioning idea the auto-clockout sweep already needs for a different
// one-time-default problem.
export const listTimeEntryTypes = async () => {
  const types = await getTimeEntryTypeRepository().findAll();
  if (types.length > 0) return types;
  const seeded = await getTimeEntryTypeRepository().create({ label: 'General', order: 0 });
  return [seeded];
};
export const findTimeEntryTypeById = (id: string) => getTimeEntryTypeRepository().findById(id);
export const countTimeEntryTypes = () => getTimeEntryTypeRepository().countAll();
export const createTimeEntryType = (input: CreateTimeEntryTypeInput) => getTimeEntryTypeRepository().create(input);
export const updateTimeEntryType = (id: string, input: UpdateTimeEntryTypeInput) =>
  getTimeEntryTypeRepository().update(id, input);
export const deleteTimeEntryType = (id: string) => getTimeEntryTypeRepository().delete(id);

export const getTimeSettingsRepository = () => activeProvider.getTimeSettingsRepository();
// Same self-seeding idea as listTimeEntryTypes above - the first read ever made creates the
// singleton with defaults rather than requiring a boot hook this plugin has no access to.
export const getTimeSettings = async () => (await getTimeSettingsRepository().get()) ?? getTimeSettingsRepository().upsert({});
export const updateTimeSettings = (input: UpdateTimeSettingsInput) => getTimeSettingsRepository().upsert(input);

export const getTimeAuditLogRepository = () => activeProvider.getTimeAuditLogRepository();
export const createTimeAuditLog = (input: CreateTimeAuditLogInput) => getTimeAuditLogRepository().create(input);
export const listTimeAuditLogByEntryId = (entryId: string) => getTimeAuditLogRepository().findByEntryId(entryId);
export const deleteTimeAuditLogsByEntryIds = (entryIds: string[]) => getTimeAuditLogRepository().deleteByEntryIds(entryIds);

// inithium:block:time:repositories:end
// inithium:block:policy:repositories:start
export const getPolicyRepository = () => activeProvider.getPolicyRepository();
export const listPolicyCategories = () => getPolicyRepository().findAll();
export const getPolicyCategoryById = (id: string) => getPolicyRepository().findCategoryById(id);
export const createPolicyCategory = (input: CreatePolicyCategoryInput) => getPolicyRepository().createCategory(input);
export const updatePolicyCategory = (id: string, input: UpdatePolicyCategoryInput) =>
  getPolicyRepository().updateCategory(id, input);
export const deletePolicyCategory = (id: string) => getPolicyRepository().deleteCategory(id);
export const createPolicyItem = (categoryId: string, input: CreatePolicyItemInput) =>
  getPolicyRepository().createItem(categoryId, input);
export const updatePolicyItem = (categoryId: string, itemId: string, input: UpdatePolicyItemInput) =>
  getPolicyRepository().updateItem(categoryId, itemId, input);
export const deletePolicyItem = (categoryId: string, itemId: string) =>
  getPolicyRepository().deleteItem(categoryId, itemId);
export const getPolicyConsentRepository = () => activeProvider.getPolicyConsentRepository();

// inithium:block:policy:repositories:end
export const getLedgerEntryRepository = () => activeProvider.getLedgerEntryRepository();
// inithium:block:classes:repositories:start
export const getProgramRepository = () => activeProvider.getProgramRepository();
export const listPrograms = () => getProgramRepository().findAll();
export const getProgramById = (id: string) => getProgramRepository().findById(id);
export const createProgram = (input: CreateProgramInput) => getProgramRepository().create(input);
export const updateProgram = (id: string, input: UpdateProgramInput) => getProgramRepository().update(id, input);
export const deleteProgram = (id: string) => getProgramRepository().delete(id);

export const getCourseRepository = () => activeProvider.getCourseRepository();
export const listCourses = (options?: FindCoursesOptions) => getCourseRepository().findAll(options);
export const getCourseById = (id: string) => getCourseRepository().findById(id);
export const getCourseBySlug = (slug: string) => getCourseRepository().findBySlug(slug);
export const createCourse = (input: CreateCourseInput) => getCourseRepository().create(input);
export const updateCourse = (id: string, input: UpdateCourseInput) => getCourseRepository().update(id, input);
export const deleteCourse = (id: string) => getCourseRepository().delete(id);

export const getClassSectionRepository = () => activeProvider.getClassSectionRepository();
export const listClassSections = (options?: FindClassSectionsOptions) => getClassSectionRepository().findAll(options);
export const getClassSectionById = (id: string) => getClassSectionRepository().findById(id);
export const createClassSection = (input: CreateClassSectionInput) => getClassSectionRepository().create(input);
export const updateClassSection = (id: string, input: UpdateClassSectionInput) =>
  getClassSectionRepository().update(id, input);
export const deleteClassSection = (id: string) => getClassSectionRepository().delete(id);

export const getClassRegistrationRepository = () => activeProvider.getClassRegistrationRepository();
export const getDropInRegistrationRepository = () => activeProvider.getDropInRegistrationRepository();
export const getClassCardTypeRepository = () => activeProvider.getClassCardTypeRepository();
export const getClassCardRepository = () => activeProvider.getClassCardRepository();
export const getClassCardRedemptionRepository = () => activeProvider.getClassCardRedemptionRepository();
export const getPrivateLessonRepository = () => activeProvider.getPrivateLessonRepository();
export const getPrivateLessonExceptionRepository = () => activeProvider.getPrivateLessonExceptionRepository();

export const getSchoolYearRepository = () => activeProvider.getSchoolYearRepository();
export const listSchoolYears = () => getSchoolYearRepository().findAll();
export const getSchoolYearById = (id: string) => getSchoolYearRepository().findById(id);
export const createSchoolYear = (input: CreateSchoolYearInput) => getSchoolYearRepository().create(input);
export const updateSchoolYear = (id: string, input: UpdateSchoolYearInput) => getSchoolYearRepository().update(id, input);
export const deleteSchoolYear = (id: string) => getSchoolYearRepository().delete(id);

// inithium:block:classes:repositories:end
// inithium:block:children:repositories:start
export const getChildRepository = () => activeProvider.getChildRepository();
export const listChildren = (options: FindManyChildrenOptions) => getChildRepository().findMany(options);
export const getChildById = (id: string) => getChildRepository().findById(id);
export const listChildrenByParentUserId = (parentUserId: string) => getChildRepository().findByParentUserId(parentUserId);
export const createChild = (input: CreateChildInput) => getChildRepository().create(input);
export const updateChild = (id: string, input: UpdateChildInput) => getChildRepository().update(id, input);
export const deleteChild = (id: string) => getChildRepository().delete(id);
export const getChildrenCreatedByDay = () => getChildRepository().countCreatedByDay();

// inithium:block:children:repositories:end
// inithium:block:ecommerce:repositories:start
// Ecommerce data access is exposed as repository getters only - the rules around carts, orders,
// and subscriptions live in @inithium/ecommerce, which is the intended entry point.
export const getProductRepository = () => activeProvider.getProductRepository();
export const getCartRepository = () => activeProvider.getCartRepository();
export const getOrderRepository = () => activeProvider.getOrderRepository();
export const getDiscountRepository = () => activeProvider.getDiscountRepository();
export const getBillingSubscriptionRepository = () => activeProvider.getBillingSubscriptionRepository();
export const getShippingMethodRepository = () => activeProvider.getShippingMethodRepository();
export const getPaymentCustomerRepository = () => activeProvider.getPaymentCustomerRepository();
export const getPaymentEventRepository = () => activeProvider.getPaymentEventRepository();

// inithium:block:ecommerce:repositories:end
// inithium:block:storage:repositories:start
export const getAssetRepository = () => activeProvider.getAssetRepository();
export const createAsset = (input: CreateAssetInput) => getAssetRepository().create(input);
export const getAssetById = (id: string) => getAssetRepository().findById(id);
export const deleteAsset = (id: string) => getAssetRepository().delete(id);
export const listAssetsForUser = (userId: string, options?: ListAssetsForUserOptions) =>
  getAssetRepository().listForUser(userId, options);

// inithium:block:storage:repositories:end
// inithium:block:workshops:repositories:start
export const getWorkshopRepository = () => activeProvider.getWorkshopRepository();
export const listWorkshops = () => getWorkshopRepository().findAll();
export const getWorkshopById = (id: string) => getWorkshopRepository().findById(id);
export const getWorkshopBySlug = (slug: string) => getWorkshopRepository().findBySlug(slug);
export const createWorkshop = (input: CreateWorkshopInput) => getWorkshopRepository().create(input);
export const updateWorkshop = (id: string, input: UpdateWorkshopInput) => getWorkshopRepository().update(id, input);
export const deleteWorkshop = (id: string) => getWorkshopRepository().delete(id);

export const getWorkshopRegistrationRepository = () => activeProvider.getWorkshopRegistrationRepository();

// inithium:block:workshops:repositories:end
// inithium:block:events:repositories:start
export const getEventRepository = () => activeProvider.getEventRepository();
export const listEvents = () => getEventRepository().findAll();
export const getEventById = (id: string) => getEventRepository().findById(id);
export const getEventBySlug = (slug: string) => getEventRepository().findBySlug(slug);
export const createEvent = (input: CreateEventInput) => getEventRepository().create(input);
export const updateEvent = (id: string, input: UpdateEventInput) => getEventRepository().update(id, input);
export const deleteEvent = (id: string) => getEventRepository().delete(id);

// inithium:block:events:repositories:end
// inithium:block:calendar:repositories:start
export const getCalendarEntryRepository = () => activeProvider.getCalendarEntryRepository();
export const listCalendarEntries = () => getCalendarEntryRepository().findAll();
export const listCalendarEntriesOverlapping = (from: Date, to: Date) => getCalendarEntryRepository().findOverlapping(from, to);
export const getCalendarEntryById = (id: string) => getCalendarEntryRepository().findById(id);
export const createCalendarEntry = (input: CreateCalendarEntryInput) => getCalendarEntryRepository().create(input);
export const updateCalendarEntry = (id: string, input: UpdateCalendarEntryInput) => getCalendarEntryRepository().update(id, input);
export const deleteCalendarEntry = (id: string) => getCalendarEntryRepository().delete(id);

export const getHolidayOpeningRepository = () => activeProvider.getHolidayOpeningRepository();
export const listHolidayOpenings = (from: Date, to: Date) => getHolidayOpeningRepository().findInRange(from, to);
export const openStudioOnHoliday = (date: Date, holidayKey: string) => getHolidayOpeningRepository().open(date, holidayKey);
export const closeStudioOnHoliday = (date: Date) => getHolidayOpeningRepository().close(date);

// inithium:block:calendar:repositories:end
// inithium:anchor:repositories

export type { DbProvider, DbConfig } from './contracts/db-provider.contract';
export type { PaginatedResult } from './contracts/pagination.contract';
export type {
  UserRepository,
  UserEntity,
  CreateUserInput,
  UpdateUserInput,
  UserSearchField,
  FindManyUsersOptions,
  UserRegistrationCount,
  Role,
  CapabilityOverrides,
} from './contracts/user.contract';
export { CORE_ROLES, AVATAR_VARIANTS, AVATAR_SHAPES, DEFAULT_AVATAR_CONFIG } from './contracts/user.contract';
export type {
  PasswordResetTokenEntity,
  CreatePasswordResetTokenInput,
  PasswordResetTokenRepository,
} from './contracts/password-reset-token.contract';
export type {
  AvatarVariant,
  AvatarShape,
  AvatarColor,
  AvatarStyleConfig,
  AvatarDicebearConfig,
  AvatarConfig,
  UserProfileBannerConfig,
} from './contracts/user.contract';
export { NAV_LOCATIONS, PAGE_LAYOUT_TEMPLATES } from './contracts/page.contract';
export type {
  PageEntity,
  CreatePageInput,
  UpdatePageInput,
  PageRepository,
  PageAccessConfig,
  PageAnimationConfig,
  PageColorConfig,
  PageNavigationConfig,
  PageSeoConfig,
  NavLocation,
  PageLayoutTemplate,
  PageSearchField,
  FindManyPagesOptions,
} from './contracts/page.contract';
export type { NotificationEntity, CreateNotificationInput, NotificationRepository } from './contracts/notification.contract';
export { SETTING_TYPES } from './contracts/settings.contract';
export type { SettingType, SettingEntity, SettingImageValue, UpsertSettingInput, SettingsRepository } from './contracts/settings.contract';
// inithium:block:gallery:type-exports:start
export { GALLERY_IMAGE_SOURCE_TYPES } from './contracts/gallery-image.contract';
export type {
  GalleryImageEntity,
  CreateGalleryImageInput,
  UpdateGalleryImageInput,
  GalleryImageSourceType,
  GalleryImageSearchField,
  FindManyGalleryImagesOptions,
  FindPublishedGalleryImagesOptions,
  GalleryRepository,
} from './contracts/gallery-image.contract';
// inithium:block:gallery:type-exports:end
// inithium:block:contact:type-exports:start
export type {
  CommunicationEntity,
  CommunicationMessage,
  CommunicationAuthorRole,
  CreateCommunicationInput,
  AddCommunicationMessageInput,
  CommunicationSearchField,
  FindManyCommunicationsOptions,
  CommunicationRepository,
} from './contracts/communication.contract';
// inithium:block:contact:type-exports:end
// inithium:block:staff:type-exports:start
export { STAFF_PHOTO_SOURCE_TYPES } from './contracts/staff.contract';
export type {
  StaffEntity,
  CreateStaffInput,
  UpdateStaffInput,
  StaffPhotoSourceType,
  StaffSearchField,
  FindManyStaffOptions,
  StaffRepository,
} from './contracts/staff.contract';
// inithium:block:staff:type-exports:end
// inithium:block:time:type-exports:start
export { TIME_AUDIT_ACTIONS } from './contracts/time-audit-log.contract';
export type {
  TimeEntryEntity,
  CreateTimeEntryInput,
  UpdateTimeEntryInput,
  FindEntriesInRangeOptions,
  FindEntriesForUsersInRangeOptions,
  DeleteInRangeResult,
  TimeEntryRepository,
} from './contracts/time-entry.contract';
export type {
  TimeEntryTypeEntity,
  CreateTimeEntryTypeInput,
  UpdateTimeEntryTypeInput,
  TimeEntryTypeRepository,
} from './contracts/time-entry-type.contract';
export type { TimeSettingsEntity, UpdateTimeSettingsInput, TimeSettingsRepository } from './contracts/time-settings.contract';
export type {
  TimeAuditAction,
  TimeEntrySnapshot,
  TimeAuditLogEntity,
  CreateTimeAuditLogInput,
  TimeAuditLogRepository,
} from './contracts/time-audit-log.contract';
// inithium:block:time:type-exports:end
// inithium:block:policy:type-exports:start
export type {
  PolicyCategoryEntity,
  PolicyItemEntity,
  CreatePolicyCategoryInput,
  UpdatePolicyCategoryInput,
  CreatePolicyItemInput,
  UpdatePolicyItemInput,
  PolicyRepository,
} from './contracts/policy.contract';
export type {
  PolicyConsentEntity,
  PolicyConsentMethod,
  PolicyConsentRepository,
  PolicySnapshotCategory,
  PolicySnapshotItem,
  CreatePolicyConsentInput,
} from './contracts/policy-consent.contract';
export { hashPolicies, toPolicySnapshot } from './utils/policy-version';
// inithium:block:policy:type-exports:end
export type {
  CreateLedgerEntryInput,
  FindLedgerPaymentsOptions,
  LedgerAllocation,
  LedgerChargeCategory,
  LedgerEntryEntity,
  LedgerEntryKind,
  LedgerEntryRepository,
  LedgerEntrySource,
  LedgerPaymentMethod,
  LedgerUserBalance,
  VoidLedgerEntryInput,
} from './contracts/ledger-entry.contract';
export {
  LEDGER_CHARGE_CATEGORIES,
  LEDGER_ENTRY_KINDS,
  LEDGER_ENTRY_SOURCES,
  LEDGER_PAYMENT_METHODS,
  STAFF_LEDGER_PAYMENT_METHODS,
} from './contracts/ledger-entry.contract';
export { autoApply, computeBalance, ledgerPosition, openCharges } from './utils/ledger';
export type { LedgerBalanceEntry, LedgerPosition, OpenCharge } from './utils/ledger';
// inithium:block:classes:type-exports:start
export type {
  ProgramEntity,
  CreateProgramInput,
  UpdateProgramInput,
  ProgramRepository,
  ProgramBannerConfig,
  ProgramImageSourceType,
} from './contracts/program.contract';
export { PROGRAM_IMAGE_SOURCE_TYPES } from './contracts/program.contract';
export { COURSE_LEVELS } from './contracts/course.contract';
export type {
  CourseEntity,
  CourseLevel,
  CreateCourseInput,
  UpdateCourseInput,
  FindCoursesOptions,
  CourseRepository,
} from './contracts/course.contract';
export { DAYS_OF_WEEK } from './contracts/class-section.contract';
export type {
  ClassSectionEntity,
  DayOfWeek,
  CreateClassSectionInput,
  UpdateClassSectionInput,
  FindClassSectionsOptions,
  ClassSectionRepository,
} from './contracts/class-section.contract';
export type {
  SchoolYearEntity,
  SemesterEntity,
  SemesterInput,
  CreateSchoolYearInput,
  UpdateSchoolYearInput,
  SchoolYearRepository,
} from './contracts/school-year.contract';
export {
  SEMESTER_DISCOUNT_PERCENT,
  YEAR_DISCOUNT_PERCENT,
  applyDiscount,
  countMonthsTouched,
  ledgerTuitionAccessEndsAt,
  ledgerTuitionMonths,
  toBillingMonth,
  resolveClassPlanOptions,
  resolveSectionSemesters,
  sortSemesters,
} from './utils/class-pricing';
export type {
  ClassPlanKind,
  ClassPlanOption,
  ClassPlanInput,
  LedgerTuitionInput,
  LedgerTuitionMonth,
  LedgerTuitionTermsInput,
} from './utils/class-pricing';
export {
  SELF_ENROLL_MIN_AGE_YEARS,
  ageInMonths,
  ageInYears,
  coveragesOverlap,
  isAgeEligible,
  isSelfEnrollable,
  nextClassDay,
  resolveMonthlySchedule,
  resolvePlanCoverage,
} from './utils/class-eligibility';
export type { MonthlySchedule, PlanCoverage } from './utils/class-eligibility';
export { WITHDRAWAL_LOCKED_MESSAGE, WITHDRAWAL_LOCK_MIN_AGE_YEARS, isWithdrawalLocked } from './utils/class-withdrawal';
export type { WithdrawalLockInput } from './utils/class-withdrawal';
export { CLASS_BILLING_MODES, CLASS_REGISTRATION_STATUSES } from './contracts/class-registration.contract';
export {
  attendeeKey,
  describeAttendee,
  findOverlappingRegistration,
  listEligibleAttendees,
  listSectionRegistrationsOn,
  releaseExpiredClassSeats,
  resolveEligibleAttendee,
} from './class-registrations/class-registration.rules';
export type { AttendeeRef, AttendeeResolution } from './class-registrations/class-registration.rules';
export { checkDropInDate, listOpenDropInDates, resolveHolidays, resolveStudioClosedDateKeys } from './class-registrations/drop-in.rules';
export type { DropInDateCheck, ResolvedHoliday } from './class-registrations/drop-in.rules';
export { DROP_IN_STATUSES } from './contracts/drop-in-registration.contract';
export { CLASS_CARD_REDEMPTION_STATUSES, CLASS_CARD_STATUSES } from './contracts/class-card.contract';
export type {
  ClassCardEntity,
  ClassCardRedemptionEntity,
  ClassCardRedemptionRepository,
  ClassCardRedemptionStatus,
  ClassCardRepository,
  ClassCardStatus,
  ClassCardTypeEntity,
  ClassCardTypeRepository,
  CreateClassCardInput,
  CreateClassCardRedemptionInput,
  CreateClassCardTypeInput,
  UpdateClassCardTypeInput,
} from './contracts/class-card.contract';
export type {
  CreateDropInRegistrationInput,
  DropInRegistrationEntity,
  DropInRegistrationRepository,
  DropInStatus,
} from './contracts/drop-in-registration.contract';
export {
  addDaysToKey,
  countDaysBetweenKeys,
  dateKeyToUtc,
  dayOfWeekOfKey,
  eachDateKey,
  isValidDateKey,
  sectionSessionDateKeys,
  studioClosedDateKeys,
  toDateKey,
} from './utils/class-sessions';
export { zonedDateKey, zonedWallTimeToUtc, zonedYearBoundsToUtc } from './utils/zoned-time';
export {
  expandPrivateLesson,
  isPrivateLessonScheduledOn,
  privateLessonDateKeys,
  privateLessonFirstDateKey,
} from './utils/private-lesson-sessions';
export type { ExpandableLesson, LessonException, PrivateLessonOccurrence, PrivateLessonOccurrenceStatus } from './utils/private-lesson-sessions';
export { PRIVATE_LESSON_EXCEPTION_KINDS, PRIVATE_LESSON_STATUSES } from './contracts/private-lesson.contract';
export type {
  CreatePrivateLessonExceptionInput,
  CreatePrivateLessonInput,
  OncePrivateLessonSchedule,
  PrivateLessonEntity,
  PrivateLessonExceptionEntity,
  PrivateLessonExceptionKind,
  PrivateLessonExceptionRepository,
  PrivateLessonRepository,
  PrivateLessonSchedule,
  PrivateLessonStatus,
  UpdatePrivateLessonInput,
  WeeklyPrivateLessonSchedule,
} from './contracts/private-lesson.contract';
export type {
  ClassAttendee,
  ClassBillingMode,
  LedgerTuitionTerms,
  ClassRegistrationEntity,
  ClassRegistrationStatus,
  CreateClassRegistrationInput,
  UpdateClassRegistrationInput,
  ClassRegistrationRepository,
} from './contracts/class-registration.contract';
// inithium:block:classes:type-exports:end
// inithium:block:children:type-exports:start
export { CHILD_GENDERS } from './contracts/child.contract';
export type {
  ChildEntity,
  CreateChildInput,
  UpdateChildInput,
  ChildGender,
  ChildSearchField,
  ChildAccountCount,
  FindManyChildrenOptions,
  ChildRepository,
} from './contracts/child.contract';
// inithium:block:children:type-exports:end
// inithium:block:ecommerce:type-exports:start
export { BILLING_INTERVALS } from './contracts/commerce.contract';
export type {
  BillingInterval,
  RecurringSchedule,
  ProductBilling,
  LineOptions,
  PostalAddress,
} from './contracts/commerce.contract';
export { PRODUCT_IMAGE_SOURCE_TYPES } from './contracts/product.contract';
export type {
  ProductEntity,
  ProductOption,
  ProductVariant,
  ProductImageSourceType,
  ProductSearchField,
  CreateProductInput,
  UpdateProductInput,
  FindManyProductsOptions,
  FindPublishedProductsOptions,
  ProductRepository,
} from './contracts/product.contract';
export type { CartEntity, CartLine, SaveCartInput, CartRepository } from './contracts/cart.contract';
export { ORDER_STATUSES, ORDER_KINDS } from './contracts/order.contract';
export type {
  OrderEntity,
  OrderLine,
  OrderLineBilling,
  OrderTotals,
  OrderDiscountSnapshot,
  OrderShippingSnapshot,
  OrderPaymentInfo,
  OrderStatus,
  OrderStatusChange,
  OrderKind,
  CreateOrderInput,
  UpdateOrderInput,
  FindManyOrdersOptions,
  FindOrdersForExportOptions,
  SalesAggregationOptions,
  SalesBucket,
  SalesTotals,
  OrderRepository,
} from './contracts/order.contract';
export { DISCOUNT_KINDS, DISCOUNT_SCOPES, DISCOUNT_BILLING_TARGETS, DISCOUNT_DURATIONS } from './contracts/discount.contract';
export type {
  DiscountEntity,
  DiscountKind,
  DiscountScope,
  DiscountBillingTarget,
  DiscountDuration,
  DiscountTarget,
  DiscountSearchField,
  CreateDiscountInput,
  UpdateDiscountInput,
  FindManyDiscountsOptions,
  DiscountRepository,
} from './contracts/discount.contract';
export { BILLING_SUBSCRIPTION_STATUSES, BILLING_SUBSCRIPTION_LINE_STATUSES } from './contracts/billing-subscription.contract';
export { PAYMENT_EVENT_STATUSES } from './contracts/payment-event.contract';
export type {
  BillingSubscriptionEntity,
  BillingSubscriptionLine,
  BillingSubscriptionStatus,
  BillingSubscriptionLineStatus,
  CreateBillingSubscriptionInput,
  UpdateBillingSubscriptionInput,
  FindManyBillingSubscriptionsOptions,
  BillingSubscriptionRepository,
} from './contracts/billing-subscription.contract';
export type {
  ShippingMethodEntity,
  CreateShippingMethodInput,
  UpdateShippingMethodInput,
  ShippingMethodRepository,
} from './contracts/shipping-method.contract';
export type {
  PaymentCustomerEntity,
  CreatePaymentCustomerInput,
  PaymentCustomerRepository,
} from './contracts/payment-customer.contract';
export type {
  PaymentEventEntity,
  PaymentEventOutcome,
  PaymentEventRepository,
  PaymentEventStatus,
  FindManyPaymentEventsOptions,
} from './contracts/payment-event.contract';
// inithium:block:ecommerce:type-exports:end
// inithium:block:storage:type-exports:start
export type { AssetEntity, CreateAssetInput, AssetRepository, ListAssetsForUserOptions } from './contracts/asset.contract';
// inithium:block:storage:type-exports:end
// inithium:block:workshops:type-exports:start
export { WORKSHOP_IMAGE_SOURCE_TYPES } from './contracts/workshop.contract';
export type {
  WorkshopEntity,
  WorkshopDayEntity,
  WorkshopDayInput,
  WorkshopInstructor,
  WorkshopImageSourceType,
  WorkshopBannerConfig,
  CreateWorkshopInput,
  UpdateWorkshopInput,
  WorkshopRepository,
} from './contracts/workshop.contract';
export type {
  WorkshopRegistrationEntity,
  CreateWorkshopRegistrationInput,
  WorkshopRegistrationRepository,
} from './contracts/workshop-registration.contract';
export { isWorkshopRegistrationOpen, resolveWorkshopPrice, workshopEndsAt, workshopRegistrationClosesAt } from './utils/workshop-pricing';
export type { WorkshopPrice } from './utils/workshop-pricing';
export { findRegisteredWorkshopDays } from './workshop-registrations/workshop-registration.rules';
// inithium:block:workshops:type-exports:end
// inithium:block:events:type-exports:start
export { EVENT_BULK_DISCOUNT_KINDS, EVENT_IMAGE_SOURCE_TYPES } from './contracts/event.contract';
export type {
  EventEntity,
  EventTicketTypeEntity,
  EventTicketTypeInput,
  EventBulkDiscount,
  EventBulkDiscountKind,
  EventImageSourceType,
  EventBannerConfig,
  CreateEventInput,
  UpdateEventInput,
  EventRepository,
} from './contracts/event.contract';
export { eventSalesCloseAt, isBulkDiscountReached, isEventOnSale, resolveEventTicketPrice } from './utils/event-pricing';
// inithium:block:events:type-exports:end
// inithium:block:calendar:type-exports:start
export type {
  CalendarEntryEntity,
  CreateCalendarEntryInput,
  UpdateCalendarEntryInput,
  CalendarEntryRepository,
  HolidayOpeningEntity,
  HolidayOpeningRepository,
} from './contracts/calendar.contract';
export { findFederalHoliday, listFederalHolidays, listFederalHolidaysBetween } from './utils/us-federal-holidays';
export type { FederalHoliday } from './utils/us-federal-holidays';
// inithium:block:calendar:type-exports:end
// inithium:anchor:type-exports
export { ensureSeededPages } from './page-seeds/ensureSeededPages';
export { pruneOrphanedPluginPages } from './page-seeds/pruneOrphanedPluginPages';
export { ensureSeededSettings } from './settings-seeds/ensureSeededSettings';
export { ensureOwnerBootstrap, isOwnerBootstrapEmail } from './bootstrap/ensureOwnerBootstrap';
export { ensureSeededPolicies } from './policy-seeds/ensureSeededPolicies';
export { ensureSeededClassCatalog } from './class-seeds/ensureSeededClassCatalog';
export { mongoProvider } from './providers/mongo/mongo.provider';
