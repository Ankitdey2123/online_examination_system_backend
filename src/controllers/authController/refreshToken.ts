import { Request,Response } from "express";
import jwt from "jsonwebtoken";

//generate accesstoken using refreshToken
export const freshAccessToken=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {refreshToken}=req.body
        if(!refreshToken){
            res.status(400).json({
                message:"The token is expire login again"
            })
            return;
        }
        const decode=jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET as string
        ) as any;
        if(!decode){
            res.status(400).json({
                message:"No details here"
            })
            return;
        }
        const newToken=jwt.sign({
            id:decode.id,
            email:decode.email
        },
        process.env.JWT_ACCESS_SECRET as string,
        {
            expiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"]
        }
    )
    if(!newToken){
        res.status(400).json({
            message:"new Access Token is not generated"
        })
        return;
    }
    res.status(200).json({
        success:true,
        message:"New Access token generated",
        newToken
    })
    }
    catch(error){
        res.status(400).json({
            success:false,
            message:"Error in API"
        })
    }
}