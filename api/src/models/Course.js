import mongoose from "mongoose";

const CourseSchema = new mongoose.Schema({
  courseId: {
    type: Number,
    required: true,
    unique: true,
  },
  courseName: {
    type: String,
    required: true,
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Teacher", 
    required: true,
  },
}, { timestamps: true });

const Course = mongoose.model("Course", CourseSchema);

export default Course;