const { getDownloadURL, ref } = require('firebase/storage');
const catchAsync = require('../utils/catchAsync');
const commentsServices = require('./../services/comments.services');
const { storage } = require('../utils/firebase');

exports.createComment = catchAsync(async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const { post_id } = req.params;
    const { content } = req.body;
    await commentsServices.createComment(user_id, post_id, content);
    return res.status(200).send();
  } catch (error) {
    throw error;
  }
});

exports.updateComment = catchAsync(async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const { id } = req.params;
    const updatedComment = req.body;
    await commentsServices.updateComment(id, user_id, updatedComment);
    return res.status(204).send();
  } catch (error) {
    throw error;
  }
});

exports.deleteComment = catchAsync(async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const { id } = req.params;
    await commentsServices.deleteComment(id, user_id);
    return res.status(204).send();
  } catch (error) {
    throw error;
  }
});

exports.getPostComments = catchAsync(async (req, res, next) => {
  try {
    const { post_id } = req.params;
    const result = await commentsServices.getPostComments(post_id);
    await Promise.all(
      result.map(async (comment) => {
        const userImgRef = ref(storage, comment.User.profile_img_url);
        const userImg = await getDownloadURL(userImgRef);
        comment.User.profile_img_url = userImg;
        await Promise.all(
          comment.Replys.map(async (reply) => {
            const replyUserImgRef = ref(storage, reply.User.profile_img_url);
            const replyUserImg = await getDownloadURL(replyUserImgRef);
            reply.User.profile_img_url = replyUserImg;
          })
        );
      })
    );
    return res.json(result);
  } catch (error) {
    throw error;
  }
});

exports.createReply = catchAsync(async (req, res, next) => {
  try {
    const { comment_id } = req.params;
    const replyInfo = req.body;
    const user_id = req.user.id;
    await commentsServices.createReply(comment_id, replyInfo, user_id);
    return res.status(200).send();
  } catch (error) {
    throw error;
  }
});
