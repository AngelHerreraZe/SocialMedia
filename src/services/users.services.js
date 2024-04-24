const { Op } = require('sequelize');
const db = require('./../database/models/index');
const { status } = require('express/lib/response');

class UserServices {
    static async create(newUser) {
        try {
            return await db.Users.create(newUser);
        } catch (error) {
            throw error;
        }
    }

    static async updatePhoto(id, imgUrl) {
        try {
            console.log(imgUrl);
            return await db.Users.update({
                profile_img_url: imgUrl.metadata.fullPath
            }, {
                where: {
                    id
                }
            });
        } catch (error) {
            throw error;
        }
    }

    static async getUser(userInfo) {
        try {
            const user = await db.Users.findOne({
                where: {
                    [Op.or]: [{username: userInfo}, {email: userInfo}]
                }
            });
            return user;
        } catch (error) {
            throw error;
        }
    }

    static async userDelete(id){
        try {
            return await db.Users.destroy({
                where:{
                    id
                }
            });
        } catch (error) {
            throw error;
        }
    }

    static async updateUser(id, updatedInfo){
        try {
            return await db.Users.update(updatedInfo, {
                where: {
                    id
                }
            });
        } catch (error) {
            throw error;
        }
    }
}

module.exports = UserServices;
