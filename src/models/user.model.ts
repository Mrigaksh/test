import mongoose, { model, Schema, Document, Types } from "mongoose";

export interface Iuser extends Document {
  email: string;
  password: string;
  roleId: Types.ObjectId; 
}

const userSchema = new Schema<Iuser>({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  roleId: {
    type: Schema.Types.ObjectId, 
    ref: "roles",
    required: true,
  },
});

export default model<Iuser>("users", userSchema);
