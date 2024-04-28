const catchAsync = require('../utils/catchAsync');
const postServices = require('../services/posts.services');
const { storage } = require('../utils/firebase');
const {
  uploadBytes,
  ref,
  deleteObject,
  getDownloadURL,
} = require('firebase/storage');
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
    const mediaPostContent = await postServices.getImgUrls(id);
    const imgRefs = [];
    for (let i = 0; i < mediaPostContent.length; i++) {
      imgRefs.push(mediaPostContent[i].media_url);
    }
    for (const img of imgRefs) {
      const desertRef = ref(storage, img);
      await deleteObject(desertRef);
    }
    await postServices.deletPostMedia(id);
    await postServices.deletePost(id);
    return res.status(204).send();
  } catch (error) {
    throw error;
  }
});

exports.getHomePosts = catchAsync(async (req, res, next) => {
  try {
    const follower_id = req.user.id;
    const followeds = await followersServices.getFolloweds(follower_id);
    const postsPromises = followeds.map(async (followed) => {
      return postServices.getPosts(followed.user_id);
    });
    const Posts = await Promise.all(postsPromises);
    const postsIds = Posts.flat().map((post) => post.id);
    const imgUrlsPromises = postsIds.map(async (postId) => {
      const imgUrls = await postServices.getImgUrls(postId);
      return imgUrls[0];
    });
    const mediaPosts = await Promise.all(imgUrlsPromises);
    const mediaPostPromises = mediaPosts.map(async (mediaImg) => {
      const imgRef = ref(storage, mediaImg.media_url);
      const url = await getDownloadURL(imgRef);
      mediaImg.media_url = url;
      return mediaImg;
    });
    const media = await Promise.all(mediaPostPromises);
    res.json({
      Posts,
      media,
    });
  } catch (error) {
    throw error;
  }
});

exports.getPost = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await postServices.getPost(id);

    // Procesar imágenes de los medios de publicación
    result.Media_posts = await Promise.all(
      result.Media_posts.map(async (post) => {
        const imgRef = ref(storage, post.dataValues.media_url);
        post.dataValues.media_url = await getDownloadURL(imgRef);
        return post;
      })
    );

    // Procesar imágenes de los usuarios que dieron "Me gusta"
    result.Likes.User = await Promise.all(
      result.Likes.map(async (like) => {
        const imgRef = ref(storage, like.User.dataValues.profile_img_url);
        like.User.dataValues.profile_img_url = await getDownloadURL(imgRef);
        return like.User;
      })
    );

    // Procesar imágenes de los usuarios que comentaron
    result.Comments.forEach(async (comment) => {
      const imgRef = ref(storage, comment.User.dataValues.profile_img_url);
      comment.User.dataValues.profile_img_url = await getDownloadURL(imgRef);
    });

    // Procesar imágenes de los usuarios que respondieron
    result.Replys = await Promise.all(
      result.Comments.filter((comment) => comment.Replys.length > 0).map(
        async (comment) =>
          Promise.all(
            comment.Replys.map(async (reply) => {
              const imgRef = ref(
                storage,
                reply.User.dataValues.profile_img_url
              );
              reply.User.dataValues.profile_img_url = await getDownloadURL(
                imgRef
              );
              return reply.User;
            })
          )
      )
    );

    return res.json(result);
  } catch (error) {
    throw error;
  }
});

exports.likePost = catchAsync(async (req, res, next) => {
  try {
    const { post_id } = req.params;
    const user_id = req.user.id;
    const alreadyLiked = await postServices.likedConfirmation(post_id, user_id);
    if (alreadyLiked) {
      await postServices.deleteLike(post_id, user_id);
      return res.status(204).send();
    } else {
      await postServices.likePost(user_id, post_id);
      return res.status(200).send();
    }
  } catch (error) {
    throw error;
  }
});

exports.getPostLikes = catchAsync(async (req, res, next) => {
  try {
    const { post_id } = req.params;
    const postLikes = await postServices.getPostLikes(post_id);
    const totalLikes = postLikes.length;
    return res.json({
      totalLikes,
      postLikes,
    });
  } catch (error) {
    throw error;
  }
});
