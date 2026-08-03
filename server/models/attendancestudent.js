'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AttendanceStudent extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      AttendanceStudent.belongsTo(models.Student, {foreignKey : "student_id"})
      AttendanceStudent.belongsTo(models.User, {foreignKey : "teacher_id"})
    }
  }
  AttendanceStudent.init({
    student_id: DataTypes.INTEGER,
    teacher_id: DataTypes.INTEGER,
    status: DataTypes.STRING,
    check_in_time: DataTypes.DATE,
    check_out_time: DataTypes.DATE,
    remarks: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'AttendanceStudent',
  });
  return AttendanceStudent;
};