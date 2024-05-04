const { Op } = require('sequelize');
const db = require('./../database/models/index');
const { ref, getDownloadURL } = require('firebase/storage');
const { storage } = require('../utils/firebase');

class postServices {
  static async createPost(user_id, postInformation) {
    try {
      const { description, ubication } = postInformation;
      const post = await db.Posts.create({
        user_id,
        description,
        ubication,
      });
      return post;
    } catch (error) {
      throw error;
    }
  }

  static async uploadMediaFilesPost(post_id, imgRefs) {
    try {
      const arraryToCreate = [];
      for (let i = 0; i < imgRefs.length; i++) {
        arraryToCreate.push({
          post_id,
          media_url: imgRefs[i],
        });
      }
      const result = await db.Media_posts.bulkCreate(arraryToCreate);
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async updatePostInformation(id, informationToUpdate) {
    try {
      return await db.Posts.update(informationToUpdate, {
        where: { id },
      });
    } catch (error) {
      throw error;
    }
  }

  static async getImgUrls(post_id) {
    try {
      const imgUrls = await db.Media_posts.findAll({
        where: { post_id },
        attributes: {
          exclude: ['id'],
        },
      });
      return imgUrls;
    } catch (error) {
      throw error;
    }
  }

  static async deletPostMedia(post_id) {
    try {
      return await db.Media_posts.destroy({
        where: { post_id },
      });
    } catch (error) {
      throw error;
    }
  }

  static async deletePost(id) {
    try {
      return await db.Posts.destroy({
        where: { id },
      });
    } catch (error) {
      throw error;
    }
  }

  static async getPosts(user_id) {
    try {
      const result = await db.Posts.findAll({
        where: { user_id },
        include: [
          {
            model: db.Likes,
            attributes: {
              exclude: ['post_id', 'createdAt', 'updatedAt'],
            },
          },
          {
            model: db.Media_posts,
            attributes: ['media_url'],
          },
          {
            model: db.Users,
            attributes: ["id", "name", "lastname", "username", "profile_img_url"]
          }
        ],
      });
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async getPost(id) {
    try {
      const result = await db.Posts.findOne({
        where: { id },
        include: [
          {
            model: db.Likes,
            attributes: {
              exclude: ['id', 'createdAt', 'updatedAt'],
            },
            include: {
              model: db.Users,
              attributes: {
                exclude: [
                  'email',
                  'password',
                  'bio',
                  'is_private',
                  'genre',
                  'createdAt',
                  'updatedAt',
                ],
              },
            },
          },
          {
            model: db.Media_posts,
          },
          {
            model: db.Comments,
            include: [
              {
                model: db.Replys,
                include: {
                  model: db.Users,
                  attributes: {
                    exclude: [
                      'email',
                      'password',
                      'bio',
                      'is_private',
                      'genre',
                      'createdAt',
                      'updatedAt',
                    ],
                  },
                },
              },
              {
                model: db.Users,
                attributes: ['id', 'name', 'lastname', 'profile_img_url'],
              },
            ],
          },
        ],
      });
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async likePost(user_id, post_id ) {
    try {
      await db.Likes.create({
        user_id,
        post_id,
      });
    } catch (error) {
      throw error;
    }
  }

  static async likedConfirmation(post_id, user_id) {
    try {
      const result = await db.Likes.findOne({
        where: {
          [Op.and]: [{ post_id }, { user_id }],
        },
      });
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async deleteLike(post_id, user_id) {
    try {
      return await db.Likes.destroy({
        where: {
          [Op.and]: [{ user_id }, { post_id }],
        },
      });
    } catch (error) {
      throw error;
    }
  }
}

module.exports = postServices;
