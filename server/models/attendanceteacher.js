'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AttendanceTeacher extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      AttendanceTeacher.belongsTo(models.User, {foreignKey : "teacher_id"})
    }
  }
  AttendanceTeacher.init({
    teacher_id: DataTypes.INTEGER,
    status: DataTypes.STRING,
    check_in_time: DataTypes.DATE,
    check_out_time: DataTypes.DATE,
    remarks: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'AttendanceTeacher',
  });
  return AttendanceTeacher;
};