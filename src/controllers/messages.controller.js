const { ref, getDownloadURL } = require('firebase/storage');
const catchAsync = require('../utils/catchAsync');
const messagesServices = require('./../services/messages.services');
const { storage } = require('../utils/firebase');

exports.createMessage = catchAsync(async (req, res, next) => {
  try {
    const sender_id = req.user.id;
    const { receiver_id } = req.params;
    const messageContent = req.body;
    await messagesServices.createMessage(
      messageContent,
      sender_id,
      receiver_id
    );
    return res.status(200).send();
  } catch (error) {
    throw error;
  }
});

exports.editMessage = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.params;
    const messageContent = req.body;
    await messagesServices.editMessage(messageContent, id);
    return res.status(204).send();
  } catch (error) {
    throw error;
  }
});

exports.deleteMessage = catchAsync(async (req, res, next) => {
  try {
    const { id } = req.params;
    const sender_id = req.user.id;
    await messagesServices.deleteMessage(id, sender_id);
    return res.status(204).send();
  } catch (error) {
    throw error;
  }
});

exports.getConversation = catchAsync(async (req, res, next) => {
  try {
    const { receiver_id } = req.params;
    const sender_id = req.user.id;
    const result = await messagesServices.getConversation(
      receiver_id,
      sender_id
    );
    const usersInfo = await Promise.all(result.map(async item => {
      const imgRef = ref(storage, item.User.profile_img_url);
      const url = await getDownloadURL(imgRef);
      item.User.profile_img_url = url;
      return item.User;
    }));
    result.User = usersInfo
    return res.json(result);
  } catch (error) {
    throw error;
  }
});