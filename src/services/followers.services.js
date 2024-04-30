const { Op } = require('sequelize');
const db = require('./../database/models/index');

class followersServices {
  static async followUser(follower_id, user_id) {
    try {
      return await db.Followers.create({
        follower_id,
        user_id,
      });
    } catch (error) {
      throw error;
    }
  }

  static async getFolloweds(follower_id) {
    try {
      const followeds = await db.Followers.findAll({
        where: { follower_id },
        attributes: {
          exclude: ['id', 'follower_id', 'bf', 'createdAt', 'updatedAt'],
        },
        include: [
          {
            model: db.Users,
            attributes: ["id", "name", "lastname", "profile_img_url"]
          }
        ]
      });
      return followeds;
    } catch (error) {
      throw error;
    }
  }

  static async getFollowers(user_id) {
    try {
      const followers = await db.Followers.findAll({
        where: { user_id },
        attributes: {
          exclude: ['id', 'createdAt', 'updatedAt'],
        },
        include: [
          {
            model: db.Users,
            attributes: ["id", "name", "lastname", "profile_img_url"]
          }
        ]
      });
      return followers;
    } catch (error) {
      throw error;
    }
  }

  static async unfollowUser(user_id, follower_id) {
    try {
      return await db.Followers.destroy({
        where: {
          [Op.and]: [{ user_id }, { follower_id }],
        },
      });
    } catch (error) {
      throw error;
    }
  }

  static async changeBfStatus(user_id, follower_id) {
    try {
      const result = await db.Followers.findOne({
        where: {
          [Op.and]: [{ user_id }, { follower_id }],
        },
      });
      const updatedInfo = { bf: !result.bf };
      return await db.Followers.update(updatedInfo, {
        where: {
          id: result.id,
        },
      });
    } catch (error) {
      throw error;
    }
  }
}

module.exports = followersServices;
