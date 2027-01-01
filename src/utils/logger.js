import winston from 'winston';
import { env } from '../config/env.js';

// Console only: the hosting platform collects what we print.
export const logger = winston.createLogger({
  level: env.isTest ? 'error' : env.logLevel,
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.Console()],
});
