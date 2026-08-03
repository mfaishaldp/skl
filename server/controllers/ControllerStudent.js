const {Student} = require('../models')
class ControllerStudent {

    static async addStudent (req,res,next) {
        try {

            const {
                full_name
                ,class_id
                ,nis
                ,birth_date
                ,address
                ,graduated_at
                ,gender
                ,status
                ,nik
                ,place_of_birth
                ,nipd
                ,religion
                ,rt
                ,rw
                ,village
                ,district
                ,postal_code
                ,residence_type
                ,transportation
                ,telephone
                ,mobile_phone
                ,email
                ,skhun_number
                ,is_kps_recipient
                ,kps_number
                ,father_name
                ,father_birth_year
                ,father_education_level
                ,father_occupation
                ,father_income
                ,father_nik
                ,mother_name
                ,mother_birth_year
                ,mother_education_level
                ,mother_occupation
                ,mother_income
                ,mother_nik
                ,birth_certificate_registration_number
                ,is_pip_eligible
                ,pip_reason
                ,special_needs
                ,previous_school
                ,birth_order
                ,family_card_number
                ,weight_kg
                ,height_cm
                ,head_circumference_cm
                ,number_of_siblings
                ,distance_to_school_km
            } = req.body

            const student = await Student.create({
                full_name
                ,class_id
                ,nis
                ,birth_date
                ,address
                ,graduated_at
                ,gender
                ,status
                ,nik
                ,place_of_birth
                ,nipd
                ,religion
                ,rt
                ,rw
                ,village
                ,district
                ,postal_code
                ,residence_type
                ,transportation
                ,telephone
                ,mobile_phone
                ,email
                ,skhun_number
                ,is_kps_recipient
                ,kps_number
                ,father_name
                ,father_birth_year
                ,father_education_level
                ,father_occupation
                ,father_income
                ,father_nik
                ,mother_name
                ,mother_birth_year
                ,mother_education_level
                ,mother_occupation
                ,mother_income
                ,mother_nik
                ,birth_certificate_registration_number
                ,is_pip_eligible
                ,pip_reason
                ,special_needs
                ,previous_school
                ,birth_order
                ,family_card_number
                ,weight_kg
                ,height_cm
                ,head_circumference_cm
                ,number_of_siblings
                ,distance_to_school_km
            })

            res.status(201).json({
                message : "Successfully add new student",
                data : {
                    id : student.id,
                    full_name : student.full_name
                }
            })
            
        } catch (error) {
            next(error)
        }
    }

    static async deleteStudent (req,res,next) {
        try {

            const deleted = await Student.destroy({
                where: {
                    id: req.params.id
                }
            });

            if (!deleted) {
                throw { name: "NotFound", message : "User not found" };
            }

            res.status(200).json({
                message: "Student deleted successfully"
            });
            
        } catch (error) {
            next(error)
        }
    }



    static async getStudents (req,res,next) {
        try {
            const students = await Student.findAll()
            res.status(200).json(students)
        } catch (error) {
            next(error)
        }
    }
}

module.exports = ControllerStudent