// import { Request, Response } from "express";
// import { prisma } from "../../lib/prisma";
// import { success } from "zod";


// ///////////////////////////set center for exam/////////////////////////////////////
// export const setExamCenter=async(req:Request,res:Response):Promise<void>=>{
//     try{
//         const{examName,cityName,address}=req.body;
//         const multiAddress=Array.isArray(address)?address:[address];
//         if(!examName || !cityName || multiAddress.length===0){
//             res.status(400).json({
//                 success:false,
//                 message:"all fields are reuired"
//             })
//             return;
//         }
//         const examId=await prisma.exam.findFirst({
//             where:{
//                 title:examName,
//                 isDeleted:false
//             },
//             select:{
//                 id:true
//             }
//         })
//         const centerIds=await prisma.examCenter.findMany({
//             where:{
//                 city:cityName,
//                 address:{
//                     in:multiAddress
//                 }
//             },
//             select:{
//                 id:true
//             }
//         })

//         if(!examId || centerIds.length===0){
//             res.status(400).json({
//                 success:false,
//                 message:"not finding the ids"
//             })
//             return;
//         }

//         const assigncenters=await prisma.examCenterMapping.createMany({
//             data:centerIds.map(center=>({
//                 examId:examId.id,
//                 centerId:center.id
//             }))
//         })
//         if(!assigncenters){
//             res.status(400).json({
//                 success:false,
//                 message:"Error in assign center"
//             })
//             return;
//         }
//         res.status(200).json({
//             success:true,
//             message:"Center assign for the exam successful",
//             data:assigncenters
//         })
//     }
//     catch(error){
//         res.status(500).json({
//             success:false,
//             message:"Error in API"
//         })
//     }
// }