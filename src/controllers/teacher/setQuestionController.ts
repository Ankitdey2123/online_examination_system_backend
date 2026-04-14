import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

///////////////////////////////set exam question////////////////////////////////////
export const setExamQuestion = async (req: Request, res: Response): Promise<void> => {
    try {
        const examId = Number(req.params.examId); // ✅ get examId

        if (!examId) {
            res.status(400).json({
                success: false,
                message: "Invalid examId",
            });
            return;
        }

        const { text } = req.body;

        // ✅ Validate array
        if (!Array.isArray(text) || text.length === 0) {
            res.status(400).json({
                success: false,
                message: "Text must be a non-empty array",
            });
            return;
        }

        // ✅ Insert multiple questions
        const result = await prisma.question.createMany({
            data: text.map((q: string) => ({
                text: q,
                examId: examId,
            })),
        });

        res.status(201).json({
            success: true,
            message: "Questions added successfully",
            count: result.count,
        });

    } catch (error: any) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

////////////////////                                            ////////////////
////////////////////add option for question with correct answer/////////////////
export const addOptions = async (req: Request, res: Response): Promise<void> => {
    try {
        const { questionId, options } = req.body;

        if (!questionId) {
            res.status(400).json({
                success: false,
                message: "questionId is required",
            });
            return;
        }

        if (!Array.isArray(options) || options.length === 0) {
            res.status(400).json({
                success: false,
                message: "Options must be a non-empty array",
            });
            return;
        }

        // ✅ Insert multiple options
        const result = await prisma.option.createMany({
            data: options.map((opt: any) => ({
                text: opt.text,
                isCorrect: opt.isCorrect,
                questionId: Number(questionId),
            })),
        });

        res.status(201).json({
            success: true,
            message: "Options added successfully",
            count: result.count,
        });

    } catch (error: any) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

//////////////////////////////                    //////////////////////////////////
///////////////////////////////get all quesion using examId///////////////////////////
export const getAllQuestinByExamId = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        const examId = Number(id);

        if (!id || isNaN(examId)) {
            res.status(400).json({
                success: false,
                message: "Invalid exam id"
            });
            return;
        }

        const questions = await prisma.question.findMany({
            where: {
                examId: examId
            }
        });

        res.status(200).json({
            success: true,
            message: "List of Questions",
            data: questions
        });

    } catch (error) {
        console.error("ERROR:", error); // 🔥 MUST CHECK THIS

        res.status(500).json({
            success: false,
            message: "Error in API"
        });
    }
};


///////////////////////////////                        /////////////////////////////////
///////////////////////////////get all answer optin using questionId//////////////////////////
export const getAllQuestionAnswerByQuestionId=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {id}=req.params;
        const answers=await prisma.option.findMany({
            where:{
                questionId:Number(id)
            }
        })
        if(!answers){
            res.status(400).json({
                success:false,
                message:"no anwer found"
            })
        }
        res.status(200).json({
            success:true,
            message:"list of answer",
            data:answers
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}