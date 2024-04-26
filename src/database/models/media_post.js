'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Media_post extends Model {
    static associate(models) {
      Media_post.belongsTo(models.Posts, {foreignKey: 'post_id'})
    }
  }
  Media_post.init({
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
    modelName: 'Media_post',
    tableName: 'Media_post'
  });
  return Media_post;
};