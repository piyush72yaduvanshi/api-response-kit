const config = require('../core/config');

/**
 * Send paginated response
 * @param {Object} res - Express response object
 * @param {Array} data - Array of data items
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @param {number} total - Total number of items
 * @param {Object} req - Express request object (optional)
 * @returns {Object} Express response
 */
const paginate = (
  res,
  data,
  page,
  limit,
  total,
  req = null
) => {
  const settings = config.getConfig();
  
  const baseResponse = {
    [settings.successKey]: true,
    [settings.dataKey]: data,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total: parseInt(total),
      totalPages: Math.ceil(total / limit),
    },
  };

  const response = config.buildResponse(baseResponse, req);

  return res.status(200).json(response);
};

module.exports = {
  paginate,
};
