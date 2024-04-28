'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Posts', [
      {
        user_id: 1,
        description: 'Dump de fotos',
        ubication: 'Zapopan, Jal',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user_id: 2,
        description: 'Dump de fotos',
        ubication: 'Zapopan, Jal',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user_id: 3,
        description: 'Dump de fotos',
        ubication: 'Zapopan, Jal',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user_id: 4,
        description: 'Dump de fotos',
        ubication: 'Zapopan, Jal',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
    await queryInterface.bulkInsert('Media_posts', [
      {
        post_id: 1,
        media_url: 'posts-files/post_id-1-1.webp',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 1,
        media_url: 'posts-files/post_id-1-2.webp',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 1,
        media_url: 'posts-files/post_id-1-3.jpg',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 2,
        media_url: 'posts-files/post_id-2-1.webp',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 2,
        media_url: 'posts-files/post_id-2-2.webp',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 2,
        media_url: 'posts-files/post_id-2-3.jpg',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 3,
        media_url: 'posts-files/post_id-3-1.webp',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 3,
        media_url: 'posts-files/post_id-3-2.webp',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 3,
        media_url: 'posts-files/post_id-3-3.jpg',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 4,
        media_url: 'posts-files/post_id-4-1.webp',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 4,
        media_url: 'posts-files/post_id-4-2.webp',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        post_id: 4,
        media_url: 'posts-files/post_id-4-3.jpg',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Posts', null, {});
    await queryInterface.bulkDelete('Media_posts', null, {});
  },
};
