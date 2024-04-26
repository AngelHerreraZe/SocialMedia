const {Router} = require('express');
const authenticate = require('../middlewares/auth.middleware');
const followersController = require('./../controllers/followers.controller')

const router = Router();

router
    .route('/follow/:user_id')
    .put(authenticate, followersController.followUser)

router.get('/followeds', authenticate, followersController.getFolloweds)
    

module.exports = router;