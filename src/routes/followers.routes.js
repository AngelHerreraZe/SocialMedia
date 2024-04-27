const {Router} = require('express');
const authenticate = require('../middlewares/auth.middleware');
const followersController = require('./../controllers/followers.controller')

const router = Router();

router.put('/follow/:user_id',authenticate, followersController.followUser)

router.get('/followeds', authenticate, followersController.getFolloweds)
    
router.get('/followers', authenticate, followersController.getFollowers)

router.delete('/unfollow/:user_id',authenticate, followersController.unfollowUser)

router.put('/bf/:user_id', authenticate, followersController.changeBfStatus)
module.exports = router;