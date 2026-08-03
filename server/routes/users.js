const express = require('express');
const ControllerUser = require('../controllers/ControllerUser');
const { guardAdmin } = require('../middlewares/authorization');
const router = express.Router();

router.post('/', guardAdmin, ControllerUser.addUser)
router.delete('/:id', guardAdmin, ControllerUser.deleteUser)
router.put('/:id', guardAdmin, ControllerUser.updateUser)

module.exports = router;