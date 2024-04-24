'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Followers extends Model {
    static associate(models) {
      Followers.belongsTo(models.Users, {foreignKey: 'user_id'})
      Followers.belongsTo(models.Users, {foreignKey: 'follower_id'})
    }
  }
  Followers.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    follower_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    }, 
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    }, 
    bf: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
  }, {
    sequelize,
    modelName: 'Followers',
    tableName: 'Followers'
  });
  return Followers;
};