/**
 * Response Kit v2 - Middleware Example
 * Demonstrates using the middleware API for cleaner code
 */

const express = require('express');
const response = require('../src/index');

const app = express();

// Parse JSON bodies
app.use(express.json());

// Configure Response Kit globally
response.configure({
  includeTimestamp: true,
  includeRequestId: true,
});

// Apply Response Kit middleware
app.use(response.middleware());

// Mock database
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user' },
];

let nextId = 4;

// Routes using middleware API

// Get all users
app.get('/users', (req, res) => {
  res.success(users, 'Users fetched successfully');
});

// Get user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.notFound('User not found');
  }
  
  res.success(user, 'User found');
});

// Create new user
app.post('/users', (req, res) => {
  const { name, email, role } = req.body;
  
  // Validation
  const errors = {};
  if (!name) errors.name = 'Name is required';
  if (!email) errors.email = 'Email is required';
  if (role && !['admin', 'user'].includes(role)) {
    errors.role = 'Role must be either admin or user';
  }
  
  if (Object.keys(errors).length > 0) {
    return res.validationError(errors, 'Validation failed');
  }
  
  // Check for duplicate email
  const existing = users.find(u => u.email === email);
  if (existing) {
    return res.conflict('Email already exists');
  }
  
  // Create user
  const newUser = {
    id: nextId++,
    name,
    email,
    role: role || 'user',
  };
  
  users.push(newUser);
  
  res.created(newUser, 'User created successfully');
});

// Update user
app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.notFound('User not found');
  }
  
  // Update fields
  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;
  if (req.body.role) user.role = req.body.role;
  
  res.success(user, 'User updated successfully');
});

// Delete user
app.delete('/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.notFound('User not found');
  }
  
  users.splice(index, 1);
  
  res.success(null, 'User deleted successfully');
});

// Paginated endpoint
app.get('/users-paginated', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 2;
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  const paginatedUsers = users.slice(startIndex, endIndex);
  
  res.paginate(paginatedUsers, page, limit, users.length);
});

// 404 handler
app.use((req, res) => {
  res.notFound(`Route ${req.method} ${req.path} not found`);
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.internalError(err.message || 'Internal server error');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('\nTry these endpoints:');
  console.log(`  GET    http://localhost:${PORT}/users`);
  console.log(`  GET    http://localhost:${PORT}/users/1`);
  console.log(`  POST   http://localhost:${PORT}/users`);
  console.log(`  PUT    http://localhost:${PORT}/users/1`);
  console.log(`  DELETE http://localhost:${PORT}/users/1`);
  console.log(`  GET    http://localhost:${PORT}/users-paginated?page=1&limit=2`);
});
