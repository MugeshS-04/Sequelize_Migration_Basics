'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('employees', 'phone_num', {
      type : Sequelize.STRING,
      allowNull : true
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('employees', 'phone_num')
  }
};
