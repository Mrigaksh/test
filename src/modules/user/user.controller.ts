import { Request, Response } from "express";
import * as userService from "./user.service";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await userService.registerUser(email, password);
    return res.status(201).json({ data: user });
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

/* ---------- LOGIN ---------- */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const token = await userService.loginUser(email, password);
    return res.status(200).json({ token });
  } catch (error: any) {
    return res.status(401).json({ message: error.message });
  }
};

// getProfile
export const getMyProfile = async (req: any, res: Response) => {
  try {
    const userprofile = await userService.getUserById(req.user.id);
    return res.status(200).json({ data: userprofile });
  } catch (error) {
    console.error("Error in getMyProfile controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// getAllUsers
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    return res.status(200).json({ data: users });
  } catch (error) {
    console.error("Error in getUsers controller:", error);
  }
};

// changePassword
export const changeMyPassword = async (req: any, res: Response) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword) {
      return res.status(400).json({
        message: "newPassword is required",
      });
    }
    await userService.changePassword(req.user.id, newPassword);

    return res.status(200).json({
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Error in changeMyPassword controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// getUserById
export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const user = await userService.getUserById(id);
    res.json(user);
  } catch (error) {
    console.error("Error in getUserById controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// createSubadmin
export const createSubadmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const newSubadmin = await userService.createsubadmin(email, password);
    return res.status(201).json({ data: newSubadmin });
  } catch (error) {
    console.error("Error in createSubadmin controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// updateUserRole
export const updateUserRole = async (req: Request, res: Response) => {
  try {
  } catch (error) {
    console.error("Error in updateUserRole controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
