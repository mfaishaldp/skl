const guardAdmin = (req,res,next) => {

    try {

        const {role} = req.user

        if (role !== "Admin") {
            throw {name : "Forbidden", message : "You're not authorized"}
        }

        next()
        
    } catch (error) {
        next(error)
    }


}

module.exports = {guardAdmin}