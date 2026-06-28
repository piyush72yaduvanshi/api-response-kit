class Config {
  constructor() {
    this.settings = {
      successKey: 'success',
      dataKey: 'data',
      messageKey: 'message',
      errorKey: 'errors',
      includeTimestamp: false,
      includeRequestId: false,
      includeMeta: false,
      timestampKey: 'timestamp',
      requestIdKey: 'requestId',
      metaKey: 'meta',
    };
  }

  /**
   * Configure global settings
   * @param {Object} options - Configuration options
   */
  configure(options = {}) {
    this.settings = {
      ...this.settings,
      ...options,
    };
  }

  /**
   * Get current configuration
   * @returns {Object} Current settings
   */
  getConfig() {
    return { ...this.settings };
  }

  /**
   * Reset to default configuration
   */
  reset() {
    this.settings = {
      successKey: 'success',
      dataKey: 'data',
      messageKey: 'message',
      errorKey: 'errors',
      includeTimestamp: false,
      includeRequestId: false,
      includeMeta: false,
      timestampKey: 'timestamp',
      requestIdKey: 'requestId',
      metaKey: 'meta',
    };
  }

  /**
   * Build response object based on configuration
   * @param {Object} baseResponse - Base response object
   * @param {Object} req - Express request object
   * @returns {Object} Configured response object
   */
  buildResponse(baseResponse, req = null) {
    const response = { ...baseResponse };

    if (this.settings.includeTimestamp) {
      response[this.settings.timestampKey] = new Date().toISOString();
    }

    if (this.settings.includeRequestId && req) {
      const requestId = req.id || req.headers['x-request-id'] || this.generateRequestId();
      response[this.settings.requestIdKey] = requestId;
    }

    if (this.settings.includeMeta && req) {
      response[this.settings.metaKey] = {
        method: req.method,
        path: req.path,
      };
    }

    return response;
  }

  /**
   * Generate a simple request ID
   * @returns {string} Generated request ID
   */
  generateRequestId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

// Singleton instance
const config = new Config();

module.exports = config;
