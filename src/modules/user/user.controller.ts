import { Request, Response } from "express";
import { BaseController } from "../../core/base.controller";
import UserService from "./user.service";
import {
  okresponse,
  createdresponse,
  badrequestresponse,
  unauthorizedresponse,
  servererrorresponse,
  notfoundresponse,
} from "../../utils/Response";
import { error } from "node:console";
import { AuthRequest } from "../../middlewares/authenticate";

class UserController extends BaseController<UserService> {
  constructor() {
    super(UserService);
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

  changeMyPassword = async (req: any, res: Response) => {
    try {
      console.log("Password change")
      const { newPassword } = req.body;

      if (!newPassword) {
        return badrequestresponse(res, null, "newPassword required");
      }

      if (!req.user?._id) {
        return badrequestresponse(res, null, "Invalid user");
      }

      await this.service.changePassword(req.user._id, newPassword);
      return okresponse(res, null, "Password changed");
    } catch (err) {
      console.error(err);
      return servererrorresponse(res);
    }
  };

  createSubadmin = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return badrequestresponse(res, null, "Email & Password required");
      }

      const user = await this.service.createSubadmin(email, password);
      return createdresponse(res, user, "Sub-admin created");
    } catch (err: any) {
      console.error(err);
      return servererrorresponse(res, err.message);
    }
  };

  getUsers = async (req: Request, res: Response) => {
    try {
      const users = await this.service.getAllUsers();
      return okresponse(res, users, "Users fetched successfully");
    } catch (err) {
      return notfoundresponse(res);
    }
  };

  getUserById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      if (!id) return badrequestresponse(res, null, "User Id Required");

      const user = await this.service.getUserById(id as string);

      if (!user) return badrequestresponse(res, null, "User not found");
      return okresponse(res, user, "User found");
    } catch (err) {
      return notfoundresponse(res);
    }
  };
}
export const userController = new UserController();
