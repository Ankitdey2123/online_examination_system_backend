import { Router } from "express";

import { createSuperAdmin, } from "../../controllers/superAdmin/superAdminController";
import { createRole, deleteRole, getAllRole, getAllUserAssignRole, updateRole } from "../../controllers/superAdmin/createRoleController";
import { createPermission, deletePermission, getAllPermission, updatePermission } from "../../controllers/superAdmin/createPermissionController";
import { asssignPermission, getAssignPermission, removeRolePermissions } from "../../controllers/superAdmin/assignPermissionController";
import { createUserTeacher, getAllPatformUser, removePlatformUser } from "../../controllers/superAdmin/createUserTeacherController";
import { assignRole } from "../../controllers/superAdmin/assignRoleController";

import { verifyToken } from "../../middleware/verifyToken";
import { checkPermission } from "../../middleware/verifyPermission";
import { removePermission } from "../../controllers/superAdmin/reomovePermission";
// import { createCenter, getAllExamCenter, updateExamCenter } from "../../controllers/superAdmin/createExamCenterController";
// import { setExamCenter } from "../../controllers/superAdmin/setExamCenter";
import { changeExamDateTime } from "../../controllers/superAdmin/setExamTimeDateController";


import { upload } from "../../middleware/upload";
import { getAllByCourseId, getVideoById, updateCourseVidoThumbnail, uploadCourseVideo } from "../../controllers/superAdmin/courseVideoController";
import { createCourse, deleteCourse, getAllCourse, getCourseById, publishCourse, updateCourse } from "../../controllers/superAdmin/courseController";
import { uploadImage } from "../../middleware/imageUpload";
import { studentChangePassword } from "../../controllers/student/studentController";
import { studentUserDelete, studentUserPasswordChange } from "../../controllers/superAdmin/studentUserController";




const superAdminRoute = Router();

/////////////////////////////                         /////////////////////////////////
////////////////////////////////super Admin Route/////////////////////////////////////

//creating super admin
superAdminRoute.post('/v1/superadmin', createSuperAdmin)


//////////////////////////////                        ////////////////////////////////////////////
////////////////////////////////role management route///////////////////////////////////////////////

//creating role
superAdminRoute.post("/v1/createrole",
    verifyToken,
    checkPermission("create_role"),
    createRole
)

//get all role
superAdminRoute.get("/v1/getallrole",
    verifyToken,
    getAllRole
)

//update role
superAdminRoute.put("/v1/updaterole/:id",
    verifyToken,
    checkPermission("update_role"),
    updateRole
)

//delte role 
superAdminRoute.delete("/v1/deleterole/:id",
    verifyToken,
    checkPermission("delete_role"),
    deleteRole
)

//assign role to a user
superAdminRoute.post("/v1/assignrole",
    verifyToken,
    checkPermission("assign_role"),
    assignRole
)


//get assign role for all user
superAdminRoute.get("/v1/getuserallrole",
    verifyToken,
    getAllUserAssignRole
)

/////////////////////////////////////////                    ////////////////////////////////////
/////////////////////////////////////////permission management route/////////////////////////////////////

//create permission
superAdminRoute.post("/v1/createpermission",
    verifyToken,
    checkPermission("create_permission"),
    createPermission
)

//get all permission
superAdminRoute.get("/v1/getallPermission",
    verifyToken,
    getAllPermission
)

//update permission
superAdminRoute.put("/v1/updatePermission/:id",
    verifyToken,
    checkPermission("update_permission"),
    updatePermission
)

//delete permission
superAdminRoute.delete("/v1/deletePermission/:id",
    verifyToken,
    checkPermission("delete_permission"),
    deletePermission
)

//assign permission to a role
superAdminRoute.post("/v1/assignpermission/:id",
    verifyToken,
    checkPermission("assign_permission"),
    asssignPermission
)

//get assign permission using roleId
superAdminRoute.get("/v1/fetchpermission/:roleId",
    verifyToken,
    getAssignPermission
)

//remove permission using roleId
superAdminRoute.post("/v1/removepermission/:id",
    verifyToken,
    checkPermission("remove_permission"),
    removeRolePermissions
)

//remove permission form a role
superAdminRoute.put("/v1/removepermission",
    verifyToken,
    checkPermission("remove_permission"),
    removePermission
)

///////////////////////////////////////////////                   //////////////////////////////////////////////
////////////////////////////////////////////////user management route/////////////////////////////////////////////

//create user teacher
superAdminRoute.post("/v1/createteacher",
    verifyToken,
    checkPermission("create_teacher"),
    createUserTeacher
)

//get all platform Users 
superAdminRoute.get("/v1/platformuser",
    verifyToken,
    getAllPatformUser
)

//remove platformUser
superAdminRoute.put("/v1/removeplatformuser/:id",
    verifyToken,
    checkPermission("remove_platform_user"),
    removePlatformUser
)

////////////////////////////////////////                           ///////////////////////////////////
////////////////////////////////////////exam ceter management route///////////////////////////////////

// //create center for exam
// superAdminRoute.post("/v1/createcenter",
//     verifyToken,
//     checkPermission("cerate_exam_center"),
//     createCenter
// )

// //get all exam center
// superAdminRoute.get("/v1/getallexamcenter",
//     verifyToken,
//     getAllExamCenter
// )

// //update exam center
// superAdminRoute.put("/v1/updatecenter/:id",
//     verifyToken,
//     checkPermission("update_exam_center"),
//     updateExamCenter
// )

// //set exam center
// superAdminRoute.post("/v1/setcenter",
//     verifyToken,
//     checkPermission("set_exam_center"),
//     setExamCenter
// )


//////////////////////////////////////                                    /////////////////////////
///////////////////////////////////////exam date and time management route/////////////////////////

//change exam time and date
superAdminRoute.put("/v1/changetimedate/:id",
    verifyToken,
    checkPermission("change_exam_time"),
    checkPermission("change_exam_date"),
    changeExamDateTime
)


//////////////////////////                                          ////////////////
///////////////////////////course and course video management route////////////////

//creating course
superAdminRoute.post("/v1/create/course",
    verifyToken,
    uploadImage.single("image"),
    createCourse
)

//getAllCourse
superAdminRoute.get("/v1/getallcourse",
    verifyToken,
    getAllCourse
)

//get course by courseId
superAdminRoute.get("/v1/getcourse/:courseId",
    verifyToken,
    getCourseById
)

//update course
superAdminRoute.put("/v1/courseupdate/:courseId",
    verifyToken,
    updateCourse
)

//delete course
superAdminRoute.delete("/v1/coursedelete/:courseId",
    verifyToken,
    deleteCourse
)

//publish course
superAdminRoute.put("/v1/coursepublish/:courseId",
    verifyToken,
    publishCourse
)

//upload video in the s3 and the courseVideo table using courseId
superAdminRoute.post(
    "/v1/courses/:courseId/videos",
    verifyToken,
    upload.single("video"),
    uploadCourseVideo
);

//getall video using courseID
superAdminRoute.get("/v1/coursevideo/:courseId",
    verifyToken,
    getAllByCourseId
)

//get video using videoId
superAdminRoute.get("/v1/videos/:videoId",
    verifyToken,
    getVideoById
)

//update the thumbnail
superAdminRoute.put("/v1/thumbnail/:id",
    verifyToken,
    uploadImage.single("image"),
    updateCourseVidoThumbnail
)


//////////////////////////////////                      ////////////////////////////////
//////////////////////////////////student user management route//////////////////////////
superAdminRoute.put("/v1/stuchangepassword/:userId",
    verifyToken,
    studentUserPasswordChange
)

superAdminRoute.put("/v1/deletestudent/:userId",
    verifyToken,
    studentUserDelete
)



export default superAdminRoute;