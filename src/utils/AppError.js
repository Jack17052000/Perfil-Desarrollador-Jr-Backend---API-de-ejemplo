/**
 * Base application error that carries HTTP-friendly metadata.
 */
export class AppError extends Error {
  /**
   * @param {string} message Human readable description.
   * @param {number} [status=500] HTTP status code to surface.
   * @param {Record<string, unknown>} [details] Optional extra context for logs.
   */
  constructor(message, status = 500, details) {
    super(message);
    this.name = "AppError";
    this.status = status;
    if (details) {
      this.details = details;
    }
    Error.captureStackTrace?.(this, this.constructor);
  }
}

/**
 * Type guard that checks if an error adheres to the AppError contract.
 * @param {unknown} error Arbitrary thrown value.
 * @returns {error is AppError} True when error inherits from AppError.
 */
export function isAppError(error) {
  return error instanceof AppError;
}
