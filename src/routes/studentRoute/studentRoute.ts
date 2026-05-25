import { Router } from "express";
import {  createStudent,forgotPassword,getStudentById, studentChangePassword } from "../../controllers/student/studentController";
import { verifyToken } from "../../middleware/verifyToken";
import { attemptTest, seeAnswers, userAlreadyAttemptTest } from "../../controllers/student/attemptTestController";
import { getExamQuestions } from "../../controllers/student/studentQuestionController";
import { getStudentResult } from "../../controllers/student/studentResultController";


const studentRoute=Router();

//create student
studentRoute.post("/stu/create",createStudent)

//get student by id
studentRoute.get("/stu/profile",
    verifyToken,
    getStudentById
)

//change password using old password
studentRoute.put("/stu/changepassword",
    verifyToken,
    studentChangePassword
);

//forget password using email
studentRoute.put("/stu/fpassword",forgotPassword);


//attempt test
studentRoute.post("/stu/attempt-test",
    verifyToken,
    attemptTest
)

//check the student already attend the exam or not
studentRoute.get(
  "/stu/check-attempt",
  verifyToken,
  userAlreadyAttemptTest
);

//get all question using exam Id
studentRoute.get(
  "/stu/question/:examId",
  verifyToken,
  getExamQuestions
);

//get student result
studentRoute.get(
  "/stu/result/:userId/:examId",
  verifyToken,
  getStudentResult
);

//get the student answer
studentRoute.get(
  "/stu/answer/:examId",
  verifyToken,
  seeAnswers
);


export default studentRoute;