const express = require('express');
const ControllerUser = require('../controllers/ControllerUser');
const { guardAdmin } = require('../middlewares/authorization');
const router = express.Router();

router.post('/login', ControllerUser.login)
router.post('/add-user', guardAdmin, ControllerUser.addUser)

module.exports = router;