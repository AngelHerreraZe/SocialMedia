'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Messages extends Model {
    static associate(models) {
      Messages.belongsTo(models.Users, {foreignKey: 'sender_id'})
      Messages.belongsTo(models.Users, {foreignKey: 'receiver_id'})
    }
  }
  Messages.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    sender_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    receiver_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    message: {
      type: DataTypes.TEXT,
    },
    img_url: {
      type: DataTypes.TEXT,
    },
    vid_url: {
      type: DataTypes.TEXT,
    },
    voice_msg_url: {
      type: DataTypes.TEXT,
    },
  }, {
    sequelize,
    modelName: 'Messages',
    tableName: 'Messages'
  });
  return Messages;
};