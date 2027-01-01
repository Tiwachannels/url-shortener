import Joi from 'joi';

// What it does: checks every setting in process.env once, at start-up.
// Why we need it: a typo in .env should stop the app with a clear message,
// not cause a strange bug an hour later.

const schema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production')
    .default('development'),
  PORT: Joi.number().port().default(5000),
  BASE_URL: Joi.string().uri().default('http://localhost:5000'),
  TRUST_PROXY: Joi.number().integer().min(0).default(0),
  CORS_ORIGINS: Joi.string().allow('').default(''),
  MONGODB_URI: Joi.string().allow('').default(''),
  // Empty string means "run without Redis".
  REDIS_URL: Joi.string().allow('').default(''),
  CACHE_TTL_SECONDS: Joi.number().integer().min(10).default(3600),
  CACHE_NOT_FOUND_TTL_SECONDS: Joi.number().integer().min(1).default(30),
  CLICK_FLUSH_SECONDS: Joi.number().integer().min(1).default(10),
  JWT_SECRET: Joi.string().min(32).default('dev-only-secret-dev-only-secret-0000'),
  JWT_EXPIRES_IN: Joi.string().default('1d'),
  COOKIE_SECURE: Joi.boolean().default(false),
  LOGIN_MAX_ATTEMPTS: Joi.number().integer().min(1).default(5),
  LOGIN_LOCK_MINUTES: Joi.number().integer().min(1).default(15),
  RATE_LIMIT_ENABLED: Joi.boolean().default(true),
  RATE_LIMIT_API_MAX: Joi.number().integer().min(1).default(300),
  RATE_LIMIT_AUTH_MAX: Joi.number().integer().min(1).default(20),
  RATE_LIMIT_REDIRECT_MAX: Joi.number().integer().min(1).default(120),
  RATE_LIMIT_CREATE_MAX: Joi.number().integer().min(1).default(30),
  LOG_LEVEL: Joi.string().valid('error', 'warn', 'info', 'debug').default('info'),
  SEED_ADMIN_EMAIL: Joi.string().email().default('admin@example.com'),
  SEED_ADMIN_PASSWORD: Joi.string().min(8).default('ChangeMe123!'),
}).unknown(true); // other variables (PATH, HOME...) are allowed

const { value, error } = schema.validate(process.env, { abortEarly: false });
if (error) {
  // Print every problem together, then stop.
  console.error(
    'Invalid environment:\n' + error.details.map((d) => ' - ' + d.message).join('\n'),
  );
  process.exit(1);
}
if (value.NODE_ENV === 'production' && value.JWT_SECRET.startsWith('dev-only')) {
  console.error('JWT_SECRET must be set in production.');
  process.exit(1);
}

export const env = Object.freeze({
  nodeEnv: value.NODE_ENV,
  isProd: value.NODE_ENV === 'production',
  isTest: value.NODE_ENV === 'test',
  port: value.PORT,
  baseUrl: value.BASE_URL.replace(/\/+$/, ''),
  trustProxy: value.TRUST_PROXY,
  corsOrigins: value.CORS_ORIGINS.split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  mongoUri: value.MONGODB_URI,
  redisUrl: value.REDIS_URL,
  cache: Object.freeze({
    ttlSeconds: value.CACHE_TTL_SECONDS,
    notFoundTtlSeconds: value.CACHE_NOT_FOUND_TTL_SECONDS,
  }),
  clickFlushSeconds: value.CLICK_FLUSH_SECONDS,
  jwt: Object.freeze({ secret: value.JWT_SECRET, expiresIn: value.JWT_EXPIRES_IN }),
  cookie: Object.freeze({ secure: value.COOKIE_SECURE }),
  login: Object.freeze({
    maxAttempts: value.LOGIN_MAX_ATTEMPTS,
    lockMinutes: value.LOGIN_LOCK_MINUTES,
  }),
  rateLimit: Object.freeze({
    enabled: value.RATE_LIMIT_ENABLED,
    apiMax: value.RATE_LIMIT_API_MAX,
    authMax: value.RATE_LIMIT_AUTH_MAX,
    redirectMax: value.RATE_LIMIT_REDIRECT_MAX,
    createMax: value.RATE_LIMIT_CREATE_MAX,
  }),
  logLevel: value.LOG_LEVEL,
  seed: Object.freeze({
    email: value.SEED_ADMIN_EMAIL,
    password: value.SEED_ADMIN_PASSWORD,
  }),
});
