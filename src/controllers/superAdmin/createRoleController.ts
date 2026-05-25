import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";
import { success } from "zod";

///////////////////                                      ////////////////////////////
////////////////////////////////create role API /////////////////////////////////////
export const createRole=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {name,description}=req.body;
        if(!name || !description){
            res.status(400).json({
                message:"Role name and description is required"
            })
            return;
        }
        //checking if role with the same name already exist or not
        const existingRole=await prisma.role.findUnique({
            where:{
                name:name,
                description:description
            }
        })
        if(existingRole){
            res.status(400).json({
                message:"This role is already exist"
            })
            return;
        }
        //creating role in database
        const roles=await prisma.role.create({
            data:{
                name:name,
                description:description
            }
        })
        if(!roles)
        {
            res.status(400).json({
                message:"Error in creating"
            })
        }
        res.status(200).json({
            success:true,
            message:"Role created successfully",
            data:roles
        })
    }
    catch(error)
    {
        res.status(500).json({
            messgae:"Error in Create Role API"
        })
    }
}

//TODO:check all the api in postman
////////////////////////////////////                   /////////////////////////////////////
//////////////////////////////////////get all role/////////////////////////////////////////
export const  getAllRole=async(req:Request,res:Response):Promise<void>=>{
    try{
        const role=await prisma.role.findMany();
        if(!role){
            res.status(400).json({
                success:false,
                message:"Not fetching role"
            })
            return;
        }
        res.status(200).json({
            success:true,
            data:role
        })
    }
    catch(error){
        res.status(500).json({
                success:false,
        message:"Error in API"
        })
    }
}

///////////////////////////////////                    /////////////////////////////////////////////
////////////////////////////////////update role////////////////////////////////////////////////////

export const updateRole=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {id}=req.params
        const {name,description}=req.body
        if(!name || !description){
            res.status(400).json({
                success:false,
                message:"No change foound"
            })
            return;
        }

        const updateData:any={}
        if(name){
            updateData.name=name
        }
        if(description){
            updateData.description=description
        }
        const update=await prisma.role.update({
            where:{
                id:Number(id)
            },
            data:updateData
        })
        if(!update){
            res.status(400).json({
                success:false,
                message:"Error in update"
            })
            return
        }
        res.status(200).json({
            success:true,
            message:"Update success full",
            data:update
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}


////////////////////////////////                           //////////////////////////////////
///////////////////////////////////delete role//////////////////////////////////////////////
export const deleteRole=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {id}=req.params;
        const roleDelte=await prisma.role.delete({
            where:{
                id:Number(id)
            }
        })
        if(!roleDelte){
            res.status(400).json({
                success:false,
                message:"Error in delete"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"Delete successfull",
            data:roleDelte
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}


///////////////////////////////                           /////////////////////////
//////////////////////////////// get assign role for all user //////////////////////
export const getAllUserAssignRole = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {

        const userRoles = await prisma.userRole.findMany({
            include: {
                role: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });

        // no data found
        if (userRoles.length === 0) {
            res.status(404).json({
                success: false,
                message: "No assigned roles found"
            });
            return;
        }

        // format response
        const formattedData = userRoles.map((item) => ({
            userId: item.userId,
            roleId: item.role.id,
            roleName: item.role.name
        }));

        res.status(200).json({
            success: true,
            message: "Assigned roles fetched successfully",
            data: formattedData
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in getAllUserAssignRole API"
        });

    }
};