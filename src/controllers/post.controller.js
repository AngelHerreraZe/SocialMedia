const catchAsync = require('../utils/catchAsync');
const postServices = require('../services/posts.services');
const { storage } = require('../utils/firebase');
const { uploadBytes, ref, deleteObject } = require('firebase/storage');
const UserServices = require('../services/users.services');
const followersServices = require('../services/followers.services');

exports.createPost = catchAsync(async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const filesToUpload = req.files;
    const postInformation = req.body;
    const postCreated = await postServices.createPost(user_id, postInformation);
    const post_id = postCreated.id;
    const imgRefs = [];
    for (const file of filesToUpload) {
      const imgRef = ref(
        storage,
        `posts-files/post_id-${post_id}-${file.originalname}`
      );
      const fileUploaded = await uploadBytes(imgRef, file.buffer);
      imgRefs.push(fileUploaded.metadata.fullPath);
    }
    await postServices.uploadMediaFilesPost(post_id, imgRefs);
    return res.status(200).send();
  } catch (error) {
    throw error;
  }
});

exports.updatePostInfo = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.params;
    const informationToUpdate = req.body;
    await postServices.updatePostInformation(id, informationToUpdate);
    return res.status(204).send();
  } catch (error) {
    throw error;
  }
});

exports.deletePost = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.params;
    const mediaPostContent = await postServices.getImgUrls(id)
    const imgRefs = []
    for (let i = 0; i < mediaPostContent.length; i++){
      imgRefs.push(mediaPostContent[i].media_url)
    }
    for (const img of imgRefs) {
      const desertRef = ref(storage, img)
      await deleteObject(desertRef);
    }
    await postServices.deletPostMedia(id);
    await postServices.deletePost(id)
    return res.status(204).send()
  } catch (error) {
    throw error;
  }
});

exports.getHomePosts = catchAsync(async (req, res, next) => {
  try {
    const follower_id = req.user.id;
    const followeds = await followersServices.getFolloweds(follower_id);
    const getHomePosts = []
    for (let i = 0; i < followeds.length; i++) {
      const result = await postServices.getHomePosts(followeds[i].user_id)
      getHomePosts.push(result)
    }
    res.json(getHomePosts)
  } catch (error) {
    throw error;
  }
})