'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      email: {
        type: Sequelize.STRING,
        allowNull : false,
        unique : true
      },
      password: {
        type: Sequelize.STRING,
        allowNull : false
      },
      full_name: {
        type: Sequelize.STRING,
        allowNull : false
      },
      role: {
        type: Sequelize.STRING,
        defaultValue : "Staff"
      },
      place_of_birth: {
        type: Sequelize.STRING,
        allowNull : false
      },
      birth_date: {
        type: Sequelize.DATE,
        allowNull : false
      },
      nik: {
        type: Sequelize.STRING,
        allowNull : false
      },
      address: {
        type: Sequelize.TEXT,
        allowNull : false
      },
      position: {
        type: Sequelize.STRING
      },
      work_unit: {
        type: Sequelize.STRING
      },
      no_sk: {
        type: Sequelize.STRING
      },
      last_login_at: {
        type: Sequelize.DATE
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Users');
  }
};