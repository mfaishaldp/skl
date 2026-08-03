const { verifyPassword } = require('../helpers/bcryptjs')
const { signToken } = require('../helpers/jsonwebtoken')
const {User} = require('../models')
class ControllerUser {
    static async login (req,res,next) {
        try {
            
            const {email, password} = req.body
            if (!email) throw {name : "BadRequest", message : "Email is required"}
            if (!password) throw {name : "BadRequest", message : "Password is required"}

            const user = await User.findOne({where : {email}})

            if (!user) throw {name : "Unauthorized", message : "Invalid Email/Password"}

            const isValidPassword = verifyPassword(password, user.password)

            if (!isValidPassword) throw {name : "Unauthorized", message : "Invalid Email/Password"}


            const access_token = signToken({
                id : user.id,
                email : user.email,
                role : user.role
            })

            await user.update({last_login_at : new Date()})

            res.status(200).json({access_token})

        } catch (error) {
            next(error)
        }
    }

    static async addUser (req,res,next) {
        try {

            const {
                email
                ,password
                ,full_name
                ,role
                ,place_of_birth
                ,birth_date
                ,nik
                ,address
                ,position
                ,work_unit
                ,no_sk
            } = req.body

            const user = await User.create({
                email
                ,password
                ,full_name
                ,role
                ,place_of_birth
                ,birth_date
                ,nik
                ,address
                ,position
                ,work_unit
                ,no_sk
            })

            res.status(201).json({
                message : "Success add new user",
                data: {
                    id : user.id,
                    email : user.email
                }
            })
            
        } catch (error) {
            next(error)
        }
    }

    static async deleteUser (req,res,next) {
        try {

            const deleted = await User.destroy({
                where: {
                    id: req.params.id
                }
            });

            if (!deleted) {
                throw { name: "NotFound", message : "User not found" };
            }

            res.status(200).json({
                message: "User deleted successfully"
            });
            
        } catch (error) {
            next(error)
        }
    }

    static async updateUser (req,res,next) {
        try {

            const {
                full_name
                ,place_of_birth
                ,birth_date
                ,nik
                ,address
                ,position
                ,work_unit
                ,no_sk
            } = req.body

            await User.update({
                full_name
                ,place_of_birth
                ,birth_date
                ,nik
                ,address
                ,position
                ,work_unit
                ,no_sk
            }, {
                where : {
                    id : req.params.id
                }
            })

            res.status(201).json({message : "Successfully updated"})
            
        } catch (error) {
            next(error)
        }
    }

}

module.exports = ControllerUser