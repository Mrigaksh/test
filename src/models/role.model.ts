import { model, Schema, Document } from "mongoose";

export interface IRole extends Document {
  roleName: "admin" | "user" | "sub-admin";
  roleValue: number;
}

const RoleSchema = new Schema({
  roleName: {
    type: String,
    enum: ["admin", "user", "sub-admin"],
    required: true,
    unique: true,
  },
  roleValue: {
    type: Number,
    enum: [2, 0, 1],
    required: true,
    unique: true,
  },
});

export default model<IRole>("roles", RoleSchema);
