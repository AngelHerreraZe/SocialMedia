const { Router } = require('express');
const authenticate = require('../middlewares/auth.middleware');
const postsController = require('./../controllers/post.controller')
const { upload } = require('../utils/multer');


const router = Router();

router
    .route('/post')
    .post(upload.array("photosOrVideos",10), authenticate, postsController.createPost)

module.exports = router;