import type { CreatePageInput } from '../contracts/page.contract';

// The emailed reset link lands here. Not anonymous-only: the link must work even in a browser
// that's still signed in to some account.
const resetPasswordPageSeed: CreatePageInput = {
  slug: 'reset-password',
  title: 'Reset Password',
  routePattern: '/reset-password',
  isPluginPage: false,
  animation: { enter: 'animate__fadeIn', exit: 'animate__fadeOut', duration: 300, delay: 0 },
  backgroundColor: { color: 'surface', intensity: 950 },
  foregroundColor: { color: 'surface', intensity: 100 },
  access: { isPublic: true, isAnonymousOnly: false, requiredRoles: [] },
  navigation: { locations: [], label: 'Reset Password', order: 0 },
  layoutTemplate: 'default',
  isPublished: true,
};

export default resetPasswordPageSeed;
