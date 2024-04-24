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
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: "AngelHerrerZer1",
        email: "angelherrera1997@gmail.com",
        name: "Angel",
        lastname: "Herrera Zermeño",
        password: hashedPassword,
        bio: 'Esta es la biografía del usuario 1.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: "AngelHerrerZer2",
        email: "angelherrera1998@gmail.com",
        name: "Angel",
        lastname: "Herrera Zermeño",
        password: hashedPassword,
        bio: 'Esta es la biografía del usuario 1.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: "AngelHerrerZer3",
        email: "angelherrera1999@gmail.com",
        name: "Angel",
        lastname: "Herrera Zermeño",
        password: hashedPassword,
        bio: 'Esta es la biografía del usuario 1.',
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
