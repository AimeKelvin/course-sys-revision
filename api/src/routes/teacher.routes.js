import { Router } from 'express';
import { getTeachers, addTeacher, deleteTeacher, updateTeacher } from '../controllers/teacher.controller.js';
import { protect } from '../middleware/auth.middleware.js';


const router = Router();

router.get('/',protect,  getTeachers);
router.post('/',protect,  addTeacher)
router.put('/:id', protect, updateTeacher)
router.delete('/:id',protect,  deleteTeacher)


export default router;