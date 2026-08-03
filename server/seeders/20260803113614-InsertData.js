'use strict';

const { hashPassword } = require('../helpers/bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const users = require('../data/users.json').map(el => {
      el.createdAt = el.updatedAt = new Date()
      el.password = hashPassword(el.password)
      return el
    })
    const students = require('../data/students.json').map(el => {
      el.createdAt = el.updatedAt = new Date()
      return el
    })
    const att_students = require('../data/attendance_students.json').map(el => {
      el.createdAt = el.updatedAt = new Date()
      return el
    })
    const att_teachers = require('../data/attendance_teachers.json').map(el => {
      el.createdAt = el.updatedAt = new Date()
      return el
    })

    await queryInterface.bulkInsert('Users', users);
    await queryInterface.bulkInsert('Students', students);
    await queryInterface.bulkInsert('AttendanceTeachers', att_teachers);
    await queryInterface.bulkInsert('AttendanceStudents', att_students);

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('AttendanceStudents', null, {});
    await queryInterface.bulkDelete('AttendanceTeachers', null, {});
    await queryInterface.bulkDelete('Students', null, {});
    await queryInterface.bulkDelete('Users', null, {});
  }
};
