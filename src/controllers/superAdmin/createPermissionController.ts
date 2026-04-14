import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";

/////////////////////////////                   ////////////////////////////////////
/////////////////////////////create permission//////////////////////////////////////
export const createPermission = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, description } = req.body;

        if (!name || !description) {
            res.status(400).json({
                success: false,
                message: "All fields are required"
            });
            return;
        }

        // ✅ Check existing permission
        const existPermission = await prisma.permission.findUnique({
            where: { name }
        });

        if (existPermission) {
            res.status(400).json({
                success: false,
                message: "This permission already exists"
            });
            return;
        }

        // ✅ FIX 1: CHECK ROLE BEFORE CREATE
        const role = await prisma.role.findUnique({
            where: { name: "admin" },
            select: { id: true }
        });

        if (!role) {
            res.status(400).json({
                success: false,
                message: "Admin role not found"
            });
            return;
        }

        // ✅ FIX 2: USE TRANSACTION (VERY IMPORTANT)
        const newPermission = await prisma.$transaction(async (tx) => {

            const permission = await tx.permission.create({
                data: {
                    name,
                    description
                }
            });

            await tx.rolePermission.create({
                data: {
                    roleId: role.id,
                    permissionId: permission.id
                }
            });

            return permission;
        });

        // ✅ SUCCESS RESPONSE
        res.status(200).json({
            success: true,
            message: "Permission created and assigned to Admin successfully",
            data: newPermission
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in API"
        });
    }
};



/////////////////////////////////                      ////////////////////////////////
////////////////////////////////////get all permission/////////////////////////////////
export const getAllPermission = async (req: Request, res: Response): Promise<void> => {
    try {
        const permissionList = await prisma.permission.findMany()
        if (!permissionList) {
            res.status(400).json({
                success: false,
                message: "Not find any permission"
            })
            return;
        }
        res.status(200).json({
            success: true,
            data: permissionList
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in API"
        })
    }
}


/////////////////////////////////                       ///////////////////////////////
//////////////////////////////// update permission //////////////////////////////////////
export const updatePermission = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        if (!name || !description) {
            res.status(400).json({
                success: false,
                message: "No change provided"
            })
            return;
        }
        const updateData: any = {};
        if (name) {
            updateData.name = name
        }
        if (description) {
            updateData.description = description
        }

        const existingPermission = await prisma.permission.findUnique({
            where: {
                id: Number(id)
            }
        })
        if (!existingPermission) {
            res.status(400).json({
                success: false,
                message: "No Permission found"
            })
            return;
        }

        const update = await prisma.permission.update({
            where: {
                id: Number(id)
            },
            data: updateData
        })

        if (!update) {
            res.status(400).json({
                success: false,
                message: "Error in Updating"
            })
            return;
        }

        res.status(200).json({
            success: true,
            message: "Permission Updated",
            data: update
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in API"
        })

    }
}

////////////////////////////                             ///////////////////////////////
///////////////////////////////delete permission///////////////////////////////////////
export const deletePermission = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const permissionId = Number(id);

        // ✅ Get Admin role
        const roleId = await prisma.role.findUnique({
            where: {
                name: "admin", // make sure case matches DB
            },
            select: {
                id: true,
            },
        });

        if (!roleId) {
            res.status(400).json({
                success: false,
                message: "role id is not found",
            });
            return;
        }

        await prisma.$transaction(async (tx) => {

            // ✅ Check mapping exists
            const mapping = await tx.rolePermission.findUnique({
                where: {
                    roleId_permissionId: {
                        roleId: roleId.id,
                        permissionId: permissionId,
                    },
                },
            });

            if (!mapping) {
                throw new Error("Mapping not found");
            }

            // ✅ Soft delete in rolePermission
            await tx.rolePermission.update({
                where: {
                    roleId_permissionId: {
                        roleId: roleId.id,
                        permissionId: permissionId,
                    },
                },
                data: {
                    isDeleted: true,
                },
            });

            // 🔥 ADD THIS LINE (VERY IMPORTANT)
            await tx.rolePermission.deleteMany({
                where: {
                    permissionId: permissionId,
                },
            });

            // ✅ Now delete permission (will work)
            await tx.permission.delete({
                where: {
                    id: permissionId,
                },
            });

        });

        res.status(200).json({
            success: true,
            message: "deleted successful",
        });

    } catch (error: any) {
        console.error("Delete Permission Error:", error);

        res.status(500).json({
            success: false,
            message: error.message || "Error in API",
        });
    }
};