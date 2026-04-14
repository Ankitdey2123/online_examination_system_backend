import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";

////////////////////////                    //////////////////////////////////////
/////////////////////// create user teacher //////////////////////////////////////
export const createUserTeacher=async(req:Request,res:Response):Promise<void>=>{

    try{

        const {name,email,password}=req.body;

        if(!name || !email || !password){
            res.status(400).json({
                success:false,
                message:"All field provided"
            })
            return;
        }
        //passowrd pattern 
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,9}$/;
        if (!passwordRegex.test(password)) {
            res.status(400).json({
                message: "Password must be 6-9 Characters"
            })
        }

        //hashed orginal password
        const hashedPassword=await bcrypt.hash(password,10);

        //check existing teacher
        const existingTeaher=await prisma.user.findUnique({
            where:{
                email:email,
                status:true
            }
        })

        if(existingTeaher){
            res.status(400).json({
                success:false,
                message:"The user is already exist"
            })
        }

        //create teacher 
        const teacher=await prisma.user.create({
            data:{
                name:name,
                email:email,
                password:hashedPassword
            }
        })
        if(!teacher){
            res.status(400).json({
                success:false,
                message:"Error in teacher creating"
            })
            return;
        }

        res.status(200).json({
            success:true,
            message:"User Teacher Created Successfull",
            data:teacher
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}

////////////////////////////////                    /////////////////////////////////
////////////////////////////////get all platform User/////////////////////////////////
export const getAllPatformUser=async(req:Request,res:Response):Promise<void>=>{
    try{
        const users=await prisma.user.findMany();
        if(!users){
            res.status(400).json({
                success:false,
                message:"now user found"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"List of all user",
            data:users
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}


///////////////////////////////                    ///////////////////////////////////////
///////////////////////////////remove platformuser///////////////////////////////////////////
export const removePlatformUser=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {id}=req.params
        const remove=await prisma.user.update({
            where:{
                id:Number(id)
            },
            data:{
                isDeleted:true,
                status:false
            }
        })
        if(!remove){
            res.status(400).json({
                success:false,
            })
            return;
        }
        res.status(200).json({
            success:false,
            message:"Remove successfull",
            data:remove
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}