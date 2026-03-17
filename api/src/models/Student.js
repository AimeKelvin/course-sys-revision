import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  StudentName: {
    type: String,
    required: true,
  },
  Gender: {
    type: String,
    enum: ["Male", "Female"],
    required: true,
  },
  Age: {
    type: Number,
  },
}, { timestamps: true });

const Student = mongoose.model("Student", StudentSchema);

export default Student;