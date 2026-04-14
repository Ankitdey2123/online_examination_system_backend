import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";


/////////////////////////                    //////////////////////////////////////
///////////////////////////// assign role ///////////////////////////////////////
export const assignRole=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {roleName,userEmail}=req.body;

        const role=Array.isArray(roleName)?roleName:[roleName]

        if(!role || !userEmail){
            res.status(400).json({
                success:false,
                message:"All field are required",
            })
            return;
        }
        const userInfo=await prisma.user.findUnique({
            where:{
                email:userEmail
            },
            select:{
                id:true
            }
        })
        const roleInfo=await prisma.role.findMany({
            where:{
                name:{
                    in:role
                },
            },
            select:{
                id:true,
                name:true
            }
        })

        if(!userInfo || roleInfo.length===0){
            res.status(400).json({
                success:false,
                message:"User id and role id is not found"
            })
            return;
        }

        const exisitngRole=await prisma.userRole.findMany({
            where:{
                userId:userInfo!.id,
                roleId:{
                    in:roleInfo.map(r=>r.id)
                }
        }
        })
        if(exisitngRole.length>0){
            res.status(400).json({
                success:false,
                message:"This role is already assign to the user"
            })
            return;
        }

        const roleAssign=await prisma.userRole.createMany({
            data:roleInfo.map(role=>({
                userId:userInfo.id,
                roleId:role.id
            }))
        })
        if(!roleAssign){
            res.status(400).json({
                success:false,
                message:"Error in assigning the role"
            })
            return;
        }

        res.status(200).json({
            success:true,
            message:"Assign role to the user",
            data:roleAssign
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            messagae:"Error in API"
        })
    }
}
