const config = require('../core/config');

/**
 * Send error response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @param {*} errors - Error details
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const sendError = (
  res,
  statusCode,
  message,
  errors = null,
  req = null
) => {
  const settings = config.getConfig();
  
  const baseResponse = {
    [settings.successKey]: false,
    [settings.messageKey]: message,
  };

  // Only include errors if they exist
  if (errors !== null) {
    baseResponse[settings.errorKey] = errors;
  }

  const response = config.buildResponse(baseResponse, req);

  return res.status(statusCode).json(response);
};

/**
 * Send 400 Bad Request response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const badRequest = (res, message = 'Bad Request', req = null) =>
  sendError(res, 400, message, null, req);

/**
 * Send 401 Unauthorized response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const unauthorized = (res, message = 'Unauthorized', req = null) =>
  sendError(res, 401, message, null, req);

/**
 * Send 403 Forbidden response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const forbidden = (res, message = 'Forbidden', req = null) =>
  sendError(res, 403, message, null, req);

/**
 * Send 404 Not Found response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const notFound = (res, message = 'Not Found', req = null) =>
  sendError(res, 404, message, null, req);

/**
 * Send 409 Conflict response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const conflict = (res, message = 'Conflict', req = null) =>
  sendError(res, 409, message, null, req);

/**
 * Send 500 Internal Server Error response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const internalError = (res, message = 'Internal Server Error', req = null) =>
  sendError(res, 500, message, null, req);

module.exports = {
  sendError,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  internalError,
};
