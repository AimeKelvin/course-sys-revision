import mongoose from "mongoose";

const TeacherSchema = new mongoose.Schema({
  
  TeacherName: {
    type: String,
    required: true,
  }
}, 
{ 
    timestamps: true 
}
);

const Teacher = mongoose.model("Teacher", TeacherSchema);

export default Teacher;