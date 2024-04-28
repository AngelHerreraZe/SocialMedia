'use strict';
const bcrypt = require('bcrypt');
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Users extends Model {
    static associate(models) {
      Users.hasMany(models.Posts, { foreignKey: 'user_id' });
      Users.hasMany(models.Likes, { foreignKey: 'user_id' });
      Users.hasOne(models.Followers, { foreignKey: 'user_id' });
      Users.hasMany(models.Comments, { foreignKey: 'user_id' });
      Users.hasMany(models.Replys, { foreignKey: 'user_id' });
    }
  }
  Users.init(
    {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
      },
      username: {
        allowNull: false,
        type: DataTypes.STRING,
        unique: true,
      },
      email: {
        allowNull: false,
        type: DataTypes.STRING,
        unique: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lastname: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      bio: {
        type: DataTypes.TEXT,
      },
      profile_img_url: {
        type: DataTypes.STRING,
        defaultValue:
          'https://icons.veryicon.com/png/o/internet--web/prejudice/user-128.png',
      },
      is_private: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      genre: {
        type: DataTypes.ENUM('M', 'F'),
        defaultValue: 'M',
      },
    },
    {
      sequelize,
      tableName: 'Users',
      modelName: 'Users',
      hooks: {
        beforeCreate: async (user) => {
          try {
            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash(user.password, salt);
            user.password = passwordHash;
          } catch (error) {
            throw error;
          }
        },
      },
    }
  );
  return Users;
};
