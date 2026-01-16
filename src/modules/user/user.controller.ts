import { Request, Response } from "express";
import * as userService from "./user.service";
import {
  okresponse,
  createdresponse,
  badrequestresponse,
  unauthorizedresponse,
  notfoundresponse,
  servererrorresponse,
} from "../../utils/Response";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return badrequestresponse(res, null, "Email and password required");
    }

    const user = await userService.registerUser(email, password);
    return createdresponse(res, user, "User registered successfully");
  } catch (error: any) {
    return badrequestresponse(res, null, error.message);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return badrequestresponse(res, null, "Email and password required");
    }

    const token = await userService.loginUser(email, password);
    return okresponse(res, { token }, "Login successful");
  } catch (error: any) {
    return unauthorizedresponse(res, null, error.message);
  }
};

export const getMyProfile = async (req: any, res: Response) => {
  try {
    const userprofile = await userService.getUserById(req.user.id);
    return okresponse(res, userprofile, "User fetched successfully");
  } catch (error) {
    return servererrorresponse(res);
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    return okresponse(res, users, "Users fetched successfully");
  } catch (error) {
    return servererrorresponse(res);
  }
};

export const changeMyPassword = async (req: any, res: Response) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword) {
      return badrequestresponse(res, null, "newPassword is required");
    }
    await userService.changePassword(req.user.id, newPassword);
    return okresponse(res, "Users fetched successfully");
  } catch (error) {
    return servererrorresponse(res);
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      return badrequestresponse(res, null, "Invalid user id");
    }

    const user = await userService.getUserById(id);
    if (!user) {
      return notfoundresponse(res, null, "User not found");
    }
    return okresponse(res, user, "User fetched successfully");
  } catch (error) {
    return servererrorresponse(res);
  }
};

export const createSubadmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return badrequestresponse(res, null, "Email and password required");
    }
    const newSubadmin = await userService.createsubadmin(email, password);
    return createdresponse(res, newSubadmin, "Sub-admin created successfully");
  } catch (error) {
    return servererrorresponse(res);
  }
};

// updateUserRole route not working
