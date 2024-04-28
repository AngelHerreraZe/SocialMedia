const { Op } = require('sequelize');
const db = require('./../database/models/index');
const { storage } = require('../utils/firebase');
const { getDownloadURL, ref } = require('firebase/storage');

class messagesServices {
  static async createMessage(messageContent, sender_id, receiver_id) {
    try {
      const { message, img_url, vid_url, voice_msg_url } = messageContent;
      await db.Messages.create({
        sender_id,
        receiver_id,
        message,
        img_url,
        vid_url,
        voice_msg_url,
      });
    } catch (error) {
      throw error;
    }
  }

  static async editMessage(messageContent, id) {
    try {
      return await db.Messages.update(messageContent, {
        where: { id },
      });
    } catch (error) {
      throw error;
    }
  }

  static async deleteMessage(id, sender_id) {
    try {
      return await db.Messages.destroy({
        where: {
          id,
          sender_id,
        },
      });
    } catch (error) {
      throw error;
    }
  }

  static async getConversation(receiver_id, sender_id) {
    try {
      const result = db.Messages.findAll({
        where: {
          [Op.and]: [{ sender_id }, { receiver_id }],
        },
        include: [
          {
            model: db.Users,
            attributes: {
              exclude: ['password', 'bio', 'is_private', 'genre', 'updatedAt', 'createdAt']
            }
          },
        ],
      });
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = messagesServices;
