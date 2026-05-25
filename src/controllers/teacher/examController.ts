import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";



////////////////////////////////                ///////////////////////////////////
////////////////////////////////////Create Exam///////////////////////////////////
export const createExam=async(req:Request,res:Response):Promise<void>=>{
    try{
        const user=(req as any).user;

        const {title,duration,totalMarks,date,startTime}=req.body;
        const courseId=req.query.courseId as string;

        if(!title || !duration || !totalMarks ||  !date || !startTime){
            res.status(400).json({
                messsage:"All field are required"
            })
            return;
        }

        const startDateTime=new Date(`${date}T${startTime}:00`)
        // const endDateTime=new Date(`${date}T${endTime}:00`)
        const parsedCourseId=Number(courseId);

        const exam=await prisma.exam.create({
            data:{
                title:title,
                createdBy:user.id,
                duration:duration,
                totalMarks:totalMarks,
                startTime:startDateTime,
                ...(parsedCourseId && {courseId:parsedCourseId})
            }
        })
        if(!exam){
            res.status(400).json({
                message:"Error in exam Creation"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"Exam created Successful",
            data:exam
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}


////////////////////////////            //////////////////////////////////////////
/////////////////////////////delete exam//////////////////////////////////////////
export const deleteExam=async(req:Request,res:Response):Promise<void>=>{
    try{
        const user=(req as any).user
        const {examId}=req.params

        if(!examId){
            res.status(400).json({
                success:false,
                message:"need to provide exam id in params"
            })
            return;
        }

        const exam= await prisma.exam.update({
            where:{
                id:Number(examId)
            },
            data:{
                isDeleted:true
            }
        })
        if(!exam){
            res.status(400).json({
                success:false,
                message:"Error in deleted exam"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"Exam deleted successful",
            data:exam
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}


///////////////////////////////publish exam///////////////////////////////////////
export const publishExam=async(req:Request,res:Response):Promise<void>=>{
    try{
        const user=(req as any).user
        const {examId}=req.params

        if(!examId){
            res.status(400).json({
                success:false,
                message:"need to provide exam id in params"
            })
            return;
        }

        const exam= await prisma.exam.update({
            where:{
                id:Number(examId)
            },
            data:{
                isPublished:true
            }
        })
        if(!exam){
            res.status(400).json({
                success:false,
                message:"Error in deleted exam"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"Exam deleted successful",
            data:exam
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}



////////////////////////////////                  /////////////////////////////////////
////////////////////////////////get all exam ////////////////////////////////////////////
export const getAllExam=async(req:Request,res:Response):Promise<void>=>{
    try{
        const exams=await prisma.exam.findMany();
        if(!exams){
            res.status(400).json({
                success:false,
                message:"No exam find"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"get all exam list",
            data:exams
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}


/////////////////////////////                     ////////////////////////////////////
///////////////////////////////get exam by id///////////////////////////////////////
export const getExamById = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { examId } = req.params;

        if (!examId) {
            res.status(400).json({
                success: false,
                message: "Please provide examId in params"
            });
            return;
        }

        const exam = await prisma.exam.findUnique({
            where: {
                id: Number(examId)
            }
        });

        if (!exam) {
            res.status(404).json({
                success: false,
                message: "Exam not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Exam fetched successfully",
            data: exam
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in API"
        });
    }
};