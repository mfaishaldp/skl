const bcrypt = require('bcryptjs')

const hashPassword = (inPassword) => {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(inPassword, salt);
    return hash
}

const verifyPassword = (inPassword, hashPassword) => {
    return bcrypt.compareSync(inPassword, hashPassword); // true
}

module.exports = {hashPassword, verifyPassword}