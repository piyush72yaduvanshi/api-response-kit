# Changelog

All notable changes to Response Kit will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-06-29

### 🎉 Major Release - v2.0.0

Version 2 brings production-grade features and architecture while maintaining 100% backward compatibility with v1.

### ✨ Added

#### Express Middleware
- **New:** `response.middleware()` - Attach response helpers directly to Express `res` object
- **Usage:** `app.use(response.middleware())` enables `res.success()`, `res.notFound()`, etc.
- Cleaner route handlers without passing `res` as first argument
- Automatic request context injection for timestamps and request IDs

#### Global Configuration
- **New:** `response.configure(options)` - Configure response structure globally
- **New:** `response.getConfig()` - Retrieve current configuration
- **New:** `response.resetConfig()` - Reset to default configuration
- Customize response keys: `successKey`, `dataKey`, `messageKey`, `errorKey`
- Optional timestamp injection: `includeTimestamp`
- Optional request ID tracking: `includeRequestId`
- Optional request metadata: `includeMeta` (method, path)
- Configuration applies to all response helpers automatically

#### Async Handler
- **New:** `response.asyncHandler(fn)` - Wrap async route handlers
- Eliminates repetitive try-catch blocks
- Automatically catches errors and passes to Express error handler
- Cleaner async/await code in routes

#### Architecture Improvements
- **New folder structure** for better organization:
  - `src/core/` - Core functionality (config management)
  - `src/helpers/` - Response helpers (success, error, validation, pagination)
  - `src/middleware/` - Express middleware and async handler
  - `src/utils/` - Utility functions and constants
  - `src/types/` - Type validators and definitions
- All helpers refactored to use global configuration
- Improved request context handling throughout

#### Documentation
- **New:** Comprehensive README with migration guide
- **New:** Getting Started guide with best practices
- **New:** Updated success-response.md with v2 examples
- **New:** Updated error-response.md with middleware examples
- **New:** Updated pagination.md with advanced patterns
- **New:** v2 example files demonstrating all features

#### TypeScript
- **Updated:** Complete TypeScript definitions for v2 API
- **New:** `ExtendedResponse` interface for middleware-enhanced responses
- **New:** `ResponseConfig` interface for configuration options
- **New:** Proper type definitions for `middleware()` and `asyncHandler()`
- Full IntelliSense support for all new features

#### Examples
- **New:** `v2-middleware-example.js` - Middleware usage examples
- **New:** `v2-async-handler-example.js` - Async handler patterns
- **New:** `v2-configuration-example.js` - Configuration demonstrations

### 🔄 Changed

- Response helpers now support optional request object parameter
- Improved request ID generation with timestamp + random string
- All response helpers use centralized config system
- Package description updated to reflect new capabilities
- Keywords expanded with: middleware, async-handler, express-middleware, error-handler

### 📦 Dependencies

- **Added peer dependency:** `express` >= 4.0.0 (optional)
- **Added dev dependency:** `express` ^4.21.2 for testing

### 🛡️ Backward Compatibility

**100% backward compatible with v1.x** - All existing v1 APIs work without any changes:

- `response.success(res, data, message)` ✅
- `response.created(res, data, message)` ✅
- `response.badRequest(res, message)` ✅
- `response.unauthorized(res, message)` ✅
- `response.forbidden(res, message)` ✅
- `response.notFound(res, message)` ✅
- `response.conflict(res, message)` ✅
- `response.internalError(res, message)` ✅
- `response.validationError(res, errors, message)` ✅
- `response.paginate(res, data, page, limit, total)` ✅

### 📝 Migration Guide

No breaking changes! Adopt v2 features gradually:

**Step 1:** Update package
```bash
npm install response-kit@latest
```

**Step 2:** Continue using v1 API (optional)
```js
response.success(res, data, message); // Still works!
```

**Step 3:** Adopt v2 features incrementally
```js
// Add middleware
app.use(response.middleware());

// Add configuration
response.configure({ includeTimestamp: true });

// Use async handler
app.get('/users', response.asyncHandler(async (req, res) => {
  const users = await User.find();
  res.success(users);
}));
```

### 🏗️ Internal Changes

- Centralized configuration management in `core/config.js`
- Separated concerns: helpers, middleware, utilities
- Improved code organization following SOLID principles
- Response building logic extracted to config module
- Better separation between v1 and v2 APIs

---

## [1.0.0] - 2024-01-01

### Initial Release

#### Added

- Basic success responses: `success()`, `created()`
- Standard error responses: `badRequest()`, `unauthorized()`, `forbidden()`, `notFound()`, `conflict()`, `internalError()`
- Validation error handling: `validationError()`
- Pagination support: `paginate()`
- TypeScript type definitions
- CommonJS and ESM support
- Basic documentation
- Example files

#### Features

- Standardized API response format
- Zero dependencies
- Lightweight implementation
- TypeScript support
- Example applications

---

## Upgrade Instructions

### From v1.0.0 to v2.0.0

**No changes required!** Version 2 is fully backward compatible.

**Optional enhancements:**

1. **Use middleware for cleaner code:**
   ```js
   app.use(response.middleware());
   res.success(data); // Instead of response.success(res, data)
   ```

2. **Configure globally:**
   ```js
   response.configure({ includeTimestamp: true });
   ```

3. **Use async handler:**
   ```js
   app.get('/users', response.asyncHandler(async (req, res) => {
     // No try-catch needed!
   }));
   ```

See the [Migration Guide](./README.md#-migration-guide-v1-to-v2) for detailed instructions.

---

## Links

- [NPM Package](https://www.npmjs.com/package/response-kit)
- [GitHub Repository](https://github.com/piyush72yaduvanshi/api-response-kit)
- [Documentation](./README.md)
- [Issue Tracker](https://github.com/piyush72yaduvanshi/api-response-kit/issues)
