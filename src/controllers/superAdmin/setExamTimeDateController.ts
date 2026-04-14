
import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";


////////////////// change exam date and time together/////////////////////////////
export const changeExamDateTime=async(req:Request,res:Response):Promise<void>=>{
    try{
        const examId=Number(req.params.id)
        const {date,startTime,endTime}=req.body;

        if(!date || !startTime || !endTime){
            res.status(400).json({
                success:false,
                message:"All Field are required"
            })
            return;
        }
        const startDateTime=new Date(`${date}T${startTime}:00`)
        const endDateTime=new Date(`${date}T${endTime}:00`)

        const changeTimeDate=await prisma.exam.update({
            where:{
                id:examId
            },
            data:{
                startTime:startDateTime,
                endTime:endDateTime
            }
        })
        if(!changeTimeDate){
            res.status(400).json({
                success:false,
                message:"Error in change the date and time"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"Successfully change the exam time and date",
            changeTimeDate
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}