'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Student extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Student.hasMany(models.AttendanceStudent, {foreignKey : "student_id"})
    }
  }
  Student.init({
    full_name: {
      type : DataTypes.STRING,
      allowNull : false,
      validate : {
        notNull : {
          msg : "Full name is required"
        },
        notEmpty : {
          msg : "Full name is required"
        }
      }
    },
    class_id: DataTypes.INTEGER,
    nis: {
      type : DataTypes.STRING,
      unique : {
        args : true,
        msg : "NIS must be unique"
      }
    },
    birth_date: {
      type : DataTypes.DATE,
      allowNull : false,
      validate : {
        notNull : {
          msg : "Birth date is required"
        },
        notEmpty : {
          msg : "Birth date is required"
        }
      }
    },
    address: {
      type : DataTypes.TEXT,
      allowNull : false,
      validate : {
        notNull : {
          msg : "Address is required"
        },
        notEmpty : {
          msg : "Address is required"
        }
      }
    },
    graduated_at: DataTypes.DATE,
    gender: {
      type : DataTypes.STRING,
      allowNull : false,
      validate : {
        notNull : {
          msg : "Gender is required"
        },
        notEmpty : {
          msg : "Gender is required"
        }
      }
    },
    status: DataTypes.STRING,
    nik: {
      type : DataTypes.STRING,
      allowNull : false,
      unique : {
        args : true,
        msg : "NIK must be unique"
      },
      validate : {
        notNull : {
          msg : "NIK is required"
        },
        notEmpty : {
          msg : "NIK is required"
        }
      }
    },
    place_of_birth: {
      type : DataTypes.STRING,
      allowNull : false,
      validate : {
        notNull : {
          msg : "Place of birth is required"
        },
        notEmpty : {
          msg : "Place of birth is required"
        }
      }
    },
    nipd: DataTypes.STRING,
    religion: DataTypes.STRING,
    rt: DataTypes.STRING,
    rw: DataTypes.STRING,
    village: DataTypes.STRING,
    district: DataTypes.STRING,
    postal_code: DataTypes.STRING,
    residence_type: DataTypes.STRING,
    transportation: DataTypes.STRING,
    telephone: DataTypes.STRING,
    mobile_phone: DataTypes.STRING,
    email: DataTypes.STRING,
    skhun_number: DataTypes.STRING,
    is_kps_recipient: DataTypes.BOOLEAN,
    kps_number: DataTypes.STRING,
    father_name: DataTypes.STRING,
    father_birth_year: DataTypes.INTEGER,
    father_education_level: DataTypes.STRING,
    father_occupation: DataTypes.STRING,
    father_income: DataTypes.DECIMAL,
    father_nik: DataTypes.STRING,
    mother_name: DataTypes.STRING,
    mother_birth_year: DataTypes.INTEGER,
    mother_education_level: DataTypes.STRING,
    mother_occupation: DataTypes.STRING,
    mother_income: DataTypes.DECIMAL,
    mother_nik: DataTypes.STRING,
    birth_certificate_registration_number: DataTypes.STRING,
    is_pip_eligible: DataTypes.BOOLEAN,
    pip_reason: DataTypes.TEXT,
    special_needs: DataTypes.STRING,
    previous_school: DataTypes.STRING,
    birth_order: DataTypes.INTEGER,
    family_card_number: DataTypes.STRING,
    weight_kg: DataTypes.FLOAT,
    height_cm: DataTypes.FLOAT,
    head_circumference_cm: DataTypes.FLOAT,
    number_of_siblings: DataTypes.INTEGER,
    distance_to_school_km: DataTypes.FLOAT
  }, {
    sequelize,
    modelName: 'Student',
  });
  return Student;
};