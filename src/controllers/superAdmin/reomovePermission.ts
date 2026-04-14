
import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";


///////////////////////////                               //////////////////////////
////////////////////////////remove permission from a role///////////////////////////
export const removePermission=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {roleName,permissionName}=req.body;
        const multiPermission=Array.isArray(permissionName)?permissionName:[permissionName];
        if(!roleName || multiPermission.length===0){
            res.status(400).json({
                success:false,
                message:"All field are require"
            })
            return;
        }
        const roleId=await prisma.role.findUnique({
            where:{
                name:roleName
            },
            select:{
                id:true
            }
        })

        const permissionIds=await prisma.permission.findMany({
            where:{
                name:{
                    in:multiPermission
                }
            },
            select:{
                id:true,
                name:true
            }
        })
        if(!roleId || permissionIds.length===0){
            res.status(400).json({
                success:false,
                messae:"Not finding any id"
            })
            return;
        }

        const remove=await prisma.rolePermission.updateMany({
            where:{
                roleId:roleId.id,
                permissionId:{
                    in:permissionIds.map(p=>p.id)
                }
            },
            data:{
                isRemoved:true
            }
        })
        if(!remove){
            res.status(400).json({
                success:false,
                message:"Error in updating"
            })
        }
        res.status(200).json({
            success:true,
            message:"Permission remove",
            data:remove
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error In API"
        })
    }
}