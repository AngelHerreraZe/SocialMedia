const { Op, where } = require('sequelize');
const db = require('./../database/models/index');
const { status } = require('express/lib/response');

class UserServices {
  static async create(newUser) {
    try {
      return await db.Users.create(newUser);
    } catch (error) {
      throw error;
    }
  }

  static async updatePhoto(id, imgUrl) {
    try {
      console.log(imgUrl);
      return await db.Users.update(
        {
          profile_img_url: imgUrl.metadata.fullPath,
        },
        {
          where: {
            id,
          },
        }
      );
    } catch (error) {
      throw error;
    }
  }

  static async getUser(userInfo) {
    try {
      const user = await db.Users.findOne({
        where: {
          [Op.or]: [{ username: userInfo }, { email: userInfo }],
        },
      });
      return user;
    } catch (error) {
      throw error;
    }
  }

  static async userDelete(id) {
    try {
      return await db.Users.destroy({
        where: {
          id,
        },
      });
    } catch (error) {
      throw error;
    }
  }

  static async updateUser(id, updatedInfo) {
    try {
      return await db.Users.update(updatedInfo, {
        where: {
          id,
        },
      });
    } catch (error) {
      throw error;
    }
  }

  static async blockUser(blocked_user_id, user_id) {
    try {
      return await db.Block_users.create({
        blocked_user_id,
        user_id,
      });
    } catch (error) {
      throw error;
    }
  }

  static async unblockUser(blocked_user_id, user_id) {
    try {
      return await db.Block_users.destroy({
        where: {
          [Op.and]: [{ user_id }, { blocked_user_id }],
        },
      });
    } catch (error) {
      throw error;
    }
  }

  static async changePrivateStatus(id) {
    try {
      const user = await db.Users.findOne({ where: { id } });
      const is_private = user.is_private;
      return await db.Users.update(
        { is_private: !is_private },
        {
          where: {
            id,
          },
        }
      );
    } catch (error) {
      throw error;
    }
  }

  static async getUserInfo(id){
    try {
      const userInfo = await db.Users.findOne({
        where: { id },
        attributes: {exclude: ["createdAt", "updatedAt","genre","password"]}
      });
      return userInfo;
    } catch (error) {
      throw error;
    }
  }

  static async getBlockedUsers(blocked_user_id, user_id){
    try {
      const userBlocked = await db.Block_users.findOne({
        where: {
          [Op.and]: [{user_id}]
        },
        attributes: {
          exclude: ['id', 'createdAt', 'updatedAt']
        }
      });
      return userBlocked;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = UserServices;
