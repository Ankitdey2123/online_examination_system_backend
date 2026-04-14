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
                data:response
            })
        }
    }
    catch (error) {
        res.status(500).json({
            message: "Error in creating user API"
        })
    }
};