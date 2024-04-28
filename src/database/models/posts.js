'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Posts extends Model {
    static associate(models) {
      Posts.hasMany(models.Media_posts, {foreignKey: 'post_id'})
      Posts.belongsTo(models.Users, {foreignKey: 'user_id'});
      Posts.hasMany(models.Comments, {foreignKey: 'post_id'});
      Posts.hasMany(models.Likes, {foreignKey: 'post_id'})
    }
  }
  Posts.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    user_id: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    description: {
      type: DataTypes.STRING,
    },
    ubication: {
      type: DataTypes.STRING
    }
  }, {
    sequelize,
    modelName: 'Posts',
    tableName: 'Posts'
  });
  return Posts;
};