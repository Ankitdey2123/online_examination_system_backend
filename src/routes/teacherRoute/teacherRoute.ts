import { Router } from "express";
import { verifyToken } from "../../middleware/verifyToken";
import { checkPermission } from "../../middleware/verifyPermission";
import { createExam, deleteExam, getAllExam, getExamById, publishExam } from "../../controllers/teacher/examController";
import { addOptions, getAllQuestinByExamId, getAllQuestionAnswerByQuestionId, setExamQuestion } from "../../controllers/teacher/setQuestionController";

const teacherRoute=Router();

/////////////////////////////////                  ////////////////////////////////////////////
//////////////////////////////////exam management route////////////////////////////////////////

//craete exam
teacherRoute.post("/tec/createexam",
    verifyToken,
    checkPermission("create_exam"),
    createExam
)

//delete exam using examId
teacherRoute.put("/tec/deleteexam/:examId",
    verifyToken,
    checkPermission("delete_exam"),
    deleteExam
)

//publish exam using examId
teacherRoute.put("/tec/publishexam/:examId",
    verifyToken,
    checkPermission("publish_exam"),
    publishExam
)

//get all exam
teacherRoute.get("/tec/getallexam",
    verifyToken,
    getAllExam
)

//get exam by id
teacherRoute.get("/tec/exam/:examId",
    verifyToken,
    getExamById
)

//////////////////////////////////////////                 //////////////////////////////////////////////
//////////////////////////////////////////question managemnet route///////////////////////////////////

//set question using examId
teacherRoute.post("/tec/setquestion/:examId",
    verifyToken,
    checkPermission("set_exam_question"),
    setExamQuestion
)

//get quetions using examId
teacherRoute.get("/tec/getquestion/:id",
    verifyToken,
    getAllQuestinByExamId
)

/////////////////////////////////////                      ////////////////////////////////////
/////////////////////////////////////answer management route////////////////////////////////////

//set answers using examId
teacherRoute.post("/tec/setoption",
    verifyToken,
    checkPermission("set_exam_question_option"),
    addOptions
)

//get option asnwer uisng quesiton Id
teacherRoute.get("/tec/getoption/:id",
    verifyToken,
    getAllQuestionAnswerByQuestionId
)

export default teacherRoute;