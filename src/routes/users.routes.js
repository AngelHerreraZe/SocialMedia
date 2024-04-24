const { Router } = require('express');
const { createUserValidator } = require('../validators/users.validators');
const usersController = require('../controllers/users.controller');
const {upload} = require('./../utils/multer');
const authenticate = require('../middlewares/auth.middleware');

const router = Router();

router
    .route("/users")
    .post(createUserValidator, usersController.create)
    .put(upload.single('photo'), authenticate, usersController.updateProfilePhoto)
    .delete(authenticate,usersController.userDelete)

router.post("/users/login", usersController.userLogin)

router.put("/user/:id", authenticate, usersController.updateUser)

module.exports = router;