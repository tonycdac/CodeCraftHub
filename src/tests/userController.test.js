const request = require('supertest');
const app = require('../app'); // Assuming express instance is exported from app.js
const User = require('../models/userModel');

describe('User Controller', () => {
  beforeAll(async () => {
    await User.deleteMany(); // Clean the database before tests
  });

  test('should register a new user', async () => {
    const response = await request(app)
      .post('/api/users/register')
      .send({ username: 'testuser', email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('User created successfully!');
  });

  test('should login an existing user', async () => {
    const response = await request(app)
      .post('/api/users/login')
      .send({ email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});