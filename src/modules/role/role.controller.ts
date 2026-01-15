import { Request , Response } from "express"
import * as roleService from "./role.service"

export const createRole = async(req : Request , res : Response) =>{
    try{
        const {roleName , roleValue} = req.body

        const role = await roleService.createRole(roleName , roleValue)
  
        return res.status(201).json({ data: role });
    }
    catch(error){
        console.error("Error creating role:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
} 



export const getRoles = async(req : Request , res: Response) =>{
    try{
        const roles = await roleService.getAllRoles()
        return res.status(200).json({ data: roles });
    }catch(error){
        console.error("Error fetching roles:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}