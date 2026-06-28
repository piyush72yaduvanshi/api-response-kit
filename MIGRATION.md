# Migration Guide: v1 to v2

This guide will help you migrate from Response Kit v1 to v2, or adopt v2 features gradually.

## Table of Contents

1. [Overview](#overview)
2. [Breaking Changes](#breaking-changes)
3. [New Features](#new-features)
4. [Migration Strategies](#migration-strategies)
5. [Step-by-Step Migration](#step-by-step-migration)
6. [Common Patterns](#common-patterns)
7. [Troubleshooting](#troubleshooting)

---

## Overview

**Good News:** Response Kit v2 is **100% backward compatible** with v1. You can upgrade immediately without any code changes.

```bash
npm install response-kit@latest
```

Your existing v1 code will continue to work:

```js
// v1 code - still works in v2!
response.success(res, data, 'Success');
response.notFound(res, 'Not found');
```

## Breaking Changes

**None!** 🎉

Version 2 introduces only **additive changes**. All v1 APIs remain functional.

---

## New Features

### 1. Express Middleware

**Before (v1):**
```js
app.get('/users', (req, res) => {
  response.success(res, users, 'Users fetched');
});
```

**After (v2):**
```js
app.use(response.middleware());

app.get('/users', (req, res) => {
  res.success(users, 'Users fetched');
});
```

### 2. Global Configuration

**Before (v1):**
```js
// No configuration available
// Response structure was fixed
```

**After (v2):**
```js
response.configure({
  includeTimestamp: true,
  includeRequestId: true,
  successKey: 'success',
  dataKey: 'data',
});
```

### 3. Async Handler

**Before (v1):**
```js
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    response.success(res, users);
  } catch (error) {
    response.internalError(res, error.message);
  }
});
```

**After (v2):**
```js
app.get('/users', response.asyncHandler(async (req, res) => {
  const users = await User.find();
  res.success(users);
}));
```

---

## Migration Strategies

### Strategy 1: No Migration (Keep v1 API)

**Best for:** Small projects, stable codebases, or when you prefer the explicit style.

```bash
npm install response-kit@latest
```

No code changes needed. Continue using v1 API.

**Pros:**
- Zero effort
- No risk
- Works immediately

**Cons:**
- Miss out on cleaner v2 syntax
- No access to configuration features

---

### Strategy 2: Gradual Migration

**Best for:** Most projects - migrate incrementally without rush.

**Step 1:** Upgrade package
```bash
npm install response-kit@latest
```

**Step 2:** Add middleware to new routes
```js
// New routes use middleware
app.use('/api/v2', response.middleware());
app.get('/api/v2/users', (req, res) => {
  res.success(users);
});

// Old routes unchanged
app.get('/api/v1/users', (req, res) => {
  response.success(res, users);
});
```

**Step 3:** Migrate routes one at a time
```js
// Migrate route by route as you work on them
```

**Pros:**
- Low risk
- Flexible timeline
- Test thoroughly at each step

**Cons:**
- Mixed code styles temporarily
- Takes longer to complete

---

### Strategy 3: Full Migration

**Best for:** New projects or major refactors.

**Step 1:** Upgrade package
```bash
npm install response-kit@latest
```

**Step 2:** Apply middleware globally
```js
const response = require('response-kit');
const app = express();

app.use(response.middleware());
```

**Step 3:** Update all routes

Use find & replace (with care):
- `response.success(res,` → `res.success(`
- `response.created(res,` → `res.created(`
- `response.notFound(res,` → `res.notFound(`
- `response.badRequest(res,` → `res.badRequest(`
- etc.

**Step 4:** Add async handlers
```js
// Wrap async routes with asyncHandler
app.get('/users', response.asyncHandler(async (req, res) => {
  // ...
}));
```

**Pros:**
- Clean, consistent codebase
- Full v2 benefits immediately
- Easier to maintain going forward

**Cons:**
- More changes at once
- Requires thorough testing
- Higher initial effort

---

## Step-by-Step Migration

### Step 1: Update Package

```bash
npm install response-kit@latest
```

Verify installation:
```js
const response = require('response-kit');
console.log(response.middleware); // Should exist
console.log(response.asyncHandler); // Should exist
console.log(response.configure); // Should exist
```

---

### Step 2: Test Existing Code

Run your test suite to ensure v1 code still works:

```bash
npm test
```

All existing tests should pass without changes.

---

### Step 3: Add Middleware (Optional)

```js
const express = require('express');
const response = require('response-kit');

const app = express();

// Add this line
app.use(response.middleware());

// Now you can use both styles:
app.get('/v1-style', (req, res) => {
  response.success(res, data); // v1 - still works
});

app.get('/v2-style', (req, res) => {
  res.success(data); // v2 - new style
});
```

---

### Step 4: Configure (Optional)

```js
response.configure({
  includeTimestamp: true,
  includeRequestId: true,
});

// Configuration applies to ALL responses (v1 and v2 style)
```

---

### Step 5: Migrate Routes

Migrate one route at a time:

**Before:**
```js
app.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return response.notFound(res, 'User not found');
    }
    
    return response.success(res, user, 'User found');
  } catch (error) {
    return response.internalError(res, error.message);
  }
});
```

**After:**
```js
app.get('/users/:id', response.asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  
  if (!user) {
    return res.notFound('User not found');
  }
  
  return res.success(user, 'User found');
}));
```

---

### Step 6: Update Error Handler

**Before:**
```js
app.use((err, req, res, next) => {
  console.error(err);
  response.internalError(res, err.message);
});
```

**After:**
```js
app.use((err, req, res, next) => {
  console.error(err);
  res.internalError(err.message);
});
```

---

## Common Patterns

### Pattern 1: CRUD Routes Migration

**Before (v1):**
```js
const express = require('express');
const response = require('response-kit');
const app = express();

app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    response.success(res, users);
  } catch (error) {
    response.internalError(res, error.message);
  }
});

app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    response.created(res, user);
  } catch (error) {
    response.internalError(res, error.message);
  }
});

app.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return response.notFound(res, 'User not found');
    }
    response.success(res, user);
  } catch (error) {
    response.internalError(res, error.message);
  }
});
```

**After (v2):**
```js
const express = require('express');
const response = require('response-kit');
const app = express();

app.use(response.middleware());

app.get('/users', response.asyncHandler(async (req, res) => {
  const users = await User.find();
  res.success(users);
}));

app.post('/users', response.asyncHandler(async (req, res) => {
  const user = await User.create(req.body);
  res.created(user);
}));

app.get('/users/:id', response.asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.notFound('User not found');
  }
  res.success(user);
}));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.internalError(err.message);
});
```

**Benefits:**
- 40% less code
- No try-catch blocks
- Cleaner, more readable
- Centralized error handling

---

### Pattern 2: Validation Migration

**Before (v1):**
```js
app.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email) {
      return response.validationError(res, {
        email: 'Email is required'
      });
    }
    
    const user = await User.create({ email, password });
    response.created(res, user);
  } catch (error) {
    response.internalError(res, error.message);
  }
});
```

**After (v2):**
```js
app.post('/register', response.asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  if (!email) {
    return res.validationError({
      email: 'Email is required'
    });
  }
  
  const user = await User.create({ email, password });
  res.created(user);
}));
```

---

### Pattern 3: Pagination Migration

**Before (v1):**
```js
app.get('/users', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const users = await User.find()
      .skip((page - 1) * limit)
      .limit(limit);
    
    const total = await User.countDocuments();
    
    response.paginate(res, users, page, limit, total);
  } catch (error) {
    response.internalError(res, error.message);
  }
});
```

**After (v2):**
```js
app.get('/users', response.asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  
  const users = await User.find()
    .skip((page - 1) * limit)
    .limit(limit);
  
  const total = await User.countDocuments();
  
  res.paginate(users, page, limit, total);
}));
```

---

### Pattern 4: Middleware Chain Migration

**Before (v1):**
```js
function authenticate(req, res, next) {
  if (!req.headers.authorization) {
    return response.unauthorized(res, 'Token required');
  }
  next();
}

app.get('/profile', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    response.success(res, user);
  } catch (error) {
    response.internalError(res, error.message);
  }
});
```

**After (v2):**
```js
function authenticate(req, res, next) {
  if (!req.headers.authorization) {
    return res.unauthorized('Token required');
  }
  next();
}

app.get('/profile', 
  authenticate, 
  response.asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    res.success(user);
  })
);
```

---

## Troubleshooting

### Issue 1: Middleware Not Working

**Problem:**
```js
app.get('/users', (req, res) => {
  res.success(users); // TypeError: res.success is not a function
});
```

**Solution:**
Make sure middleware is applied before routes:
```js
// ✅ Correct order
app.use(response.middleware());
app.get('/users', (req, res) => res.success(users));

// ❌ Wrong order
app.get('/users', (req, res) => res.success(users));
app.use(response.middleware()); // Too late!
```

---

### Issue 2: Mixed v1/v2 Styles

**Problem:**
Confusion about which style to use.

**Solution:**
Both styles work! Choose one for consistency:

```js
// Option A: Use middleware everywhere
app.use(response.middleware());
res.success(data);

// Option B: Use v1 style everywhere
response.success(res, data);

// Option C: Mix (during migration)
// Explicitly document which routes use which style
```

---

### Issue 3: Configuration Not Applied

**Problem:**
```js
response.configure({ includeTimestamp: true });
// But responses don't include timestamp
```

**Solution:**
Configuration must be set before routes are defined:

```js
// ✅ Correct
response.configure({ includeTimestamp: true });
app.use(response.middleware());
// Define routes...

// ❌ Wrong
// Define routes...
response.configure({ includeTimestamp: true }); // Too late!
```

---

### Issue 4: Async Handler Not Catching Errors

**Problem:**
Errors not being caught.

**Solution:**
Make sure you're using `response.asyncHandler()`:

```js
// ❌ Wrong
app.get('/users', async (req, res) => {
  await User.find(); // Errors not caught!
});

// ✅ Correct
app.get('/users', response.asyncHandler(async (req, res) => {
  await User.find(); // Errors caught automatically
}));
```

---

### Issue 5: TypeScript Errors

**Problem:**
TypeScript doesn't recognize new methods on `res`.

**Solution:**
Use the `ExtendedResponse` type:

```typescript
import { ExtendedResponse } from 'response-kit';
import { Request } from 'express';

app.get('/users', (req: Request, res: ExtendedResponse) => {
  res.success(users); // TypeScript now knows about this method
});
```

---

## Testing Your Migration

### 1. Unit Tests

Update tests to use v2 style:

**Before:**
```js
it('should return users', async () => {
  const res = await request(app).get('/users');
  expect(res.status).toBe(200);
  expect(res.body.success).toBe(true);
});
```

**After:**
```js
// Tests don't change! Response format is the same.
it('should return users', async () => {
  const res = await request(app).get('/users');
  expect(res.status).toBe(200);
  expect(res.body.success).toBe(true);
});
```

---

### 2. Integration Tests

Test with configuration:

```js
beforeAll(() => {
  response.configure({
    includeTimestamp: true,
    includeRequestId: true,
  });
});

it('should include timestamp', async () => {
  const res = await request(app).get('/users');
  expect(res.body.timestamp).toBeDefined();
  expect(res.body.requestId).toBeDefined();
});

afterAll(() => {
  response.resetConfig();
});
```

---

## Checklist

Use this checklist to track your migration:

- [ ] Updated to latest version (`npm install response-kit@latest`)
- [ ] Verified existing v1 code still works
- [ ] Added middleware (`app.use(response.middleware())`)
- [ ] Configured global settings (if needed)
- [ ] Updated route handlers to use v2 style
- [ ] Added async handlers where appropriate
- [ ] Updated error handling middleware
- [ ] Updated TypeScript types (if using TypeScript)
- [ ] Updated documentation
- [ ] Ran all tests
- [ ] Reviewed example files
- [ ] Deployed to staging
- [ ] Monitored for issues

---

## Getting Help

If you encounter issues during migration:

1. Check this migration guide
2. Review [examples/](../examples/)
3. Read the [main README](../README.md)
4. Check [documentation](../docs/)
5. Open an issue on [GitHub](https://github.com/piyush72yaduvanshi/api-response-kit/issues)

---

## Summary

- ✅ v2 is 100% backward compatible
- ✅ You can adopt new features gradually
- ✅ Both v1 and v2 styles can coexist
- ✅ Migration can be done at your own pace
- ✅ No breaking changes to worry about

**Recommended approach:** Start with gradual migration, adopt features as you refactor existing code.
