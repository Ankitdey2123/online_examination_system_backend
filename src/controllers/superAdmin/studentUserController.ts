import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../../lib/prisma";

// student user password change
export const studentUserPasswordChange = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {

        const userId = Number(req.params.userId);

        const { newPassword } = req.body;

        // check userId
        if (!userId) {
            res.status(400).json({
                success: false,
                message: "userId is required"
            });
            return;
        }

        // check password
        if (!newPassword) {
            res.status(400).json({
                success: false,
                message: "newPassword is required"
            });
            return;
        }

        // password validation
        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,9}$/;

        // validate password
        if (!passwordRegex.test(newPassword)) {
            res.status(400).json({
                success: false,
                message:
                    "Password must be 6-9 characters with uppercase, lowercase, number and special character"
            });
            return;
        }

        // find student
        const existingStudent = await prisma.user.findFirst({
            where: {
                id: userId,
                isDeleted: false
            }
        });

        // student not found
        if (!existingStudent) {
            res.status(404).json({
                success: false,
                message: "Student not found"
            });
            return;
        }

        // hash password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // update password
        await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                password: hashedPassword
            }
        });

        res.status(200).json({
            success: true,
            message: "Student password changed successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in studentUserPasswordChange API"
        });

    }
};

// student user delete
export const studentUserDelete = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {

        const userId = Number(req.params.userId);

        // check userId
        if (!userId) {
            res.status(400).json({
                success: false,
                message: "userId is required"
            });
            return;
        }

        // find student
        const existingStudent = await prisma.user.findFirst({
            where: {
                id: userId,
                isDeleted: false
            }
        });

        // student not found
        if (!existingStudent) {
            res.status(404).json({
                success: false,
                message: "Student not found"
            });
            return;
        }

        // soft delete
        await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                isDeleted: true
            }
        });

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in studentUserDelete API"
        });

    }
};