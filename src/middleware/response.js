const config = require('../core/config');
const { success, created } = require('../helpers/success');
const {
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  internalError,
} = require('../helpers/error');
const { validationError } = require('../helpers/validation');
const { paginate } = require('../helpers/pagination');

/**
 * Response middleware factory
 * Attaches all response helpers to Express res object
 * @returns {Function} Express middleware
 */
function responseMiddleware() {
  return function (req, res, next) {
    // Success responses
    res.success = function (data = null, message = 'Success', statusCode = 200) {
      return success(res, data, message, statusCode, req);
    };

    res.created = function (data = null, message = 'Created Successfully') {
      return created(res, data, message, req);
    };

    // Error responses
    res.badRequest = function (message = 'Bad Request') {
      return badRequest(res, message, req);
    };

    res.unauthorized = function (message = 'Unauthorized') {
      return unauthorized(res, message, req);
    };

    res.forbidden = function (message = 'Forbidden') {
      return forbidden(res, message, req);
    };

    res.notFound = function (message = 'Not Found') {
      return notFound(res, message, req);
    };

    res.conflict = function (message = 'Conflict') {
      return conflict(res, message, req);
    };

    res.internalError = function (message = 'Internal Server Error') {
      return internalError(res, message, req);
    };

    // Validation error
    res.validationError = function (errors = {}, message = 'Validation Failed') {
      return validationError(res, errors, message, req);
    };

    // Pagination
    res.paginate = function (data, page, limit, total) {
      return paginate(res, data, page, limit, total, req);
    };

    next();
  };
}

module.exports = responseMiddleware;
