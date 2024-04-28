'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Comments', [
      {
        user_id: 2,
        post_id: 1,
        content: 'Excelentes fotografias, felicidades!',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user_id: 3,
        post_id: 1,
        content: 'Muy bien',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user_id: 1,
        post_id: 2,
        content: 'Excelentes fotografias, felicidades!',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user_id: 1,
        post_id: 3,
        content: 'Excelentes fotografias, felicidades!',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user_id: 2,
        post_id: 4,
        content: 'Excelentes fotografias, felicidades!',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ])
  },
  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Comments', null, {});
  }
};
