'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Students', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      full_name: {
        type: Sequelize.STRING,
        allowNull : false
      },
      class_id: {
        type: Sequelize.INTEGER
      },
      nis: {
        type: Sequelize.STRING,
        unique : true
      },
      birth_date: {
        type: Sequelize.DATE,
        allowNull : false
      },
      address: {
        type: Sequelize.TEXT,
        allowNull : false
      },
      graduated_at: {
        type: Sequelize.DATE
      },
      gender: {
        type: Sequelize.STRING,
        allowNull : false
      },
      status: {
        type: Sequelize.STRING
      },
      nik: {
        type: Sequelize.STRING,
        allowNull : false,
        unique : true
      },
      place_of_birth: {
        type: Sequelize.STRING,
        allowNull : false
      },
      nipd: {
        type: Sequelize.STRING
      },
      religion: {
        type: Sequelize.STRING
      },
      rt: {
        type: Sequelize.STRING
      },
      rw: {
        type: Sequelize.STRING
      },
      village: {
        type: Sequelize.STRING
      },
      district: {
        type: Sequelize.STRING
      },
      postal_code: {
        type: Sequelize.STRING
      },
      residence_type: {
        type: Sequelize.STRING
      },
      transportation: {
        type: Sequelize.STRING
      },
      telephone: {
        type: Sequelize.STRING
      },
      mobile_phone: {
        type: Sequelize.STRING
      },
      email: {
        type: Sequelize.STRING
      },
      skhun_number: {
        type: Sequelize.STRING
      },
      is_kps_recipient: {
        type: Sequelize.BOOLEAN
      },
      kps_number: {
        type: Sequelize.STRING
      },
      father_name: {
        type: Sequelize.STRING
      },
      father_birth_year: {
        type: Sequelize.INTEGER
      },
      father_education_level: {
        type: Sequelize.STRING
      },
      father_occupation: {
        type: Sequelize.STRING
      },
      father_income: {
        type: Sequelize.DECIMAL
      },
      father_nik: {
        type: Sequelize.STRING
      },
      mother_name: {
        type: Sequelize.STRING
      },
      mother_birth_year: {
        type: Sequelize.INTEGER
      },
      mother_education_level: {
        type: Sequelize.STRING
      },
      mother_occupation: {
        type: Sequelize.STRING
      },
      mother_income: {
        type: Sequelize.DECIMAL
      },
      mother_nik: {
        type: Sequelize.STRING
      },
      birth_certificate_registration_number: {
        type: Sequelize.STRING
      },
      is_pip_eligible: {
        type: Sequelize.BOOLEAN
      },
      pip_reason: {
        type: Sequelize.TEXT
      },
      special_needs: {
        type: Sequelize.STRING
      },
      previous_school: {
        type: Sequelize.STRING
      },
      birth_order: {
        type: Sequelize.INTEGER
      },
      family_card_number: {
        type: Sequelize.STRING
      },
      weight_kg: {
        type: Sequelize.FLOAT
      },
      height_cm: {
        type: Sequelize.FLOAT
      },
      head_circumference_cm: {
        type: Sequelize.FLOAT
      },
      number_of_siblings: {
        type: Sequelize.INTEGER
      },
      distance_to_school_km: {
        type: Sequelize.FLOAT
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
    await queryInterface.dropTable('Students');
  }
};