import { Response, NextFunction } from "express";
import { AuthRequest } from "./authenticate"


export const allowRoles = (...allowedRoles : number[]) =>{
    return (req : AuthRequest , res : Response , next : NextFunction) => {
        if(!req.user || !req.user.roleId){
            return res.status(403).json({ message : "Access Denied. No role information found." });
        }

        const userRoleValue = req.user.roleId.roleValue;

        if(!allowedRoles.includes(userRoleValue)){
            return res.status(403).json({ message : "Access Denied. You do not have permission to access this resource." });
        }

        next();
    }
}