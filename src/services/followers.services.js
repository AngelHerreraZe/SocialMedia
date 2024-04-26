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
      });
      return followeds;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = followersServices;
