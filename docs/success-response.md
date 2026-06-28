# Success Responses

This document covers all success response helpers in Response Kit v2.

Success responses are used when an operation completes successfully.

---

## Overview

Response Kit provides two success response helpers:

1. **`success()`** - General success responses (200)
2. **`created()`** - Resource creation responses (201)

Both methods are available in two ways:
- **Middleware API** (v2): `res.success(data, message)`
- **Direct API** (v1): `response.success(res, data, message)`

---

## success()

Use this method when data is fetched or an operation completes successfully.

### Using Middleware (Recommended)

```js
app.use(response.middleware());

app.get('/users', (req, res) => {
  const users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' }
  ];

  res.success(users, 'Users fetched successfully');
});
```

### Using Direct API

```js
app.get('/users', (req, res) => {
  const users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' }
  ];

  response.success(res, users, 'Users fetched successfully');
});
```

### Syntax

**Middleware API:**
```js
res.success(data, message, statusCode)
```

**Direct API:**
```js
response.success(res, data, message, statusCode)
```

### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `data` | any | No | `null` | Response data |
| `message` | string | No | `'Success'` | Success message |
| `statusCode` | number | No | `200` | HTTP status code |

### Response Structure

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    { "id": 1, "name": "John Doe" },
    { "id": 2, "name": "Jane Smith" }
  ]
}
```

**Status Code:** `200 OK`

### With Configuration

```js
response.configure({
  includeTimestamp: true,
  includeRequestId: true,
});

res.success(users, 'Users fetched successfully');
```

**Response:**
```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [...],
  "timestamp": "2024-01-15T10:30:00.000Z",
  "requestId": "1705315800000-a1b2c3d4e"
}
```

### Custom Status Code

You can override the default 200 status code:

```js
res.success(data, 'Operation completed', 202);
```

**Status Code:** `202 Accepted`

---

## created()

Use this method after successfully creating a new resource.

### Common Use Cases

- User registration
- Creating a new post/article
- Adding a new product
- Creating a new order

### Using Middleware (Recommended)

```js
app.use(response.middleware());

app.post('/users', response.asyncHandler(async (req, res) => {
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
  });

  res.created(user, 'User created successfully');
}));
```

### Using Direct API

```js
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  
  response.created(res, user, 'User created successfully');
});
```

### Syntax

**Middleware API:**
```js
res.created(data, message)
```

**Direct API:**
```js
response.created(res, data, message)
```

### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `data` | any | No | `null` | Created resource data |
| `message` | string | No | `'Created Successfully'` | Success message |

### Response Structure

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Status Code:** `201 Created`

---

## Examples

### Example 1: Fetching User Profile

```js
app.get('/profile', response.asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  
  res.success(user, 'Profile fetched successfully');
}));
```

### Example 2: Creating a Blog Post

```js
app.post('/posts', response.asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  
  const post = await Post.create({
    title,
    content,
    author: req.user.id,
  });
  
  res.created(post, 'Post created successfully');
}));
```

### Example 3: Updating a Resource

```js
app.put('/users/:id', response.asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  
  res.success(user, 'User updated successfully');
}));
```

### Example 4: Success Without Data

```js
app.post('/logout', (req, res) => {
  req.session.destroy();
  
  res.success(null, 'Logged out successfully');
});
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully",
  "data": null
}
```

### Example 5: Custom Response Keys

```js
response.configure({
  successKey: 'status',
  dataKey: 'result',
  messageKey: 'msg',
});

res.success({ count: 10 }, 'Data retrieved');
```

**Response:**
```json
{
  "status": true,
  "msg": "Data retrieved",
  "result": { "count": 10 }
}
```

---

## Best Practices

### ✅ Do's

- Use `success()` for GET requests and general operations
- Use `created()` for POST requests that create resources
- Provide meaningful success messages
- Use consistent message patterns across your API
- Include relevant data in the response

```js
// ✅ Good
res.success(user, 'User fetched successfully');
res.created(post, 'Post created successfully');
```

### ❌ Don'ts

- Don't use `success()` after creating resources (use `created()`)
- Don't send empty or generic messages
- Don't include sensitive data in responses
- Don't manually write JSON if using Response Kit

```js
// ❌ Bad
response.success(res, user, ''); // Empty message
res.success({ password: 'secret123' }); // Sensitive data
res.json({ success: true, data: user }); // Manual JSON
```

---

## TypeScript

Response Kit includes full TypeScript support:

```typescript
import response, { ExtendedResponse } from 'response-kit';
import { Request } from 'express';

interface User {
  id: number;
  name: string;
  email: string;
}

app.get('/users/:id', async (req: Request, res: ExtendedResponse) => {
  const user: User = await User.findById(req.params.id);
  
  res.success(user, 'User fetched successfully');
});
```

---

## Advanced Usage

### Conditional Success Responses

```js
app.get('/search', response.asyncHandler(async (req, res) => {
  const results = await searchDatabase(req.query.q);
  
  if (results.length === 0) {
    return res.success([], 'No results found');
  }
  
  res.success(results, `Found ${results.length} results`);
}));
```

### Success with Additional Metadata

```js
response.configure({
  includeMeta: true,
});

res.success(users, 'Users fetched');
```

**Response:**
```json
{
  "success": true,
  "message": "Users fetched",
  "data": [...],
  "meta": {
    "method": "GET",
    "path": "/users"
  }
}
```

### Nested Data Structures

```js
app.get('/dashboard', response.asyncHandler(async (req, res) => {
  const data = {
    stats: {
      users: 150,
      posts: 320,
      comments: 1240
    },
    recentActivity: [...],
    notifications: [...]
  };
  
  res.success(data, 'Dashboard data fetched');
}));
```

---

## Related

- [Error Responses](./error-response.md)
- [Pagination](./pagination.md)
- [Getting Started](./getting-started.md)
