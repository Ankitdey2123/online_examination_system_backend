import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";


//////////////////////////////                 ////////////////////////////////////
////////////////////////////// create course  /////////////////////////////////////
export const createCourse = async (req: Request, res: Response): Promise<void> => {
    try {
        const { title, description, price, createdBy } = req.body
        const file = req.file;
        if (!title || !price || !createdBy || !file) {
            res.status(400).json({
                success: false,
                message: "All fields are require"
            })
            return;
        }
        const imageUrl =file.filename;

        const newCourse = await prisma.course.create({
            data: {
                title: title,
                description: description,
                price: Number(price),
                createdBy: Number(createdBy),
                imageUrl: imageUrl,
                isPublished: false
            }
        })
        if (!newCourse) {
            res.status(400).json({
                success: false,
                message: "Error in creating the course"
            })
            return;
        }
        res.status(200).json({
            success: true,
            message: "Course creating successfull",
            data: newCourse
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in API"
        })
    }
}

/////////////////////////////                    ///////////////////////////////////
/////////////////////////////  get all course    ///////////////////////////////////
export const getAllCourse = async (req: Request, res: Response): Promise<void> => {
    try {
        const list = await prisma.course.findMany();
        if (!list) {
            res.status(400).json({
                success: false,
                message: "No course created till yet"
            })
            return;
        }
        res.status(200).json({
            success: true,
            message: "All list of course",
            data: list
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in API"
        })
    }
}

/////////////////////////////                     /////////////////////////////////
///////////////////////////// update course      //////////////////////////////////
export const updateCourse = async (req: Request, res: Response): Promise<void> => {
    try {
        const { courseId } = req.params;
        const { title, description, price, imageUrl } = req.body

        if (!Number(courseId)) {
            res.status(400).json({
                success: false,
                message: "select The CourseID first"
            })
            return;
        }
        const updateData: any = {};
        if (title) {
            updateData.title = title
        }
        if (description) {
            updateData.description = description
        }
        if (price) {
            updateData.price = price
        }
        if (imageUrl) {
            updateData.imageUrl = imageUrl
        }

        const upatedCourse = await prisma.course.update({
            where: {
                id: Number(courseId)
            },
            data: updateData
        })
        if (!upatedCourse) {
            res.status(400).json({
                success: false,
                message: "error in updating"
            })
            return;
        }
        res.status(200).json({
            success: true,
            message: "Updating successfull",
            data: upatedCourse
        })

    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in API"
        })
    }
}

////////////////////////////////                 //////////////////////////////////
/////////////////////////////// delete course    /////////////////////////////////
export const deleteCourse = async (req: Request, res: Response): Promise<void> => {
    try {
        const { courseId } = req.params;
        if (!courseId) {
            res.status(400).json({
                success: false,
                message: "Select the course"
            })
        }
        const courseDelete = await prisma.course.delete({
            where: {
                id: Number(courseId)
            }
        })
        if (!courseDelete) {
            res.status(400).json({
                success: false,
                message: "Error in Deleting the course"
            })
            return;
        }
        res.status(200).json({
            success: true,
            message: "Deleted successful",
            data: courseDelete
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in API"
        })
    }
}

////////////////////////////////                   ////////////////////////////////
//////////////////////////////// publish course    ///////////////////////////////
export const publishCourse=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {courseId}=req.params
        if(!courseId){
            res.status(400).json({
                success:false,
                message:"require the courseId"
            })
            return;
        }
        const publish=await prisma.course.update({
            where:{
                id:Number(courseId)
            },
            data:{
                isPublished:true
            }
        })
        if(!publish){
            res.status(400).json({
                success:false,
                message:"Error in publish"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"Course publish successfull",
            data:publish
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}

//get course by courseId
export const getCourseById=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {courseId}=req.params;
        if(!Number(courseId)){
            res.status(400).json({
                success:false,
                message:"requeired course Id"
            })
            return;
        }
        const getCourse=await prisma.course.findFirst({
            where:{
                id:Number(courseId)
            },
        })
        if(!getCourse){
            res.status(400).json({
                success:false,
                message:"Error in get the course"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"course details",
            data:getCourse
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}