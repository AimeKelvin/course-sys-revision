import { Router } from 'express';
import {
    enrollStudent,
    getEnrollments,
    getStudentEnrollments,
    getCourseEnrollments,
    unenrollStudent
} from '../controllers/enrollment.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/',protect,  enrollStudent);                    // Enroll
router.get('/',protect,  getEnrollments);                    // All enrollments
router.get('/student/:studentId',protect,  getStudentEnrollments);
router.get('/course/:courseId',protect,  getCourseEnrollments);
router.delete('/',protect,  unenrollStudent);                // Unenroll

export default router;