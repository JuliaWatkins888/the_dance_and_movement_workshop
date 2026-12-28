export { baseApi } from './baseApi';
export {
  pageApi,
  useGetPageByRouteQuery,
  useGetNavPagesQuery,
  useListPagesQuery,
  useUpdatePageMutation,
} from './endpoints/page.endpoints';
export type { PageSearchField, ListPagesParams, ListPagesResult, UpdatePageInput } from './endpoints/page.endpoints';
export { usePageParams } from './usePageParams';
export { authApi, useGetMeQuery, useLoginMutation, useRegisterMutation } from './endpoints/auth.endpoints';
export type { AuthUser, LoginCredentials, RegisterInput, AuthResponse } from './endpoints/auth.endpoints';
export {
  passwordResetApi,
  useGetPasswordResetAvailabilityQuery,
  useRequestPasswordResetMutation,
  useResetPasswordMutation,
  useSendPasswordResetEmailMutation,
} from './endpoints/password-reset.endpoints';
export type { ResetPasswordInput } from './endpoints/password-reset.endpoints';
export { ACCESS_TOKEN_STORAGE_KEY, getStoredAccessToken, setStoredAccessToken } from './tokenStorage';
export { isRateLimitedError, RATE_LIMITED_MESSAGE } from './rateLimit';

export { presenceApi, useGetUserPresenceQuery } from './endpoints/presence.endpoints';
export { usePresence } from './realtime/usePresence';
export type { UsePresenceOptions } from './realtime/usePresence';
export {
  connectRealtimeClient,
  disconnectRealtimeClient,
  getRealtimeConnectionStatus,
  subscribeToRealtimeStatus,
  subscribeToRealtimeChannel,
  setPresenceStatus,
} from './realtime/realtimeClientStore';
export type { RealtimeConnectionStatus } from './realtime/realtimeClientStore';
export { useRealtimeConnectionStatus } from './realtime/useRealtimeConnectionStatus';
export type { PresenceStatus, PresenceRecord } from '@inithium/realtime';

export {
  notificationsApi,
  useGetNotificationsQuery,
  useGetUnreadNotificationCountQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
  useDeleteNotificationMutation,
} from './endpoints/notifications.endpoints';
export { useNotificationCenter } from './notifications/useNotificationCenter';
export type { UseNotificationCenterOptions, UseNotificationCenterResult } from './notifications/useNotificationCenter';
export type { NotificationEntity } from '@inithium/notifications';

export {
  usersApi,
  useListUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useUpdateUserPermissionsMutation,
  useTransferOwnershipMutation,
  useGetUserRegistrationsOverTimeQuery,
} from './endpoints/users.endpoints';
export type {
  AdminUser,
  UserSearchField,
  ListUsersParams,
  ListUsersResult,
  CreateUserInput,
  UpdateUserInput,
  UpdateUserPermissionsInput,
  UserRegistrationCount,
} from './endpoints/users.endpoints';

export {
  settingsApi,
  useListSettingsQuery,
  useUpsertSettingMutation,
  useGetPublicSettingQuery,
  useAppName,
  useShowPersistentNotificationCenter,
  useIsProfileEnabled,
  useIsDarkModeFeatureEnabled,
  useCustomBrandColors,
  usePublicImageSetting,
  SETTING_TYPES,
} from './endpoints/settings.endpoints';
export type {
  SettingType,
  SettingEntity,
  UpsertSettingInput,
  SettingImageValue,
  CustomBrandColorSettings,
} from './endpoints/settings.endpoints';

export {
  profileApi,
  useGetProfileQuery,
  useUpdateMyProfileMutation,
  useVerifyCurrentPasswordMutation,
  useChangePasswordMutation,
  useToggleDarkModeMutation,
} from './endpoints/profile.endpoints';
export type { ProfileDto, UpdateMyProfileInput, ChangePasswordInput } from './endpoints/profile.endpoints';

// inithium:block:gallery:exports:start
export {
  galleryApi,
  useListPublishedGalleryImagesQuery,
  useListGalleryImagesAdminQuery,
  useCreateGalleryImageMutation,
  useUpdateGalleryImageMutation,
  useDeleteGalleryImageMutation,
} from './endpoints/gallery.endpoints';
export type {
  GalleryImageDto,
  ListPublishedGalleryImagesParams,
  ListGalleryImagesAdminParams,
  ListGalleryImagesResult,
  GalleryImageWriteInput,
  UpdateGalleryImageInput,
} from './endpoints/gallery.endpoints';

// inithium:block:gallery:exports:end
export {
  DEFAULT_STUDIO_INFO,
  STUDIO_HOURS_TEXT_MAX_LENGTH,
  parseStudioHours,
  studioHoursEntryErrors,
  useStudioInfo,
} from './endpoints/studio-info';
export type { StudioHoursEntry, StudioInfo } from './endpoints/studio-info';

// inithium:block:contact:exports:start
export { useIsContactCaptchaEnabled, useContactCaptchaSiteKey } from './endpoints/settings.endpoints';

export {
  contactApi,
  useSubmitContactMutation,
  useAddContactMessageMutation,
  useGetContactInboxQuery,
  useGetMyContactThreadsQuery,
  useGetContactThreadQuery,
  useDeleteContactMutation,
} from './endpoints/contact.endpoints';
export type {
  CommunicationMessageDto,
  CommunicationDto,
  SubmitContactInput,
  AddContactMessageInput,
  ListContactInboxParams,
  ListContactInboxResult,
} from './endpoints/contact.endpoints';

// inithium:block:contact:exports:end
// inithium:block:staff:exports:start
export {
  staffApi,
  useListPublicStaffQuery,
  useListStaffAdminQuery,
  useListStaffUserCandidatesQuery,
  useCreateStaffMemberMutation,
  useUpdateStaffMemberMutation,
  useDeleteStaffMemberMutation,
} from './endpoints/staff.endpoints';
export type {
  StaffMemberDto,
  PublicStaffMemberDto,
  ListPublicStaffResult,
  StaffUserCandidate,
  ListPublicStaffParams,
  ListStaffAdminParams,
  ListStaffResult,
  StaffWriteInput,
  UpdateStaffInput,
} from './endpoints/staff.endpoints';

// inithium:block:staff:exports:end
// inithium:block:time:exports:start
export {
  timeClockApi,
  useClockInMutation,
  useClockOutMutation,
  useSwitchTimeEntryTypeMutation,
  useGetMyTimeEntriesQuery,
  useGetMyTimeSummaryQuery,
  useUpdateMyTimeEntryMutation,
  useDeleteMyTimeEntryMutation,
} from './endpoints/time-clock.endpoints';
export type { TimeEntryDto, TimeEntryTypeTotalDto, TimeRangeParams } from './endpoints/time-clock.endpoints';

export {
  timeAdminApi,
  useGetTimeEmployeesQuery,
  useGetTimeEntriesAdminQuery,
  useGetAllTimeEntriesAdminQuery,
  useGetTimeSummaryAdminQuery,
  useCreateTimeEntryAdminMutation,
  useUpdateTimeEntryAdminMutation,
  useDeleteTimeEntryAdminMutation,
  useLockTimeEntryMutation,
  useUnlockTimeEntryMutation,
  useGetTimeEntryAuditLogQuery,
} from './endpoints/time-admin.endpoints';
export type {
  TimeEmployeeDto,
  TimeEntrySnapshotDto,
  TimeAuditLogDto,
  AdminRangeParams,
  CreateTimeEntryAdminInput,
  UpdateTimeEntryAdminInput,
} from './endpoints/time-admin.endpoints';

export {
  timeEntryTypesApi,
  useGetTimeEntryTypesQuery,
  useCreateTimeEntryTypeMutation,
  useUpdateTimeEntryTypeMutation,
  useDeleteTimeEntryTypeMutation,
} from './endpoints/time-entry-types.endpoints';
export type {
  TimeEntryTypeDto,
  CreateTimeEntryTypeInput,
  UpdateTimeEntryTypeInput,
} from './endpoints/time-entry-types.endpoints';

export { timeSettingsApi, useGetTimeSettingsQuery, useUpdateTimeSettingsMutation, useArchiveTimeYearMutation } from './endpoints/time-settings.endpoints';
export type { TimeSettingsDto, UpdateTimeSettingsInput, ArchiveTimeYearResult } from './endpoints/time-settings.endpoints';

// inithium:block:time:exports:end
// inithium:block:policy:exports:start
export {
  policiesApi,
  useListPoliciesQuery,
  useCreatePolicyCategoryMutation,
  useUpdatePolicyCategoryMutation,
  useDeletePolicyCategoryMutation,
  useCreatePolicyItemMutation,
  useUpdatePolicyItemMutation,
  useDeletePolicyItemMutation,
} from './endpoints/policies.endpoints';
export type {
  PolicyCategoryDto,
  PolicyItemDto,
  PolicyCategoryWriteInput,
  UpdatePolicyCategoryInput,
  PolicyItemWriteInput,
  UpdatePolicyItemInput,
} from './endpoints/policies.endpoints';
export {
  policyConsentApi,
  useGetPolicyConsentStatusQuery,
  useListMyPolicyConsentsQuery,
  useSignPolicyConsentMutation,
  useListUserPolicyConsentsQuery,
  useRecordPaperPolicyConsentMutation,
  POLICY_CONSENT_REQUIRED,
  POLICY_VERSION_CHANGED,
} from './endpoints/policy-consent.endpoints';
export type {
  PolicyConsentDto,
  PolicyConsentMethod,
  PolicyConsentStatusDto,
  PolicyConsentSummaryDto,
  PolicySnapshotCategoryDto,
  SignPolicyConsentInput,
  RecordPaperPolicyConsentInput,
} from './endpoints/policy-consent.endpoints';

// inithium:block:policy:exports:end
// inithium:block:classes:exports:start
export {
  classesApi,
  useListClassCatalogQuery,
  useGetClassProgramBySlugQuery,
  useGetClassCourseBySlugQuery,
  useGetAdminClassCatalogQuery,
  useListSchoolYearsAdminQuery,
  useListClassInstructorsQuery,
  useCreateProgramMutation,
  useUpdateProgramMutation,
  useDeleteProgramMutation,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
  useCreateClassSectionMutation,
  useUpdateClassSectionMutation,
  useDeleteClassSectionMutation,
  useCreateSchoolYearMutation,
  useUpdateSchoolYearMutation,
  useDeleteSchoolYearMutation,
} from './endpoints/classes.endpoints';
export type {
  InstructorSummaryDto,
  SemesterDto,
  ClassPlanOptionDto,
  ProgramDto,
  CourseDto,
  ClassSectionDto,
  SchoolYearDto,
  AdminClassCatalogDto,
  CatalogSectionDto,
  CatalogCourseDto,
  CatalogProgramDto,
  PublicProgramDto,
  ProgramBannerDto,
  ProgramImageSourceType,
  CatalogCourseDetailDto,
  ProgramWriteInput,
  UpdateProgramInput,
  CourseWriteInput,
  UpdateCourseInput,
  ClassSectionWriteInput,
  UpdateClassSectionInput,
  SemesterWriteInput,
  SchoolYearWriteInput,
  UpdateSchoolYearInput,
} from './endpoints/classes.endpoints';

// inithium:block:classes:exports:end
// inithium:block:children:exports:start
export {
  childrenApi,
  useListMyChildrenQuery,
  useListChildrenAdminQuery,
  useListChildParentCandidatesQuery,
  useGetChildQuery,
  useCreateChildMutation,
  useUpdateChildMutation,
  useDeleteChildMutation,
  useGetChildrenCreatedOverTimeQuery,
} from './endpoints/children.endpoints';
export type {
  ChildDto,
  ChildParentCandidate,
  ListChildrenAdminParams,
  ListChildrenResult,
  ChildWriteInput,
  UpdateChildInput,
  ChildAccountCount,
} from './endpoints/children.endpoints';
export { childAgeYears, formatChildAge, toBirthDateInputValue, validateChildBirthDate } from './endpoints/childBirthDate';
export {
  classRegistrationsApi,
  useListEligibleAttendeesQuery,
  useListMyClassRegistrationsQuery,
  useCancelClassRegistrationMutation,
  useListAccountClassRegistrationsQuery,
  useWithdrawClassRegistrationMutation,
  toClassLineOptions,
  CLASS_SOURCE_TYPE,
  CLASS_BILLING_MODE_LABELS,
} from './endpoints/class-registrations.endpoints';
export type {
  ClassAttendeeDto,
  ClassBillingMode,
  ClassRegistrationDto,
  ClassRegistrationStatus,
  ClassLineOptions,
} from './endpoints/class-registrations.endpoints';
export {
  dropInsApi,
  DROP_IN_SOURCE_TYPE,
  toDropInLineOptions,
  useListDropInDatesQuery,
  useListMyDropInsQuery,
  useListAccountDropInsQuery,
  useCancelDropInMutation,
} from './endpoints/drop-ins.endpoints';
export type { DropInDateDto, DropInDatesArgs, DropInDatesDto, DropInDto, DropInStatus } from './endpoints/drop-ins.endpoints';
export {
  classCardsApi,
  CLASS_CARD_SOURCE_TYPE,
  toClassCardLineOptions,
  useListClassCardTypesQuery,
  useListClassCardTypesAdminQuery,
  useCreateClassCardTypeMutation,
  useUpdateClassCardTypeMutation,
  useDeleteClassCardTypeMutation,
  useListMyClassCardsQuery,
  useListAccountClassCardsQuery,
  useGetCheckInDayQuery,
  useRedeemClassCardMutation,
  useVoidClassCardRedemptionMutation,
} from './endpoints/class-cards.endpoints';
export type {
  CheckInCardHolderDto,
  CheckInCardUseDto,
  CheckInDayDto,
  CheckInPersonDto,
  CheckInSessionDto,
  ClassCardCheckInResult,
  ClassCardDto,
  ClassCardRedemptionDto,
  ClassCardRedemptionStatus,
  ClassCardStatus,
  ClassCardTypeDto,
  ClassCardTypeInput,
  RedeemClassCardArgs,
} from './endpoints/class-cards.endpoints';
export {
  privateLessonsApi,
  useListMyPrivateLessonsQuery,
  useListPrivateLessonsAdminQuery,
  useListAccountPrivateLessonsQuery,
  useListPrivateLessonInstructorsQuery,
  useGetPrivateLessonScheduleQuery,
  useCreatePrivateLessonMutation,
  useUpdatePrivateLessonMutation,
  useEndPrivateLessonMutation,
  useDeletePrivateLessonMutation,
  useSetPrivateLessonExceptionMutation,
  useClearPrivateLessonExceptionMutation,
} from './endpoints/private-lessons.endpoints';
export type {
  MyPrivateLessonDto,
  PrivateLessonAttendeeRef,
  PrivateLessonDto,
  PrivateLessonExceptionInput,
  PrivateLessonInstructorDto,
  PrivateLessonOccurrenceDto,
  PrivateLessonScheduleArgs,
  PrivateLessonScheduleDto,
  PrivateLessonScheduleItemDto,
  PrivateLessonStatus,
  PrivateLessonWriteInput,
} from './endpoints/private-lessons.endpoints';

// inithium:block:children:exports:end
// inithium:block:ecommerce:exports:start
export {
  ecommerceApi,
  useGetStoreConfigQuery,
  useListProductsQuery,
  useListProductCategoriesQuery,
  useGetProductBySlugQuery,
  useListShippingMethodsQuery,
  useGetCartQuery,
  useAddCartLineMutation,
  useUpdateCartLineQuantityMutation,
  useRemoveCartLineMutation,
  useClearCartMutation,
  useApplyCartDiscountCodeMutation,
  useRemoveCartDiscountCodeMutation,
  useQuoteCheckoutMutation,
  usePlaceOrderMutation,
  useConfirmOrderPaymentMutation,
  useListMyOrdersQuery,
  useGetMyOrderQuery,
} from './endpoints/ecommerce.endpoints';
export type {
  StoreConfigDto,
  ProductBillingDto,
  ProductOptionDto,
  ProductVariantDto,
  ProductDto,
  ListProductsParams,
  PaginatedList,
  ShippingMethodDto,
  LineBillingDto,
  DiscountStateDto,
  CartLineDto,
  CartDto,
  AddCartLineInput,
  PostalAddressInput,
  CheckoutDetailsInput,
  PlaceOrderInput,
  QuoteLineDto,
  RecurringChargeDto,
  CheckoutQuoteDto,
  OrderLineDto,
  OrderDto,
  PlaceOrderResultDto,
  ListMyOrdersParams,
} from './endpoints/ecommerce.endpoints';
export {
  formatMoney,
  formatBillingInterval,
  formatDate,
  formatCalendarDate,
  describeRenewal,
  variantPrice,
  isVariantPurchasable,
  purchasableVariants,
  isProductSoldOut,
  productPriceRange,
  findSelectedVariant,
  isOptionValueAvailable,
  initialVariantSelection,
  readApiError,
  currencyFractionDigits,
  formatMinorUnitsForInput,
  parseMinorUnitsInput,
} from './ecommerce/storefront';
export type { VariantSelection, ApiErrorInfo } from './ecommerce/storefront';
export {
  ecommerceAdminApi,
  useListProductsAdminQuery,
  useListAllProductCategoriesQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useListDiscountsQuery,
  useListDiscountSourceTypesQuery,
  useCreateDiscountMutation,
  useUpdateDiscountMutation,
  useDeleteDiscountMutation,
  useListShippingMethodsAdminQuery,
  useCreateShippingMethodMutation,
  useUpdateShippingMethodMutation,
  useDeleteShippingMethodMutation,
  useListOrdersAdminQuery,
  useGetOrderAdminQuery,
  useSetOrderStatusAdminMutation,
  useUpdateOrderAdminMutation,
  useGetSalesReportQuery,
  useSearchOrderCustomersQuery,
  useQuoteManualOrderMutation,
  useCreateManualOrderMutation,
  useListSubscriptionsAdminQuery,
  useCancelSubscriptionAdminMutation,
  useCancelSubscriptionLineAdminMutation,
} from './endpoints/ecommerce-admin.endpoints';
export type {
  ClearableUpdate,
  PersonDto,
  AdminProductDto,
  ProductVariantInput,
  ProductWriteInput,
  ListProductsAdminParams,
  DiscountDto,
  DiscountWriteInput,
  AdminShippingMethodDto,
  ShippingMethodWriteInput,
  AdminOrderDto,
  ListOrdersAdminParams,
  AdminOrderStatus,
  ManualOrderLineInput,
  ManualOrderInput,
  SalesPeriodDto,
  SalesReportDto,
  AdminSubscriptionDto,
  ListSubscriptionsAdminParams,
} from './endpoints/ecommerce-admin.endpoints';
export { downloadOrdersCsv } from './ecommerce/downloadOrdersCsv';
export type { DownloadOrdersCsvParams } from './ecommerce/downloadOrdersCsv';
export {
  ledgerApi,
  useGetMyLedgerQuery,
  useGetUserLedgerQuery,
  useListOutstandingBalancesQuery,
  useSearchLedgerAccountsQuery,
  useAddLedgerChargeMutation,
  useRecordLedgerPaymentMutation,
  useVoidLedgerEntryMutation,
  LEDGER_BALANCE_SOURCE_TYPE,
  LEDGER_CATEGORY_LABELS,
  LEDGER_METHOD_LABELS,
} from './endpoints/ledger.endpoints';
export type {
  AccountLedgerDto,
  AddLedgerChargeInput,
  LedgerAccountSummaryDto,
  LedgerChargeCategory,
  LedgerEntryDto,
  LedgerOpenChargeDto,
  LedgerPaymentMethod,
  RecordLedgerPaymentInput,
  StaffLedgerPaymentMethod,
} from './endpoints/ledger.endpoints';
export { downloadLedgerPaymentsCsv } from './ecommerce/downloadLedgerPaymentsCsv';
export type { DownloadLedgerPaymentsCsvParams } from './ecommerce/downloadLedgerPaymentsCsv';
export { paymentHealthApi, useGetPaymentHealthQuery, useListPaymentEventsQuery } from './endpoints/payment-health.endpoints';
export type {
  ListPaymentEventsParams,
  PastDueSubscriptionDto,
  PaymentEventDto,
  PaymentHealthCheckDto,
  PaymentHealthDto,
  PaymentHealthLevel,
  PaymentKeyMode,
  PaymentProviderHealthDto,
  StuckOrderDto,
} from './endpoints/payment-health.endpoints';

// inithium:block:ecommerce:exports:end
// inithium:block:storage:exports:start
export { storageApi, useUploadAssetMutation, useDeleteAssetMutation } from './endpoints/storage.endpoints';
export type { UploadAssetResult, UploadAssetInput, UploadPurpose } from './endpoints/storage.endpoints';

// inithium:block:storage:exports:end
// inithium:block:workshops:exports:start
export {
  workshopsApi,
  useListWorkshopsQuery,
  useGetWorkshopBySlugQuery,
  useListWorkshopsAdminQuery,
  useListWorkshopStaffOptionsQuery,
  useGetWorkshopRosterQuery,
  useCreateWorkshopMutation,
  useUpdateWorkshopMutation,
  useDeleteWorkshopMutation,
  useListEligibleWorkshopAttendeesQuery,
  useListMyWorkshopRegistrationsQuery,
  toWorkshopLineOptions,
  WORKSHOP_SOURCE_TYPE,
} from './endpoints/workshops.endpoints';
export type {
  WorkshopStatus,
  WorkshopInstructorDto,
  PublicWorkshopDayDto,
  PublicWorkshopDto,
  WorkshopInstructorRecord,
  WorkshopDayDto,
  WorkshopDto,
  WorkshopStaffOptionDto,
  WorkshopRosterEntryDto,
  WorkshopDayWriteInput,
  WorkshopWriteInput,
  WorkshopRegistrationStatus,
  WorkshopRegistrationDto,
} from './endpoints/workshops.endpoints';

// inithium:block:workshops:exports:end
// inithium:block:events:exports:start
export {
  eventsApi,
  useListEventsQuery,
  useGetEventBySlugQuery,
  useListEventsAdminQuery,
  useCreateEventMutation,
  useUpdateEventMutation,
  useDeleteEventMutation,
  EVENT_SOURCE_TYPE,
} from './endpoints/events.endpoints';
export type {
  EventStatus,
  EventBulkDiscountKind,
  EventBulkDiscountDto,
  EventTicketTypeDto,
  PublicEventDto,
  EventDto,
  EventWriteInput,
} from './endpoints/events.endpoints';

// inithium:block:events:exports:end
// inithium:block:calendar:exports:start
export {
  calendarApi,
  useGetCalendarQuery,
  useListCalendarEntriesAdminQuery,
  useCreateCalendarEntryMutation,
  useUpdateCalendarEntryMutation,
  useDeleteCalendarEntryMutation,
  useListHolidaysAdminQuery,
  useSetHolidayStudioOpenMutation,
} from './endpoints/calendar.endpoints';
export type {
  CalendarItemKind,
  CalendarItemCategory,
  CalendarItemLocationDto,
  CalendarItemDto,
  CalendarRangeArgs,
  CalendarEntryDto,
  CalendarEntryWriteInput,
  HolidayDto,
} from './endpoints/calendar.endpoints';
// inithium:block:calendar:exports:end
export {
  deskApi,
  useSearchDeskAccountsQuery,
  useGetDeskAccountQuery,
  useCreateDeskAccountMutation,
  useAddDeskStudentMutation,
  useQuoteDeskOrderMutation,
  useCreateDeskOrderMutation,
  useConfirmDeskOrderPaymentMutation,
} from './endpoints/desk.endpoints';
export type {
  AddDeskStudentInput,
  CreateDeskAccountInput,
  DeskAccountDetailDto,
  DeskAccountDto,
  DeskConsentInput,
  DeskOrderInput,
  DeskOrderResultDto,
  DeskOrderSummaryDto,
  DeskPaymentInput,
  DeskPaymentRecordInput,
  DeskQuoteDto,
  DeskQuoteInput,
  DeskStudentDto,
} from './endpoints/desk.endpoints';
// inithium:anchor:exports
