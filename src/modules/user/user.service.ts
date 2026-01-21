import UserModel, { Iuser } from "../../models/user.model";
import RoleModel from "../../models/role.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { BaseService } from "../../core/base.service";
import mongoose from "mongoose";
class UserService extends BaseService<Iuser> {
  constructor() {
    super(UserModel);
  }

  async register(email: string, password: string) {
    const existingUser = await this.model.findOne({ email });
    if (existingUser) throw new Error("User already exists");

    const role = await RoleModel.findOne({ roleName: "user" });
    if (!role) throw new Error("User role not found");

    const hashed = await bcrypt.hash(password, 10);
    const user = await this.model.create({
      email,
      password: hashed,
      roleId: role._id,
    });

    return { id: user._id, email: user.email };
  }

  async login(email: string, password: string) {
    const user = await this.model.findOne({ email }).populate("roleId");
    if (!user) throw new Error("Invalid credentials");

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error("Invalid credentials");

    if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET missing");

    return jwt.sign(
      { id: user._id, roleValue: (user.roleId as any).roleValue },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
  }

  async changePassword(userId: string, newPassword: string) {
    const hashed = await bcrypt.hash(newPassword, 10);
    return this.model.findByIdAndUpdate(
      userId,
      { password: hashed },
      { new: true }
    );
  }

  async createSubadmin(email: string, password: string) {
    const existingUser = await this.model.findOne({ email });
    if (existingUser) throw new Error("User already exists");

    const role = await RoleModel.findOne({ roleName: "sub-admin" });
    if (!role) throw new Error("Subadmin role not found");

    const hashed = await bcrypt.hash(password, 10);
    const user = await this.model.create({
      email,
      password: hashed,
      roleId: role._id,
    });

    return { id: user._id, email: user.email };
  }

  async getAllUsers(){
    return this.model.find().select("-password").populate("roleId", "roleName roleValue")
  }

  async getUserById(userId: string) {
    if (!mongoose.Types.ObjectId.isValid(userId)) return null;

    return this.model
      .findById(userId)
      .select("-password")
      .populate("roleId", "roleName roleValue");
  }

}
export default UserService