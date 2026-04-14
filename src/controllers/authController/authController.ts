import { Request, Response } from 'express'
import bcrypt from 'bcrypt';
import { prisma } from '../../lib/prisma'
import { loginSchema } from '../../validator/authValidator';
import { generateAccessToken, generateRefreshToken } from "../../utils/token"




//user login API
export const login = async (req: Request, res: Response): Promise<void> => {
  try {

    const data = loginSchema.parse(req.body);

    // check user is registered or not
    const user = await prisma.user.findFirst({
      where: {
        email: data.email,
        status: true,
        isDeleted: false
      }
    });

    if (!user) {
      res.status(400).json({
        success: false,
        message: "This email is not registered"
      });
      return;
    }

    // compare password
    const isPasswordValid = await bcrypt.compare(
      data.password,
      user.password
    );

    if (!isPasswordValid) {
      res.status(400).json({
        success: false,
        message: "Invalid password"
      });
      return;
    }

    // generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    if (!accessToken || !refreshToken) {
      res.status(500).json({
        success: false,
        message: "Error generating tokens"
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      accessToken,
      refreshToken
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error in login API"
    });
  }
};