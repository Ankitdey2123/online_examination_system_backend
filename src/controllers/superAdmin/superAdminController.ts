import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";
import { Jwt } from "jsonwebtoken";
import { permission } from "node:process";
import { json, success } from "zod";

////////////////////                          ////////////////////////////////////
///////////////////create super admin user API////////////////////////////////////
export const createSuperAdmin = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            res.status(400).json({
                message: "All fields are required"
            })
        }
        // Password validation 6-8 charactes
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,9}$/;
        if (!passwordRegex.test(password)) {
            res.status(400).json({
                message: "Password must be 6-9 Characters"
            })
        }
        //hashing password
        const hashedPassword = await bcrypt.hash(password, 10);

        //checking if user with the same email already exixst or not
        const existingUser = await prisma.user.findUnique({
            where: {
                email: email
            }
        })
        if (existingUser) {
            res.status(400).json({
                message: "This email is already registered"
            })
        }

        //creating super admin user in database
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword
            }
        })
        if (!user) {
            res.status(500).json({
                message: "Error in creating super admin user"
            })
        }

        //assigning admin role to super admin user
        //find role id for admin role 
        const roleid = await prisma.role.findUnique({
            where: {
                name: "admin"
            },
            select: {
                id: true
            }
        })

        //find user id for super admin user
        const userid = await prisma.user.findUnique({
            where: {
                email: email
            },
            select: {
                id: true
            }
        })
        if (!roleid || !userid) {
            console.log("Role or user not found");
        }

        //assigning admin role to super admin user
        const assignRole = await prisma.userRole.create({
            data: {
                userId: userid!.id,
                roleId: roleid!.id
            }
        })
        if (!assignRole) {
            res.status(500).json({
                message: "Error in assigning role to super admin user"
            })
        }

        //assigning permissions to admine role

        //finding role id for admin role
        const assignroleId = await prisma.role.findUnique({
            where: {
                name: "admin"
            },
            select: {
                id: true
            }
        })

        //finding permission ids for all permissions
        const permissionIds = await prisma.permission.findMany();

        if (!assignroleId || !permissionIds) {
            console.log("Role or permissions not found");
        }

        //creating array of rolePermission 
        const rolePermissionsData = permissionIds.map((permission) => ({
            roleId: assignroleId!.id,
            permissionId: permission.id

        }))

        //assigning all permission to admin role
        const assignPermissions = await prisma.rolePermission.createMany({
            data: rolePermissionsData,
            skipDuplicates: true
        })

        if (!assignPermissions) {
            res.status(500).json({
                message: "Error in assigning permissions to admin role"
            })
        }
        res.status(200).json({
            success: true,
            message: "super admin user created successfully",
            data:{user,
            assignRole,
            assignPermissions}
        })

    }
    catch (error) {
        res.status(500).json({
            susccess: false,
            message: "Error in creating super admin user API"
        })
    }
};



