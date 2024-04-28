const userRoutes = require('./users.routes');
const postRoutes = require('./posts.routes');
const followersRoutes = require('./followers.routes');
const commmentsRoutes = require('./comments.routes');
const messagesRoutes = require('./messages.routes');

const ApiRoutes = (app) => {
  app.use('/api/v1/', userRoutes)
  app.use('/api/v1/', postRoutes)
  app.use('/api/v1', followersRoutes)
  app.use('/api/v1', commmentsRoutes)
  app.use('/api/v1', messagesRoutes)
};

module.exports = ApiRoutes;
