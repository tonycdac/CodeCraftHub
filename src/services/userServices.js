const User = require('../models/userModel');

// Function to create a new user
exports.createUser = async (userData) => {
  const user = new User(userData);
  return await user.save();
};

// Function to find a user by email
exports.findUserByEmail = async (email) => {
  return await User.findOne({ email });
};