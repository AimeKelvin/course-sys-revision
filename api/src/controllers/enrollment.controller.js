import Enrollment from "../models/Enrollment.js";
import Student from "../models/Student.js";
import Course from "../models/Course.js";

const enrollStudent = async (req, res) => {
    try {
        const { studentId, courseId } = req.body;

    
        const studentExists = await Student.findById(studentId);
        if (!studentExists) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

 
        const courseExists = await Course.findById(courseId);
        if (!courseExists) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }


        const enrollment = await Enrollment.create({
            studentId,
            courseId
        });

        res.status(201).json({
            success: true,
            message: "Student enrolled successfully",
            data: enrollment
        });
    } catch (error) {
    
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Student is already enrolled in this course"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find()
            .populate("studentId", "StudentName Gender Age")
            .populate("courseId", "courseName courseId");

        res.status(200).json({
            success: true,
            count: enrollments.length,
            data: enrollments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getStudentEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ studentId: req.params.studentId })
            .populate("courseId", "courseName courseId");

        res.status(200).json({
            success: true,
            data: enrollments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getCourseEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ courseId: req.params.courseId })
            .populate("studentId", "StudentName Gender Age");

        res.status(200).json({
            success: true,
            data: enrollments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const unenrollStudent = async (req, res) => {
    try {
        const { studentId, courseId } = req.body;

        const enrollment = await Enrollment.findOneAndDelete({ studentId, courseId });

        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: "Enrollment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student unenrolled successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export {
    enrollStudent,
    getEnrollments,
    getStudentEnrollments,
    getCourseEnrollments,
    unenrollStudent
};