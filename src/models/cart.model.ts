import mongoose, { Schema, model, Document } from "mongoose";

export interface ICart extends Document {
  userId: mongoose.Schema.Types.ObjectId;
  totalPrice: number;
  isdeleted: boolean;
  products: mongoose.Schema.Types.ObjectId[];
}

const CartSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  isdeleted: {
    type: Boolean,
    default: false,
  },
  products: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "prods",
    },
  ],
});

export default model<ICart>("carts", CartSchema);
