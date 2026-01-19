import { Request, Response } from "express";
import { BaseController } from "../../core/base.controller";
import { roleService } from "./role.service";
import { createdresponse, servererrorresponse, okresponse, badrequestresponse } from "../../utils/Response";

class RoleController extends BaseController<typeof roleService> {
  constructor() {
    super(roleService);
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
      const roles = await this.service.findAll({}, { roleValue: 1 });
      return okresponse(res, roles, "Roles fetched successfully");
    } catch (error: any) {
      console.log(error);
      return servererrorresponse(res, error.message);
    }
  };
}

export const roleController = new RoleController();
