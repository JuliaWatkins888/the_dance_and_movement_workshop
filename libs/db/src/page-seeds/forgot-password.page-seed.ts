import type { CreatePageInput } from '../contracts/page.contract';

// Reached from the "Forgot password?" links on the site, CMS and Time Clock login screens.
const forgotPasswordPageSeed: CreatePageInput = {
  slug: 'forgot-password',
  title: 'Forgot Password',
  routePattern: '/forgot-password',
  isPluginPage: false,
  animation: { enter: 'animate__fadeIn', exit: 'animate__fadeOut', duration: 300, delay: 0 },
  backgroundColor: { color: 'surface', intensity: 950 },
  foregroundColor: { color: 'surface', intensity: 100 },
  access: { isPublic: true, isAnonymousOnly: true, requiredRoles: [] },
  navigation: { locations: [], label: 'Forgot Password', order: 0 },
  layoutTemplate: 'default',
  isPublished: true,
};

export default forgotPasswordPageSeed;
