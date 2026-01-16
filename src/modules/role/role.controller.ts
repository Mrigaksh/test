import { Request, Response } from "express";
import * as roleService from "./role.service";
import {
  okresponse,
  createdresponse,
  servererrorresponse,
} from "../../utils/Response";
export const createRole = async (req: Request, res: Response) => {
  try {
    const { roleName, roleValue } = req.body;

    const role = await roleService.createRole(roleName, roleValue);
    return createdresponse(res, role, "Role Created ");
  } catch (error) {
    console.log(error);
    return servererrorresponse(res);
  }
};

export const getRoles = async (req: Request, res: Response) => {
  try {
    const roles = await roleService.getAllRoles();
    return okresponse(res, roles, "Users fetched successfully");
  } catch (error) {
    console.log(error);
    return servererrorresponse(res);
  }
};
