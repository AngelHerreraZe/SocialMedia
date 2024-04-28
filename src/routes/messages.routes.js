const { Router } = require('express');
const authenticate = require('../middlewares/auth.middleware');
const messagesController = require('./../controllers/messages.controller');

const router = Router();

router
  .route('/message/:receiver_id')
  .post(authenticate, messagesController.createMessage)
  .get(authenticate, messagesController.getConversation);

router
  .route('/message/:id')
  .put(authenticate, messagesController.editMessage)
  .delete(authenticate, messagesController.deleteMessage);

module.exports = router;
