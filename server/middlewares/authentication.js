const { verifyToken } = require("../helpers/jsonwebtoken")
const {User} = require('../models')

const authentication = async (req,res,next) => {
    try {
        const {authorization} = req.headers
        if (!authorization) throw {name : "Unauthorized", message : "Invalid Token"}

        const [tokenType, token] = authorization.split(" ")
        if (tokenType !== 'Bearer' || !token) throw {name : "Unauthorized", message : "Invalid Token"}

        const payload = verifyToken(token)

        const user = await User.findByPk(payload.id)
        if (!user) throw {name : "Unauthorized", message : "Invalid Token"}

        req.user = {
            id : user.id,
            role : user.role,
            email : user.email
        }

        next()
    } catch (error) {
        next(error)
    }
}

module.exports = {authentication}