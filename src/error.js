const sendError = (
  res,
  statusCode,
  message,
  errors = null
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};

const badRequest = (res, msg = "Bad Request") =>
  sendError(res, 400, msg);

const unauthorized = (res, msg = "Unauthorized") =>
  sendError(res, 401, msg);

const forbidden = (res, msg = "Forbidden") =>
  sendError(res, 403, msg);

const notFound = (res, msg = "Not Found") =>
  sendError(res, 404, msg);

const conflict = (res, msg = "Conflict") =>
  sendError(res, 409, msg);

const internalError = (
  res,
  msg = "Internal Server Error"
) => sendError(res, 500, msg);

module.exports = {
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  internalError,
};