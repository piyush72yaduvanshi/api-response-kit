import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Configuration Options
 */
export interface ResponseConfig {
  successKey?: string;
  dataKey?: string;
  messageKey?: string;
  errorKey?: string;
  includeTimestamp?: boolean;
  includeRequestId?: boolean;
  includeMeta?: boolean;
  timestampKey?: string;
  requestIdKey?: string;
  metaKey?: string;
}

/**
 * Extended Express Response with response helpers
 */
export interface ExtendedResponse extends Response {
  success(data?: any, message?: string, statusCode?: number): Response;
  created(data?: any, message?: string): Response;
  badRequest(message?: string): Response;
  unauthorized(message?: string): Response;
  forbidden(message?: string): Response;
  notFound(message?: string): Response;
  conflict(message?: string): Response;
  internalError(message?: string): Response;
  validationError(errors?: object, message?: string): Response;
  paginate(data: any[], page: number, limit: number, total: number): Response;
}

/**
 * V1 API - Backward Compatible Functions
 */
export function success(
  res: Response,
  data?: any,
  message?: string,
  statusCode?: number
): Response;

export function created(
  res: Response,
  data?: any,
  message?: string
): Response;

export function badRequest(
  res: Response,
  message?: string
): Response;

export function unauthorized(
  res: Response,
  message?: string
): Response;

export function forbidden(
  res: Response,
  message?: string
): Response;

export function notFound(
  res: Response,
  message?: string
): Response;

export function conflict(
  res: Response,
  message?: string
): Response;

export function internalError(
  res: Response,
  message?: string
): Response;

export function validationError(
  res: Response,
  errors?: object,
  message?: string
): Response;

export function paginate(
  res: Response,
  data: any[],
  page: number,
  limit: number,
  total: number
): Response;

/**
 * V2 API - New Features
 */

/**
 * Configure global response settings
 */
export function configure(options: ResponseConfig): void;

/**
 * Get current configuration
 */
export function getConfig(): ResponseConfig;

/**
 * Reset configuration to defaults
 */
export function resetConfig(): void;

/**
 * Express middleware that attaches response helpers to res object
 */
export function middleware(): (
  req: Request,
  res: Response,
  next: NextFunction
) => void;

/**
 * Async handler wrapper for Express routes
 */
export function asyncHandler<T = any>(
  fn: (
    req: Request,
    res: ExtendedResponse,
    next: NextFunction
  ) => Promise<T>
): RequestHandler;

/**
 * Default export with all functions
 */
declare const response: {
  // V1 API
  success: typeof success;
  created: typeof created;
  badRequest: typeof badRequest;
  unauthorized: typeof unauthorized;
  forbidden: typeof forbidden;
  notFound: typeof notFound;
  conflict: typeof conflict;
  internalError: typeof internalError;
  validationError: typeof validationError;
  paginate: typeof paginate;
  
  // V2 API
  configure: typeof configure;
  getConfig: typeof getConfig;
  resetConfig: typeof resetConfig;
  middleware: typeof middleware;
  asyncHandler: typeof asyncHandler;
};

export default response;