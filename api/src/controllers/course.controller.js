import Course from "../models/Course.js";
import Teacher from "../models/Teacher.js";


const getCourses = async (req, res) => {
    try {
        const courses = await Course.find()
            .populate("teacherId", "TeacherName")   
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: courses.length,
            data: courses
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate("teacherId", "TeacherName");

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            data: course
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


const createCourse = async (req, res) => {
    try {
        const { courseId, courseName, teacherId } = req.body;

       
        const teacherExists = await Teacher.findById(teacherId);
        if (!teacherExists) {
            return res.status(400).json({
                success: false,
                message: "Teacher not found"
            });
        }

        const course = await Course.create({
            courseId,
            courseName,
            teacherId
        });

        res.status(201).json({
            success: true,
            message: "Course created successfully",
            data: course
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate("teacherId", "TeacherName");

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Course updated successfully",
            data: course
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Course deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export {
    getCourses, getCourseById, createCourse, updateCourse, deleteCourse
};