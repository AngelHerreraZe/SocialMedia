const catchAsync = require('../utils/catchAsync');
const postServices = require('../services/posts.services');
const { storage } = require('../utils/firebase');
const { uploadBytes, ref } = require('firebase/storage');

exports.createPost = catchAsync(async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const filesToUpload = req.files;
    const postInformation = req.body;
    const postCreated = await postServices.createPost(user_id,postInformation)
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
    await postServices.uploadMediaFilesPost(post_id, postInformation, imgRefs);
    return res.status(200).send();
  } catch (error) {
    throw error;
  }
});
