import { Request, Response } from 'express'
import bcrypt from 'bcrypt';
import { prisma } from '../../lib/prisma'


//user singup API
export const createStudent = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            res.status(400).json({
                message: "All fields are reuired"
            });
            return;
        }
        // Password validation" 6-8 characters at least one uppercase,one lowercase,one number,one special character
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,9}$/;

        //validating password with regex
        if (!passwordRegex.test(password)) {
            res.status(400).json({
                message: "Password must be 6-9 Characters"
            });
            return;
        }

        //hashing password
        const hashedPassword = await bcrypt.hash(password, 10);

        //checking if user with the same email already exists
        const existingUSer = await prisma.user.findUnique({
            where: {
                email: email
            }
        });
        if (existingUSer) {
            res.status(400).json({
                message: "This email is already registered"
            });
            return;
        }
        else {
            //creating user in database
            const response = await prisma.user.create({
                data: {
                    name,
                    email,
                    password: hashedPassword
                }
            })
            res.status(200).json({
                success: true,
                message: "User created successfully:",
                data: response
            })
        }
    }
    catch (error) {
        res.status(500).json({
            message: "Error in creating user API"
        })
    }
};

//get student by id
export const getStudentById = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {

        const user = (req as any).user;

        // check user
        if (!user) {
            res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
            return;
        }

        const userId = user.id;

        // find student
        const student = await prisma.user.findUnique({
            where: {
                id: userId,
                isDeleted: false
            },
            select: {
                id: true,
                name: true,
                email: true,
                status: true,
                createdAt: true
            }
        });

        // student not found
        if (!student) {
            res.status(404).json({
                success: false,
                message: "Student not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Student fetched successfully",
            data: student
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in API"
        });

    }
};

//change password using oldpassword
export const studentChangePassword = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {

        const user = (req as any).user;

        // check user
        if (!user) {
            res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
            return;
        }

        const userId = user.id;

        const { oldPassword, newPassword } = req.body;

        // check fields
        if (!oldPassword || !newPassword) {
            res.status(400).json({
                success: false,
                message: "oldPassword and newPassword are required"
            });
            return;
        }

        // find user
        const existingUser = await prisma.user.findUnique({
            where: {
                id: userId,
                isDeleted: false
            }
        });

        // user not found
        if (!existingUser) {
            res.status(404).json({
                success: false,
                message: "User not found"
            });
            return;
        }

        // compare old password
        const isPasswordMatch = await bcrypt.compare(
            oldPassword,
            existingUser.password
        );

        // wrong old password
        if (!isPasswordMatch) {
            res.status(400).json({
                success: false,
                message: "Old password is incorrect"
            });
            return;
        }

        // hash new password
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
            message: "Password changed successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in API"
        });

    }
};

//forget password using email
export const forgotPassword = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {

        const { email, newPassword } = req.body;

        // check fields
        if (!email || !newPassword) {
            res.status(400).json({
                success: false,
                message: "Email and newPassword are required"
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

        // check user by email
        const existingUser = await prisma.user.findUnique({
            where: {
                email: email
            }
        });

        // email not found
        if (!existingUser || existingUser.isDeleted) {
            res.status(404).json({
                success: false,
                message: "Email does not exist"
            });
            return;
        }

        // hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // update password
        await prisma.user.update({
            where: {
                email: email
            },
            data: {
                password: hashedPassword
            }
        });

        res.status(200).json({
            success: true,
            message: "Password updated successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in forgot password API"
        });

    }
};
