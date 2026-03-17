import Student from "../models/Student.js";

// GET all students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find();  

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (error) {
        console.error("Error fetching students:", error.message);
        res.status(500).json({
            success: false,
            message: "Server Error: Could not fetch students"
        });
    }
};

const getStudentById = async (req, res) => {
    try {
        const id = req.params.id;
        const student = await Student.findById(id); 

        res.status(200).json(student);
    } catch (error) {
        console.error("Error fetching students:", error.message);
        res.status(500).json({
            success: false,
            message: "Server Error: Could not fetch students"
        });
    }
};


const addStudent = async (req, res) => {
    try {
        const { StudentName, Gender, Age } = req.body;

        const student = await Student.create({ StudentName, Gender, Age });

        res.status(201).json({
            data: student
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id, 
            req.body,
            { new: true }        
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.json({
            success: true,
            data: student
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.json({
            success: true,
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export { getStudents, addStudent, updateStudent, deleteStudent, getStudentById };