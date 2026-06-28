const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
};

const DEFAULT_MESSAGES = {
  SUCCESS: 'Success',
  CREATED: 'Created Successfully',
  BAD_REQUEST: 'Bad Request',
  UNAUTHORIZED: 'Unauthorized',
  FORBIDDEN: 'Forbidden',
  NOT_FOUND: 'Not Found',
  CONFLICT: 'Conflict',
  INTERNAL_ERROR: 'Internal Server Error',
  VALIDATION_FAILED: 'Validation Failed',
};

const CONFIG_KEYS = {
  SUCCESS_KEY: 'successKey',
  DATA_KEY: 'dataKey',
  MESSAGE_KEY: 'messageKey',
  ERROR_KEY: 'errorKey',
  TIMESTAMP_KEY: 'timestampKey',
  REQUEST_ID_KEY: 'requestIdKey',
  META_KEY: 'metaKey',
};

module.exports = {
  HTTP_STATUS,
  DEFAULT_MESSAGES,
  CONFIG_KEYS,
};
