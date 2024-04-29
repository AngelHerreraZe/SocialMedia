const catchAsync = require('../utils/catchAsync');
const userServices = require('../services/users.services');
const transporter = require('../utils/mailer');
const bcrypt = require('bcrypt');
const { storage } = require('./../utils/firebase');
const { ref, uploadBytes, getDownloadURL } = require('firebase/storage');
const { status } = require('express/lib/response');
const AuthServices = require('../services/auth.services');
const { Op } = require('sequelize');

exports.create = catchAsync(async (req, res, next) => {
  const { username, email, name, lastname, password, bio } = req.body;
  const user = await userServices.create({
    username,
    email,
    name,
    lastname,
    password,
    bio,
  });
  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: user.email,
    subject: 'Gracias por registrarte.',
    html: `
            <p> Hola ${user.username}, <br>
            Bienvenido a nuestra red social.<br>                
            Recuerda que me puedes contactar al correo: angelherrera1996@gmail.com.<br>
            </p>
          `,
  });
  return res.status(201).json({
    status: 'success',
    message: 'User created successfully',
  });
});

exports.updateProfilePhoto = catchAsync(async (req, res, next) => {
  const user_id = req.user.id;
  const username = req.user.username;
  const imgRef = ref(storage, `profiles-imgs/${username}-photo.jpg`);
  const imgUploaded = await uploadBytes(imgRef, req.file.buffer);
  await userServices.updatePhoto(user_id, imgUploaded);
  res.status(200).send();
});

exports.userLogin = catchAsync(async (req, res, next) => {
  try {
    const { userInfo, password } = req.body;
    const user = await userServices.getUser(userInfo);
    if (!user) {
      next({
        status: 400,
        message: 'Invalid username or email',
        errorName: 'User not found',
      });
    } else {
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        next({
          status: 400,
          message: "The password doesn't match with email user",
          errorName: 'Invalid password',
        });
      } else {
        const { id, username, email } = user;
        const token = AuthServices.genToken({ id, username, email });
        res.json({ token });
      }
    }
  } catch (error) {
    throw error;
  }
});

exports.userDelete = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.user;
    const phrase = req.body.phrase;
    if (phrase === 'Eliminar mi cuenta') {
      await userServices.userDelete(id);
      return res.status(204).send();
    } else {
      next({
        status: 403,
        message: "The phrase doesn't match",
        errorName: 'Phrase incorrect',
      });
    }
  } catch (error) {
    throw error;
  }
});

exports.updateUser = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedInfo = req.body;
    if (Number(id) === Number(req.user.id)) {
      await userServices.updateUser(id, updatedInfo);
      return res.status(204).send();
    } else {
      next({
        status: 403,
        message: "The phrase doesn't match",
        errorName: 'Phrase incorrect',
      });
    }
  } catch (error) {
    throw error;
  }
});

exports.blockUser = catchAsync(async (req, res, next) => {
  try {
    const { blocked_user_id } = req.params;
    const user_id = req.user.id;
    await userServices.blockUser(blocked_user_id, user_id);
    return res.status(200).send();
  } catch (error) {
    throw error;
  }
});

exports.unblockUser = catchAsync(async (req, res, next) => {
  try {
    const { blocked_user_id } = req.params;
    const user_id = req.user.id;
    await userServices.unblockUser(blocked_user_id, user_id);
    return res.status(403).send();
  } catch (error) {
    throw error;
  }
});

exports.changePrivateStatus = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.user;
    await userServices.changePrivateStatus(id);
    return res.status(200).send();
  } catch (error) {
    throw error;
  }
});

exports.getUserInfo = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.params;
    const userInfo = await userServices.getUserInfo(id);
    const imgRef = ref(storage, userInfo.profile_img_url);
    const img = await getDownloadURL(imgRef);
    userInfo.profile_img_url = img;
    return res.json(userInfo);
  } catch (error) {
    throw error;
  }
});

exports.getBlockedUser = catchAsync(async (req, res, next) => {
  try {
    const { blocked_user_id } = req.params;
    const user_id = req.user.id;
    const userBlocked = await userServices.getBlockedUsers(
      blocked_user_id,
      user_id
    );
    return res.json(userBlocked);
  } catch (error) {
    throw error;
  }
});
