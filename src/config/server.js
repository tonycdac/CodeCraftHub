const dotenv = require('dotenv');

dotenv.config();

const config = {
  PORT: process.env.PORT || 5000,
  JWT_SECRET: process.env.JWT_SECRET || 'your_jwt_secret',
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/userdb',
};

module.exports = config;