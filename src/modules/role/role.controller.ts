import { Request, Response } from "express";
import { BaseController } from "../../core/base.controller";
import { RoleService } from "./role.service";
import { createdresponse, servererrorresponse, okresponse,notfoundresponse, badrequestresponse } from "../../utils/Response";

class RoleController extends BaseController< RoleService> {
  constructor() {
    super(RoleService);
  }

  create = async (req: Request, res: Response) => {
    try {
      const { roleName, roleValue } = req.body;
      if (!roleName || roleValue === undefined)
        return badrequestresponse(res, null, "roleName and roleValue are required");

      const role = await this.service.createRole(roleName, roleValue);
      return createdresponse(res, role, "Role Created Successfully");
    } catch (error: any) {
      console.error(error);
      return servererrorresponse(res, error.message);
    }
  };

  getAll = async (req: Request, res: Response) => {
    try {
      const roles = await this.service.findAll();
      return okresponse(res, roles, "Roles fetched successfully");
    } catch (error: any) {
      console.log(error);
      return servererrorresponse(res, error.message);
    }
  };

assignRole = async (req: any, res: Response) => {
  try {
    const { userId, roleId } = req.body;

    if (!userId || !roleId) {
      return badrequestresponse(res, null, "userId and roleId are required");
    }

    const updatedUser = await this.service.assignRoleToUser(
      userId,
      roleId
    );

    if (!updatedUser) {
      return notfoundresponse(res, null, "User or Role not found");
    }

    return okresponse(res, updatedUser, "Role assigned successfully");
  } catch (err: any) {
    console.error(err);
    return badrequestresponse(res, null, err.message);
  }
};


  
}

export const roleController = new RoleController();
