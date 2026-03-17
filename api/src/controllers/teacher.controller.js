import Teacher from "../models/Teacher.js"

let getTeachers = async (res, req) => {
   const teachers = await Teacher.find()
   return res.status(200).json(teachers);
}

let addTeacher = async (req,res) => {
    const TeacherName = req.body
    const teacher = await Teacher.create({ TeacherName })
       return res.status(201).json(teacher);
}



const updateTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id, 
            req.body,
            { new: true }        
        );

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: "Teacher not found"
            });
        }

        res.json(teacher);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndDelete(req.params.id);

        if (!teacher) {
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

export {getTeachers, addTeacher, deleteTeacher, updateTeacher}