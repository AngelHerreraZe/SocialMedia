const { Router } = require('express');
const authenticate = require('../middlewares/auth.middleware');
const commentController = require('./../controllers/comments.controller')

const router = Router();

router
    .route('/comment/:post_id')
    .post(authenticate, commentController.createComment)
    .get(authenticate, commentController.getPostComments)

router
    .route('/comment/:id')
    .put(authenticate, commentController.updateComment)
    .delete(authenticate, commentController.deleteComment)

router
    .route('/comment/:comment_id/reply')
    .post(authenticate, commentController.createReply)

module.exports = router;