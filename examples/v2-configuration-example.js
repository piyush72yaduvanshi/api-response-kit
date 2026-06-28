/**
 * Response Kit v2 - Configuration Example
 * Demonstrates global configuration options
 */

const express = require('express');
const response = require('../src/index');

const app = express();

app.use(express.json());

// ========================================
// Example 1: Default Configuration
// ========================================
console.log('Default Configuration:');
console.log(response.getConfig());

// ========================================
// Example 2: Custom Configuration
// ========================================
response.configure({
  successKey: 'success',
  dataKey: 'data',
  messageKey: 'message',
  errorKey: 'errors',
  includeTimestamp: true,
  includeRequestId: true,
  includeMeta: false,
});

app.use(response.middleware());

// ========================================
// Routes
// ========================================

app.get('/', (req, res) => {
  res.success(
    { version: '2.0.0' },
    'Welcome to Response Kit v2'
  );
  // Response will include timestamp and requestId
});

app.get('/users', (req, res) => {
  const users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
  ];
  
  res.success(users, 'Users fetched');
});

// ========================================
// Example 3: Custom Keys Configuration
// ========================================
app.get('/custom-keys-demo', (req, res) => {
  // Temporarily show what custom keys would look like
  const originalConfig = response.getConfig();
  
  response.configure({
    successKey: 'status',
    dataKey: 'result',
    messageKey: 'msg',
    errorKey: 'validationErrors',
  });
  
  const demo = {
    note: 'This is how responses look with custom keys',
    config: response.getConfig(),
  };
  
  // Reset to original
  response.configure(originalConfig);
  
  res.success(demo, 'Configuration demo');
});

// ========================================
// Example 4: With Metadata
// ========================================
const app2 = express();
app2.use(express.json());

response.configure({
  includeMeta: true,
  includeTimestamp: true,
  includeRequestId: true,
});

app2.use(response.middleware());

app2.get('/with-metadata', (req, res) => {
  res.success(
    { message: 'This response includes metadata' },
    'Success with metadata'
  );
  // Response will include meta: { method: 'GET', path: '/with-metadata' }
});

// ========================================
// Example 5: Custom Keys in Action
// ========================================
const app3 = express();
app3.use(express.json());

response.configure({
  successKey: 'ok',
  dataKey: 'payload',
  messageKey: 'info',
  errorKey: 'issues',
  includeTimestamp: false,
  includeRequestId: false,
});

app3.use(response.middleware());

app3.get('/api/status', (req, res) => {
  res.success({ uptime: process.uptime() }, 'API is healthy');
  // Response: { ok: true, info: 'API is healthy', payload: { uptime: ... } }
});

app3.post('/api/validate', (req, res) => {
  res.validationError({
    email: 'Email is invalid',
    password: 'Password too short',
  }, 'Validation failed');
  // Response: { ok: false, info: 'Validation failed', issues: { ... } }
});

// ========================================
// Example 6: Configuration Switching
// ========================================
app.get('/config/current', (req, res) => {
  res.success(response.getConfig(), 'Current configuration');
});

app.post('/config/update', (req, res) => {
  const { includeTimestamp, includeRequestId, includeMeta } = req.body;
  
  response.configure({
    includeTimestamp,
    includeRequestId,
    includeMeta,
  });
  
  res.success(response.getConfig(), 'Configuration updated');
});

app.post('/config/reset', (req, res) => {
  response.resetConfig();
  res.success(response.getConfig(), 'Configuration reset to defaults');
});

// ========================================
// Comparison Demo
// ========================================
app.get('/demo/comparison', (req, res) => {
  const demos = {
    default: {
      description: 'Default configuration',
      response: {
        success: true,
        message: 'Success',
        data: { id: 1 },
      },
    },
    withTimestamp: {
      description: 'With timestamp enabled',
      response: {
        success: true,
        message: 'Success',
        data: { id: 1 },
        timestamp: '2024-01-15T10:30:00.000Z',
      },
    },
    withRequestId: {
      description: 'With request ID enabled',
      response: {
        success: true,
        message: 'Success',
        data: { id: 1 },
        requestId: '1705315800000-a1b2c3d4e',
      },
    },
    withMeta: {
      description: 'With metadata enabled',
      response: {
        success: true,
        message: 'Success',
        data: { id: 1 },
        meta: {
          method: 'GET',
          path: '/users',
        },
      },
    },
    customKeys: {
      description: 'With custom keys',
      response: {
        status: true,
        msg: 'Success',
        result: { id: 1 },
      },
    },
    allFeatures: {
      description: 'All features enabled',
      response: {
        success: true,
        message: 'Success',
        data: { id: 1 },
        timestamp: '2024-01-15T10:30:00.000Z',
        requestId: '1705315800000-a1b2c3d4e',
        meta: {
          method: 'GET',
          path: '/users',
        },
      },
    },
  };
  
  res.success(demos, 'Configuration comparison demo');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('\nConfiguration Examples:');
  console.log(`  GET  http://localhost:${PORT}/ (with timestamp & requestId)`);
  console.log(`  GET  http://localhost:${PORT}/users`);
  console.log(`  GET  http://localhost:${PORT}/custom-keys-demo`);
  console.log(`  GET  http://localhost:${PORT}/config/current`);
  console.log(`  POST http://localhost:${PORT}/config/update`);
  console.log(`  POST http://localhost:${PORT}/config/reset`);
  console.log(`  GET  http://localhost:${PORT}/demo/comparison`);
  console.log('\nCurrent Configuration:');
  console.log(JSON.stringify(response.getConfig(), null, 2));
});
