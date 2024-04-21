'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Posts extends Model {
    static associate(models) {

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
    desciption: {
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