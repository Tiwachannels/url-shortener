// An error we throw on purpose, carrying the HTTP status to answer with.
export class AppError extends Error {
  constructor(message, statusCode = 500, details = undefined) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true; // "expected" error, not a bug
  }
}
export const badRequest = (m, d) => new AppError(m, 400, d);
export const unauthorized = (m = 'Authentication required') => new AppError(m, 401);
export const forbidden = (m = 'Forbidden') => new AppError(m, 403);
export const notFound = (m = 'Not found') => new AppError(m, 404);
export const conflict = (m) => new AppError(m, 409);
export const gone = (m) => new AppError(m, 410);
export const tooMany = (m = 'Too many requests') => new AppError(m, 429);
