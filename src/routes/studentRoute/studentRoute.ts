import { Router } from "express";
import { createStudent } from "../../controllers/student/studentController";


const studentRoute=Router();

//create student
studentRoute.post("stu/create",createStudent)