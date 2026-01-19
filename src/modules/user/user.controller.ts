  import { Request, Response } from "express";
  import { BaseController } from "../../core/base.controller";
  import { userService } from "./user.service"; 
  import {
    okresponse,
    createdresponse,
    badrequestresponse,
    unauthorizedresponse,
    servererrorresponse,
  } from "../../utils/Response";

  class UserController extends BaseController<typeof userService> {
    constructor() {
      super(userService); 
    }

    register = async (req: Request, res: Response) => {
      try {
        const { email, password } = req.body;
        if (!email || !password)
          return badrequestresponse(res, null, "Email & Password required");

        const user = await this.service.register(email, password);
        return createdresponse(res, user, "User registered successfully");
      } catch (err: any) {
        return badrequestresponse(res, null, err.message);
      }
    };

    login = async (req: Request, res: Response) => {
      try {
        const { email, password } = req.body;
        if (!email || !password)
          return badrequestresponse(res, null, "Email & Password required");

        const token = await this.service.login(email, password);
        return okresponse(res, { token }, "Login successful");
      } catch (err: any) {
        return unauthorizedresponse(res, null, err.message);
      }
    };

    getMyProfile = async (req: any, res: Response) => {
      try {
        const user = await this.service.getOne(req.user.id);
        return okresponse(res, user, "Profile fetched");
      } catch (err) {
        return servererrorresponse(res);
      }
    };

    changeMyPassword = async (req: any, res: Response) => {
      try {
        const { newPassword } = req.body;
        if (!newPassword)
          return badrequestresponse(res, null, "newPassword required");

        await this.service.changePassword(req.user.id, newPassword);
        return okresponse(res, null, "Password changed");
      } catch (err) {
        return servererrorresponse(res);
      }
    };

    createSubadmin = async (req: Request, res: Response) => {
      try {
        const { email, password } = req.body;
        if (!email || !password)
          return badrequestresponse(res, null, "Email & Password required");

        const user = await this.service.createSubadmin(email, password);
        return createdresponse(res, user, "Sub-admin created");
      } catch (err) {
        return servererrorresponse(res);
      }
    }}
  export const userController = new UserController();