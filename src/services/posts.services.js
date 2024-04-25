const db = require('./../database/models/index');

class postServices {
  static async createPost(user_id, postInformation) {
    try {
      const { description, ubication } = postInformation;
      const post = await db.Posts.create({
        user_id,
        description,
        ubication,
      });
      return post
    } catch (error) {
      throw error;
    }
  }

  static async uploadMediaFilesPost(post_id, postInformation, imgRefs) {
    try {
      const arraryToCreate = [];
      for (let i = 0; i < imgRefs.length; i++) {
        arraryToCreate.push({
          post_id,
          media_url: imgRefs[i],
        });
      }
      const result = await db.Media_post.bulkCreate(arraryToCreate);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = postServices;
