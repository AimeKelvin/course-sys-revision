import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/connect.js";


import studentRoutes from "./routes/student.routes.js";
import courseRoutes from "./routes/course.routes.js";
import teacherRoutes from "./routes/teacher.routes.js";
import enrollmentRoutes from "./routes/enrollment.routes.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();


app.use(express.json());


app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
    res.json({ 
        message: "Welcome to Student Management API",
        version: "1.0",
        endpoints: {
            auth: "/api/auth",
            students: "/api/students",
            courses: "/api/courses",
            teachers: "/api/teachers",
            enrollments: "/api/enrollments",
            users: "/api/users"
        }
    });
});

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`✅ Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();