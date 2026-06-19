export function success(
  res: any,
  data?: any,
  message?: string,
  statusCode?: number
): any;

export function created(
  res: any,
  data?: any,
  message?: string
): any;

export function badRequest(
  res: any,
  message?: string
): any;

export function unauthorized(
  res: any,
  message?: string
): any;

export function forbidden(
  res: any,
  message?: string
): any;

export function notFound(
  res: any,
  message?: string
): any;

export function conflict(
  res: any,
  message?: string
): any;

export function internalError(
  res: any,
  message?: string
): any;

export function validationError(
  res: any,
  errors?: object,
  message?: string
): any;

export function paginate(
  res: any,
  data: any[],
  page: number,
  limit: number,
  total: number
): any;