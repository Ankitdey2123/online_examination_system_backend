import { prisma } from "../src/lib/prisma"
import bcrypt from "bcrypt";

//main function to seed data into database
async function main() {

    //creating super admin user
    const hasedPasswrod = await bcrypt.hash("Admin@123", 10);
    const user = await prisma.user.create({
        data: {
            name: "admin",
            email: "admin@superadmin.com",
            password: hasedPasswrod
        }
    })
    console.log(`created user:${user}`);

    //creating roles
    const role = await prisma.role.create({
        data: {
            name: "admin",
            description: "Admin role with all permissions to manage the system"
        }
    })
    console.log(`created role:${role}`);

    //creating permissions

    //list of permissions to be created
    const permissions = [
        { name: "create_exam", description: "Allows creating exams" },
        { name: "delete_exam", description: "Allows deleting exams" },
        { name: "create_teacher", description: "Allows creating teacher accounts" },
        { name: "change_exam_time", description: "Allows changing exam time" },
        { name: "change_exam_date", description: "Allows changing exam date" },
        { name: "change_exam_marks", description: "Allows modifying exam marks" },
        { name: "create_roles", description: "Allows creating roles" },
        { name: "assign_role", description: "Allows assigning roles to users" },
        { name: "assign_permission", description: "Allows assigning permissions to roles" },
        { name: "delete_role", description: "Allows deleting roles" },
        { name: "remove_role", description: "Allows removing roles from users" },
        { name: "create_permission", description: "can cerate any permission" },
        { name: "set_exam_question", description: "can set the question for the exam" },
        { name: "set_exam_marks", description: "can set the marks for the exam" },
        { name: "set_exam_date_time", description: "can set the date and time for the exam" },
        { name: "publish_exam", description: "can publish the exam" },
        { name: "remove_permission", description: "can remove the permission form a role" },
        { name: "cerate_exam_center", description: "can publish the exam" },
        { name: "set_exam_center", description: "can set center for the exam" },
        { name: "set_exam_question_option", description: "can set option and the answer for the question in the exam" },
        { name: "delete_permission", description: "can delete any permission" },
        { name: "update_role", description: "can update role" },
        { name: "update_permission", description: "can update any permission" },
        { name: "remove_platform_user", description: "can remove any platform user" },
        { name: "update_exam_center", description: "can update any exam center" }
    ];

    //creatig permissions in database
    const createPermissions = await prisma.permission.createMany({
        data: permissions,
        skipDuplicates: true
    })
    console.log(`created permissions:${createPermissions}`);

    //assign role to user

    //find role id for admin role 
    const roleid = await prisma.role.findUnique({
        where: {
            name: "admin"
        },
        select: {
            id: true
        }
    })

    //find user id for super admin user
    const userid = await prisma.user.findUnique({
        where: {
            email: "admin@superadmin.com"
        },
        select: {
            id: true
        }
    })
    if (!roleid || !userid) {
        console.log("Role or user not found");
    }

    //assigning admin role to super admin user
    const assignRole = await prisma.userRole.create({
        data: {
            userId: userid!.id,
            roleId: roleid!.id
        }
    })
    console.log(`assigned role:${assignRole}`);

    //assign permissions to role

    //finding role id for admin role
    const assignroleId = await prisma.role.findUnique({
        where: {
            name: "admin"
        },
        select: {
            id: true
        }
    })

    //finding permission ids for all permissions
    const permissionIds = await prisma.permission.findMany();

    if (!assignroleId || !permissionIds) {
        console.log("Role or permissions not found");
    }

    //creating array of rolePermission 
    const rolePermissionsData = permissionIds.map((permission) => ({
        roleId: assignroleId!.id,
        permissionId: permission.id

    }))

    //assigning all permission to admin role
    const assignPermissions = await prisma.rolePermission.createMany({
        data: rolePermissionsData,
        skipDuplicates: true
    })
    console.log(`assigned permissions:${assignPermissions}`);
}

//executing main function and handling errors
main().then(() => {
    console.log("seeding completed");
    prisma.$disconnect();
})
    .catch((e) => {
        console.error(e);
        prisma.$disconnect();
        process.exit(1);
    })