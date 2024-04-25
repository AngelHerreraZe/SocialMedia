'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Block_users extends Model {
    static associate(models) {
      Block_users.belongsTo(models.Users, {foreignKey: 'user_id'})
      Block_users.belongsTo(models.Users, {foreignKey: 'blocked_user_id'})
    }
  }
  Block_users.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    blocked_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'Block_users',
    tableName: 'Block_users'
  });
  return Block_users;
};