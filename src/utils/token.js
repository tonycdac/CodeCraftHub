const jwt = require('jsonwebtoken');
const config = require('../config/server');

exports.generateToken = (userId) => {
  return jwt.sign({ userId }, config.JWT_SECRET, { expiresIn: '1h' });
};

exports.verifyToken = (token) => {
  return jwt.verify(token, config.JWT_SECRET);
};