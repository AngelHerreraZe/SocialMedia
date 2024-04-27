'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Replys extends Model {
    static associate(models) {
      Replys.belongsTo(models.Comments, {foreignKey: 'comment_id'});
    }
  }
  Replys.init({
    comment_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    reply_content: {
      type: DataTypes.TEXT,
      allowNull: false
    },
  }, {
    sequelize,
    modelName: 'Replys',
    tableName: 'Replys'
  });
  return Replys;
};