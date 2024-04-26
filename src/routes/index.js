const userRoutes = require('./users.routes');
const postRoutes = require('./posts.routes');
const followersRoutes = require('./followers.routes');

const ApiRoutes = (app) => {
    app.use('/api/v1/', userRoutes)
    app.use('/api/v1/', postRoutes)
    app.use('/api/v1', followersRoutes)
};

module.exports = ApiRoutes;