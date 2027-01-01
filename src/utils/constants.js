export const ROLES = Object.freeze({ USER: 'user', ADMIN: 'admin' });
export const PAGE_SIZE_DEFAULT = 10;
export const PAGE_SIZE_MAX = 50;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;
export const URL_ORIGINAL_MAX = 2048;
export const SHORT_CODE_LENGTH = 7;
export const MAX_CODE_ATTEMPTS = 5;
// Letters, digits, - and _ ; 3 to 30 long.
export const ALIAS_PATTERN = /^[A-Za-z0-9_-]{3,30}$/;
// Words that must never become short codes (they are real routes).
export const RESERVED_CODES = Object.freeze([
  'api',
  'health',
  'ready',
  'docs',
  'admin',
  'login',
  'logout',
  'register',
  'favicon.ico',
  'static',
  'assets',
]);
export const REDIRECT_STATUS = 302; // 302, not 301: a 301 is cached by browsers forever
export const STATS_DAYS = 7;
export const TOP_REFERRERS = 5;
export const DIRECT_REFERRER = 'direct';
export const MAX_REFERRER_LENGTH = 100;
