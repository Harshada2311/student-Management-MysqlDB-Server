const express = require('express');
const{getStudents, getStudentByID, addStudent,updateStudent,deleteStudent} = require('../controllers/studentController');
const auth = require('../middleware/authMiddleware')
const router = express.Router();


router.get('/', auth,getStudents);
router.get('/:id',auth,getStudentByID);
router.post('/', auth,addStudent);
router.put('/:id',auth,updateStudent);
router.delete('/:id',auth,deleteStudent);

module.exports = router;