const config = require('../core/config');

/**
 * Send validation error response (422)
 * @param {Object} res - Express response object
 * @param {Object} errors - Validation errors
 * @param {string} message - Error message
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const validationError = (
  res,
  errors = {},
  message = 'Validation Failed',
  req = null
) => {
  const settings = config.getConfig();
  
  const baseResponse = {
    [settings.successKey]: false,
    [settings.messageKey]: message,
    [settings.errorKey]: errors,
  };

  const response = config.buildResponse(baseResponse, req);

  return res.status(422).json(response);
};

module.exports = {
  validationError,
};
