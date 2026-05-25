import express from "express";
import dotenv from "dotenv";
import { prisma } from "./lib/prisma";
import authRoute from "./routes/authRoute/authRoute";
import superAdminRoute from "./routes/superAdminRoute/superAdminRoute";
import teacherRoute from "./routes/teacherRoute/teacherRoute";
import cors from "cors";
import studentRoute from "./routes/studentRoute/studentRoute";

//load environment variables from .env file
dotenv.config();

//instance of express
const app = express();

// ✅ CORS middleware
app.use(cors({
  origin: "http://localhost:5173", // your frontend URL
  credentials: true
}));


//json middleware 
app.use(express.json());

//use routes
app.use("/api/auth",authRoute);
app.use("/api/super",superAdminRoute);
app.use("/api/teacher",teacherRoute);
app.use("/api/student",studentRoute);

//PORT number
const PORT = process.env.PORT || 3000;

//start server and connect to database
async function startServer() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully");

    app.listen(PORT, () => {
      console.log(`🚀 Server running :http://localhost:${PORT}/api`);
    });

  } catch (error) {
    console.error("❌ Database connection failed");
    console.error(error);
    process.exit(1);
  }
}

//call the function to start the server
startServer();