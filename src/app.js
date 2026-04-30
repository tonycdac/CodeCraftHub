src/app.js
const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const { errorMiddleware } = require('./middlewares/errorMiddleware');

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(express.json()); // for parsing application/json

// Routes
app.use('/api/users', userRoutes);

// Error Handling Middleware
app.use(errorMiddleware);

module.exports = app;