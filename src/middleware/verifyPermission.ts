import { Request,Response,NextFunction } from "express";
import {prisma} from "../lib/prisma";

//middleware to verify user permission
export const checkPermission = (permissionName: string) => {

    return async (req: Request, res: Response, next: NextFunction): Promise<void> => {

        try {

            const userID = (req as any).user.id;

            const user = await prisma.user.findUnique({
                where: {
                    id: userID
                },
                include: {
                    userRoles: {
                        include: {
                            role: {
                                include: {
                                    rolePermissions: {
                                        include: {
                                            permission: true
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            });

            if (!user) {
                res.status(401).json({
                    message: "User not found"
                });
                return;
            }

            let hasPermission = false;

            for (const ur of user.userRoles) {

                if (ur.role.name === "admin" ) {
                    hasPermission = true;
                    break;
                }

                for (const rp of ur.role.rolePermissions) {

                    if (rp.permission.name === permissionName && rp.isRemoved===false) {
                        hasPermission = true;
                        break;
                    }

                }

            }

            if (!hasPermission) {
                res.status(403).json({
                    message: `Forbidden: You don't have permission: ${permissionName}`
                });
                return;
            }

            next();

        }
        catch (error) {

            console.log(error);

            res.status(500).json({
                message: "Internal server error"
            });

        }

    }

}