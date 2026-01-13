import mongoose, { model, Schema, Document } from "mongoose";

export interface Iuser extends Document {
  email: string;
  password: string;
  roleId: mongoose.Schema.Types.ObjectId;
}

const userSchema = new Schema({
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
    type: mongoose.Schema.Types.ObjectId,
    ref: "roles",
    required: true,
  },
});

export default model<Iuser>("users", userSchema);
