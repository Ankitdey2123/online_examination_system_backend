import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";

////////////////////////                           ////////////////////////////////
////////////////////////////// assign permission ////////////////////////////////

export const asssignPermission=async (req:Request,res:Response):Promise<void>=>{
    try{
        const {id}=req.params
        const {permissionName}=req.body
        const selectedPermissions=Array.isArray(permissionName)?permissionName:[permissionName];
        if( selectedPermissions.length===0){
            res.status(400).json({
                message:"All field should be provided"
            })
            return;
        }

        //find permission id
        const permissionInfo=await prisma.permission.findMany({
            where:{
                name:{
                    in:selectedPermissions
                }
            },
            select:{
                id:true,
                name:true
            }
        })

        if( permissionInfo.length===0){
            res.status(400).json({
                message:"RoleId and PermissionID is not found"
            })
            return;
        }

        //check existing permission
        const exitingPermission=await prisma.rolePermission.findMany({
            where:{
                roleId:Number(id),
                permissionId:{
                    in:permissionInfo.map(r=>r.id)
                }
            }
        })
        if(exitingPermission.length>0){
            res.status(400).json({
                success:false,
                message:"This permission is already assign"
            })
            return;
        }

        //assign permission
        const permissionAssign=await prisma.rolePermission.createMany({
            data:permissionInfo.map(selectedPermissions=>({
                roleId:Number(id),
                permissionId:selectedPermissions.id
            }))
        })
        if(!permissionAssign){
            res.status(400).json({
                message:"Error in creating permission"
            })
            return;
        }
        res.status(200).json({
            success:true,
            message:"Assign permission",
            data:permissionAssign
            
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}


////////////////////////////////                          //////////////////////////////////
//////////////////////////////////get assignrole using roleID////////////////////////////////
export const getAssignPermission=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {roleId}=req.params
        const getPermission=await prisma.rolePermission.findMany({
            where:{
                roleId:Number(roleId)
            },
            select:{
                permissionId:true
            }
        })
        if(!getPermission){
            res.status(400).json({
                success:false,
                message:"Error in fetching the permission"
            })
        }
        // console.log(getPermission)
        res.status(200).json({
            success:true,
            message:"Fetch the permission",
            data:getPermission
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Error in API"
        })
    }
}

//////////////////////////////                         /////////////////////////////////////////
//////////////////////////////romove permission using roleId////////////////////////////////////
export const removeRolePermissions = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { permissionName } = req.body;

    // ✅ Convert to safe array
    const selectedPermissions: string[] = Array.isArray(permissionName)
      ? permissionName.filter((p) => typeof p === "string" && p.trim() !== "")
      : typeof permissionName === "string" && permissionName.trim() !== ""
      ? [permissionName]
      : [];

    // ✅ Validation
    if (!id || selectedPermissions.length === 0) {
      console.log("❌ Validation Error");
      console.log("ID:", id);
      console.log("BODY:", req.body);
      console.log("selectedPermissions:", selectedPermissions);

      res.status(400).json({
        success: false,
        message: "All fields should be provided",
      });
      return;
    }

    // ✅ Find permission IDs from DB
    const permissionInfo = await prisma.permission.findMany({
      where: {
        name: {
          in: selectedPermissions,
        },
      },
      select: {
        id: true,
        name: true,
      },
    });

    // ❌ No permissions found
    if (permissionInfo.length === 0) {
      res.status(400).json({
        success: false,
        message: "Permissions not found",
      });
      return;
    }

    // ❌ Some invalid permission names
    if (permissionInfo.length !== selectedPermissions.length) {
      res.status(400).json({
        success: false,
        message: "Some permissions are invalid",
      });
      return;
    }

    // ✅ REMOVE ONLY SELECTED PERMISSIONS (correct logic)
    await prisma.rolePermission.deleteMany({
      where: {
        roleId: Number(id),
        permissionId: {
          in: permissionInfo.map((p) => p.id),
        },
      },
    });

    // ✅ Success response
    res.status(200).json({
      success: true,
      message: "Permissions removed successfully",
    });
  } catch (error) {
    console.error("🔥 Remove Permission Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};