const { ref, getDownloadURL } = require('firebase/storage');
const followersServices = require('../services/followers.services');
const catchAsync = require('../utils/catchAsync');
const { storage } = require('../utils/firebase');

exports.followUser = catchAsync(async (req, res, next) => {
  try {
    const follower_id = req.user.id;
    const { user_id } = req.params;
    if (Number(follower_id) === Number(user_id)) {
      next({
        status: 403,
        message: "Can't follow yourself",
        errorName: 'Follow errors',
      });
    } else {
      await followersServices.followUser(follower_id, user_id);
      return res.status(200).send();
    }
  } catch (error) {
    throw error;
  }
});

exports.getFolloweds = catchAsync(async (req, res, next) => {
  try {
    const follower_id = req.user.id;
    const followeds = await followersServices.getFolloweds(follower_id);
    const imgUsers = await Promise.all(followeds.map(async (user) =>{
      const imgRef = ref(storage, user.dataValues.User.dataValues.profile_img_url);
      user.dataValues.User.dataValues.profile_img_url = await getDownloadURL(imgRef)
      return user.dataValues.User
    }))
    followeds.User = imgUsers;
    const followedsLength = followeds.length;
    return res.json({
      followedsLength,
      followeds,
    });
  } catch (error) {
    throw error;
  }
});

exports.getFollowers = catchAsync(async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const followers = await followersServices.getFollowers(user_id);
    const imgUsers = await Promise.all(followers.map(async (user) =>{
      const imgRef = ref(storage, user.dataValues.User.dataValues.profile_img_url);
      user.dataValues.User.dataValues.profile_img_url = await getDownloadURL(imgRef)
      return user.dataValues.User
    }))
    followers.User = imgUsers;
    return res.json(followers);
  } catch (error) {
    throw error;
  }
});

exports.unfollowUser = catchAsync(async (req, res, next) => {
  try {
    const { user_id } = req.params;
    const follower_id = req.user.id;
    if (Number(user_id) === Number(follower_id)) {
      next({
        status: 403,
        message: "user_id and follower_id can't be the same",
        errorName: 'Forbiden unfollow',
      });
    } else {
      await followersServices.unfollowUser(user_id, follower_id);
      return res.status(204).send();
    }
  } catch (error) {
    throw error;
  }
});

exports.changeBfStatus = catchAsync(async (req, res, next) => {
  try {
    const { user_id } = req.params;
    const follower_id = req.user.id;
    if (Number(user_id) === Number(follower_id)) {
      next({
        status: 403,
        message: "user_id and follower_id can't be the same",
        errorName: 'Forbiden status change',
      });
    } else {
      await followersServices.changeBfStatus(user_id, follower_id);
      return res.status(200).send();
    }
  } catch (error) {
    throw error;
  }
});
