import jwt from "jsonwebtoken";
import { email } from "zod";

//function to generate accesstoken
export const generateAccessToken=(user:any)=>{
    return jwt.sign(
        {
        id:user.id,
        email:user.email,
        name:user.name
    },
    process.env.JWT_ACCESS_SECRET as string,
    {
        expiresIn:process.env.ACCESS_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"]
    })
};

//function to generate refreshtoken
export const generateRefreshToken=(user:any)=>{
    return jwt.sign(
        {
            id:user.id,
            email:user.email,
            name:user.name
        },
        process.env.JWT_REFRESH_SECRET as string,{
            expiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"]
        }
    )
}