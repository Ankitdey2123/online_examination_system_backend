import { Request, Response } from "express";
import { GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../../config/s3";
import { prisma } from "../../lib/prisma";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

////////////////////////////////            //////////////////////////////////////
///////////////////////////////uplaod video //////////////////////////////////////

export const uploadCourseVideo = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { courseId } = req.params;
        const { title, order } = req.body;

        if (!courseId || !title || !order) {
            res.status(400).json({ message: "courseId, title, order, required" });
            return;
        }

        if (!req.file) {
            res.status(400).json({ message: "Video file is required" });
            return;
        }

        const file = req.file;

        // 🔥 unique S3 key
        const s3Key = `course-videos/${courseId}/${Date.now()}-${file.originalname}`;

        // ✅ Upload to S3
        await s3.send(
            new PutObjectCommand({
                Bucket: "my-course-bucket",
                Key: s3Key,
                Body: file.buffer,
                ContentType: file.mimetype,
            })
        );

        // ✅ Save in DB
        const video = await prisma.courseVideo.create({
            data: {
                title:title,
                order: Number(order),
                courseId: Number(courseId),
                s3Key:s3Key,
            },
        });

        res.status(200).json({
            message: "Video uploaded successfully",
            data: video,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Upload failed" });
    }
};

///////////////////////////////                          /////////////////////////
////////////////////////////// get videos using courseID/////////////////////////
export const getAllByCourseId=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {courseId}=req.params;
        if(!courseId){
            res.status(400).json({
                success:false,
                message:"Can't find the courseId"
            })
            return;
        }
        const list=await prisma.courseVideo.findMany({
            where:{
                courseId:Number(courseId)
            },
            
        })
        if(!list){
            res.status(400).json({
                success:false,
                message:"No videos are there"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"This is the list of all video of the course",
            data:list
        })

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}


///////////////////////////////                    ///////////////////////////////
///////////////////////////////get video using videoId////////////////////////////
export const getVideoById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { videoId } = req.params;

        if (!videoId || isNaN(Number(videoId))) {
            res.status(400).json({
                success: false,
                message: "Valid videoId is required",
            });
            return;
        }

        const video = await prisma.courseVideo.findUnique({
            where: {
                id: Number(videoId),
            },
        });

        if (!video) {
            res.status(404).json({
                success: false,
                message: "Video not found",
            });
            return;
        }

        // ✅ HARD CODED BUCKET NAME
        const command = new GetObjectCommand({
            Bucket: "my-course-bucket",
            Key: video.s3Key,
        });

        const videoUrl = await getSignedUrl(s3, command, {
            expiresIn: 3600,
        });

        res.status(200).json({
            success: true,
            message: "Video fetched successfully",
            data: {
                id: video.id,
                title: video.title,
                order: video.order,
                imageUrl: video.imageUrl,
                courseId:video.courseId,
                videoUrl: videoUrl,
            },
        });

    } catch (error) {
        console.error("Error fetching video:", error);

        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const updateCourseVidoThumbnail=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {id}=req.params;
        const file = req.file;
        if(!file){
            res.status(400).json({
                success:false,
                message:"Image file have to provide"
            })
            return;
        }
        const imageUrl=file.originalname;    
        const updateThumbnail=await prisma.courseVideo.update({
            where:{
                id:Number(id)
            },
            data:{
                imageUrl:imageUrl
            }
        })
        if(!updateThumbnail){
            res.status(400).json({
                success:false,
                message:"Error in update Thumbnail"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"Thumbnail update successful",
            data:updateThumbnail
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}