const express = require('express');
const { errorHandler } = require('../middlewares/errorHandler');
const { authentication } = require('../middlewares/authentication');
const router = express.Router();
const routerStudents = require('../routes/students')
const routerAuth = require('../routes/auth')
const routerUsers = require('../routes/users')

router.use('/', routerAuth)

router.use(authentication)

router.use('/users', routerUsers)
router.use('/students', routerStudents)

router.use(errorHandler)

module.exports = router;