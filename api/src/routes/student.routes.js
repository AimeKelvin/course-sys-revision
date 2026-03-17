import { Router } from 'express';
import { getStudents, addStudent,getStudentById,  deleteStudent, updateStudent } from '../controllers/student.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/',protect,  getStudents);
router.post('/',protect,  addStudent)
router.put('/:id',protect,  getStudentById)
router.put('/:id',protect, updateStudent)
router.delete('/:id',protect, deleteStudent)


export default router;