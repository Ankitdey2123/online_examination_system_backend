// import { Request, Response } from "express";
// import { prisma } from "../../lib/prisma";
// import { date } from "zod";

// //////////////////////////////               ///////////////////////////////////
// ///////////////////////////////create center/////////////////////////////////////////
// export const createCenter=async(req:Request,res:Response):Promise<void>=>{
//     try{
//         const {stateName,cityName,address}=req.body;
//         if(!stateName || !cityName || !address){
//             res.status(400).json({
//                 success:false,
//                 message:"All field are require"
//             })
//             return;
//         }
//         const existingCenter=await prisma.examCenter.findFirst({
//             where:{
//                 city:cityName,
//                 address:address
//             }
//         })
//         if(existingCenter){
//             res.status(400).json({
//                 success:false,
//                 message:"This Center is already exist"
//             })
//             return;
//         }
//         const center=await prisma.examCenter.create({
//             data:{
//                 state:stateName,
//                 city:cityName,
//                 address:address
//             }
//         })
//         if(!center){
//             res.status(400).json({
//                 success:false,
//                 message:"Error in creating center"
//             })
//             return;
//         }
//         res.status(200).json({
//             success:true,
//             message:"Center created success full",
//             data:center
//         })
        
//     }
//     catch(error){
//         res.status(500).json({
//             success:false,
//             message:"Error in API"
//         })
//     }
// }

// /////////////////////////////////             /////////////////////////////////////////////
// ////////////////////////////////get all center///////////////////////////////////////////
// export const getAllExamCenter=async(req:Request,res:Response):Promise<void>=>{
//     try{
//         const centers=await prisma.examCenter.findMany();
//         if(!centers){
//             res.status(400).json({
//                 success:false,
//                 message:"No Center Fetch"
//             })
//             return;
//         }
//         res.status(200).json({
//             success:true,
//             message:"List of centers",
//             data:centers
//         })
//     }
//     catch(error){
//         res.status(500).json({
//             success:false,
//             message:"Error in API"
//         })
//     }
// }

// /////////////////////                           //////////////////////////////////
// ///////////////////////////update exam center////////////////////////////////////
// export const updateExamCenter = async (req: Request, res: Response): Promise<void> => {
//     try {
//         const { stateName, cityName, address } = req.body;
//         const { id } = req.params;

//         if (!stateName || !cityName || !address) {
//             res.status(400).json({
//                 success: false,
//                 message: "All fields required"
//             });
//             return;
//         }

//         const updateData: any = {};

//         if (stateName) {
//             updateData.state = stateName;   // ✅ FIX
//         }

//         if (cityName) {
//             updateData.city = cityName;     // ✅ FIX
//         }

//         if (address) {
//             updateData.address = address;
//         }

//         const updateCenter = await prisma.examCenter.update({
//             where: {
//                 id: Number(id)
//             },
//             data: updateData
//         });

//         res.status(200).json({
//             success: true,
//             message: "Update successful",
//             data: updateCenter   // also fixed typo (date → data)
//         });

//     } catch (error) {
//         console.error(error); // 🔥 ADD THIS (VERY IMPORTANT)
//         res.status(500).json({
//             success: false,
//             message: "Error in API"
//         });
//     }
// };