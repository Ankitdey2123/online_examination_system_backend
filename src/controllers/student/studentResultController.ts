import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

/////////////////////////////////////
//////// GET STUDENT RESULT /////////
/////////////////////////////////////

export const getStudentResult = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {

        const { examId, userId } = req.params;

        // check params
        if (!examId || !userId) {
            res.status(400).json({
                success: false,
                message: "Please provide examId and userId in params"
            });
            return;
        }

        // find result
        const result = await prisma.attempt.findFirst({
            where: {
                examId: Number(examId),
                userId: Number(userId)
            },
            include: {
                exam: {
                    select: {
                        id: true,
                        title: true,
                        totalMarks: true
                    }
                }
            }
        });

        // result not found
        if (!result) {
            res.status(404).json({
                success: false,
                message: "Result not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Student result fetched successfully",
            data: result
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in API"
        });

    }
};