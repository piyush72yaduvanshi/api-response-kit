/**
 * Complete API Example - Response Kit v2
 * 
 * This example demonstrates a complete REST API with:
 * - Express middleware
 * - Global configuration
 * - Async handlers
 * - CRUD operations
 * - Validation
 * - Pagination
 * - Authentication
 * - Error handling
 */

const express = require('express');
const response = require('../src/index');

const app = express();

// ========================================
// Configuration
// ========================================

// Configure Response Kit globally
response.configure({
  includeTimestamp: true,
  includeRequestId: true,
  includeMeta: false,
});

// ========================================
// Middleware
// ========================================

// Parse JSON bodies
app.use(express.json());

// Apply Response Kit middleware
app.use(response.middleware());

// Simple request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// ========================================
// Mock Database
// ========================================

const database = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', active: true },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', active: true },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', active: true },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'user', active: false },
  ],
  posts: [
    { id: 1, userId: 1, title: 'First Post', content: 'Hello world', published: true },
    { id: 2, userId: 1, title: 'Second Post', content: 'Another post', published: true },
    { id: 3, userId: 2, title: 'Jane\'s Post', content: 'My first post', published: false },
  ],
  nextUserId: 5,
  nextPostId: 4,
};

// ========================================
// Helper Functions
// ========================================

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function authenticateUser(email, password) {
  // Mock authentication - in production, verify against hashed password
  return database.users.find(u => u.email === email);
}

// ========================================
// Authentication Middleware
// ========================================

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.unauthorized('Authorization header required');
  }
  
  const token = authHeader.split(' ')[1];
  
  if (!token) {
    return res.unauthorized('Bearer token required');
  }
  
  // Mock token verification - in production, use JWT
  const userId = parseInt(token);
  const user = database.users.find(u => u.id === userId);
  
  if (!user) {
    return res.unauthorized('Invalid token');
  }
  
  req.user = user;
  next();
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.forbidden(`${role} role required`);
    }
    next();
  };
}

// ========================================
// Routes - Home
// ========================================

app.get('/', (req, res) => {
  res.success({
    name: 'Response Kit API',
    version: '2.0.0',
    endpoints: {
      auth: 'POST /auth/login',
      users: 'GET /users, POST /users, GET /users/:id, PUT /users/:id, DELETE /users/:id',
      posts: 'GET /posts, POST /posts, GET /posts/:id, PUT /posts/:id, DELETE /posts/:id',
    },
  }, 'Welcome to Response Kit v2 API');
});

// ========================================
// Routes - Authentication
// ========================================

app.post('/auth/login', response.asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  // Validation
  if (!email || !password) {
    return res.validationError({
      email: !email ? 'Email is required' : undefined,
      password: !password ? 'Password is required' : undefined,
    });
  }
  
  // Authenticate
  const user = authenticateUser(email, password);
  
  if (!user) {
    return res.unauthorized('Invalid credentials');
  }
  
  // Mock token - in production, use JWT
  const token = String(user.id);
  
  res.success({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  }, 'Login successful');
}));

// ========================================
// Routes - Users (CRUD)
// ========================================

// Get all users (with pagination and filtering)
app.get('/users', response.asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const active = req.query.active;
  const search = req.query.search;
  
  // Validation
  if (page < 1) {
    return res.badRequest('Page must be at least 1');
  }
  
  if (limit < 1 || limit > 100) {
    return res.badRequest('Limit must be between 1 and 100');
  }
  
  // Filter users
  let users = database.users;
  
  if (active !== undefined) {
    users = users.filter(u => u.active === (active === 'true'));
  }
  
  if (search) {
    users = users.filter(u => 
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  // Paginate
  const total = users.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedUsers = users.slice(startIndex, endIndex);
  
  res.paginate(paginatedUsers, page, limit, total);
}));

// Get user by ID
app.get('/users/:id', response.asyncHandler(async (req, res) => {
  const user = database.users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.notFound('User not found');
  }
  
  res.success(user, 'User found');
}));

// Create user
app.post('/users', response.asyncHandler(async (req, res) => {
  const { name, email, role } = req.body;
  
  // Validation
  const errors = {};
  
  if (!name) {
    errors.name = 'Name is required';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (!email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(email)) {
    errors.email = 'Invalid email format';
  }
  
  if (role && !['admin', 'user'].includes(role)) {
    errors.role = 'Role must be either "admin" or "user"';
  }
  
  if (Object.keys(errors).length > 0) {
    return res.validationError(errors);
  }
  
  // Check for duplicate email
  const existing = database.users.find(u => u.email === email);
  if (existing) {
    return res.conflict('User with this email already exists');
  }
  
  // Create user
  const newUser = {
    id: database.nextUserId++,
    name,
    email,
    role: role || 'user',
    active: true,
  };
  
  database.users.push(newUser);
  
  res.created(newUser, 'User created successfully');
}));

// Update user
app.put('/users/:id', authenticate, response.asyncHandler(async (req, res) => {
  const user = database.users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.notFound('User not found');
  }
  
  // Check permissions
  if (req.user.id !== user.id && req.user.role !== 'admin') {
    return res.forbidden('You can only update your own profile');
  }
  
  // Validation
  const { name, email, active } = req.body;
  const errors = {};
  
  if (name !== undefined && name.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (email !== undefined && !validateEmail(email)) {
    errors.email = 'Invalid email format';
  }
  
  if (Object.keys(errors).length > 0) {
    return res.validationError(errors);
  }
  
  // Update user
  if (name !== undefined) user.name = name;
  if (email !== undefined) {
    // Check for duplicate email
    const existing = database.users.find(u => u.email === email && u.id !== user.id);
    if (existing) {
      return res.conflict('Email already in use');
    }
    user.email = email;
  }
  if (active !== undefined && req.user.role === 'admin') {
    user.active = active;
  }
  
  res.success(user, 'User updated successfully');
}));

// Delete user (admin only)
app.delete('/users/:id', 
  authenticate, 
  requireRole('admin'),
  response.asyncHandler(async (req, res) => {
    const index = database.users.findIndex(u => u.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.notFound('User not found');
    }
    
    database.users.splice(index, 1);
    
    res.success(null, 'User deleted successfully');
  })
);

// ========================================
// Routes - Posts
// ========================================

// Get all posts
app.get('/posts', response.asyncHandler(async (req, res) => {
  const published = req.query.published;
  
  let posts = database.posts;
  
  if (published !== undefined) {
    posts = posts.filter(p => p.published === (published === 'true'));
  }
  
  res.success(posts, 'Posts fetched successfully');
}));

// Get post by ID
app.get('/posts/:id', response.asyncHandler(async (req, res) => {
  const post = database.posts.find(p => p.id === parseInt(req.params.id));
  
  if (!post) {
    return res.notFound('Post not found');
  }
  
  res.success(post, 'Post found');
}));

// Create post (authenticated users only)
app.post('/posts', authenticate, response.asyncHandler(async (req, res) => {
  const { title, content, published } = req.body;
  
  // Validation
  const errors = {};
  
  if (!title) {
    errors.title = 'Title is required';
  } else if (title.length < 3) {
    errors.title = 'Title must be at least 3 characters';
  }
  
  if (!content) {
    errors.content = 'Content is required';
  }
  
  if (Object.keys(errors).length > 0) {
    return res.validationError(errors);
  }
  
  // Create post
  const newPost = {
    id: database.nextPostId++,
    userId: req.user.id,
    title,
    content,
    published: published || false,
  };
  
  database.posts.push(newPost);
  
  res.created(newPost, 'Post created successfully');
}));

// Update post
app.put('/posts/:id', authenticate, response.asyncHandler(async (req, res) => {
  const post = database.posts.find(p => p.id === parseInt(req.params.id));
  
  if (!post) {
    return res.notFound('Post not found');
  }
  
  // Check ownership
  if (post.userId !== req.user.id && req.user.role !== 'admin') {
    return res.forbidden('You can only update your own posts');
  }
  
  // Update post
  const { title, content, published } = req.body;
  
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  if (published !== undefined) post.published = published;
  
  res.success(post, 'Post updated successfully');
}));

// Delete post
app.delete('/posts/:id', authenticate, response.asyncHandler(async (req, res) => {
  const post = database.posts.find(p => p.id === parseInt(req.params.id));
  
  if (!post) {
    return res.notFound('Post not found');
  }
  
  // Check ownership
  if (post.userId !== req.user.id && req.user.role !== 'admin') {
    return res.forbidden('You can only delete your own posts');
  }
  
  const index = database.posts.findIndex(p => p.id === parseInt(req.params.id));
  database.posts.splice(index, 1);
  
  res.success(null, 'Post deleted successfully');
}));

// ========================================
// Error Handling
// ========================================

// 404 handler
app.use((req, res) => {
  res.notFound(`Endpoint ${req.method} ${req.path} not found`);
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  
  // Don't expose internal errors in production
  const message = process.env.NODE_ENV === 'production'
    ? 'Internal server error'
    : err.message;
  
  res.internalError(message);
});

// ========================================
// Start Server
// ========================================

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('========================================');
  console.log('Response Kit v2 - Complete API Example');
  console.log('========================================');
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('');
  console.log('Configuration:');
  console.log(JSON.stringify(response.getConfig(), null, 2));
  console.log('');
  console.log('Available Endpoints:');
  console.log('');
  console.log('Public:');
  console.log(`  GET    http://localhost:${PORT}/`);
  console.log(`  POST   http://localhost:${PORT}/auth/login`);
  console.log('');
  console.log('Users:');
  console.log(`  GET    http://localhost:${PORT}/users`);
  console.log(`  GET    http://localhost:${PORT}/users?page=1&limit=2`);
  console.log(`  GET    http://localhost:${PORT}/users?active=true&search=john`);
  console.log(`  GET    http://localhost:${PORT}/users/:id`);
  console.log(`  POST   http://localhost:${PORT}/users`);
  console.log(`  PUT    http://localhost:${PORT}/users/:id (auth)`);
  console.log(`  DELETE http://localhost:${PORT}/users/:id (admin)`);
  console.log('');
  console.log('Posts:');
  console.log(`  GET    http://localhost:${PORT}/posts`);
  console.log(`  GET    http://localhost:${PORT}/posts?published=true`);
  console.log(`  GET    http://localhost:${PORT}/posts/:id`);
  console.log(`  POST   http://localhost:${PORT}/posts (auth)`);
  console.log(`  PUT    http://localhost:${PORT}/posts/:id (auth)`);
  console.log(`  DELETE http://localhost:${PORT}/posts/:id (auth)`);
  console.log('');
  console.log('Test Login:');
  console.log('  POST http://localhost:${PORT}/auth/login');
  console.log('  Body: { "email": "john@example.com", "password": "any" }');
  console.log('  Returns: { "token": "1", ... }');
  console.log('');
  console.log('Use token in headers: Authorization: Bearer 1');
  console.log('========================================');
});
