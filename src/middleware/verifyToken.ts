import { Request,Response,NextFunction } from "express";
import jwt from "jsonwebtoken";


interface Users{
    id:number
    email:string
}

//middleware to verify access token
export const verifyToken=async(req:Request,res:Response,next:NextFunction):Promise<void>=>{
    try{
        const authHeader=req.headers.authorization;
        if(!authHeader){
            res.status(401).json({
                message:"Authorization header is missing"
            })
            return;
        }
        const token=authHeader.split(" ")[1];
        if(!token){
            res.status(401).json({
                message:"Token is expired or missing"
            })
            return;
        }
        //verify token
        const decode=jwt.verify(token,process.env.JWT_ACCESS_SECRET as string) as Users;
        
        if(!decode){
            res.status(401).json({
                message:"Invalid token"
            })
            return;
        }
        (req as any).user=decode
        next();
    }
    catch(error){
        res.status(401).json({
            message:"Unauthorized token is expire"
        })
    }
};
