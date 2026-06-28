/**
 * Response Kit v2 - Async Handler Example
 * Demonstrates using asyncHandler to eliminate try-catch blocks
 */

const express = require('express');
const response = require('../src/index');

const app = express();

app.use(express.json());
app.use(response.middleware());

// Simulated database operations
const db = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ],
  
  async findAll() {
    // Simulate async database call
    await new Promise(resolve => setTimeout(resolve, 100));
    return this.users;
  },
  
  async findById(id) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return this.users.find(u => u.id === parseInt(id));
  },
  
  async create(userData) {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Simulate random error (10% chance)
    if (Math.random() < 0.1) {
      throw new Error('Database connection failed');
    }
    
    const newUser = {
      id: this.users.length + 1,
      ...userData,
    };
    
    this.users.push(newUser);
    return newUser;
  },
  
  async update(id, userData) {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const user = await this.findById(id);
    if (user) {
      Object.assign(user, userData);
      return user;
    }
    return null;
  },
  
  async delete(id) {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const index = this.users.findIndex(u => u.id === parseInt(id));
    if (index !== -1) {
      this.users.splice(index, 1);
      return true;
    }
    return false;
  },
};

// Routes using async handler

// Get all users - any error is automatically caught
app.get('/users', response.asyncHandler(async (req, res) => {
  const users = await db.findAll();
  res.success(users, 'Users fetched successfully');
}));

// Get user by ID
app.get('/users/:id', response.asyncHandler(async (req, res) => {
  const user = await db.findById(req.params.id);
  
  if (!user) {
    return res.notFound('User not found');
  }
  
  res.success(user, 'User found');
}));

// Create user - errors are caught automatically
app.post('/users', response.asyncHandler(async (req, res) => {
  const { name, email } = req.body;
  
  // Validation
  if (!name || !email) {
    return res.validationError({
      name: !name ? 'Name is required' : undefined,
      email: !email ? 'Email is required' : undefined,
    });
  }
  
  // Create user (may throw error - will be caught by asyncHandler)
  const user = await db.create({ name, email });
  
  res.created(user, 'User created successfully');
}));

// Update user
app.put('/users/:id', response.asyncHandler(async (req, res) => {
  const user = await db.update(req.params.id, req.body);
  
  if (!user) {
    return res.notFound('User not found');
  }
  
  res.success(user, 'User updated successfully');
}));

// Delete user
app.delete('/users/:id', response.asyncHandler(async (req, res) => {
  const deleted = await db.delete(req.params.id);
  
  if (!deleted) {
    return res.notFound('User not found');
  }
  
  res.success(null, 'User deleted successfully');
}));

// Route that simulates an error
app.get('/error-test', response.asyncHandler(async (req, res) => {
  // This error will be caught by asyncHandler and passed to error handler
  throw new Error('Simulated error for testing');
}));

// Route with nested async operations
app.get('/users/:id/profile', response.asyncHandler(async (req, res) => {
  const user = await db.findById(req.params.id);
  
  if (!user) {
    return res.notFound('User not found');
  }
  
  // Simulate fetching additional data
  const additionalData = await Promise.all([
    Promise.resolve({ posts: 10 }),
    Promise.resolve({ followers: 50 }),
    Promise.resolve({ following: 30 }),
  ]);
  
  res.success({
    ...user,
    stats: {
      posts: additionalData[0].posts,
      followers: additionalData[1].followers,
      following: additionalData[2].following,
    },
  }, 'Profile fetched successfully');
}));

// 404 handler
app.use((req, res) => {
  res.notFound('Endpoint not found');
});

// Global error handler - catches all errors from asyncHandler
app.use((err, req, res, next) => {
  console.error('Caught error:', err.message);
  
  // You can add custom error handling logic here
  if (err.name === 'ValidationError') {
    return res.badRequest(err.message);
  }
  
  if (err.name === 'CastError') {
    return res.badRequest('Invalid ID format');
  }
  
  // Default error response
  res.internalError(err.message || 'Internal server error');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('\nAsync Handler Example - No try-catch needed!');
  console.log('\nTry these endpoints:');
  console.log(`  GET    http://localhost:${PORT}/users`);
  console.log(`  GET    http://localhost:${PORT}/users/1`);
  console.log(`  POST   http://localhost:${PORT}/users`);
  console.log(`  GET    http://localhost:${PORT}/error-test (to test error handling)`);
  console.log(`  GET    http://localhost:${PORT}/users/1/profile`);
});
