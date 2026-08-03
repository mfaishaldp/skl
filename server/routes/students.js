const express = require('express');
const ControllerStudent = require('../controllers/ControllerStudent');
const router = express.Router();

router.get('/', ControllerStudent.getStudents)
router.post('/', ControllerStudent.addStudent)
router.delete('/:id', ControllerStudent.deleteStudent)

module.exports = router;