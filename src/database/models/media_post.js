'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Media_posts extends Model {
    static associate(models) {
      Media_posts.belongsTo(models.Posts, {foreignKey: 'post_id'})
    }
  }
  Media_posts.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    post_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    media_url: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Media_posts',
    tableName: 'Media_posts'
  });
  return Media_posts;
};