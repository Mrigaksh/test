import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import User from "../models/user.model";

export interface AuthRequest extends Request {
  user?: any;
}

/* ✅ CHANGE #1: userId → id */
interface AuthTokenPayload extends JwtPayload {
  id: string;
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ message: "Unauthorized. No token provided." });
    }

    const parts = authHeader.split(" ");
    if (parts.length !== 2 || !parts[1]) {
      return res
        .status(401)
        .json({ message: "Invalid Authorization header" });
    }

    const token: string = parts[1];

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined");
    }

    const JWT_SECRET: string = process.env.JWT_SECRET;

    /* ✅ CHANGE #2: decoded.id instead of decoded.userId */
    const decoded = jwt.verify(
      token,
      JWT_SECRET
    ) as AuthTokenPayload;

    if (!decoded.id) {
      return res.status(401).json({ message: "Invalid token payload" });
    }

    /* ✅ CHANGE #3: decoded.id used here */
    const user = await User.findById(decoded.id)
      .populate("roleId", "roleName roleValue")
      .select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    return res.status(401).json({ message: "Unauthorized. Invalid token." });
  }
};
