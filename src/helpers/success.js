const config = require('../core/config');

/**
 * Send success response
 * @param {Object} res - Express response object
 * @param {*} data - Response data
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const success = (
  res,
  data = null,
  message = 'Success',
  statusCode = 200,
  req = null
) => {
  const settings = config.getConfig();
  
  const baseResponse = {
    [settings.successKey]: true,
    [settings.messageKey]: message,
    [settings.dataKey]: data,
  };

  const response = config.buildResponse(baseResponse, req);

  return res.status(statusCode).json(response);
};

/**
 * Send created response (201)
 * @param {Object} res - Express response object
 * @param {*} data - Response data
 * @param {string} message - Success message
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const created = (
  res,
  data = null,
  message = 'Created Successfully',
  req = null
) => {
  return success(res, data, message, 201, req);
};

module.exports = {
  success,
  created,
};
