/**
 * Validate if value is a valid HTTP status code
 * @param {number} statusCode - Status code to validate
 * @returns {boolean} True if valid
 */
function isValidStatusCode(statusCode) {
  return typeof statusCode === 'number' && statusCode >= 100 && statusCode < 600;
}

/**
 * Validate if value is a string
 * @param {*} value - Value to validate
 * @returns {boolean} True if string
 */
function isString(value) {
  return typeof value === 'string';
}

/**
 * Validate if value is an object
 * @param {*} value - Value to validate
 * @returns {boolean} True if object
 */
function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Validate if value is an array
 * @param {*} value - Value to validate
 * @returns {boolean} True if array
 */
function isArray(value) {
  return Array.isArray(value);
}

/**
 * Validate pagination parameters
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @param {number} total - Total items
 * @returns {Object} Validation result
 */
function validatePaginationParams(page, limit, total) {
  const errors = [];

  if (!Number.isInteger(page) || page < 1) {
    errors.push('Page must be a positive integer');
  }

  if (!Number.isInteger(limit) || limit < 1) {
    errors.push('Limit must be a positive integer');
  }

  if (!Number.isInteger(total) || total < 0) {
    errors.push('Total must be a non-negative integer');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

module.exports = {
  isValidStatusCode,
  isString,
  isObject,
  isArray,
  validatePaginationParams,
};
