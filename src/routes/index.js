const userRoutes = require('./users.routes');
const postRoutes = require('./posts.routes');

const ApiRoutes = (app) => {
    app.use('/api/v1/', userRoutes)
    app.use('/api/v1/', postRoutes)
};

module.exports = ApiRoutes;