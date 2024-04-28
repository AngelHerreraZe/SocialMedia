const { Router } = require('express');
const authenticate = require('../middlewares/auth.middleware');
const replysController = require('./../controllers/replys.controller')

const router = Router();

router
    .route('/reply/:post_id')
    .post(authenticate, replysController.createReply)
    .get(authenticate, replysController.getComm)

router
    .route('/reply/:id')
    .put(authenticate, replysController.updateComment)
    .delete(authenticate, replysController.deleteComment)

module.exports = router;