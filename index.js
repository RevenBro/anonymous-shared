module.exports = {
  connectDB: require('./config/database'),
  User: require('./models/User'),
  Message: require('./models/Message')
};