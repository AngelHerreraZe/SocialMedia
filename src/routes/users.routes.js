const { Router } = require('express');
const { createUserValidator } = require('../validators/users.validators');
const usersController = require('../controllers/users.controller');
const { upload } = require('./../utils/multer');
const authenticate = require('../middlewares/auth.middleware');

const router = Router();

/**
 * @swagger
 * components:
 *  securitySchemes:
 *    bearerAuth:
 *      type: http
 *      scheme: bearer
 *      bearerFormat: JWT
 *  schemas:
 *    Auth:
 *      type: object
*       properties:
          
 *  
*/

router
  .route('/users')
  .post(createUserValidator, usersController.create)
  .put(upload.single('photo'), authenticate, usersController.updateProfilePhoto)
  .delete(authenticate, usersController.userDelete)

router.post('/users/login', usersController.userLogin);

router
  .route('/user/:id')
  .put(authenticate, usersController.updateUser)
  .get(authenticate, usersController.getUserInfo)

router
  .route('/block/user/:blocked_user_id')
  .post(authenticate, usersController.blockUser)
  .delete(authenticate, usersController.unblockUser)
  .get(authenticate, usersController.getBlockedUser)

router
    .route('/private/user')
    .put(authenticate, usersController.changePrivateStatus)

module.exports = router;
