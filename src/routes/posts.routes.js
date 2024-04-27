const { Router } = require('express');
const authenticate = require('../middlewares/auth.middleware');
const postsController = require('./../controllers/post.controller')
const { upload } = require('../utils/multer');


const router = Router();

router
    .route('/post')
    .post(upload.array("photosOrVideos",10), authenticate, postsController.createPost)
    .get(authenticate, postsController.getHomePosts)

router
    .route('/post/:id')
    .put(authenticate, postsController.updatePostInfo)
    .delete(authenticate, postsController.deletePost)
    .get(authenticate, postsController.getPost)

router
    .route('/post/:post_id/like')
    .post(authenticate, postsController.likePost)
    .get(authenticate, postsController.getPostLikes)

module.exports = router;