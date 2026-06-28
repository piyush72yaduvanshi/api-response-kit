/**
 * Response Kit v2.0.0
 * Production-grade API response utility for Express.js
 * 
 * Backward compatible with v1.x
 */

const config = require('./core/config');
const responseMiddleware = require('./middleware/response');
const asyncHandler = require('./middleware/asyncHandler');

// Import refactored helpers (v2 - with config support)
const { success, created } = require('./helpers/success');
const {
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  internalError,
} = require('./helpers/error');
const { validationError } = require('./helpers/validation');
const { paginate } = require('./helpers/pagination');

/**
 * Main response object
 * Provides both v1 (backward compatible) and v2 (new) APIs
 */
const response = {
  // V1 API - Backward compatible
  // These maintain the original signature: fn(res, ...)
  success,
  created,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  internalError,
  validationError,
  paginate,

  // V2 API - New features
  /**
   * Configure global response settings
   * @param {Object} options - Configuration options
   */
  configure: (options) => config.configure(options),

  /**
   * Get current configuration
   * @returns {Object} Current configuration
   */
  getConfig: () => config.getConfig(),

  /**
   * Reset configuration to defaults
   */
  resetConfig: () => config.reset(),

  /**
   * Express middleware factory
   * Attaches response helpers to res object
   * Usage: app.use(response.middleware())
   * @returns {Function} Express middleware
   */
  middleware: responseMiddleware,

  /**
   * Async handler wrapper
   * Eliminates try-catch blocks in route handlers
   * Usage: router.get('/path', response.asyncHandler(async (req, res) => {...}))
   * @param {Function} fn - Async route handler
   * @returns {Function} Wrapped handler
   */
  asyncHandler,
};

// For CommonJS default export
module.exports = response;

// For ES modules compatibility
module.exports.default = response;