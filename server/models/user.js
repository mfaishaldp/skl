'use strict';
const {
  Model
} = require('sequelize');
const { hashPassword } = require('../helpers/bcryptjs');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.hasMany(models.AttendanceStudent,  {foreignKey : 'student_id'})
      User.hasMany(models.AttendanceTeacher,  {foreignKey : 'teacher_id'})
    }
  }
  User.init({
    email: {
      type : DataTypes.STRING,
      allowNull : false,
      unique : {
        args : true,
        msg : "Email must be unique"
      },
      validate : {
        notEmpty : {
          msg : "Email is required"
        },
        notNull : {
          msg : "Email is required"
        }
      }
    },
    password: {
      type : DataTypes.STRING,
      allowNull : false,
      validate : {
        notEmpty : {
          msg : "Password is required"
        },
        notNull : {
          msg : "Password is required"
        },
        min : {
          args : 6,
          msg : "Password at least have 6 characters"
        }
      }
    },
    full_name: {
      type : DataTypes.STRING,
      allowNull : false,
      validate : {
        notEmpty : {
          msg : "Fullname is required"
        },
        notNull : {
          msg : "Fullname is required"
        }
      }
    },
    role: {
      type : DataTypes.STRING,
      defaultValue : "Staff"
    },
    place_of_birth: {
      type : DataTypes.STRING,
      allowNull : false,
      validate : {
        notEmpty : {
          msg : "Place of birth is required"
        },
        notNull : {
          msg : "Place of birth is required"
        }
      }
    },
    birth_date: {
      type : DataTypes.DATE,
      allowNull : false,
      validate : {
        notEmpty : {
          msg : "Birth Date is required"
        },
        notNull : {
          msg : "Birth Date is required"
        }
      }
    },
    nik: {
      type : DataTypes.STRING,
      allowNull : false,
      validate : {
        notEmpty : {
          msg : "NIK is required"
        },
        notNull : {
          msg : "NIK is required"
        }
      }
    },
    address: {
      type : DataTypes.TEXT,
      allowNull : false,
      validate : {
        notEmpty : {
          msg : "Address is required"
        },
        notNull : {
          msg : "Address is required"
        }
      }
    },
    position: DataTypes.STRING,
    work_unit: DataTypes.STRING,
    no_sk: DataTypes.STRING,
    last_login_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'User',
  });

  User.beforeCreate((user) => {
    user.password = hashPassword(user.password)
  })

  return User;
};