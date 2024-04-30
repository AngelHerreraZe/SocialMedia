const { Op } = require('sequelize');
const db = require('./../database/models/index');

class commentsServices {
  static async createComment(user_id, post_id, content) {
    try {
      return await db.Comments.create({
        user_id,
        post_id,
        content,
      });
    } catch (error) {
      throw error;
    }
  }

  static async updateComment(id, user_id, updatedComment) {
    try {
      return await db.Comments.update(updatedComment, {
        where: {
          [Op.and]: [{ id }, { user_id }],
        },
      });
    } catch (error) {
      throw error;
    }
  }

  static async deleteComment(id, user_id) {
    try {
      return await db.Comments.destroy({
        where: {
          [Op.and]: [{ id }, { user_id }],
        },
      });
    } catch (error) {
      throw error;
    }
  }

  static async getPostComments(post_id) {
    try {
      const result = await db.Comments.findAll({
        where: { post_id },
        include: [
          {
            model: db.Replys,
            include: [
              {
                model: db.Users,
                attributes: ["id", "name", "lastname", "profile_img_url"]
              }
            ]
          },
          {
            model: db.Users,
            attributes: ["id", "name", "lastname", "profile_img_url"]
          }
        ],
      });
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async createReply(comment_id, replyInfo, user_id) {
    try {
      const { reply_content } = replyInfo;
      return await db.Replys.create({
        reply_content,
        comment_id,
        user_id,
      });
    } catch (error) {
      throw error;
    }
  }
}

module.exports = commentsServices;
