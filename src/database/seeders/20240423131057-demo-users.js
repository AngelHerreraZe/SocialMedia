'use strict';
const bcrypt = require('bcrypt');
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   const hashedPassword = await bcrypt.hash('password123', 10);
   await queryInterface.bulkInsert(
    'Users',
    [
      {
        username: "AngelHerrerZer",
        email: "angelherrera1996@gmail.com",
        name: "Angel",
        lastname: "Herrera Zermeño",
        password: hashedPassword,
        bio: 'Esta es la biografía del usuario 1.',
        profile_img_url: 'profiles-imgs/AngelHerrerZer-photo.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: "MiguelPerez",
        email: "miguel@gmail.com",
        name: "Miguel",
        lastname: "Perez",
        password: hashedPassword,
        bio: 'Hola, soy miguel perez.',
        profile_img_url: 'profiles-imgs/MiguelPerez-photo.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: "MariaRodriguez",
        email: "maria@gmail.com",
        name: "Maria",
        lastname: "Rodriguez",
        password: hashedPassword,
        bio: 'Hola, soy Maria Rodriguez.',
        profile_img_url: 'profiles-imgs/MariaRodriguez-photo.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: "LilianaQuiroz",
        email: "aliliana@gmail.com",
        name: "Liliana",
        lastname: "Quiroz",
        password: hashedPassword,
        bio: 'Hola, soy Maria Rodriguez.',
        profile_img_url: 'profiles-imgs/LilianaQuiroz-photo.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]
   )
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};
