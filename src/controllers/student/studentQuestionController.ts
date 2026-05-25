import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

/////////////////////////////////////
//////// GET EXAM QUESTIONS /////////
/////////////////////////////////////

export const getExamQuestions = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { examId } = req.params;

        // check examId
        if (!examId) {
            res.status(400).json({
                success: false,
                message: "Please provide examId in params"
            });
            return;
        }

        // find exam with questions and options
        const exam = await prisma.exam.findUnique({
            where: {
                id: Number(examId),
                isDeleted: false
            },
            include: {
                questions: {
                    include: {
                        options: {
                            select: {
                                id: true,
                                text: true
                                // ❌ don't send isCorrect to student
                            }
                        }
                    }
                }
            }
        });

        // exam not found
        if (!exam) {
            res.status(404).json({
                success: false,
                message: "Exam not found"
            });
            return;
        }

        // exam not published
        if (!exam.isPublished) {
            res.status(403).json({
                success: false,
                message: "Exam is not published yet"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Exam questions fetched successfully",
            data: exam
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in API"
        });
    }
};